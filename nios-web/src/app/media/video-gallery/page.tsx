import type { Metadata } from "next";
import { MediaPageShell } from "@/components/media/MediaPageShell";
import { VideoGalleryClientView } from "@/components/media/VideoGalleryClientView";

export const metadata: Metadata = {
  title: "Video Gallery | NIOS Media",
  description:
    "Official NIOS Video Gallery featuring institutional videos, Foundation Day celebrations, conferences, academic lessons, and PM e-VIDYA broadcasts.",
};

export default function VideoGalleryPage() {
  return (
    <MediaPageShell
      title="NIOS Video Gallery"
      subtitle="Official archive of NIOS institutional videos, Foundation Day celebrations, conferences, and academic telecasts."
      breadcrumbs={[
        { label: "Media", href: "/gallery" },
        { label: "Video Gallery" },
      ]}
    >
      <VideoGalleryClientView />
    </MediaPageShell>
  );
}
