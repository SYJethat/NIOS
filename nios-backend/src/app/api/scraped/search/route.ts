import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const rawQ = (searchParams.get("q") || "").trim();
    const recordType = searchParams.get("type");
    const category = searchParams.get("category");

    if (!rawQ) {
      return jsonError("Query parameter 'q' is required", 400);
    }

    // Sanitize FTS5 query tokens
    const safeTokens = rawQ
      .replace(/["'*()^:]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => `"${t}"*`)
      .join(" ");

    if (!safeTokens) {
      return jsonOk({ page, limit, total: 0, items: [] });
    }

    const where: string[] = ["search_fts MATCH ?"];
    const params: unknown[] = [safeTokens];

    if (recordType) {
      where.push("record_type = ?");
      params.push(recordType);
    }
    if (category) {
      where.push("category_id = ?");
      params.push(category);
    }

    const whereSql = `WHERE ${where.join(" AND ")}`;
    const db = getSqliteDb();

    const total = (db.prepare(`SELECT COUNT(*) as c FROM search_fts ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(
        `SELECT id, record_type, category_id, language, title, snippet, url, rank
         FROM search_fts ${whereSql}
         ORDER BY rank
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return jsonOk({ query: rawQ, page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Search failed", 500);
  }
}
