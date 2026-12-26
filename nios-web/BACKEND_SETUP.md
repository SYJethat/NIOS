# NIOS Full-Stack Backend & XAMPP MySQL Setup Guide

This guide covers setting up the **XAMPP MySQL** database, seeding all 24 data modules from `src/data/*.ts`, and accessing the **NIOS Admin CMS (`/admin`)**.

---

## 1. Start XAMPP MySQL Server
1. Open **XAMPP Control Panel** (macOS: `/Applications/XAMPP/manager-osx.app` or `sudo /Applications/XAMPP/xamppfiles/xampp startmysql`).
2. Ensure **MySQL Database** is running on `127.0.0.1:3306`.

---

## 2. Configure Environment Variables
`.env.local` is already created at the project root (and `.env.example` is provided as a template):

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=nios_portal
JWT_SECRET=nios-portal-local-dev-jwt-secret-9f8e7d6c5b4a3210
```

> If your XAMPP MySQL `root` user has a password, update `DB_PASSWORD` in `.env.local`.

---

## 3. Import Schema & Seed All Data
You can either import `database/schema.sql` manually via phpMyAdmin / MySQL CLI:

```bash
/Applications/XAMPP/xamppfiles/bin/mysql -u root < database/schema.sql
```

And then run the idempotent TypeScript seed script (which also applies `database/schema.sql` automatically if needed):

```bash
npm run db:setup
```

This seeds all 24 `src/data/*.ts` files into `nios_portal` and creates the default Admin user.

---

## 4. Verify Health & Run Dev Server
```bash
npm run dev
```

- Check database health: `http://localhost:3000/api/health`
- Public portal: `http://localhost:3000/`
- Admin CMS login: `http://localhost:3000/admin/login`
  - **Email:** `admin@nios.ac.in`
  - **Password:** `NiosAdmin@2026`
