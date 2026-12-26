import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".svg",
  ".pdf",
  ".zip",
  ".xls",
  ".xlsx",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".txt",
  ".csv",
  ".mp3",
  ".mp4",
  ".webm",
  ".mov",
  ".m4v",
  ".wav",
]);

const ALLOWED_FOLDERS = new Set([
  "hero",
  "leadership",
  "tenders",
  "circulars",
  "notifications",
  "recruitment",
  "gallery",
  "whats-new",
  "academics",
  "course-materials",
  "tma",
  "programmes",
  "study-materials",
  "examination",
  "admissions",
  "regional-centres",
  "reports",
  "rti",
  "student-support",
  "logos",
  "banners",
  "awards",
  "staff",
  "stories",
  "about",
  "documents",
  "audio",
  "video",
  "raw-metadata",
  "unclassified",
  "general",
]);

const EXT_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".txt": "text/plain",
  ".csv": "text/csv",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
};

function normalizeFolder(raw: FormDataEntryValue | null, ext = ""): string {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (s === "tender") return "tenders";
  if (s === "circular") return "circulars";
  if (s === "notification") return "notifications";
  if (ALLOWED_FOLDERS.has(s) && s !== "general") return s;
  if (ext === ".mp3" || ext === ".wav") return "audio";
  if (ext === ".mp4" || ext === ".webm" || ext === ".mov" || ext === ".m4v") return "video";
  if (ALLOWED_FOLDERS.has(s)) return s;
  return "general";
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${ext}` },
        { status: 400 }
      );
    }

    const baseFolder = normalizeFolder(formData.get("folder") || formData.get("section"), ext);
    const rawCat = formData.get("category") || formData.get("department");
    const catSlug =
      typeof rawCat === "string" && rawCat.trim()
        ? rawCat
            .trim()
            .replace(/[^a-zA-Z0-9_-]+/g, "_")
            .replace(/^_+|_+$/g, "")
            .slice(0, 50)
        : "";
    const folder =
      catSlug &&
      (baseFolder === "audio" ||
        baseFolder === "video" ||
        baseFolder === "staff" ||
        baseFolder === "recruitment")
        ? `${baseFolder}/${catSlug}`
        : baseFolder;
    const mimeType = file.type || EXT_MIME[ext] || "application/octet-stream";
    const safeName = path
      .basename(file.name, ext)
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .slice(0, 60);
    const finalName = `${safeName}-${Date.now()}${ext}`;
    const uploadDir = path.join(process.cwd(), "data", "uploads", folder);
    await fs.mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, finalName), buffer);

    const url = `/uploads/${folder}/${finalName}`;
    await logAudit(auth.session.userId, "UPLOAD", `uploads/${folder}`, finalName);
    return NextResponse.json({ url, filename: finalName, folder, mimeType }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
