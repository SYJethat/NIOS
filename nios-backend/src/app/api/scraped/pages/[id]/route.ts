import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const db = getSqliteDb();
    const row = db
      .prepare(
        "SELECT id, slug, url, parent_id, category_id, subcategory, language, title, detail_json FROM pages WHERE id = ? OR slug = ? LIMIT 1"
      )
      .get(id, id) as Record<string, unknown> | undefined;

    if (!row) {
      return jsonError("Page not found", 404);
    }

    if (typeof row.detail_json === "string" && row.detail_json) {
      return jsonOk(JSON.parse(row.detail_json));
    }

    const { detail_json: _unused, ...rest } = row;
    return jsonOk(rest);
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to load page detail", 500);
  }
}
