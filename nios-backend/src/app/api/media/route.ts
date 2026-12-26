import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const createMediaSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("album"),
    slug: z.string().min(1).max(120).optional(),
    title: z.string().min(1).max(255),
    category: z.string().max(120).default("2026"),
    cover_image: z.string().max(512).default("/images/gallery/gallery-1.jpg"),
    description: z.string().default(""),
  }),
  z.object({
    kind: z.literal("photo"),
    album_id: z.string().min(1).max(80),
    title: z.string().max(255).default(""),
    category: z.string().max(120).default("Events"),
    caption: z.string().default(""),
    image_url: z.string().min(1).max(512),
  }),
  z.object({
    kind: z.literal("video"),
    title: z.string().min(1).max(512),
    category: z.string().max(120).default("Media Gallery"),
    duration: z.string().max(64).default(""),
    url: z.string().min(1).max(512),
    thumbnail_url: z.string().max(512).default(""),
    description: z.string().default(""),
    mime_type: z.string().max(120).optional(),
    folder: z.string().max(255).optional(),
  }),
  z.object({
    kind: z.literal("audio"),
    title: z.string().min(1).max(512),
    category: z.string().max(120).default("Mukta Vidya Vani"),
    url: z.string().min(1).max(512),
    description: z.string().default(""),
    mime_type: z.string().max(120).optional(),
    folder: z.string().max(255).optional(),
  }),
]);

function inferMediaMeta(
  url: string,
  kind: "audio" | "video",
  mimeType?: string,
  folder?: string
): { mime_type: string; folder: string } {
  const clean = url.split("?")[0].split("#")[0];
  const ext = clean.slice(clean.lastIndexOf(".")).toLowerCase();
  const extMime: Record<string, string> = {
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".ogg": "audio/ogg",
    ".m4a": "audio/mp4",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".mov": "video/quicktime",
    ".pdf": "application/pdf",
  };

  let resolvedFolder = folder?.trim() || "";
  if (!resolvedFolder) {
    if (url.startsWith("/uploads/")) {
      const rel = url.replace(/^\/uploads\//, "");
      const idx = rel.lastIndexOf("/");
      resolvedFolder = idx > 0 ? `uploads/${rel.slice(0, idx)}` : `uploads/${kind}`;
    } else if (/youtube\.com|youtu\.be/i.test(url)) {
      resolvedFolder = "external/youtube";
    } else {
      resolvedFolder = `external/${kind}`;
    }
  }

  let resolvedMime = mimeType?.trim() || "";
  if (!resolvedMime) {
    if (/youtube\.com|youtu\.be/i.test(url)) {
      resolvedMime = "video/youtube";
    } else {
      resolvedMime = extMime[ext] || (kind === "audio" ? "audio/mpeg" : "video/mp4");
    }
  }

  return { mime_type: resolvedMime, folder: resolvedFolder };
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get("kind");

    if (kind === "photos") {
      const category = searchParams.get("category");
      const albumId = searchParams.get("album_id");
      const q = searchParams.get("q");
      const page = Math.max(1, Number(searchParams.get("page") || 1));
      const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 30)));
      const offset = (page - 1) * limit;

      const where: string[] = [];
      const params: unknown[] = [];
      if (albumId) {
        where.push("album_id = ?");
        params.push(albumId);
      }
      if (category && category !== "All") {
        where.push("category = ?");
        params.push(category);
      }
      if (q && q.trim()) {
        where.push("(title LIKE ? OR caption LIKE ?)");
        const like = `%${q.trim()}%`;
        params.push(like, like);
      }
      const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
      const countRows = await query<RowDataPacket[]>(
        `SELECT COUNT(*) AS total FROM gallery_photos ${whereSql}`,
        params
      );
      const total = Number(countRows[0]?.total ?? 0);
      const photos = await query<RowDataPacket[]>(
        `SELECT * FROM gallery_photos ${whereSql} ORDER BY id ASC LIMIT ${limit} OFFSET ${offset}`,
        params
      );
      const catRows = await query<RowDataPacket[]>(
        `SELECT category, COUNT(*) AS cnt FROM gallery_photos GROUP BY category ORDER BY cnt DESC`
      );
      return NextResponse.json({
        items: photos,
        categories: catRows,
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
      });
    }

    if (kind === "albums") {
      const albums = await query<RowDataPacket[]>(
        `SELECT a.*, (SELECT COUNT(*) FROM gallery_photos p WHERE p.album_id = a.id) AS photo_count
         FROM gallery_albums a ORDER BY a.sort_order ASC, a.title ASC`
      );
      return NextResponse.json({ items: albums });
    }
    if (kind === "videos") {
      const category = searchParams.get("category");
      const whereSql = category && category !== "All" ? `WHERE category = ?` : "";
      const params = category && category !== "All" ? [category] : [];
      const [videos, catRows] = await Promise.all([
        query<RowDataPacket[]>(`SELECT * FROM media_videos ${whereSql} ORDER BY sort_order ASC`, params),
        query<RowDataPacket[]>(`SELECT category, COUNT(*) AS cnt FROM media_videos GROUP BY category ORDER BY cnt DESC`),
      ]);
      return NextResponse.json({ items: videos, categories: catRows });
    }
    if (kind === "audios") {
      const category = searchParams.get("category");
      const whereSql = category && category !== "All" ? `WHERE category = ?` : "";
      const params = category && category !== "All" ? [category] : [];
      const [audios, catRows] = await Promise.all([
        query<RowDataPacket[]>(`SELECT * FROM media_audios ${whereSql} ORDER BY sort_order ASC`, params),
        query<RowDataPacket[]>(`SELECT category, COUNT(*) AS cnt FROM media_audios GROUP BY category ORDER BY cnt DESC`),
      ]);
      return NextResponse.json({ items: audios, categories: catRows });
    }

    const [albums, photos, videos, audios] = await Promise.all([
      query<RowDataPacket[]>(`SELECT * FROM gallery_albums ORDER BY sort_order ASC`),
      query<RowDataPacket[]>(`SELECT * FROM gallery_photos ORDER BY sort_order ASC LIMIT 120`),
      query<RowDataPacket[]>(`SELECT * FROM media_videos ORDER BY sort_order ASC`),
      query<RowDataPacket[]>(`SELECT * FROM media_audios ORDER BY sort_order ASC`),
    ]);

    return NextResponse.json({ albums, photos, videos, audios });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch media" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createMediaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const d = parsed.data;
    if (d.kind === "album") {
      const slug =
        d.slug ||
        d.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") +
          "-" +
          Date.now();
      await query<ResultSetHeader>(
        `INSERT INTO gallery_albums (id, slug, title, category, cover_image, description, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, 0)`,
        [slug, slug, d.title, d.category, d.cover_image, d.description]
      );
      await logAudit(auth.session.userId, "CREATE", "gallery_albums", slug);
      revalidatePath("/gallery");
      return NextResponse.json({ id: slug }, { status: 201 });
    }

    if (d.kind === "photo") {
      const res = await query<ResultSetHeader>(
        `INSERT INTO gallery_photos (album_id, title, category, caption, image_url, sort_order)
         VALUES (?, ?, ?, ?, ?, 0)`,
        [d.album_id, d.title, d.category, d.caption, d.image_url]
      );
      await logAudit(auth.session.userId, "CREATE", "gallery_photos", String(res.insertId));
      revalidatePath("/gallery");
      return NextResponse.json({ id: res.insertId }, { status: 201 });
    }

    if (d.kind === "video") {
      const id = `mv-${Date.now()}`;
      const meta = inferMediaMeta(d.url, "video", d.mime_type, d.folder);
      await query<ResultSetHeader>(
        `INSERT INTO media_videos (id, title, category, duration, url, thumbnail_url, description, mime_type, folder, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
        [id, d.title, d.category, d.duration, d.url, d.thumbnail_url, d.description, meta.mime_type, meta.folder]
      );
      await logAudit(auth.session.userId, "CREATE", "media_videos", id);
      revalidatePath("/media/video-gallery");
      return NextResponse.json({ id, ...meta }, { status: 201 });
    }

    const id = `ma-${Date.now()}`;
    const meta = inferMediaMeta(d.url, "audio", d.mime_type, d.folder);
    await query<ResultSetHeader>(
      `INSERT INTO media_audios (id, title, category, url, description, mime_type, folder, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, 0)`,
      [id, d.title, d.category, d.url, d.description, meta.mime_type, meta.folder]
    );
    await logAudit(auth.session.userId, "CREATE", "media_audios", id);
    revalidatePath("/media/audio-gallery");
    return NextResponse.json({ id, ...meta }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create media" },
      { status: 500 }
    );
  }
}
