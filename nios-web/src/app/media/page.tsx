import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ExternalLink,
  Music,
  PlayCircle,
  Radio,
  Video,
} from "lucide-react";
import { MediaPageShell } from "@/components/media/MediaPageShell";
import { GALLERY_ALBUMS } from "@/data/gallery-albums";
import { AUDIO_GALLERY_ITEMS, VIDEO_GALLERY_ITEMS } from "@/data/media-gallery";

export const metadata: Metadata = {
  title: "Media Gallery — Image, Video & Audio | NIOS",
  description:
    "Explore NIOS official Image Gallery (60 albums), Video Gallery (104 videos), Audio Gallery (Hindustani & Carnatic Music), and Admission Procedure Videos.",
};

export default function MediaHubPage() {
  const totalPhotos = GALLERY_ALBUMS.reduce((sum, a) => sum + a.photoCount, 0);

  const MEDIA_SECTIONS = [
    {
      title: "Image (Photo) Gallery",
      count: `${GALLERY_ALBUMS.length} Albums • ${totalPhotos.toLocaleString()} Photos`,
      desc: "Official event photographs covering Foundation Day, International Yoga Day, Republic Day, MoUs, Conferences & NIOS Achievers.",
      href: "/gallery",
      icon: Camera,
      badge: "Photos",
      accent: "bg-blue-50 text-[#174F7A] border-blue-200",
    },
    {
      title: "Video Gallery",
      count: `${VIDEO_GALLERY_ITEMS.length} Official Videos`,
      desc: "Chairman's messages, Foundation Day celebrations, ODL conferences, APAAR ID guides, and PM e-VIDYA broadcasts.",
      href: "/media/video-gallery",
      icon: Video,
      badge: "Videos",
      accent: "bg-rose-50 text-rose-700 border-rose-200",
    },
    {
      title: "Audio Gallery",
      count: `${AUDIO_GALLERY_ITEMS.length} Audio Tracks`,
      desc: "Hindustani Music (242) & Carnatic Music (243) MP3 lessons with built-in player, plus Mukta Vidya Vani & Radio Vahini.",
      href: "/media/audio-gallery",
      icon: Music,
      badge: "Audio",
      accent: "bg-amber-50 text-[#9A5B06] border-amber-200",
    },
    {
      title: "Admission Procedure Videos",
      count: "7 Step-by-Step Guides",
      desc: "Official video walkthroughs for Streams I–IV, Eligibility, Fee Structure, Courses, and Tutor Marked Assignments (TMA).",
      href: "/media/admission-videos",
      icon: PlayCircle,
      badge: "Guidance",
      accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
  ];

  return (
    <MediaPageShell
      title="NIOS Media Gallery"
      subtitle="Central hub for NIOS Image Gallery, Video Gallery, Audio Gallery, Admission Procedure Videos, and Educational Broadcasts."
      breadcrumbs={[{ label: "Media Gallery" }]}
    >
      {/* 4 Main Media Hub Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MEDIA_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.href}
              href={sec.href}
              className="group p-6 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold ${sec.accent}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{sec.badge}</span>
                  </span>
                  <span className="text-xs font-extrabold text-[#102B46]">
                    {sec.count}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
                  {sec.title}
                </h2>
                <p className="text-xs text-[#4A5568] leading-relaxed">{sec.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
                <span>Open {sec.title}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Latest Albums Preview */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#102B46]">
            Recent Photo Albums
          </h2>
          <Link href="/gallery" className="text-xs font-bold text-[#174F7A] hover:underline">
            View All {GALLERY_ALBUMS.length} Albums →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {GALLERY_ALBUMS.slice(0, 3).map((album) => (
            <Link
              key={album.slug}
              href={`/gallery/${album.slug}`}
              className="group bg-white border border-[#E2E7ED] rounded-xl overflow-hidden hover:border-[#174F7A] transition-all"
            >
              <div className="aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={album.coverImage}
                  alt={album.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-bold text-[#102B46] group-hover:text-[#174F7A] line-clamp-1">
                  {album.title}
                </p>
                <p className="text-[11px] text-[#697586] mt-0.5">
                  {album.photoCount} Photos • {album.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* External Broadcast Channels */}
      <div className="p-5 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E89B32]">
            <Radio className="w-4 h-4" />
            <span>Live Educational Broadcasts</span>
          </div>
          <p className="text-sm font-bold">
            PM e-VIDYA, SWAYAM Prabha &amp; Mukta Vidya Vani Channels
          </p>
        </div>
        <a
          href="https://www.youtube.com/c/NIOSMuktaVidyaVaniRadioVahini"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold hover:bg-[#f0a848] shrink-0"
        >
          <span>Watch Live Broadcast</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </MediaPageShell>
  );
}
