import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureWhatsNewSchema } from "@/lib/whats-new-schema";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  title: z.string().min(1).max(512).optional(),
  category: z.string().min(1).max(120).optional(),
  date_label: z.string().max(80).optional(),
  description: z.string().optional(),
  image_url: z.string().max(512).optional(),
  href: z.string().max(512).optional(),
  external: z.boolean().optional(),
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
    await ensureWhatsNewSchema();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const fields: string[] = [];
    const values: unknown[] = [];
    for (const [k, v] of Object.entries(parsed.data)) {
      if (v !== undefined) {
        fields.push(`${k} = ?`);
        values.push(k === "external" || k === "is_active" ? (v ? 1 : 0) : v);
      }
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(id);

    await query<ResultSetHeader>(
      `UPDATE whats_new_items SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "whats_new_items", id);
    revalidatePath("/");
    revalidatePath("/whats-new");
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
    await ensureWhatsNewSchema();
    const { id } = await context.params;
    await query<ResultSetHeader>(`DELETE FROM whats_new_items WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "whats_new_items", id);
    revalidatePath("/");
    revalidatePath("/whats-new");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
