import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ResultSetHeader } from "mysql2";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

const patchSchema = z.object({
  section: z.string().min(1).max(120).optional(),
  title: z.string().min(2).optional(),
  author_or_source: z.string().max(255).optional(),
  file_size: z.string().max(64).optional(),
  year: z.string().max(16).optional(),
  language: z.string().max(80).optional(),
  pdf_url: z.string().min(1).max(512).optional(),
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
      `UPDATE publications_documents SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "publications_documents", id);
    revalidatePath("/study-materials");
    revalidatePath("/publications");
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
    await query<ResultSetHeader>(
      `DELETE FROM publications_documents WHERE id = ?`,
      [id]
    );
    await logAudit(auth.session.userId, "DELETE", "publications_documents", id);
    revalidatePath("/study-materials");
    revalidatePath("/publications");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
