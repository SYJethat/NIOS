import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getSqliteDb();
    const counts = {
      categories: (db.prepare("SELECT COUNT(*) as c FROM categories").get()?.c as number) ?? 0,
      pages: (db.prepare("SELECT COUNT(*) as c FROM pages").get()?.c as number) ?? 0,
      documents: (db.prepare("SELECT COUNT(*) as c FROM documents").get()?.c as number) ?? 0,
      media_assets: (db.prepare("SELECT COUNT(*) as c FROM media_assets").get()?.c as number) ?? 0,
      videos: (db.prepare("SELECT COUNT(*) as c FROM videos").get()?.c as number) ?? 0,
      external_links: (db.prepare("SELECT COUNT(*) as c FROM external_links").get()?.c as number) ?? 0,
    };
    return jsonOk({
      service: "nios-backend",
      status: "healthy",
      engine: "Next.js App Router + SQLite FTS5 + JSON Data Store",
      counts,
    });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Health check failed", 500);
  }
}
