import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getSqliteDb();
    const rows = db.prepare("SELECT id, folder, name, pages_count FROM categories ORDER BY folder ASC").all();
    return jsonOk({ total: rows.length, items: rows });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to load categories", 500);
  }
}
