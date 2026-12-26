import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const programmeSchema = z.object({
  id: z.string().min(1).max(64).optional(),
  slug: z.string().min(1).max(120),
  code: z.string().min(1).max(80),
  title: z.string().min(1).max(255),
  title_hi: z.string().max(255).default(""),
  level: z.string().min(1).max(160),
  description: z.string().min(1),
  highlights: z.array(z.string()).default([]),
  image_url: z.string().max(512).default("/images/programmes/secondary.jpg"),
  href: z.string().min(1).max(512),
  sort_order: z.number().int().default(0),
});

export async function GET() {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT id, slug, code, title, title_hi, level, description, highlights_json, image_url, href, sort_order FROM programmes ORDER BY sort_order ASC, title ASC`
    );
    const items = rows.map((row) => {
      let highlights: string[] = [];
      try {
        const parsed = JSON.parse(String(row.highlights_json || "[]"));
        if (Array.isArray(parsed)) highlights = parsed.map(String);
      } catch {
        highlights = [];
      }
      return {
        id: String(row.id),
        slug: String(row.slug),
        code: String(row.code || ""),
        title: String(row.title || ""),
        titleHi: String(row.title_hi || ""),
        level: String(row.level || ""),
        description: String(row.description || ""),
        highlights,
        image: String(row.image_url || ""),
        href: String(row.href || ""),
        sort_order: Number(row.sort_order ?? 0),
      };
    });
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load programmes" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = programmeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || d.slug;

    await query<ResultSetHeader>(
      `INSERT INTO programmes (id, slug, code, title, title_hi, level, description, highlights_json, image_url, href, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.slug,
        d.code,
        d.title,
        d.title_hi,
        d.level,
        d.description,
        JSON.stringify(d.highlights),
        d.image_url,
        d.href,
        d.sort_order,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "programmes", id);
    revalidatePath("/programmes");
    revalidatePath("/academics/secondary");
    revalidatePath("/academics/senior-secondary");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create programme" },
      { status: 500 }
    );
  }
}
