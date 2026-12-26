import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureCourseMaterialsColumns } from "@/lib/course-materials-db";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  level: z.string().max(80).optional(),
  subject_code: z.string().max(32).optional(),
  subject_name: z.string().max(255).optional(),
  medium: z.string().max(120).optional(),
  pdf_url: z.string().max(512).optional(),
  video_url: z.string().max(512).optional(),
  sign_lang_url: z.string().max(512).optional(),
  is_active: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await ensureCourseMaterialsColumns();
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
        values.push(k === "is_active" ? (v ? 1 : 0) : v);
      }
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(id);

    await query<ResultSetHeader>(
      `UPDATE course_materials SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "course_materials", id);
    revalidatePath("/study-materials");
    revalidatePath("/learners/study-materials");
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
    await query<ResultSetHeader>(`DELETE FROM course_materials WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "course_materials", id);
    revalidatePath("/study-materials");
    revalidatePath("/learners/study-materials");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
