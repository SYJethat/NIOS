import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const staffSchema = z.object({
  sno: z.string().max(32).default(""),
  name: z.string().min(1).max(255),
  designation: z.string().max(255).default(""),
  department: z.string().max(255).default(""),
  category: z.string().max(120).default("Administration & HQ"),
  email: z.string().max(160).default(""),
  phone: z.string().max(80).default(""),
  photo_url: z.string().max(512).default(""),
  mime_type: z.string().max(120).default(""),
  folder: z.string().max(255).default(""),
  staff_type: z
    .enum(["regular", "academic_brief", "hq_officer", "ask_teacher"])
    .default("regular"),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "regular";
    const department = searchParams.get("department");
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    const where: string[] = [];
    const params: unknown[] = [];

    if (type !== "all") {
      where.push("staff_type = ?");
      params.push(type);
    }
    if (category && category !== "All") {
      where.push("category = ?");
      params.push(category);
    }
    if (department && department !== "All") {
      where.push("department = ?");
      params.push(department);
    }
    if (q && q.trim()) {
      where.push("(name LIKE ? OR designation LIKE ? OR department LIKE ? OR category LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like, like, like);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const includeFaculty = searchParams.get("include") === "faculty";
    const [items, categories, departments, facultyRows] = await Promise.all([
      query<RowDataPacket[]>(`SELECT * FROM staff_directory ${whereSql} ORDER BY id ASC`, params),
      query<RowDataPacket[]>(`SELECT category, COUNT(*) AS cnt FROM staff_directory GROUP BY category ORDER BY cnt DESC`),
      query<RowDataPacket[]>(`SELECT department, COUNT(*) AS cnt FROM staff_directory WHERE department <> '' GROUP BY department ORDER BY cnt DESC`),
      includeFaculty
        ? query<RowDataPacket[]>(`SELECT slug, name, designation, department, content_json FROM faculty_profiles ORDER BY name ASC`)
        : Promise.resolve([]),
    ]);
    const faculty = facultyRows.map((r) => {
      let image = "";
      try {
        const parsed = JSON.parse(String(r.content_json || "{}"));
        image = parsed.image || parsed.photo || "";
      } catch {}
      return {
        slug: r.slug,
        name: r.name,
        role: r.designation,
        department: r.department,
        image,
      };
    });
    return NextResponse.json({ items, categories, departments, ...(includeFaculty ? { faculty } : {}) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch staff" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = staffSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }
    const d = parsed.data;
    const res = await query<ResultSetHeader>(
      `INSERT INTO staff_directory (sno, name, designation, department, category, email, phone, photo_url, mime_type, folder, staff_type)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.sno,
        d.name,
        d.designation,
        d.department,
        d.category,
        d.email,
        d.phone,
        d.photo_url,
        d.mime_type,
        d.folder,
        d.staff_type,
      ]
    );
    await logAudit(auth.session.userId, "CREATE", "staff_directory", String(res.insertId));
    revalidatePath("/about/staff-list");
    revalidatePath("/contact/staff-list");
    return NextResponse.json({ id: res.insertId }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create staff" },
      { status: 500 }
    );
  }
}
