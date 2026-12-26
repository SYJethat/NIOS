import type { Metadata } from "next";
import { MediaPageShell } from "@/components/media/MediaPageShell";
import { GalleryClientHub } from "@/components/gallery/GalleryClientHub";

export const metadata: Metadata = {
  title: "Media & Photo Gallery | NIOS",
  description:
    "Official NIOS Photo & Video Gallery featuring categorized institutional photographs, event albums, and educational video broadcasts.",
};

export default function GalleryPage() {
  return (
    <MediaPageShell
      title="Institutional Photo & Video Gallery"
      subtitle="Browse all categorized NIOS photographs, official event albums, and educational video broadcasts."
      breadcrumbs={[
        { label: "Media", href: "/media" },
        { label: "Image Gallery" },
      ]}
    >
      <GalleryClientHub />
    </MediaPageShell>
  );
}
