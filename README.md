# NIOS Full Stack

This folder contains the complete two-project NIOS web platform:

- **`nios-backend/`** (port `4100`): Standalone Next.js App Router API service, MySQL (`nios_portal`) integration & seed scripts, SQLite + FTS5 (`db/nios_organized.db`), and the full categorized/type-wise data store (`data/`).
- **`nios-web/`** (port `3000`): Pure Next.js frontend application proxying `/api/*` and `/uploads/*` to `nios-backend`.

## Quick Start

Run both projects in separate terminals:

```bash
# Terminal 1 — Backend API & Data Store (port 4100)
cd /Users/jethat-mac2/Desktop/NIOS/nios-full-stack/nios-backend
npm run dev

# Terminal 2 — Frontend Web App (port 3000)
cd /Users/jethat-mac2/Desktop/NIOS/nios-full-stack/nios-web
npm run dev
```

## Database Setup (MySQL `nios_portal`)

```bash
cd /Users/jethat-mac2/Desktop/NIOS/nios-full-stack/nios-backend
npm run db:setup
node database/import_scraped_to_mysql.mjs
```
# NIOS
