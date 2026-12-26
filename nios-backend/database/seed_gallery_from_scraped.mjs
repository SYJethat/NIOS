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

function classifyImageCategory(text) {
  const t = text.toLowerCase();
  if (/yoga|sports|fit|marathon|run/.test(t)) return "Yoga & Sports";
  if (/mou|memorandum|visit|delegat|international|comosa/.test(t)) return "MoUs & Collaborations";
  if (/award|felicit|achiever|topper|unesco|prize|medal/.test(t)) return "Awards & Achievers";
  if (/akam|azadi|amrit|cultural|exhibition|painting|essay/.test(t)) return "AKAM & Cultural";
  if (/workshop|conference|seminar|symposium|training|orient|meeting|cbc/.test(t)) return "Conferences & Workshops";
  if (/republic|independence|foundation|diwas|swachh|gandhi|constitution|celebrat|event|photo_gallery/.test(t)) return "Events & Celebrations";
  return "Institutional & General";
}

async function main() {
  const sdb = new DatabaseSync(path.resolve(process.cwd(), "db", "nios_organized.db"), { readOnly: true });
  const mediaRows = sdb
    .prepare("SELECT id, url, source_page_url, media_type, filename, public_path FROM media_assets WHERE media_type = 'images'")
    .all();
  sdb.close();

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "nios_portal",
  });

  // Ensure default album exists for scraped photos
  await conn.query(
    `INSERT IGNORE INTO gallery_albums (id, slug, title, category, cover_image, description, sort_order)
     VALUES ('scraped-gallery-archive', 'scraped-gallery-archive', 'NIOS Complete Scraped Photo Archive', '2026', '/uploads/gallery/gallery-1.jpg', 'Complete categorized photo archive from NIOS portal.', 99)`
  );

  // Get existing image_urls to avoid duplicates
  const [existingRows] = await conn.query("SELECT image_url FROM gallery_photos");
  const existingUrls = new Set(existingRows.map((r) => r.image_url));

  const toInsert = [];
  for (const m of mediaRows) {
    const imgUrl = `/uploads/gallery/${m.filename}`;
    if (existingUrls.has(imgUrl)) continue;
    existingUrls.add(imgUrl);

    const cat = classifyImageCategory(`${m.url} ${m.source_page_url} ${m.filename}`);
    const title = m.filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 200);
    toInsert.push(["scraped-gallery-archive", title, cat, m.url || "", imgUrl, 0]);
  }

  for (let i = 0; i < toInsert.length; i += 500) {
    await conn.query(
      `INSERT INTO gallery_photos (album_id, title, category, caption, image_url, sort_order) VALUES ?`,
      [toInsert.slice(i, i + 500)]
    );
  }

  const [[{ total }]] = await conn.query("SELECT COUNT(*) AS total FROM gallery_photos");
  console.log(`Inserted ${toInsert.length} new photos. Total gallery_photos in MySQL:`, total);
  await conn.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
