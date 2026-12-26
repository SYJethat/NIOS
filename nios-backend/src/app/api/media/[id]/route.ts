import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      kind?: "album" | "photo" | "video" | "audio";
      title?: string;
      url?: string;
      cover_image?: string;
      image_url?: string;
      category?: string;
      description?: string;
      caption?: string;
    };

    if (body.kind === "video") {
      const cleanUrl = body.url?.split("?")[0].split("#")[0] || "";
      const ext = cleanUrl.slice(cleanUrl.lastIndexOf(".")).toLowerCase();
      const mime = body.url
        ? /youtube\.com|youtu\.be/i.test(body.url)
          ? "video/youtube"
          : ext === ".webm"
          ? "video/webm"
          : "video/mp4"
        : null;
      const folder = body.url
        ? body.url.startsWith("/uploads/")
          ? `uploads/${body.url.replace(/^\/uploads\//, "").split("/").slice(0, -1).join("/") || "video"}`
          : /youtube\.com|youtu\.be/i.test(body.url)
          ? "external/youtube"
          : "external/video"
        : null;
      await query<ResultSetHeader>(
        `UPDATE media_videos SET title = COALESCE(?, title), url = COALESCE(?, url), category = COALESCE(?, category), description = COALESCE(?, description), mime_type = COALESCE(?, mime_type), folder = COALESCE(?, folder) WHERE id = ?`,
        [body.title ?? null, body.url ?? null, body.category ?? null, body.description ?? null, mime, folder, id]
      );
      revalidatePath("/media/video-gallery");
      revalidatePath("/media/admission-videos");
    } else if (body.kind === "audio") {
      const cleanUrl = body.url?.split("?")[0].split("#")[0] || "";
      const ext = cleanUrl.slice(cleanUrl.lastIndexOf(".")).toLowerCase();
      const mime = body.url ? (ext === ".wav" ? "audio/wav" : "audio/mpeg") : null;
      const folder = body.url
        ? body.url.startsWith("/uploads/")
          ? `uploads/${body.url.replace(/^\/uploads\//, "").split("/").slice(0, -1).join("/") || "audio"}`
          : "external/audio"
        : null;
      await query<ResultSetHeader>(
        `UPDATE media_audios SET title = COALESCE(?, title), url = COALESCE(?, url), category = COALESCE(?, category), description = COALESCE(?, description), mime_type = COALESCE(?, mime_type), folder = COALESCE(?, folder) WHERE id = ?`,
        [body.title ?? null, body.url ?? null, body.category ?? null, body.description ?? null, mime, folder, id]
      );
      revalidatePath("/media/audio-gallery");
    } else if (body.kind === "photo") {
      await query<ResultSetHeader>(
        `UPDATE gallery_photos SET title = COALESCE(?, title), image_url = COALESCE(?, image_url), category = COALESCE(?, category), caption = COALESCE(?, caption) WHERE id = ?`,
        [body.title ?? null, body.image_url ?? body.url ?? null, body.category ?? null, body.caption ?? body.description ?? null, Number(id)]
      );
      revalidatePath("/gallery");
    } else {
      await query<ResultSetHeader>(
        `UPDATE gallery_albums SET title = COALESCE(?, title), category = COALESCE(?, category), cover_image = COALESCE(?, cover_image), description = COALESCE(?, description) WHERE id = ?`,
        [body.title ?? null, body.category ?? null, body.cover_image ?? body.url ?? null, body.description ?? null, id]
      );
      revalidatePath("/gallery");
    }

    await logAudit(auth.session.userId, "UPDATE", `media_${body.kind || "album"}`, id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get("kind") || "album";

    if (kind === "video") {
      await query<ResultSetHeader>(`DELETE FROM media_videos WHERE id = ?`, [id]);
      revalidatePath("/media/video-gallery");
    } else if (kind === "audio") {
      await query<ResultSetHeader>(`DELETE FROM media_audios WHERE id = ?`, [id]);
      revalidatePath("/media/audio-gallery");
    } else if (kind === "photo") {
      await query<ResultSetHeader>(`DELETE FROM gallery_photos WHERE id = ?`, [Number(id)]);
      revalidatePath("/gallery");
    } else {
      await query<ResultSetHeader>(`DELETE FROM gallery_photos WHERE album_id = ?`, [id]);
      await query<ResultSetHeader>(`DELETE FROM gallery_albums WHERE id = ?`, [id]);
      revalidatePath("/gallery");
    }

    await logAudit(auth.session.userId, "DELETE", `media_${kind}`, id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
