import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const category = searchParams.get("category");
    const language = searchParams.get("language");
    const q = searchParams.get("q");

    const where: string[] = [];
    const params: unknown[] = [];

    if (category) {
      where.push("category_id = ?");
      params.push(category);
    }
    if (language) {
      where.push("language = ?");
      params.push(language);
    }
    if (q) {
      where.push("(title LIKE ? OR description LIKE ? OR url LIKE ?)");
      const pattern = `%${q}%`;
      params.push(pattern, pattern, pattern);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const db = getSqliteDb();

    const totalRow = db.prepare(`SELECT COUNT(*) as c FROM pages ${whereSql}`).get(...params);
    const total = (totalRow?.c as number) ?? 0;

    const items = db
      .prepare(
        `SELECT id, slug, url, parent_id, category_id, subcategory, language, title, description, crawled_at
         FROM pages ${whereSql}
         ORDER BY title ASC
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return jsonOk({
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
      items,
    });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query pages", 500);
  }
}
