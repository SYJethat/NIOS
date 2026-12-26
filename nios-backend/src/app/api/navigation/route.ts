import { query } from "@/lib/db";
import { jsonOk, jsonError } from "@/lib/api-utils";
import type { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await query<RowDataPacket[]>(
      "SELECT id, label, label_hi, href, sort_order FROM navigation_items WHERE is_active = 1 ORDER BY sort_order ASC"
    );
    const links = await query<RowDataPacket[]>(
      "SELECT id, nav_item_id, label, href, is_external, sort_order FROM navigation_links ORDER BY sort_order ASC"
    );
    return jsonOk({ top_menu: items, links });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to load navigation", 500);
  }
}
