import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const DB_PATH = path.join(process.cwd(), "db", "nios_organized.db");

let dbInstance: DatabaseSync | null = null;

export function getSqliteDb(): DatabaseSync {
  if (!dbInstance) {
    dbInstance = new DatabaseSync(DB_PATH, { readOnly: true });
  }
  return dbInstance;
}
