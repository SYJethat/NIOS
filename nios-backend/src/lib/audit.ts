import { query } from "@/lib/db";
import type { ResultSetHeader } from "mysql2";

export async function logAudit(
  userId: number | null,
  action: "CREATE" | "UPDATE" | "DELETE" | "REPLY" | "UPLOAD",
  tableName: string,
  recordId: string
): Promise<void> {
  try {
    await query<ResultSetHeader>(
      `INSERT INTO audit_logs (user_id, action, table_name, record_id) VALUES (?, ?, ?, ?)`,
      [userId, action, tableName, recordId]
    );
  } catch {
    // Non-blocking audit log
  }
}
