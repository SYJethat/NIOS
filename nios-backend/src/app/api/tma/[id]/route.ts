import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  level: z.enum(["Secondary", "Sr. Secondary"]).optional(),
  code: z.string().min(1).max(32).optional(),
  subject: z.string().min(1).max(255).optional(),
  pdf_url: z.string().min(1).max(512).optional(),
  session_year: z.string().max(32).optional(),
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
      `UPDATE tma_subjects SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "tma_subjects", id);
    revalidatePath("/learners/tma");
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
    await query<ResultSetHeader>(`DELETE FROM tma_subjects WHERE id = ?`, [Number(id)]);
    await logAudit(auth.session.userId, "DELETE", "tma_subjects", id);
    revalidatePath("/learners/tma");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
