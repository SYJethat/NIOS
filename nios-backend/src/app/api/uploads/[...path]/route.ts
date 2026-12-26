import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const UPLOADS_ROOT = path.resolve(process.cwd(), "data", "uploads");

const MIME: Record<string, string> = {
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
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
};

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length === 0) {
    return NextResponse.json({ error: "Missing upload path" }, { status: 400 });
  }

  let resolved = path.resolve(UPLOADS_ROOT, ...segments);
  if (!resolved.startsWith(UPLOADS_ROOT + path.sep)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Fallback to uploads/<section>/<basename> if nested subfolder was requested
  if ((!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) && segments.length >= 2) {
    const byBasename = path.resolve(UPLOADS_ROOT, segments[0], path.basename(segments[segments.length - 1]));
    if (byBasename.startsWith(UPLOADS_ROOT + path.sep) && fs.existsSync(byBasename) && fs.statSync(byBasename).isFile()) {
      resolved = byBasename;
    }
  }

  // Fallback to general/ if a single filename was requested
  if ((!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) && segments.length === 1) {
    const fallback = path.resolve(UPLOADS_ROOT, "general", segments[0]);
    if (fallback.startsWith(UPLOADS_ROOT + path.sep) && fs.existsSync(fallback) && fs.statSync(fallback).isFile()) {
      resolved = fallback;
    }
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";
  const stat = fs.statSync(resolved);
  const total = stat.size;
  const rangeHeader = req.headers.get("range");

  if (rangeHeader) {
    const match = rangeHeader.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
      if (start >= 0 && start < total && end >= start) {
        const chunkSize = end - start + 1;
        const fd = fs.openSync(resolved, "r");
        try {
          const chunk = Buffer.allocUnsafe(chunkSize);
          fs.readSync(fd, chunk, 0, chunkSize, start);
          return new NextResponse(chunk, {
            status: 206,
            headers: {
              "Content-Type": contentType,
              "Content-Range": `bytes ${start}-${end}/${total}`,
              "Accept-Ranges": "bytes",
              "Content-Length": String(chunkSize),
              "Cache-Control": "public, max-age=31536000, immutable",
            },
          });
        } finally {
          fs.closeSync(fd);
        }
      }
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${total}` },
      });
    }
  }

  const buf = fs.readFileSync(resolved);

  return new NextResponse(buf, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Length": String(buf.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
