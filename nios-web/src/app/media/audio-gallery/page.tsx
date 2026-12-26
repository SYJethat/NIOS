import type { Metadata } from "next";
import { MediaPageShell } from "@/components/media/MediaPageShell";
import { AudioGalleryClientView } from "@/components/media/AudioGalleryClientView";

export const metadata: Metadata = {
  title: "Audio Gallery | NIOS Media",
  description:
    "Official NIOS Audio Gallery with Secondary, Sr. Secondary, OBE, Vocational, Hindustani Music (242), and Carnatic Music (243) audio lessons, plus Mukta Vidya Vani & Radio Vahini.",
};

export default function AudioGalleryPage() {
  return (
    <MediaPageShell
      title="NIOS Audio Gallery"
      subtitle="Listen to official Secondary, Sr. Secondary, OBE, Vocational, Hindustani Music (242) & Carnatic Music (243) audio lessons, Mukta Vidya Vani, and Radio Vahini broadcasts."
      breadcrumbs={[
        { label: "Media", href: "/gallery" },
        { label: "Audio Gallery" },
      ]}
    >
      <AudioGalleryClientView />
    </MediaPageShell>
  );
}
