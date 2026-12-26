import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const platform = searchParams.get("platform");
    const q = searchParams.get("q");

    const where: string[] = [];
    const params: unknown[] = [];

    if (platform) {
      where.push("platform = ?");
      params.push(platform);
    }
    if (q) {
      where.push("(title LIKE ? OR url LIKE ?)");
      const pattern = `%${q}%`;
      params.push(pattern, pattern);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const db = getSqliteDb();
    const total = (db.prepare(`SELECT COUNT(*) as c FROM videos ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(`SELECT id, url, source_page_url, platform, title, discovered_at FROM videos ${whereSql} LIMIT ? OFFSET ?`)
      .all(...params, limit, offset);

    return jsonOk({ page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query videos", 500);
  }
}
