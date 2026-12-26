import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader } from "mysql2";

const bulkSchema = z.object({
  album_id: z.string().min(1).max(80),
  category: z.string().min(1).max(120).default("Events & Celebrations"),
  photos: z
    .array(
      z.object({
        title: z.string().max(255).default(""),
        caption: z.string().default(""),
        image_url: z.string().min(1).max(512),
      })
    )
    .min(1)
    .max(200),
});

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = bulkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { album_id, category, photos } = parsed.data;
    const values = photos.map((p, idx) => [
      album_id,
      p.title || `Photo ${idx + 1}`,
      category,
      p.caption || "",
      p.image_url,
      idx,
    ]);

    const placeholders = values.map(() => "(?, ?, ?, ?, ?, ?)").join(", ");
    const flatParams = values.flat();

    await query<ResultSetHeader>(
      `INSERT INTO gallery_photos (album_id, title, category, caption, image_url, sort_order) VALUES ${placeholders}`,
      flatParams
    );

    await logAudit(
      auth.session.userId,
      "UPLOAD",
      "gallery_photos",
      `${album_id} (${photos.length})`
    );
    revalidatePath("/gallery");
    revalidatePath(`/gallery/${album_id}`);
    return NextResponse.json({ inserted: photos.length, album_id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Bulk upload failed" },
      { status: 500 }
    );
  }
}
