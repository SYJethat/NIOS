import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const category = searchParams.get("category");
    const scraperCategory = searchParams.get("type");
    const ext = searchParams.get("ext");
    const q = searchParams.get("q");

    const where: string[] = [];
    const params: unknown[] = [];

    if (category) {
      where.push("category_id = ?");
      params.push(category);
    }
    if (scraperCategory) {
      where.push("scraper_category = ?");
      params.push(scraperCategory);
    }
    if (ext) {
      where.push("file_ext = ?");
      params.push(ext.startsWith(".") ? ext.toLowerCase() : `.${ext.toLowerCase()}`);
    }
    if (q) {
      where.push("(title LIKE ? OR original_filename LIKE ?)");
      const pattern = `%${q}%`;
      params.push(pattern, pattern);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const db = getSqliteDb();

    const total = (db.prepare(`SELECT COUNT(*) as c FROM documents ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(
        `SELECT id, url, source_page_url, scraper_category, category_id, subcategory, title,
                original_filename, file_ext, file_size, public_path, organized_path, downloaded_at
         FROM documents ${whereSql}
         ORDER BY title ASC
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return jsonOk({ page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query documents", 500);
  }
}
