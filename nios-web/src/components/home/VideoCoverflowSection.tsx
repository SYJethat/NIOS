"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import { MotionReveal, MotionTextReveal } from "@/components/ui/MotionPrimitives";
import { VIDEO_RESOURCES, type VideoResource } from "@/data/gallery";

type MediaApiVideo = {
  id?: string;
  title?: string;
  category?: string;
  duration?: string;
  url?: string;
  thumbnail_url?: string;
  description?: string;
  mime_type?: string;
};

type CoverflowVideo = VideoResource & {
  mimeType?: string;
};

const DEFAULT_VIDEO_ID = "adm-v-sessions";

function getYouTubeEmbed(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function isDirectVideo(video: CoverflowVideo): boolean {
  return (video.mimeType?.startsWith("video/") && video.mimeType !== "video/youtube") || /\.(mp4|webm|mov)(\?|$)/i.test(video.url);
}

function toVideoResource(video: MediaApiVideo): CoverflowVideo | null {
  if (!video.id || !video.title || !video.url) return null;

  return {
    id: video.id,
    title: video.title,
    category: video.category || "NIOS Media",
    duration: video.duration || "Watch now",
    url: video.url,
    thumbnail: video.thumbnail_url || "",
    description: video.description || "Official video resource from NIOS.",
    mimeType: video.mime_type,
  };
}

export function VideoCoverflowSection() {
  const [activeId, setActiveId] = useState(DEFAULT_VIDEO_ID);
  const [videos, setVideos] = useState<CoverflowVideo[]>(VIDEO_RESOURCES);
  const [isLoading, setIsLoading] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLButtonElement>());
  const prefersReducedMotion = useReducedMotion();
  const featured = videos.find((video) => video.id === activeId) ?? videos[0]!;

  useEffect(() => {
    const controller = new AbortController();

    async function loadVideos() {
      try {
        const response = await fetch("/api/media?kind=videos", { signal: controller.signal });
        if (!response.ok) return;

        const data: { items?: MediaApiVideo[] } = await response.json();
        if (!Array.isArray(data.items)) return;

        setVideos(data.items.map(toVideoResource).filter((video): video is CoverflowVideo => video !== null));
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setVideos(VIDEO_RESOURCES);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadVideos();
    return () => controller.abort();
  }, []);

  const selectVideo = (id: string) => {
    setActiveId(id);
    cardRefs.current.get(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const scrollRow = (dir: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.65));
    el.scrollTo({
      left: el.scrollLeft + dir * step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  if (!videos.length) {
    return <section className="w-full border-t border-[#E2E7ED] bg-[#F8FAFC] py-10"><div className="mx-auto max-w-5xl px-4 text-center"><h2 className="text-xl font-bold text-[#102B46]">Official Video &amp; Telecast Resources</h2><p className="mt-2 text-sm text-slate-600">No video resources have been published yet.</p><Link href="/media/video-gallery" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#174F7A]">Explore All Videos <ArrowRight className="h-4 w-4"/></Link></div></section>;
  }

  return (
    <div className="w-full py-6 sm:py-10 bg-[#F8FAFC] border-t border-[#E2E7ED] overflow-x-hidden">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
        <MotionReveal className="bg-white border border-[#E2E7ED] rounded-2xl p-3.5 sm:p-7 shadow-xs space-y-4 sm:space-y-5">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <MotionTextReveal>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#174F7A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E89B32]" aria-hidden="true" />
                <span>PM e-VIDYA • Mukta Vidya Vani • NIOS Media Unit</span>
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#102B46] mt-1">
                Official Video &amp; Telecast Resources
              </h3>
              <p className="sr-only" aria-live="polite">
                {isLoading ? "Loading the latest video resources." : `Showing ${featured.title}.`}
              </p>
            </MotionTextReveal>

            <Link
              href="/media/video-gallery"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:text-[#102B46] transition-colors shrink-0"
            >
              <span>Explore All Videos</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Left Video Preview + Right Horizontal Card Carousel */}
          <div className="flex flex-col lg:flex-row items-center gap-5">
            {/* Left Video Preview Card */}
            <div className="w-full lg:w-[400px] xl:w-[440px] shrink-0 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featured.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                      <div className="relative h-44 w-full overflow-hidden rounded-lg bg-[#102B46] shadow-xs sm:h-56 lg:h-64">
                        {isDirectVideo(featured) ? (
                          <video
                            key={featured.id}
                            controls
                            preload="metadata"
                            className="h-full w-full bg-black object-contain"
                            src={featured.url}
                          >
                            <track kind="captions" />
                            Your browser does not support video playback.
                          </video>
                        ) : getYouTubeEmbed(featured.url) ? (
                          <iframe
                            key={featured.id}
                            className="h-full w-full"
                            src={getYouTubeEmbed(featured.url)!}
                            title={featured.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        ) : featured.thumbnail ? (
                          <Image src={featured.thumbnail} alt={featured.title} fill className="object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#102B46] to-[#174F7A] text-white">
                            <Play className="size-12 fill-current text-[#E89B32]" aria-hidden="true" />
                            <span className="sr-only">Video preview unavailable</span>
                          </div>
                        )}
                        <span className="absolute bottom-2 left-2 rounded bg-[#E89B32] px-2 py-0.5 text-[10px] font-extrabold text-[#102B46]">
                          {featured.duration}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-extrabold text-[#102B46] leading-snug line-clamp-2">
                        {featured.title}
                      </h4>
                      <p className="text-[11px] text-[#697586] line-clamp-2 leading-relaxed">
                        {featured.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 pt-1">
                      <a
                        href={featured.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-lg bg-[#102B46] hover:bg-[#174F7A] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Watch Video</span>
                      </a>
                      <Link
                        href="/media"
                        className="w-full py-2 px-3 rounded-lg bg-white border border-[#E2E7ED] hover:border-[#102B46] text-xs font-bold text-[#102B46] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>View All Media</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Horizontal Scrollable Cards */}
            <div className="relative flex-1 min-w-0 w-full">
              <div
                ref={rowRef}
                className="flex flex-nowrap gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth"
              >
                {videos.map((vid, index) => {
                  const isActive = vid.id === featured.id;

                  return (
                    <motion.button
                      key={vid.id}
                      ref={(element) => {
                        if (element) cardRefs.current.set(vid.id, element);
                        else cardRefs.current.delete(vid.id);
                      }}
                      type="button"
                      onClick={() => selectVideo(vid.id)}
                      aria-pressed={isActive}
                      aria-label={`Preview ${vid.title}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      className={`group relative flex h-[270px] w-[72%] shrink-0 flex-col justify-end overflow-hidden rounded-xl border p-3.5 text-left shadow-xs transition-[border-color,box-shadow] sm:h-[340px] sm:w-[46%] sm:p-4 md:w-[36%] lg:h-[400px] xl:w-[29%] ${isActive ? "border-[#E89B32] ring-2 ring-[#E89B32]/35 shadow-lg" : "border-[#E2E7ED] bg-[#102B46] hover:border-[#E89B32] hover:shadow-lg"}`}
                    >
                    {isDirectVideo(vid) ? (
                      <video
                        muted
                        playsInline
                        preload="metadata"
                        className="absolute inset-0 h-full w-full object-cover"
                        src={vid.url}
                      >
                        <track kind="captions" />
                      </video>
                    ) : getYouTubeEmbed(vid.url) ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(https://i.ytimg.com/vi/${getYouTubeEmbed(vid.url)!.split("/").pop()}/hqdefault.jpg)` }}
                      />
                    ) : vid.thumbnail ? (
                      <Image src={vid.thumbnail} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#102B46] to-[#174F7A]" />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
                    />

                    {/* Subtle Top-Right Play Indicator */}
                    <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 text-[#102B46] flex items-center justify-center shadow group-hover:bg-[#E89B32] transition-colors">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                    </span>

                    <div className="relative z-10 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#E89B32] text-[#102B46] text-[10px] font-extrabold uppercase tracking-wider">
                        {vid.duration}
                      </span>
                      <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug line-clamp-2">
                        {vid.title}
                      </h4>
                      <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed">
                        {vid.description}
                      </p>
                      <div className="pt-1 flex items-center justify-between text-xs font-bold text-white/95 group-hover:text-[#E89B32] transition-colors">
                        <span>{vid.category}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    {isActive && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#E89B32] px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#102B46]">
                        Selected
                      </span>
                    )}
                  </motion.button>
                  );
                })}
              </div>

              {/* Left / Right Scroll Arrows */}
              <button
                type="button"
                onClick={() => scrollRow(-1)}
                aria-label="Scroll videos left"
                className="flex absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 border border-[#CBD5E1] text-[#102B46] items-center justify-center shadow-md hover:bg-[#102B46] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(1)}
                aria-label="Scroll videos right"
                className="flex absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 border border-[#CBD5E1] text-[#102B46] items-center justify-center shadow-md hover:bg-[#102B46] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
