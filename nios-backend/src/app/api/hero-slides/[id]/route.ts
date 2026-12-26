import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  badge: z.string().min(1).max(160).optional(),
  title: z.string().min(1).max(512).optional(),
  title_hi: z.string().max(512).optional(),
  subtitle: z.string().optional(),
  image_url: z.string().min(1).max(512).optional(),
  image_alt: z.string().max(255).optional(),
  primary_cta_label: z.string().min(1).max(120).optional(),
  primary_cta_href: z.string().min(1).max(512).optional(),
  secondary_cta_label: z.string().max(120).optional(),
  secondary_cta_href: z.string().max(512).optional(),
  sort_order: z.number().int().optional(),
  is_active: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const fields: string[] = [];
    const values: unknown[] = [];

    for (const [key, val] of Object.entries(parsed.data)) {
      if (val !== undefined) {
        fields.push(`${key} = ?`);
        values.push(key === "is_active" ? (val ? 1 : 0) : val);
      }
    }

    if (fields.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    values.push(id);
    await query<ResultSetHeader>(
      `UPDATE hero_slides SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "hero_slides", id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    await query<ResultSetHeader>(`DELETE FROM hero_slides WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "hero_slides", id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
