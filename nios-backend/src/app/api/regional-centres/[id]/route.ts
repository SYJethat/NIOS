import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  city: z.string().max(120).optional(),
  state: z.string().max(160).optional(),
  zone: z.string().max(64).optional(),
  director_name: z.string().max(255).optional(),
  designation: z.string().max(255).optional(),
  address: z.string().optional(),
  phone: z.string().max(160).optional(),
  fax: z.string().max(80).optional(),
  email: z.string().max(255).optional(),
  portal_url: z.string().max(512).optional(),
  jurisdiction: z.string().optional(),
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
    values.push(id);

    await query<ResultSetHeader>(
      `UPDATE regional_centres SET ${fields.join(", ")} WHERE code = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "regional_centres", id);
    revalidatePath("/regional-centres");
    revalidatePath("/contact/regional-centres");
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
    await query<ResultSetHeader>(`DELETE FROM regional_centres WHERE code = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "regional_centres", id);
    revalidatePath("/regional-centres");
    revalidatePath("/contact/regional-centres");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
