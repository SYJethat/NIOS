import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const tmaSchema = z.object({
  level: z.enum(["Secondary", "Sr. Secondary"]),
  code: z.string().min(1).max(32),
  subject: z.string().min(1).max(255),
  pdf_url: z.string().min(1).max(512),
  session_year: z.string().max(32).default("2026-27"),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const level = searchParams.get("level");

    const where = level && level !== "All" ? "WHERE level = ?" : "";
    const params = level && level !== "All" ? [level] : [];

    const [subjects, regional] = await Promise.all([
      query<RowDataPacket[]>(
        `SELECT * FROM tma_subjects ${where} ORDER BY level ASC, code ASC`,
        params
      ),
      query<RowDataPacket[]>(
        `SELECT * FROM tma_regional_packs ORDER BY level ASC, language ASC`
      ),
    ]);

    return NextResponse.json({ subjects, regional });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch TMA" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = tmaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const res = await query<ResultSetHeader>(
      `INSERT INTO tma_subjects (level, code, subject, pdf_url, session_year)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE subject = VALUES(subject), pdf_url = VALUES(pdf_url)`,
      [d.level, d.code, d.subject, d.pdf_url, d.session_year]
    );

    await logAudit(auth.session.userId, "CREATE", "tma_subjects", String(res.insertId || d.code));
    revalidatePath("/learners/tma");
    return NextResponse.json({ id: res.insertId }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save TMA" },
      { status: 500 }
    );
  }
}
