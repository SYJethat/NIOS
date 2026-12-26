import mysql from "mysql2/promise";

declare global {
  var __niosMysqlPool: mysql.Pool | undefined;
}

function createPool(): mysql.Pool {
  return mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME || "nios_portal",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  });
}

export const pool: mysql.Pool =
  globalThis.__niosMysqlPool ?? (globalThis.__niosMysqlPool = createPool());

export async function query<T extends mysql.RowDataPacket[] | mysql.ResultSetHeader>(
  sql: string,
  params: unknown[] = []
): Promise<T> {
  const [rows] = await pool.execute<T>(sql, params as never);
  return rows;
}

export async function queryOne<T extends mysql.RowDataPacket>(
  sql: string,
  params: unknown[] = []
): Promise<T | null> {
  const [rows] = await pool.execute<T[]>(sql, params as never);
  return rows[0] ?? null;
}

export async function checkDbHealth(): Promise<{ ok: boolean; error?: string }> {
  try {
    await pool.query("SELECT 1");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown database error",
    };
  }
}
