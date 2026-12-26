import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSqliteDb } from "@/lib/sqlite-db";
import { requireAdmin } from "@/lib/auth";
import type { RowDataPacket } from "mysql2";

export async function GET(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const sp = req.nextUrl.searchParams;
    const page = Math.max(1, Number.parseInt(sp.get("page") || "1", 10) || 1);
    const limit = Math.min(50, Math.max(5, Number.parseInt(sp.get("limit") || "10", 10) || 10));
    const offset = (page - 1) * limit;

    const [
      notifications,
      vacancies,
      centres,
      tmas,
      pendingQueries,
      heroSlides,
      leadership,
      auditCount,
      auditLogs,
    ] = await Promise.all([
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM notifications`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM vacancies WHERE is_archive = 0`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM regional_centres`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM tma_subjects`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM learner_queries WHERE status = 'Pending'`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM hero_slides WHERE is_active = 1`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM leadership_dignitaries WHERE is_active = 1`),
      query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM audit_logs`),
      query<RowDataPacket[]>(
        `SELECT a.*, u.name AS admin_name, u.email AS admin_email
         FROM audit_logs a
         LEFT JOIN admin_users u ON u.id = a.user_id
         ORDER BY a.created_at DESC
         LIMIT ${limit} OFFSET ${offset}`
      ),
    ]);

    const sdb = getSqliteDb();
    const scrapedPages = (sdb.prepare("SELECT COUNT(*) AS c FROM pages").get()?.c as number) ?? 0;
    const scrapedDocuments = (sdb.prepare("SELECT COUNT(*) AS c FROM documents").get()?.c as number) ?? 0;
    const pdfCount = (sdb.prepare("SELECT COUNT(*) AS c FROM documents WHERE file_ext = '.pdf'").get()?.c as number) ?? 0;
    const excelCsvCount = (sdb.prepare("SELECT COUNT(*) AS c FROM documents WHERE file_ext IN ('.xls', '.xlsx', '.csv')").get()?.c as number) ?? 0;
    const wordCount = (sdb.prepare("SELECT COUNT(*) AS c FROM documents WHERE file_ext IN ('.doc', '.docx')").get()?.c as number) ?? 0;
    const mediaFilesCount = (sdb.prepare("SELECT COUNT(*) AS c FROM documents WHERE file_ext IN ('.mp4', '.mp3', '.wav')").get()?.c as number) ?? 0;
    const archiveCount = (sdb.prepare("SELECT COUNT(*) AS c FROM documents WHERE file_ext IN ('.zip', '.rar')").get()?.c as number) ?? 0;
    const imagesCount = (sdb.prepare("SELECT COUNT(*) AS c FROM media_assets").get()?.c as number) ?? 0;

    const totalLogs = Number(auditCount[0]?.cnt ?? 0);

    return NextResponse.json({
      stats: {
        notifications: Number(notifications[0]?.cnt ?? 0),
        activeVacancies: Number(vacancies[0]?.cnt ?? 0),
        regionalCentres: Number(centres[0]?.cnt ?? 0),
        tmaSubjects: Number(tmas[0]?.cnt ?? 0),
        pendingQueries: Number(pendingQueries[0]?.cnt ?? 0),
        activeHeroSlides: Number(heroSlides[0]?.cnt ?? 0),
        activeLeadership: Number(leadership[0]?.cnt ?? 0),
        scrapedPages,
        scrapedDocuments,
      },
      fileStats: {
        pdf: pdfCount,
        images: imagesCount,
        excel_and_csv: excelCsvCount,
        word_docs: wordCount,
        videos_and_audio: mediaFilesCount,
        archives: archiveCount,
      },
      auditLogs,
      auditPagination: {
        page,
        limit,
        total: totalLogs,
        totalPages: Math.max(1, Math.ceil(totalLogs / limit)),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load stats" },
      { status: 500 }
    );
  }
}
