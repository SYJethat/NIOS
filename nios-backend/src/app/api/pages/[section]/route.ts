import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

export async function GET(
  req: Request,
  context: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await context.params;
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (section === "about") {
      const rows = slug
        ? await query<RowDataPacket[]>(`SELECT * FROM about_pages WHERE slug = ?`, [slug])
        : await query<RowDataPacket[]>(`SELECT slug, title, subtitle, updated_at FROM about_pages ORDER BY title ASC`);
      return NextResponse.json({ items: rows });
    }
    if (section === "academics") {
      const rows = slug
        ? await query<RowDataPacket[]>(`SELECT * FROM academic_pages WHERE slug = ?`, [slug])
        : await query<RowDataPacket[]>(`SELECT slug, title, subtitle, updated_at FROM academic_pages ORDER BY title ASC`);
      return NextResponse.json({ items: rows });
    }
    if (section === "rti") {
      const rows = slug
        ? await query<RowDataPacket[]>(`SELECT * FROM rti_disclosures WHERE section_code = ?`, [slug])
        : await query<RowDataPacket[]>(`SELECT section_code, title, category, doc_url, updated_at FROM rti_disclosures ORDER BY section_code ASC`);
      return NextResponse.json({ items: rows });
    }
    if (section === "awards") {
      const rows = await query<RowDataPacket[]>(`SELECT * FROM awards ORDER BY sort_order ASC`);
      return NextResponse.json({ items: rows });
    }
    if (section === "success-stories") {
      const rows = await query<RowDataPacket[]>(`SELECT * FROM success_stories ORDER BY sort_order ASC`);
      return NextResponse.json({ items: rows });
    }
    if (section === "articles-papers" || section === "publications") {
      const rows = await query<RowDataPacket[]>(`SELECT * FROM publications_documents ORDER BY year DESC`);
      return NextResponse.json({ items: rows });
    }

    const rows = slug
      ? await query<RowDataPacket[]>(`SELECT * FROM cms_pages WHERE section = ? AND slug = ?`, [section, slug])
      : await query<RowDataPacket[]>(`SELECT * FROM cms_pages WHERE section = ?`, [section]);
    return NextResponse.json({ items: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load section" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ section: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { section } = await context.params;
    const body = (await req.json()) as {
      slug: string;
      title: string;
      subtitle?: string;
      content_json: string;
    };

    if (section === "about") {
      await query<ResultSetHeader>(
        `INSERT INTO about_pages (slug, title, subtitle, content_json)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), content_json=VALUES(content_json)`,
        [body.slug, body.title, body.subtitle ?? "", body.content_json]
      );
      revalidatePath(`/about/${body.slug}`);
    } else if (section === "academics") {
      await query<ResultSetHeader>(
        `INSERT INTO academic_pages (slug, title, subtitle, content_json)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), content_json=VALUES(content_json)`,
        [body.slug, body.title, body.subtitle ?? "", body.content_json]
      );
      revalidatePath(`/academics/${body.slug}`);
    } else {
      const id = `${section}-${body.slug}`;
      await query<ResultSetHeader>(
        `INSERT INTO cms_pages (id, section, slug, title, subtitle, content_json)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), content_json=VALUES(content_json)`,
        [id, section, body.slug, body.title, body.subtitle ?? "", body.content_json]
      );
    }

    await logAudit(auth.session.userId, "UPDATE", `pages_${section}`, body.slug);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save page" },
      { status: 500 }
    );
  }
}
