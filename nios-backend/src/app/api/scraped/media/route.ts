import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const mediaType = searchParams.get("media_type");
    const category = searchParams.get("category");

    const where: string[] = [];
    const params: unknown[] = [];

    if (mediaType) {
      where.push("media_type = ?");
      params.push(mediaType);
    }
    if (category) {
      where.push("category_id = ?");
      params.push(category);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const db = getSqliteDb();
    const total = (db.prepare(`SELECT COUNT(*) as c FROM media_assets ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(
        `SELECT id, url, source_page_url, media_type, category_id, subcategory, filename, file_ext, file_size, public_path
         FROM media_assets ${whereSql}
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return jsonOk({ page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query media assets", 500);
  }
}
