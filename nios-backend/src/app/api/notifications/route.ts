import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const notificationSchema = z.object({
  id: z.string().max(64).optional(),
  title: z.string().min(3),
  category: z.enum([
    "Notification",
    "Circular",
    "Recruitment",
    "Tender",
    "Admission",
    "Examination",
    "TMA",
    "Fake Website",
  ]),
  published_date: z.string().max(64).default("2026"),
  start_date: z.string().max(32).nullable().optional(),
  end_date: z.string().max(32).nullable().optional(),
  year: z.string().max(16).default("2026"),
  department: z.string().max(160).default("Administration"),
  href: z.string().min(1).max(512),
  is_new: z.boolean().default(true),
  is_archived: z.boolean().default(false),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const q = searchParams.get("q");
    const archived = searchParams.get("archived");
    const latestOnly = searchParams.get("latest") === "1";
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 50)));
    const offset = (page - 1) * limit;

    const where: string[] = [];
    const params: unknown[] = [];

    if (category && category !== "All") {
      where.push("category = ?");
      params.push(category);
    }
    if (archived === "1" || archived === "true") {
      where.push("is_archived = 1");
    } else if (archived === "0" || archived === "false") {
      where.push("is_archived = 0");
    }
    if (q && q.trim()) {
      where.push("(title LIKE ? OR department LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const countRows = await query<RowDataPacket[]>(
      `SELECT COUNT(*) AS total FROM notifications ${whereClause}`,
      params
    );
    const total = Number(countRows[0]?.total ?? 0);

    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM notifications ${whereClause} ORDER BY ${latestOnly ? "created_at DESC" : "is_new DESC, created_at DESC"} LIMIT ${limit} OFFSET ${offset}`,
      params
    );

    return NextResponse.json({
      items: rows,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = notificationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `notif-${Date.now()}`;

    await query<ResultSetHeader>(
      `INSERT INTO notifications (id, title, category, published_date, start_date, end_date, year, department, href, is_new, is_archived)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.title,
        d.category,
        d.published_date,
        d.start_date || null,
        d.end_date || null,
        d.year,
        d.department,
        d.href,
        d.is_new ? 1 : 0,
        d.is_archived ? 1 : 0,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "notifications", id);
    revalidatePath("/");
    revalidatePath("/notifications");
    revalidatePath("/circulars");
    revalidatePath("/tenders");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create notification" },
      { status: 500 }
    );
  }
}
