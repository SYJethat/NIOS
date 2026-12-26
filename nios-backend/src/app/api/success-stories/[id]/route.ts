import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ResultSetHeader } from "mysql2";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { ensureSuccessStoriesTable } from "@/lib/success-stories-db";

const patchSchema = z.object({
  name: z.string().min(2).max(200).optional(),
  enrollment_no: z.string().max(160).nullable().optional(),
  tag: z.string().min(1).max(255).optional(),
  category: z
    .enum(["Academic", "Vocational", "Arts & Sports", "Inspiration"])
    .optional(),
  image_url: z.string().max(512).nullable().optional(),
  paragraphs: z.array(z.string().min(1)).min(1).optional(),
  report_url: z.string().max(512).nullable().optional(),
  report_label: z.string().max(255).nullable().optional(),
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
    await ensureSuccessStoriesTable();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const columnMap: Record<string, string> = {
      name: "learner_name",
      enrollment_no: "enrolment_no",
      tag: "achievement",
      category: "category",
      image_url: "photo_url",
      paragraphs: "story_text",
      report_url: "report_pdf_url",
      report_label: "report_label",
      sort_order: "sort_order",
      is_active: "is_active",
    };

    const fields: string[] = [];
    const values: unknown[] = [];

    for (const [key, val] of Object.entries(parsed.data)) {
      if (val !== undefined && columnMap[key]) {
        fields.push(`${columnMap[key]} = ?`);
        if (key === "is_active") {
          values.push(val ? 1 : 0);
        } else if (key === "paragraphs") {
          values.push(JSON.stringify(val));
        } else {
          values.push(val);
        }
      }
    }

    if (fields.length === 0) {
      return NextResponse.json(
        { error: "No fields to update" },
        { status: 400 }
      );
    }

    values.push(id);
    await query<ResultSetHeader>(
      `UPDATE success_stories SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "success_stories", id);
    revalidatePath("/success-stories");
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
    await ensureSuccessStoriesTable();
    const { id } = await context.params;
    await query<ResultSetHeader>(`DELETE FROM success_stories WHERE id = ?`, [
      id,
    ]);
    await logAudit(auth.session.userId, "DELETE", "success_stories", id);
    revalidatePath("/success-stories");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
