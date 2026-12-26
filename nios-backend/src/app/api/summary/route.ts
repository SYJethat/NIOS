import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getSqliteDb();
    const totalPages = (db.prepare("SELECT COUNT(*) AS c FROM pages").get()?.c as number) ?? 0;
    const totalDocs = (db.prepare("SELECT COUNT(*) AS c FROM documents").get()?.c as number) ?? 0;
    const totalMedia = (db.prepare("SELECT COUNT(*) AS c FROM media_assets").get()?.c as number) ?? 0;

    const extRows = db
      .prepare(
        `SELECT
          CASE
            WHEN file_ext = '.pdf' THEN 'pdf'
            WHEN file_ext IN ('.xls', '.xlsx', '.csv') THEN 'excel_and_csv'
            WHEN file_ext IN ('.doc', '.docx') THEN 'word_docs'
            WHEN file_ext IN ('.zip', '.rar') THEN 'archives'
            WHEN file_ext IN ('.mp4', '.mp3', '.wav') THEN 'videos_and_audio'
            ELSE 'other'
          END AS grp,
          COUNT(*) AS cnt,
          COALESCE(SUM(file_size), 0) AS bytes
        FROM documents
        GROUP BY grp`
      )
      .all() as { grp: string; cnt: number; bytes: number }[];

    const mediaRow = db
      .prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(file_size), 0) AS bytes FROM media_assets")
      .get() as { cnt: number; bytes: number };

    const opRows = db
      .prepare(
        `SELECT scraper_category, COUNT(*) AS cnt
         FROM documents
         WHERE scraper_category IN ('circulars', 'notifications', 'tenders', 'recruitment')
         GROUP BY scraper_category`
      )
      .all() as { scraper_category: string; cnt: number }[];

    const by_type: Record<string, { count: number; size_mib: number }> = {};
    let totalBytes = 0;
    for (const r of extRows) {
      by_type[r.grp] = { count: r.cnt, size_mib: Number((r.bytes / (1024 * 1024)).toFixed(2)) };
      totalBytes += r.bytes;
    }
    by_type["images"] = {
      count: mediaRow?.cnt ?? 0,
      size_mib: Number(((mediaRow?.bytes ?? 0) / (1024 * 1024)).toFixed(2)),
    };
    totalBytes += mediaRow?.bytes ?? 0;

    const operational_folders: Record<string, number> = {};
    for (const r of opRows) {
      operational_folders[r.scraper_category] = r.cnt;
    }

    return jsonOk({
      total_categorized_files: totalPages * 2 + totalDocs + totalMedia,
      total_size_gib: Number((totalBytes / (1024 * 1024 * 1024)).toFixed(4)),
      by_type,
      operational_folders,
    });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to compute summary", 500);
  }
}
