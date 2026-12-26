import { NextResponse } from "next/server";
import { checkDbHealth, query } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

export async function GET() {
  const health = await checkDbHealth();
  if (!health.ok) {
    return NextResponse.json(
      { ok: false, database: "disconnected", error: health.error },
      { status: 503 }
    );
  }

  const tables = [
    "hero_slides",
    "notifications",
    "vacancies",
    "tma_subjects",
    "course_materials",
    "regional_centres",
    "staff_directory",
    "gallery_albums",
    "learner_queries",
  ];

  const counts: Record<string, number> = {};
  for (const tbl of tables) {
    try {
      const rows = await query<RowDataPacket[]>(
        `SELECT COUNT(*) AS cnt FROM ${tbl}`
      );
      counts[tbl] = Number(rows[0]?.cnt ?? 0);
    } catch {
      counts[tbl] = -1;
    }
  }

  return NextResponse.json({
    ok: true,
    database: "connected",
    counts,
  });
}
