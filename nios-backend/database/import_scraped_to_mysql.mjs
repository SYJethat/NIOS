import path from "node:path";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import mysql from "mysql2/promise";

// Load .env.local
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

const SQLITE_PATH = path.resolve(process.cwd(), "db", "nios_organized.db");

async function batchInsert(conn, sql, rows, batchSize = 500) {
  for (let i = 0; i < rows.length; i += batchSize) {
    const chunk = rows.slice(i, i + batchSize);
    await conn.query(sql, [chunk]);
  }
}

async function main() {
  const sdb = new DatabaseSync(SQLITE_PATH, { readOnly: true });
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "nios_portal",
    multipleStatements: true,
  });

  console.log("Creating scraped_* tables in MySQL nios_portal...");
  await conn.query(`
    CREATE TABLE IF NOT EXISTS scraped_categories (
      id VARCHAR(100) PRIMARY KEY,
      folder VARCHAR(120) NOT NULL,
      name VARCHAR(200) NOT NULL,
      pages_count INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE IF NOT EXISTS scraped_pages (
      id VARCHAR(64) PRIMARY KEY,
      slug VARCHAR(255) NOT NULL,
      url TEXT NOT NULL,
      parent_id VARCHAR(64) NULL,
      category_id VARCHAR(100) NOT NULL,
      subcategory VARCHAR(150) NULL,
      language VARCHAR(16) DEFAULT 'en',
      title TEXT NULL,
      section VARCHAR(255) NULL,
      description TEXT NULL,
      breadcrumbs_json LONGTEXT NULL,
      html_path TEXT NULL,
      json_path TEXT NULL,
      frontend_data_path TEXT NULL,
      content_sha256 VARCHAR(128) NULL,
      crawled_at VARCHAR(64) NULL,
      INDEX idx_sp_cat (category_id),
      INDEX idx_sp_parent (parent_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE IF NOT EXISTS scraped_documents (
      id VARCHAR(64) PRIMARY KEY,
      url TEXT NOT NULL,
      source_page_url TEXT NULL,
      scraper_category VARCHAR(100) NULL,
      category_id VARCHAR(100) NOT NULL,
      subcategory VARCHAR(200) NULL,
      title TEXT NULL,
      original_filename VARCHAR(255) NULL,
      file_ext VARCHAR(32) NULL,
      file_size BIGINT NULL,
      sha256 VARCHAR(128) NULL,
      is_duplicate TINYINT(1) DEFAULT 0,
      public_path TEXT NULL,
      organized_path TEXT NULL,
      original_path TEXT NULL,
      downloaded_at VARCHAR(64) NULL,
      INDEX idx_sd_cat (category_id),
      INDEX idx_sd_sc (scraper_category)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE IF NOT EXISTS scraped_media_assets (
      id VARCHAR(64) PRIMARY KEY,
      url TEXT NOT NULL,
      source_page_url TEXT NULL,
      media_type VARCHAR(64) NULL,
      category_id VARCHAR(100) NOT NULL,
      subcategory VARCHAR(200) NULL,
      filename VARCHAR(255) NULL,
      file_ext VARCHAR(32) NULL,
      file_size BIGINT NULL,
      sha256 VARCHAR(128) NULL,
      public_path TEXT NULL,
      organized_path TEXT NULL,
      original_path TEXT NULL,
      INDEX idx_sma_type (media_type),
      INDEX idx_sma_cat (category_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE IF NOT EXISTS scraped_videos (
      id VARCHAR(64) PRIMARY KEY,
      url TEXT NOT NULL,
      source_page_url TEXT NULL,
      platform VARCHAR(64) NULL,
      title TEXT NULL,
      discovered_at VARCHAR(64) NULL,
      INDEX idx_sv_plat (platform)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    CREATE TABLE IF NOT EXISTS scraped_external_links (
      id VARCHAR(64) PRIMARY KEY,
      url TEXT NOT NULL,
      source_page_url TEXT NULL,
      domain VARCHAR(255) NULL,
      link_type VARCHAR(64) NULL,
      anchor_text TEXT NULL,
      discovered_at VARCHAR(64) NULL,
      INDEX idx_sel_type (link_type),
      INDEX idx_sel_dom (domain)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // Truncate to allow idempotent re-import
  await conn.query(`
    TRUNCATE TABLE scraped_categories;
    TRUNCATE TABLE scraped_pages;
    TRUNCATE TABLE scraped_documents;
    TRUNCATE TABLE scraped_media_assets;
    TRUNCATE TABLE scraped_videos;
    TRUNCATE TABLE scraped_external_links;
  `);

  const cats = sdb.prepare("SELECT id, folder, name, pages_count FROM categories").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_categories (id, folder, name, pages_count) VALUES ?",
    cats.map((r) => [r.id, r.folder, r.name, r.pages_count])
  );
  console.log("Imported scraped_categories:", cats.length);

  const pages = sdb.prepare("SELECT * FROM pages").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_pages (id, slug, url, parent_id, category_id, subcategory, language, title, section, description, breadcrumbs_json, html_path, json_path, frontend_data_path, content_sha256, crawled_at) VALUES ?",
    pages.map((r) => [
      r.id, r.slug, r.url, r.parent_id, r.category_id, r.subcategory, r.language,
      r.title, r.section, r.description, r.breadcrumbs_json, r.html_path,
      r.json_path, r.frontend_data_path, r.content_sha256, r.crawled_at,
    ])
  );
  console.log("Imported scraped_pages:", pages.length);

  const docs = sdb.prepare("SELECT * FROM documents").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_documents (id, url, source_page_url, scraper_category, category_id, subcategory, title, original_filename, file_ext, file_size, sha256, is_duplicate, public_path, organized_path, original_path, downloaded_at) VALUES ?",
    docs.map((r) => [
      r.id, r.url, r.source_page_url, r.scraper_category, r.category_id, r.subcategory,
      r.title, r.original_filename, r.file_ext, r.file_size, r.sha256,
      r.is_duplicate, r.public_path, r.organized_path, r.original_path, r.downloaded_at,
    ])
  );
  console.log("Imported scraped_documents:", docs.length);

  const media = sdb.prepare("SELECT * FROM media_assets").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_media_assets (id, url, source_page_url, media_type, category_id, subcategory, filename, file_ext, file_size, sha256, public_path, organized_path, original_path) VALUES ?",
    media.map((r) => [
      r.id, r.url, r.source_page_url, r.media_type, r.category_id, r.subcategory,
      r.filename, r.file_ext, r.file_size, r.sha256, r.public_path, r.organized_path, r.original_path,
    ])
  );
  console.log("Imported scraped_media_assets:", media.length);

  const videos = sdb.prepare("SELECT * FROM videos").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_videos (id, url, source_page_url, platform, title, discovered_at) VALUES ?",
    videos.map((r) => [r.id, r.url, r.source_page_url, r.platform, r.title, r.discovered_at])
  );
  console.log("Imported scraped_videos:", videos.length);

  const ext = sdb.prepare("SELECT * FROM external_links").all();
  await batchInsert(
    conn,
    "INSERT INTO scraped_external_links (id, url, source_page_url, domain, link_type, anchor_text, discovered_at) VALUES ?",
    ext.map((r) => [r.id, r.url, r.source_page_url, r.domain, r.link_type, r.anchor_text, r.discovered_at])
  );
  console.log("Imported scraped_external_links:", ext.length);

  await conn.end();
  sdb.close();
  console.log("All scraped data successfully imported into MySQL nios_portal!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
