import type { RowDataPacket } from "mysql2";
import { pool, query } from "@/lib/db";

type ColumnRow = RowDataPacket & { COLUMN_NAME: string };
let schemaSetup: Promise<void> | undefined;

export function ensureWhatsNewSchema(): Promise<void> {
  schemaSetup ??= (async () => {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS whats_new_items (
        id VARCHAR(64) PRIMARY KEY,
        title VARCHAR(512) NOT NULL,
        category VARCHAR(120) NOT NULL DEFAULT 'Announcement',
        date_label VARCHAR(80) NOT NULL DEFAULT '',
        description TEXT NOT NULL,
        image_url VARCHAR(512) NOT NULL DEFAULT '',
        href VARCHAR(512) NOT NULL DEFAULT '',
        external TINYINT(1) NOT NULL DEFAULT 0,
        sort_order INT NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
    );

    const columns = await query<ColumnRow[]>(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'whats_new_items'`
    );
    const existing = new Set(columns.map((column) => column.COLUMN_NAME));
    if (!existing.has("category")) {
      await pool.query(
        `ALTER TABLE whats_new_items
         ADD COLUMN category VARCHAR(120) NOT NULL DEFAULT 'Announcement' AFTER title`
      );
    }
    if (!existing.has("description")) {
      await pool.query(
        `ALTER TABLE whats_new_items
         ADD COLUMN description TEXT NOT NULL DEFAULT '' AFTER date_label`
      );
    }
  })().catch((error) => {
    schemaSetup = undefined;
    throw error;
  });

  return schemaSetup;
}
