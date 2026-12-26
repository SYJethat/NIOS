import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  kind: z.enum(["vacancy", "matrix"]).optional(),
  title: z.string().min(1).optional(),
  category: z.string().max(120).optional(),
  href: z.string().max(512).optional(),
  description: z.string().optional(),
  doc_type: z.enum(["Portal", "PDF"]).optional(),
  is_new: z.boolean().optional(),
  year: z.string().max(16).optional(),
  is_archive: z.boolean().optional(),
  sub_links_json: z.string().nullable().optional(),
  group_key: z.string().max(80).optional(),
  subtitle: z.string().max(255).optional(),
  sno: z.string().max(32).optional(),
  post_name: z.string().max(255).optional(),
  pay_level: z.string().max(160).optional(),
  num_posts: z.string().max(80).optional(),
  post_group: z.string().max(64).optional(),
  reservation_category: z.string().max(64).optional(),
  department: z.string().max(160).optional(),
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

    const { kind, ...rest } = parsed.data;
    if (kind === "matrix") {
      const mFields: string[] = [];
      const mValues: unknown[] = [];
      for (const k of [
        "group_key",
        "title",
        "subtitle",
        "sno",
        "post_name",
        "pay_level",
        "num_posts",
        "post_group",
        "reservation_category",
        "department",
      ] as const) {
        if (rest[k] !== undefined) {
          mFields.push(`${k} = ?`);
          mValues.push(rest[k]);
        }
      }
      if (!mFields.length) {
        return NextResponse.json({ error: "No fields provided" }, { status: 400 });
      }
      mValues.push(Number(id));
      await query<ResultSetHeader>(
        `UPDATE vacancy_post_matrices SET ${mFields.join(", ")} WHERE id = ?`,
        mValues
      );
      await logAudit(auth.session.userId, "UPDATE", "vacancy_post_matrices", id);
      revalidatePath("/recruitment");
      return NextResponse.json({ ok: true });
    }

    const fields: string[] = [];
    const values: unknown[] = [];
    for (const [k, v] of Object.entries(rest)) {
      if (v !== undefined) {
        fields.push(`${k} = ?`);
        values.push(k === "is_new" || k === "is_archive" ? (v ? 1 : 0) : v);
      }
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(id);

    await query<ResultSetHeader>(
      `UPDATE vacancies SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "vacancies", id);
    revalidatePath("/recruitment");
    revalidatePath("/recruitment/archive");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get("kind");
    if (kind === "matrix") {
      await query<ResultSetHeader>(`DELETE FROM vacancy_post_matrices WHERE id = ?`, [Number(id)]);
      await logAudit(auth.session.userId, "DELETE", "vacancy_post_matrices", id);
      revalidatePath("/recruitment");
      return NextResponse.json({ ok: true });
    }
    await query<ResultSetHeader>(`DELETE FROM vacancies WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "vacancies", id);
    revalidatePath("/recruitment");
    revalidatePath("/recruitment/archive");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
