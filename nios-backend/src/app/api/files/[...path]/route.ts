import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const UPLOADS_ROOT = path.resolve(process.cwd(), "data", "uploads");

const MIME_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".json": "application/json; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".zip": "application/zip",
  ".rar": "application/vnd.rar",
};

function findInUploads(segments: string[]): string | null {
  // 1. Direct path under uploads/
  const direct = path.resolve(UPLOADS_ROOT, ...segments);
  if (direct.startsWith(UPLOADS_ROOT + path.sep) && fs.existsSync(direct) && fs.statSync(direct).isFile()) {
    return direct;
  }
  // 2. Fallback by basename across section folders (for legacy categorized/ or by_type/ URLs)
  const fn = path.basename(segments[segments.length - 1] || "");
  if (!fn) return null;
  for (const entry of fs.readdirSync(UPLOADS_ROOT, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const candidate = path.join(UPLOADS_ROOT, entry.name, fn);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: segments } = await context.params;
    if (!segments || segments.length === 0) {
      return jsonError("Missing file path", 400);
    }

    const resolved = findInUploads(segments);
    if (!resolved) {
      return jsonError("File not found", 404);
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const buffer = fs.readFileSync(resolved);

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.byteLength),
        "Content-Disposition": `inline; filename="${path.basename(resolved)}"`,
      },
    });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to serve file", 500);
  }
}
