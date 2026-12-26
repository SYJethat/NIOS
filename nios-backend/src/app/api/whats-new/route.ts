import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureWhatsNewSchema } from "@/lib/whats-new-schema";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const whatsNewSchema = z.object({
  id: z.string().max(64).optional(),
  title: z.string().min(3).max(512),
  category: z.string().min(1).max(120).default("Announcement"),
  date_label: z.string().max(80).default(""),
  description: z.string().default(""),
  image_url: z.string().max(512).default("/uploads/gallery/gallery-1.jpg"),
  href: z.string().max(512).default("/notifications"),
  external: z.boolean().default(false),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

export async function GET(req: Request) {
  try {
    await ensureWhatsNewSchema();
    const { searchParams } = new URL(req.url);
    const activeOnly = searchParams.get("active") === "1";
    const id = searchParams.get("id");
    const category = searchParams.get("category");
    const where: string[] = [];
    const values: string[] = [];
    if (activeOnly) where.push("is_active = 1");
    if (id) { where.push("id = ?"); values.push(id); }
    if (category) { where.push("category = ?"); values.push(category); }
    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const items = await query<RowDataPacket[]>(
      `SELECT * FROM whats_new_items ${whereSql} ORDER BY sort_order ASC, id DESC`, values
    );
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch What's New" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureWhatsNewSchema();
    const body = await req.json();
    const parsed = whatsNewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `wn-${Date.now()}`;
    await query<ResultSetHeader>(
      `INSERT INTO whats_new_items (id, title, category, date_label, description, image_url, href, external, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
      [
        id,
        d.title,
        d.category,
        d.date_label,
        d.description,
        d.image_url,
        d.href,
        d.external ? 1 : 0,
        d.sort_order,
        d.is_active ? 1 : 0,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "whats_new_items", id);
    revalidatePath("/");
    revalidatePath("/whats-new");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create item" },
      { status: 500 }
    );
  }
}
