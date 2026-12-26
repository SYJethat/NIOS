import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const createFacultySchema = z.object({
  slug: z.string().min(1).max(120).optional(),
  name: z.string().min(1).max(255),
  designation: z.string().max(255).default(""),
  department: z.string().max(255).default("Academic Department"),
  image: z.string().max(512).default(""),
  description: z.string().default(""),
  sourceUrl: z.string().max(512).default(""),
});

export async function GET() {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT slug, name, designation, department, content_json FROM faculty_profiles ORDER BY name ASC`
    );
    const items = rows.map((r) => {
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(String(r.content_json || "{}"));
      } catch {}
      const paragraphs = Array.isArray(parsed.paragraphs)
        ? (parsed.paragraphs as string[])
        : [];
      return {
        slug: r.slug,
        name: r.name,
        designation: r.designation,
        department: r.department,
        image: String(parsed.image || parsed.photo || ""),
        sourceUrl: String(parsed.sourceUrl || ""),
        description: paragraphs.join("\n\n"),
        headings: Array.isArray(parsed.headings) ? parsed.headings : [],
        paragraphs,
      };
    });
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch faculty" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createFacultySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }
    const d = parsed.data;
    const slug = (
      d.slug ||
      d.name
        .toLowerCase()
        .replace(/^(dr\.|ms\.|sh\.|smt\.|prof\.?)\s*/i, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    ).slice(0, 110);

    const paragraphs = d.description
      .split(/\n{2,}|\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const contentJson = JSON.stringify({
      slug,
      image: d.image,
      name: d.name,
      role: d.designation,
      department: d.department,
      sourceUrl: d.sourceUrl,
      headings: ["Brief Profile", `${d.name}`, `Designation : ${d.designation}`, `Department : ${d.department}`],
      paragraphs,
      lists: [],
      tables: [],
    });

    await query<ResultSetHeader>(
      `INSERT INTO faculty_profiles (slug, name, designation, department, content_json)
       VALUES (?, ?, ?, ?, ?)`,
      [slug, d.name, d.designation, d.department, contentJson]
    );

    await logAudit(auth.session.userId, "CREATE", "faculty_profiles", slug);
    revalidatePath("/contact/staff-list");
    revalidatePath("/about/staff-list");
    return NextResponse.json({ slug }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create faculty" },
      { status: 500 }
    );
  }
}
