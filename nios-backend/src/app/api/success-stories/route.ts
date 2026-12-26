import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import {
  ensureSuccessStoriesTable,
  parseParagraphs,
} from "@/lib/success-stories-db";

const storySchema = z.object({
  id: z.string().min(1).max(64).optional(),
  name: z.string().min(2).max(200),
  enrollment_no: z.string().max(160).nullable().optional(),
  tag: z.string().min(1).max(255),
  category: z.enum(["Academic", "Vocational", "Arts & Sports", "Inspiration"]),
  image_url: z.string().max(512).nullable().optional(),
  paragraphs: z.array(z.string().min(1)).min(1),
  report_url: z.string().max(512).nullable().optional(),
  report_label: z.string().max(255).nullable().optional(),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

export async function GET(req: Request) {
  try {
    await ensureSuccessStoriesTable();

    const { searchParams } = new URL(req.url);
    const includeInactive = searchParams.get("all") === "1";
    const category = searchParams.get("category");

    const where: string[] = [];
    const params: unknown[] = [];

    if (!includeInactive) {
      where.push("is_active = 1");
    }
    if (category && category !== "All") {
      where.push("category = ?");
      params.push(category);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM success_stories ${whereClause} ORDER BY sort_order ASC, created_at DESC`,
      params
    );

    const items = rows.map((row) => ({
      id: String(row.id),
      name: String(row.learner_name ?? row.name ?? ""),
      enrollment_no: row.enrolment_no ? String(row.enrolment_no) : null,
      tag: String(row.achievement ?? row.tag ?? ""),
      category: String(row.category ?? "Academic"),
      image_url: row.photo_url ? String(row.photo_url) : null,
      paragraphs: parseParagraphs(row.story_text ?? row.paragraphs),
      report_url: row.report_pdf_url ? String(row.report_pdf_url) : null,
      report_label: row.report_label ? String(row.report_label) : null,
      sort_order: Number(row.sort_order ?? 0),
      is_active: row.is_active === undefined ? true : Boolean(row.is_active),
    }));

    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to fetch success stories",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureSuccessStoriesTable();

    const body = await req.json();
    const parsed = storySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slugBase = d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);
    const id = d.id || `${slugBase || "story"}-${Date.now().toString(36)}`;

    await query<ResultSetHeader>(
      `INSERT INTO success_stories
       (id, learner_name, enrolment_no, course, achievement, category, story_text, photo_url, report_pdf_url, report_label, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.name,
        d.enrollment_no || null,
        d.category,
        d.tag,
        d.category,
        JSON.stringify(d.paragraphs),
        d.image_url || null,
        d.report_url || null,
        d.report_label || null,
        d.sort_order,
        d.is_active ? 1 : 0,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "success_stories", id);
    revalidatePath("/success-stories");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to create success story",
      },
      { status: 500 }
    );
  }
}
