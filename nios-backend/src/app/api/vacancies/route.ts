import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const vacancySchema = z.object({
  kind: z.literal("vacancy").optional(),
  id: z.string().max(64).optional(),
  title: z.string().min(3),
  category: z.string().min(2).max(120),
  href: z.string().max(512).default(""),
  description: z.string().default(""),
  doc_type: z.enum(["Portal", "PDF"]).default("PDF"),
  is_new: z.boolean().default(true),
  year: z.string().max(16).default("2026"),
  is_archive: z.boolean().default(false),
  sub_links_json: z.string().nullable().optional(),
});

const matrixSchema = z.object({
  kind: z.literal("matrix"),
  group_key: z.string().min(1).max(80).default("direct_group_a_2026"),
  title: z.string().min(1).max(255),
  subtitle: z.string().max(255).default(""),
  sno: z.string().max(32).default("1."),
  post_name: z.string().min(1).max(255),
  pay_level: z.string().max(160).default(""),
  num_posts: z.string().max(80).default("One (01)"),
  post_group: z.string().max(64).default("Group A"),
  reservation_category: z.string().max(64).default("UR"),
  department: z.string().max(160).default(""),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const archive = searchParams.get("archive");
    const year = searchParams.get("year");
    const category = searchParams.get("category");
    const includeMatrices = searchParams.get("matrices") === "1";

    const where: string[] = [];
    const params: unknown[] = [];

    if (archive === "1" || archive === "true") {
      where.push("is_archive = 1");
    } else if (archive === "0" || archive === "false") {
      where.push("is_archive = 0");
    }
    if (year && year !== "All") {
      where.push("year = ?");
      params.push(year);
    }
    if (category && category !== "All") {
      where.push("category = ?");
      params.push(category);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const items = await query<RowDataPacket[]>(
      `SELECT * FROM vacancies ${whereClause} ORDER BY is_archive ASC, year DESC, is_new DESC, created_at DESC`,
      params
    );

    let matrices: RowDataPacket[] = [];
    if (includeMatrices) {
      matrices = await query<RowDataPacket[]>(
        `SELECT * FROM vacancy_post_matrices ORDER BY group_key ASC, id ASC`
      );
    }

    return NextResponse.json({ items, matrices });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch vacancies" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();

    if (body?.kind === "matrix") {
      const parsedM = matrixSchema.safeParse(body);
      if (!parsedM.success) {
        return NextResponse.json(
          { error: "Matrix validation failed", details: parsedM.error.flatten() },
          { status: 400 }
        );
      }
      const m = parsedM.data;
      const res = await query<ResultSetHeader>(
        `INSERT INTO vacancy_post_matrices (group_key, title, subtitle, sno, post_name, pay_level, num_posts, post_group, reservation_category, department)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          m.group_key,
          m.title,
          m.subtitle,
          m.sno,
          m.post_name,
          m.pay_level,
          m.num_posts,
          m.post_group,
          m.reservation_category,
          m.department,
        ]
      );
      await logAudit(auth.session.userId, "CREATE", "vacancy_post_matrices", String(res.insertId));
      revalidatePath("/recruitment");
      return NextResponse.json({ id: res.insertId }, { status: 201 });
    }

    const parsed = vacancySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `vac-${Date.now()}`;

    await query<ResultSetHeader>(
      `INSERT INTO vacancies (id, title, category, href, description, doc_type, is_new, year, is_archive, sub_links_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.title,
        d.category,
        d.href,
        d.description,
        d.doc_type,
        d.is_new ? 1 : 0,
        d.year,
        d.is_archive ? 1 : 0,
        d.sub_links_json ?? null,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "vacancies", id);
    revalidatePath("/recruitment");
    revalidatePath("/recruitment/archive");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create vacancy" },
      { status: 500 }
    );
  }
}
