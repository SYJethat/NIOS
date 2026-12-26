import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const patchSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  designation: z.string().max(255).optional(),
  department: z.string().max(255).optional(),
  image: z.string().max(512).optional(),
  description: z.string().optional(),
  sourceUrl: z.string().max(512).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { slug } = await context.params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const d = parsed.data;

    const existing = await query<RowDataPacket[]>(
      `SELECT slug, name, designation, department, content_json FROM faculty_profiles WHERE slug = ? LIMIT 1`,
      [slug]
    );
    if (!existing.length) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }

    const row = existing[0];
    let contentObj: Record<string, unknown> = {};
    try {
      contentObj = JSON.parse(String(row.content_json || "{}"));
    } catch {}

    const nextName = d.name ?? String(row.name);
    const nextDesignation = d.designation ?? String(row.designation);
    const nextDept = d.department ?? String(row.department);

    contentObj.slug = slug;
    contentObj.name = nextName;
    contentObj.role = nextDesignation;
    contentObj.department = nextDept;
    if (d.image !== undefined) contentObj.image = d.image;
    if (d.sourceUrl !== undefined) contentObj.sourceUrl = d.sourceUrl;
    if (d.description !== undefined) {
      contentObj.paragraphs = d.description
        .split(/\n{2,}|\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);
    }

    await query<ResultSetHeader>(
      `UPDATE faculty_profiles SET name = ?, designation = ?, department = ?, content_json = ? WHERE slug = ?`,
      [nextName, nextDesignation, nextDept, JSON.stringify(contentObj), slug]
    );

    await logAudit(auth.session.userId, "UPDATE", "faculty_profiles", slug);
    revalidatePath("/contact/staff-list");
    revalidatePath("/about/staff-list");
    revalidatePath(`/about/staff-list/${slug}`);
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
  context: { params: Promise<{ slug: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { slug } = await context.params;
    await query<ResultSetHeader>(`DELETE FROM faculty_profiles WHERE slug = ?`, [slug]);
    await logAudit(auth.session.userId, "DELETE", "faculty_profiles", slug);
    revalidatePath("/contact/staff-list");
    revalidatePath("/about/staff-list");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
