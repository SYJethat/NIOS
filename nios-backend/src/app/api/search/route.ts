import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") || "").trim();
    if (!q) {
      return NextResponse.json({ results: [] });
    }

    const like = `%${q}%`;
    const [notifications, vacancies, tmas, courses, centres, pages] =
      await Promise.all([
        query<RowDataPacket[]>(
          `SELECT id, title, category, published_date AS meta, href, 'Notification' AS result_type FROM notifications WHERE title LIKE ? OR department LIKE ? LIMIT 10`,
          [like, like]
        ),
        query<RowDataPacket[]>(
          `SELECT id, title, category, year AS meta, href, 'Vacancy' AS result_type FROM vacancies WHERE title LIKE ? OR category LIKE ? LIMIT 8`,
          [like, like]
        ),
        query<RowDataPacket[]>(
          `SELECT id, CONCAT(subject, ' (', code, ')') AS title, level AS category, session_year AS meta, pdf_url AS href, 'TMA' AS result_type FROM tma_subjects WHERE subject LIKE ? OR code LIKE ? LIMIT 8`,
          [like, like]
        ),
        query<RowDataPacket[]>(
          `SELECT id, subject_name AS title, level AS category, medium AS meta, CONCAT('/study-materials/', id) AS href, 'Study Material' AS result_type FROM course_materials WHERE subject_name LIKE ? OR level LIKE ? LIMIT 8`,
          [like, like]
        ),
        query<RowDataPacket[]>(
          `SELECT code AS id, CONCAT('Regional Centre ', city, ' (', state, ')') AS title, zone AS category, code AS meta, '/regional-centres' AS href, 'Regional Centre' AS result_type FROM regional_centres WHERE city LIKE ? OR state LIKE ? OR code LIKE ? LIMIT 8`,
          [like, like, like]
        ),
        query<RowDataPacket[]>(
          `SELECT slug AS id, title, 'About NIOS' AS category, '' AS meta, CONCAT('/about/', slug) AS href, 'Page' AS result_type FROM about_pages WHERE title LIKE ? LIMIT 6`,
          [like]
        ),
      ]);

    return NextResponse.json({
      query: q,
      results: [
        ...notifications,
        ...vacancies,
        ...tmas,
        ...courses,
        ...centres,
        ...pages,
      ],
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Search failed" },
      { status: 500 }
    );
  }
}
