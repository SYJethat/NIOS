import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { query } from "@/lib/db";

let ensured = false;

export async function ensureCourseMaterialsColumns() {
  if (ensured) return;
  try {
    const cols = await query<RowDataPacket[]>(`SHOW COLUMNS FROM course_materials`);
    const names = new Set(cols.map((c) => String(c.Field)));
    if (!names.has("is_active")) {
      await query<ResultSetHeader>(
        `ALTER TABLE course_materials ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1`
      );
    }
    ensured = true;
  } catch {
    // Let caller handle DB errors
  }
}
