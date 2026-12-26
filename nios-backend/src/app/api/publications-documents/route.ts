import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

const docSchema = z.object({
  id: z.string().min(1).max(80).optional(),
  section: z.string().min(1).max(120).default("Academic Material"),
  title: z.string().min(2),
  author_or_source: z.string().max(255).default("NIOS"),
  file_size: z.string().max(64).default("PDF"),
  year: z.string().max(16).default("2026"),
  language: z.string().max(80).default("English / Hindi"),
  pdf_url: z.string().min(1).max(512),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const section = searchParams.get("section");
    const where = section && section !== "All" ? "WHERE section = ?" : "";
    const params = section && section !== "All" ? [section] : [];

    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM publications_documents ${where} ORDER BY year DESC, title ASC`,
      params
    );
    return NextResponse.json({ items: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch documents" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = docSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const d = parsed.data;
    const id =
      d.id ||
      `pub-${d.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40)}-${Date.now().toString(36)}`;

    await query<ResultSetHeader>(
      `INSERT INTO publications_documents (id, section, title, author_or_source, file_size, year, language, pdf_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        d.section,
        d.title,
        d.author_or_source,
        d.file_size,
        d.year,
        d.language,
        d.pdf_url,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "publications_documents", id);
    revalidatePath("/study-materials");
    revalidatePath("/publications");
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create document" },
      { status: 500 }
    );
  }
}
