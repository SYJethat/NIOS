import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  slug: z.string().min(1).max(120).optional(),
  code: z.string().min(1).max(80).optional(),
  title: z.string().min(1).max(255).optional(),
  title_hi: z.string().max(255).optional(),
  level: z.string().min(1).max(160).optional(),
  description: z.string().min(1).optional(),
  highlights: z.array(z.string()).optional(),
  image_url: z.string().max(512).optional(),
  href: z.string().min(1).max(512).optional(),
  sort_order: z.number().int().optional(),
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
        if (key === "highlights") {
          fields.push("highlights_json = ?");
          values.push(JSON.stringify(val));
        } else {
          fields.push(`${key} = ?`);
          values.push(val);
        }
      }
    }

    if (fields.length === 0) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }

    values.push(id);
    await query<ResultSetHeader>(
      `UPDATE programmes SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "UPDATE", "programmes", id);
    revalidatePath("/programmes");
    revalidatePath("/academics/secondary");
    revalidatePath("/academics/senior-secondary");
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
    await query<ResultSetHeader>(`DELETE FROM programmes WHERE id = ?`, [id]);
    await logAudit(auth.session.userId, "DELETE", "programmes", id);
    revalidatePath("/programmes");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
