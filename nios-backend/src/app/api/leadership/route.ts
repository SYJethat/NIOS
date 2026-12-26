import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const leadershipSchema = z.object({
  id: z.string().min(1).max(64).optional(),
  role: z.string().min(1).max(200),
  name: z.string().min(1).max(200),
  image_url: z.string().min(1).max(512),
  href: z.string().min(1).max(512),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

export async function GET() {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM leadership_dignitaries ORDER BY sort_order ASC, created_at DESC`
    );
    return NextResponse.json({ items: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch leadership" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = leadershipSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const id = d.id || `dignitary-${Date.now()}`;

    await query<ResultSetHeader>(
      `INSERT INTO leadership_dignitaries (id, role, name, image_url, href, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, d.role, d.name, d.image_url, d.href, d.sort_order, d.is_active ? 1 : 0]
    );

    await logAudit(auth.session.userId, "CREATE", "leadership_dignitaries", id);
    revalidatePath("/");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create dignitary" },
      { status: 500 }
    );
  }
}
