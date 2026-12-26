import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureCourseMaterialsColumns } from "@/lib/course-materials-db";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const cmSchema = z.object({
  id: z.string().min(1).max(80).optional(),
  level: z.string().min(1).max(80),
  subject_code: z.string().max(32).default(""),
  subject_name: z.string().min(1).max(255),
  medium: z.string().max(120).default("English / Hindi"),
  pdf_url: z.string().max(512).default(""),
  video_url: z.string().max(512).default(""),
  sign_lang_url: z.string().max(512).default(""),
  is_active: z.boolean().default(true),
});

export async function GET(req: Request) {
  try {
    await ensureCourseMaterialsColumns();
    const { searchParams } = new URL(req.url);
    const level = searchParams.get("level");
    const q = searchParams.get("q");
    const includeInactive = searchParams.get("all") === "1";

    const where: string[] = [];
    const params: unknown[] = [];
    if (!includeInactive) {
      where.push("is_active = 1");
    }
    if (level && level !== "All") {
      where.push("level = ?");
      params.push(level);
    }
    if (q && q.trim()) {
      where.push("(subject_name LIKE ? OR subject_code LIKE ? OR medium LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like, like);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const rows = await query<RowDataPacket[]>(
      `SELECT id, level, subject_code, subject_name, medium, pdf_url, video_url, sign_lang_url, is_active FROM course_materials ${whereClause} ORDER BY level ASC, subject_name ASC`,
      params
    );

    return NextResponse.json({
      items: rows.map((r) => ({
        ...r,
        is_active: r.is_active === undefined ? true : Boolean(r.is_active),
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch course materials" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = cmSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const d = parsed.data;
    const id =
      d.id ||
      d.subject_name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
        "-" +
        Date.now();

    await ensureCourseMaterialsColumns();
    await query<ResultSetHeader>(
      `INSERT INTO course_materials (id, level, subject_code, subject_name, medium, pdf_url, video_url, sign_lang_url, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, d.level, d.subject_code, d.subject_name, d.medium, d.pdf_url, d.video_url, d.sign_lang_url, d.is_active ? 1 : 0]
    );

    await logAudit(auth.session.userId, "CREATE", "course_materials", id);
    revalidatePath("/study-materials");
    revalidatePath("/learners/study-materials");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create course material" },
      { status: 500 }
    );
  }
}
