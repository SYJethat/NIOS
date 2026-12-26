import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const subcategory = searchParams.get("subcategory");
    const q = searchParams.get("q");

    const where: string[] = ["category_id IN ('academic-programmes', 'study-materials')"];
    const params: unknown[] = [];

    if (subcategory) {
      where.push("subcategory LIKE ?");
      params.push(`%${subcategory}%`);
    }
    if (q) {
      where.push("(title LIKE ? OR original_filename LIKE ?)");
      const pattern = `%${q}%`;
      params.push(pattern, pattern);
    }

    const whereSql = `WHERE ${where.join(" AND ")}`;
    const db = getSqliteDb();
    const total = (db.prepare(`SELECT COUNT(*) as c FROM documents ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(
        `SELECT id, url, source_page_url, category_id, subcategory, title, original_filename,
                file_ext, file_size, public_path
         FROM documents ${whereSql}
         ORDER BY subcategory ASC, title ASC
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return jsonOk({ page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query academics", 500);
  }
}
