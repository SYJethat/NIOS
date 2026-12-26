import { NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const patchSchema = z.object({
  status: z.enum(["Pending", "Replied", "Closed"]).optional(),
  admin_reply: z.string().max(4000).optional(),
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
    if (parsed.data.status !== undefined) {
      fields.push("status = ?");
      values.push(parsed.data.status);
    }
    if (parsed.data.admin_reply !== undefined) {
      fields.push("admin_reply = ?");
      values.push(parsed.data.admin_reply);
    }
    if (!fields.length) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 });
    }
    values.push(Number(id));

    await query<ResultSetHeader>(
      `UPDATE learner_queries SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    await logAudit(auth.session.userId, "REPLY", "learner_queries", id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}
