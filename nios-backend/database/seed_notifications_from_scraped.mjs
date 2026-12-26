import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import mysql from "mysql2/promise";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    if (!(k in process.env)) process.env[k] = v;
  }
}

function mapCategory(sc) {
  if (sc === "circulars") return "Circular";
  if (sc === "tenders") return "Tender";
  if (sc === "recruitment") return "Recruitment";
  return "Notification";
}

function extractYear(url, title) {
  const m = `${url} ${title}`.match(/20(1[5-9]|2[0-6])/);
  return m ? m[0] : "2026";
}

async function main() {
  const sqlitePath = path.resolve(process.cwd(), "db", "nios_organized.db");
  const sdb = new DatabaseSync(sqlitePath, { readOnly: true });
  const records = sdb
    .prepare(
      "SELECT id, url, scraper_category, subcategory, title, original_filename, organized_path FROM documents WHERE scraper_category IN ('notifications', 'circulars', 'recruitment', 'tenders')"
    )
    .all();
  sdb.close();

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "nios_portal",
  });

  const rows = records.map((r) => {
    const cat = mapCategory(r.scraper_category);
    const yr = extractYear(r.url || "", r.title || "");
    const fn = r.original_filename || path.basename(r.organized_path || r.url || "");
    const folder =
      cat === "Tender"
        ? "tenders"
        : cat === "Circular"
        ? "circulars"
        : cat === "Recruitment"
        ? "recruitment"
        : "notifications";
    const href = fn ? `/uploads/${folder}/${fn}` : r.url;
    return [
      r.id,
      (r.title || r.original_filename || "Official Document").slice(0, 500),
      cat,
      yr,
      null,
      null,
      yr,
      r.subcategory || "Administration",
      href,
      yr === "2026" ? 1 : 0,
      0,
    ];
  });

  const sql = `INSERT IGNORE INTO notifications
    (id, title, category, published_date, start_date, end_date, year, department, href, is_new, is_archived)
    VALUES ?`;

  for (let i = 0; i < rows.length; i += 500) {
    await conn.query(sql, [rows.slice(i, i + 500)]);
  }

  const [[{ total }]] = await conn.query("SELECT COUNT(*) AS total FROM notifications");
  console.log("Total notifications in MySQL nios_portal:", total);
  await conn.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
