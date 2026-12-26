import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const heroSlideSchema = z.object({
  id: z.string().min(1).max(64).optional(),
  badge: z.string().min(1).max(160),
  title: z.string().min(1).max(512),
  title_hi: z.string().max(512).default(""),
  subtitle: z.string().default(""),
  image_url: z.string().min(1).max(512),
  image_alt: z.string().max(255).default(""),
  primary_cta_label: z.string().min(1).max(120),
  primary_cta_href: z.string().min(1).max(512),
  secondary_cta_label: z.string().max(120).default(""),
  secondary_cta_href: z.string().max(512).default(""),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

export async function GET() {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM hero_slides ORDER BY sort_order ASC, created_at DESC`
    );
    return NextResponse.json({ items: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch slides" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = heroSlideSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `slide-${Date.now()}`;

    await query<ResultSetHeader>(
      `INSERT INTO hero_slides
        (id, badge, title, title_hi, subtitle, image_url, image_alt, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.badge,
        d.title,
        d.title_hi,
        d.subtitle,
        d.image_url,
        d.image_alt || d.title,
        d.primary_cta_label,
        d.primary_cta_href,
        d.secondary_cta_label,
        d.secondary_cta_href,
        d.sort_order,
        d.is_active ? 1 : 0,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "hero_slides", id);
    revalidatePath("/");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create slide" },
      { status: 500 }
    );
  }
}
