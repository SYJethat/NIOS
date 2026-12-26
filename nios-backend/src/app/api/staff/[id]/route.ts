import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  sno: z.string().max(32).optional(),
  name: z.string().max(255).optional(),
  designation: z.string().max(255).optional(),
  department: z.string().max(255).optional(),
  category: z.string().max(120).optional(),
  email: z.string().max(160).optional(),
  phone: z.string().max(80).optional(),
  photo_url: z.string().max(512).optional(),
  mime_type: z.string().max(120).optional(),
  folder: z.string().max(255).optional(),
  staff_type: z
    .enum(["regular", "academic_brief", "hq_officer", "ask_teacher"])
    .optional(),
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
    for (const [k, v] of Object.entries(parsed.data)) {
      if (v !== undefined) {
        fields.push(`${k} = ?`);
        values.push(v);
      }
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(Number(id));
    await query<ResultSetHeader>(
      `UPDATE staff_directory SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    await logAudit(auth.session.userId, "UPDATE", "staff_directory", id);
    revalidatePath("/about/staff-list");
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
    await query<ResultSetHeader>(`DELETE FROM staff_directory WHERE id = ?`, [Number(id)]);
    await logAudit(auth.session.userId, "DELETE", "staff_directory", id);
    revalidatePath("/about/staff-list");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
