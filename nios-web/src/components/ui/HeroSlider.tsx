"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES, type HeroSlide } from "@/data/homepage";

const SLIDE_DURATION_MS = 6000;
const VISIBLE_OFFSETS = [-2, -1, 0, 1, 2] as const;

export function HeroSlider({ slides }: { slides?: HeroSlide[] }) {
  const slideList = slides && slides.length > 0 ? slides : HERO_SLIDES;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = slideList.length;

  const goTo = (nextIdx: number) => {
    setIndex((nextIdx + total) % total);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, [paused, total]);

  const activeSlide = slideList[index % total];

  return (
    <section
      aria-label="Featured Institutional Highlights"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#E5ECF7] via-[#EEF3FA] to-white py-3 sm:py-5 border-b border-[#E2E7ED]"
    >
      {/* Subtle ambient glow behind the center card */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top,_rgba(23,79,122,0.12),_transparent_65%)]"
        aria-hidden="true"
      />

      {/* Continuous Stacked Card Track */}
      <div className="relative mx-auto w-full flex items-center justify-center">
        {/* Invisible sizer matching exact 2700x850 aspect ratio */}
        <div
          className="w-[96%] sm:w-[88%] lg:w-[86%] max-w-[1440px] aspect-[2700/850] invisible pointer-events-none"
          aria-hidden="true"
        />

        <AnimatePresence initial={false}>
          {VISIBLE_OFFSETS.map((offset) => {
            const slideIdx = (index + offset + total) % total;
            const item = slideList[slideIdx];
            const isCenter = offset === 0;
            const isExternal = item.primaryCta.href.startsWith("http");

            const xPercent =
              offset === 0
                ? "0%"
                : offset === -1
                ? "-94%"
                : offset === 1
                ? "94%"
                : offset < -1
                ? "-188%"
                : "188%";

            const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.93 : 0.86;
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.52 : 0;
            const zIndex = isCenter ? 20 : Math.abs(offset) === 1 ? 10 : 0;

            return (
              <motion.div
                key={item.id}
                initial={{ x: xPercent, scale, opacity: 0 }}
                animate={{ x: xPercent, scale, opacity, zIndex }}
                exit={{ opacity: 0, scale: 0.86 }}
                transition={{
                  x: { type: "spring", stiffness: 230, damping: 28 },
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.35 },
                }}
                style={{ zIndex }}
                className={`absolute w-[96%] sm:w-[88%] lg:w-[86%] max-w-[1440px] aspect-[2700/850] rounded-xl sm:rounded-2xl overflow-hidden bg-white ${
                  isCenter
                    ? "shadow-[0_16px_44px_rgba(16,43,70,0.18)] ring-1 ring-black/5"
                    : "hidden sm:block shadow-md cursor-pointer"
                }`}
              >
                {isCenter ? (
                  isExternal ? (
                    <a
                      href={item.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.title}
                      className="block relative w-full h-full cursor-pointer"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 640px) 96vw, 86vw"
                        className="object-cover object-center"
                      />
                    </a>
                  ) : (
                    <Link
                      href={item.primaryCta.href}
                      aria-label={item.title}
                      className="block relative w-full h-full cursor-pointer"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 640px) 96vw, 86vw"
                        className="object-cover object-center"
                      />
                    </Link>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => goTo(index + offset)}
                    aria-label={
                      offset < 0
                        ? `Previous slide: ${item.title}`
                        : `Next slide: ${item.title}`
                    }
                    className="block relative w-full h-full cursor-pointer"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="86vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-white/25 hover:bg-white/10 transition-colors" />
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Overlay Controls anchored to the Center Active Card */}
        <div className="pointer-events-none absolute z-30 w-[96%] sm:w-[88%] lg:w-[86%] max-w-[1440px] aspect-[2700/850]">
          {/* Animated Slide Progress Bar */}
          {!paused && (
            <div className="absolute bottom-0 inset-x-0 h-[3px] w-full overflow-hidden rounded-b-xl sm:rounded-b-2xl bg-black/5">
              <motion.div
                key={`${activeSlide.id}-progress`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                className="h-full bg-[#174F7A]"
              />
            </div>
          )}

          {/* Bottom-Left Slide Counter Pill */}
          <div className="absolute bottom-2.5 left-3 sm:bottom-3.5 sm:left-4">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#102B46] text-[10px] sm:text-[11px] font-bold shadow-sm ring-1 ring-black/5 tabular-nums">
              {index + 1} / {total}
            </span>
          </div>

          {/* Bottom-Right Circular White Controls (< || >) */}
          <div className="pointer-events-auto absolute bottom-2.5 right-3 sm:bottom-3.5 sm:right-4 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#174F7A] text-[#102B46] hover:text-white shadow-md ring-1 ring-black/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slider" : "Pause slider"}
              className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#174F7A] text-[#102B46] hover:text-white shadow-md ring-1 ring-black/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              ) : (
                <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#174F7A] text-[#102B46] hover:text-white shadow-md ring-1 ring-black/5 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
