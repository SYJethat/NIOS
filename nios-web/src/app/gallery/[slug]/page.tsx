import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ArrowLeft, Camera, ExternalLink } from "lucide-react";
import { MediaPageShell } from "@/components/media/MediaPageShell";
import { GALLERY_ALBUMS } from "@/data/gallery-albums";
import { fetchFromBackend } from "@/lib/backend";

export function generateStaticParams() {
  return GALLERY_ALBUMS.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const album = GALLERY_ALBUMS.find((a) => a.slug === slug);
  if (!album) {
    return { title: "Photo Gallery Album | NIOS" };
  }
  return {
    title: `${album.title} — Photo Gallery | NIOS`,
    description: `Official NIOS Photo Gallery album for ${album.title} (${album.year}).`,
  };
}

async function DynamicAlbumContent({ slug }: { slug: string }) {
  await connection();
  const staticAlbum = GALLERY_ALBUMS.find((a) => a.slug === slug);

  const [albumsRes, photosRes] = await Promise.all([
    fetchFromBackend<{ items?: Record<string, unknown>[] }>("/api/media?kind=albums", {}),
    fetchFromBackend<{ items?: Record<string, unknown>[] }>(
      `/api/media?kind=photos&album_id=${encodeURIComponent(slug)}&limit=100`,
      {}
    ),
  ]);

  const dbAlbum = albumsRes.items?.find(
    (a) => String(a.slug) === slug || String(a.id) === slug
  );

  if (!dbAlbum && !staticAlbum) {
    notFound();
  }

  const title = String(dbAlbum?.title || staticAlbum?.title || slug);
  const year = String(dbAlbum?.category || staticAlbum?.year || "2026");
  const sourceUrl = staticAlbum?.sourceUrl || `/gallery/${slug}`;

  const dbPhotos = (photosRes.items || []).map((p) => ({
    src: String(p.image_url || ""),
    alt: String(p.title || title),
  }));

  const photos =
    dbPhotos.length > 0
      ? dbPhotos
      : staticAlbum?.photos || [
          {
            src: String(dbAlbum?.cover_image || "/uploads/gallery/gallery-1.jpg"),
            alt: title,
          },
        ];

  return (
    <MediaPageShell
      title={title}
      subtitle={`NIOS Official Photo Gallery (${year}) • ${photos.length} Photographs`}
      breadcrumbs={[
        { label: "Media", href: "/media" },
        { label: "Image Gallery", href: "/gallery" },
        { label: title },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Photo Gallery Albums</span>
        </Link>

        {sourceUrl.startsWith("http") && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <span>Open Official NIOS Album</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-2 font-bold text-[#102B46]">
          <Camera className="w-4 h-4 text-[#174F7A]" />
          <span>{photos.length} Photographs in Album</span>
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E2E7ED] font-bold text-[#174F7A]">
          {year}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo, idx) => (
          <a
            key={`${photo.src}-${idx}`}
            href={photo.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-[#E2E7ED] rounded-xl overflow-hidden hover:border-[#174F7A] hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] bg-[#F1F5F9] overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt || `${title} photo ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="px-3.5 py-2.5 text-xs font-medium text-[#334155] truncate">
              {photo.alt && photo.alt !== title
                ? photo.alt
                : `${title} — Photo ${idx + 1}`}
            </div>
          </a>
        ))}
      </div>
    </MediaPageShell>
  );
}

export default async function GalleryAlbumDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-[#64748B]">
          Loading album photographs...
        </div>
      }
    >
      <DynamicAlbumContent slug={slug} />
    </Suspense>
  );
}
