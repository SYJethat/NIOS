import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  title: z.string().min(3).optional(),
  category: z
    .enum([
      "Notification",
      "Circular",
      "Recruitment",
      "Tender",
      "Admission",
      "Examination",
      "TMA",
      "Fake Website",
    ])
    .optional(),
  published_date: z.string().max(64).optional(),
  start_date: z.string().max(32).nullable().optional(),
  end_date: z.string().max(32).nullable().optional(),
  year: z.string().max(16).optional(),
  department: z.string().max(160).optional(),
  href: z.string().min(1).max(512).optional(),
  is_new: z.boolean().optional(),
  is_archived: z.boolean().optional(),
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
        if (k === "is_new" || k === "is_archived") {
          values.push(v ? 1 : 0);
        } else if ((k === "start_date" || k === "end_date") && v === "") {
          values.push(null);
        } else {
          values.push(v);
        }
      }
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(id);

    await query<ResultSetHeader>(
      `UPDATE notifications SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "notifications", id);
    revalidatePath("/");
    revalidatePath("/notifications");
    revalidatePath("/circulars");
    revalidatePath("/tenders");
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
    await query<ResultSetHeader>(`DELETE FROM notifications WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "notifications", id);
    revalidatePath("/");
    revalidatePath("/notifications");
    revalidatePath("/circulars");
    revalidatePath("/tenders");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
