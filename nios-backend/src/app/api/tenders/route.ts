import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const tenderSchema = z.object({
  id: z.string().max(64).optional(),
  title: z.string().min(3),
  tender_no: z.string().max(120).default(""),
  category: z.string().min(2).max(120).default("Open Tender"),
  department: z.string().max(160).default("Tenders"),
  description: z.string().default(""),
  published_date: z.string().max(64).default(""),
  start_date: z.string().max(32).nullable().optional(),
  end_date: z.string().max(32).nullable().optional(),
  year: z.string().max(16).default("2026"),
  status: z.enum(["Active", "Shortlisted", "Closed", "Archived"]).default("Active"),
  href: z.string().max(512).default(""),
  is_new: z.boolean().default(true),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const year = searchParams.get("year");
    const q = searchParams.get("q");
    const limitParam = searchParams.get("limit");

    const where: string[] = [];
    const params: unknown[] = [];

    if (category && category !== "All") {
      where.push("category = ?");
      params.push(category);
    }
    if (status && status !== "All") {
      where.push("status = ?");
      params.push(status);
    }
    if (year && year !== "All") {
      where.push("year = ?");
      params.push(year);
    }
    if (q && q.trim()) {
      where.push("(title LIKE ? OR tender_no LIKE ? OR description LIKE ? OR category LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like, like, like);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const limitSql =
      limitParam && Number(limitParam) > 0
        ? `LIMIT ${Math.min(500, Math.max(1, Number(limitParam)))}`
        : "";

    const [items, categories, statuses, years] = await Promise.all([
      query<RowDataPacket[]>(
        `SELECT * FROM tenders ${whereClause} ORDER BY is_new DESC, year DESC, created_at DESC ${limitSql}`,
        params
      ),
      query<RowDataPacket[]>(
        `SELECT category, COUNT(*) AS cnt FROM tenders GROUP BY category ORDER BY cnt DESC`
      ),
      query<RowDataPacket[]>(
        `SELECT status, COUNT(*) AS cnt FROM tenders GROUP BY status ORDER BY cnt DESC`
      ),
      query<RowDataPacket[]>(
        `SELECT year, COUNT(*) AS cnt FROM tenders WHERE year <> '' GROUP BY year ORDER BY year DESC`
      ),
    ]);

    return NextResponse.json({ items, categories, statuses, years });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch tenders" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = tenderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `tnd-${Date.now()}`;
    const pubDate = d.published_date || d.start_date || d.year;

    await query<ResultSetHeader>(
      `INSERT INTO tenders (id, title, tender_no, category, department, description, published_date, start_date, end_date, year, status, href, is_new)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.title,
        d.tender_no,
        d.category,
        d.department,
        d.description,
        pubDate,
        d.start_date ?? null,
        d.end_date ?? null,
        d.year,
        d.status,
        d.href,
        d.is_new ? 1 : 0,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "tenders", id);
    revalidatePath("/tenders");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create tender" },
      { status: 500 }
    );
  }
}
