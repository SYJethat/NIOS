"use client";

import React, { useRef } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { MotionTextReveal } from "@/components/ui/MotionPrimitives";

interface SocialEmbedFrame {
  id: string;
  platform: string;
  handle: string;
  url: string;
  iframeSrc?: string;
  accentBg: string;
  icon: React.ReactNode;
}

const SOCIAL_FRAMES: SocialEmbedFrame[] = [
  {
    id: "facebook",
    platform: "Facebook",
    handle: "@NIOSHQ",
    url: "https://www.facebook.com/NIOSHQ/",
    iframeSrc:
      "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FNIOSHQ%2F&tabs=timeline&width=340&height=280&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&appId",
    accentBg: "bg-[#1877F2]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
    ),
  },

  {
    id: "instagram",
    platform: "Instagram",
    handle: "@nioshq",
    url: "https://www.instagram.com/nioshq/",
    iframeSrc: "https://www.instagram.com/nioshq/embed",
    accentBg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.75a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-8.5a4 4 0 0 0-4-4h-8.5zm9.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@NIOSHq",
    url: "https://www.youtube.com/@nationalinstituteofopensch3427",
    iframeSrc:
      "https://www.youtube.com/embed/videoseries?list=PLcmCiVjGnp8IjuRkgdi8O7lNXNE-CEYD2",
    accentBg: "bg-[#FF0000]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: "twitter",
    platform: "X (Twitter)",
    handle: "@niostwit",
    url: "https://x.com/niostwit",
    iframeSrc:
      "https://syndication.twitter.com/srv/timeline-profile/screen-name/niostwit",
    accentBg: "bg-[#0F172A]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "NIOS Official",
    url: "https://www.linkedin.com/company/national-institute-of-open-schooling-nios-/",
    accentBg: "bg-[#0A66C2]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
];

export function TrendingSocialSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollFrames = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="trending-social-heading"
      className="py-6 sm:py-8 bg-[#F6F7F9] border-t border-[#E2E7ED]"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Compact Header with Scroll Controls */}
        <MotionTextReveal className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="trending-social-heading"
              className="text-lg sm:text-xl font-extrabold text-[#102B46]"
            >
              Trending Social Media
            </h2>
            <p className="text-xs text-[#697586] mt-0.5">
              Join Our Social Hub to stay up to date
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A] mr-2">
              <BadgeCheck className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>Official Verified NIOS Feeds</span>
            </span>
            <button
              type="button"
              onClick={() => scrollFrames(-1)}
              aria-label="Scroll social feeds left"
              className="h-8 w-8 rounded-full border border-[#CBD5E1] bg-white text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollFrames(1)}
              aria-label="Scroll social feeds right"
              className="h-8 w-8 rounded-full border border-[#CBD5E1] bg-white text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </MotionTextReveal>

        {/* Horizontal Scrollable Live Iframe Row */}
        <div
          ref={scrollRef}
          className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
        >
          {SOCIAL_FRAMES.map((frame, idx) => (
            <motion.div
              key={frame.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-white border border-[#E2E7ED] rounded-xl shadow-xs overflow-hidden flex flex-col"
            >
              {/* Frame Header with Real SVG Brand Icon */}
              <div className="px-3.5 py-2.5 border-b border-[#E2E7ED] flex items-center justify-between gap-2 bg-white">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-7 w-7 rounded-lg ${frame.accentBg} text-white flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    {frame.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-extrabold text-[#102B46] truncate">
                        {frame.platform}
                      </span>
                      <BadgeCheck className="w-3 h-3 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-[10px] font-semibold text-[#64748B] truncate">
                      {frame.handle}
                    </p>
                  </div>
                </div>

                <a
                  href={frame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open NIOS ${frame.platform}`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A] hover:text-[#102B46] shrink-0"
                >
                  <span>Visit</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              {/* Compact Live Iframe or Official Profile Frame */}
              <div className="relative h-[260px] sm:h-[280px] w-full bg-[#F8FAFC]">
                {frame.iframeSrc ? (
                  <iframe
                    src={frame.iframeSrc}
                    title={`NIOS Official ${frame.platform} Feed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
                ) : (
                  <div className="w-full h-full p-4 flex flex-col items-center justify-center text-center gap-3 bg-gradient-to-b from-blue-50/70 to-white">
                    <span className="h-12 w-12 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-sm">
                      {frame.icon}
                    </span>
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-[#102B46]">
                        National Institute of Open Schooling
                      </p>
                      <p className="text-[11px] text-[#64748B] leading-relaxed">
                        Institutional updates, national conferences, MoUs &amp; career notifications on LinkedIn.
                      </p>
                    </div>
                    <a
                      href={frame.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-[11px] font-bold transition-colors"
                    >
                      <span>View on LinkedIn</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
