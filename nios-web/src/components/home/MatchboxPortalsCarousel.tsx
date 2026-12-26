"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import { ACADEMIC_PROGRAMMES } from "@/data/programmes";

const MATCHBOX_PROGRAMMES = [
  ...ACADEMIC_PROGRAMMES.slice(0, 4),
  {
    id: "life-enrichment",
    code: "Community & Holistic",
    title: "Life Enrichment",
    description:
      "Community-oriented, Yoga, Indian Culture & Heritage, and Paripoorna programmes designed for lifelong personal and social growth.",
    href: "/programmes",
  },
];

const PROGRAMME_THEMES = [
  { sleeveBg: "bg-[#9BB8C0]", text: "text-[#102B46]", border: "border-[#102B46]/25", badge: "O", icon: BookOpen },
  { sleeveBg: "bg-[#9DB99C]", text: "text-[#102B46]", border: "border-[#102B46]/25", badge: "X", icon: GraduationCap },
  { sleeveBg: "bg-[#E6B87D]", text: "text-[#102B46]", border: "border-[#102B46]/25", badge: "XII", icon: Award },
  { sleeveBg: "bg-[#4F62C0]", text: "text-white", border: "border-white/35", badge: "V", icon: Briefcase },
  { sleeveBg: "bg-[#7C6BA8]", text: "text-white", border: "border-white/35", badge: "L", icon: HeartHandshake },
];

export function MatchboxPortalsCarousel() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const total = MATCHBOX_PROGRAMMES.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    const raf = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
    };
  }, []);

  const sleeveWidth = isMobile ? 144 : 230;
  const openWidth = isMobile ? 336 : 536;
  const trayOffset = isMobile ? 140 : 226;

  const selectPortal = (idx: number) => {
    setOpenIdx(idx);
    requestAnimationFrame(() => {
      itemRefs.current[idx]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    });
  };

  const stepPortal = (dir: -1 | 1) => {
    selectPortal((openIdx + dir + total) % total);
  };

  return (
    <div className="w-full py-4">
      {/* All 5 Large Matchbox Programmes Spanning Full Width on a Single Row */}
      <div className="flex flex-nowrap items-center justify-start 2xl:justify-between gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-2 sm:px-0 py-3">
        {MATCHBOX_PROGRAMMES.map((prog, idx) => {
          const theme = PROGRAMME_THEMES[idx % PROGRAMME_THEMES.length];
          const Icon = theme.icon;
          const isOpen = openIdx === idx;
          const numLabel = `NO. ${String(idx + 1).padStart(2, "0")}`;

          return (
            <motion.div
              key={prog.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              initial={false}
              animate={{ width: isOpen ? openWidth : sleeveWidth }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
              className="relative flex items-stretch shrink-0 snap-center"
            >
              {/* 3D Recessed Sliding Inner Tray */}
              <motion.div
                initial={false}
                animate={{
                  x: isOpen ? trayOffset : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 240, damping: 28 }}
                className="absolute left-0 top-1.5 bottom-1.5 w-[196px] sm:w-[310px] bg-gradient-to-b from-[#CFC7BC] via-[#DDD6CC] to-[#EAE4DC] border-y-[7px] border-r-[9px] border-white shadow-[inset_8px_6px_14px_rgba(0,0,0,0.22),0_8px_18px_rgba(0,0,0,0.12)] py-4 px-4 sm:px-5 flex flex-col justify-between z-0"
                style={{ pointerEvents: isOpen ? "auto" : "none" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="h-8 w-8 rounded-lg bg-[#102B46] text-white flex items-center justify-center shadow-sm shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold text-[#102B46]/85 truncate">
                    {prog.code}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] font-semibold text-[#252E38] leading-snug line-clamp-4">
                  {prog.description}
                </p>

                <Link
                  href={prog.href}
                  className="inline-flex w-full items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shadow-xs"
                >
                  <span>Explore Programme</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </motion.div>

              {/* Outer Matchbox Sleeve (144x168 mobile, 230x210 desktop) */}
              <button
                type="button"
                onClick={() => selectPortal(idx)}
                aria-expanded={isOpen}
                className={`relative z-10 w-[144px] h-[168px] sm:w-[230px] sm:h-[210px] ${theme.sleeveBg} ${theme.text} shadow-[0_12px_26px_rgba(16,43,70,0.2)] flex flex-col justify-between p-2.5 text-left cursor-pointer focus-visible:outline-2`}
              >
                <div className={`w-full h-full border ${theme.border} p-3 sm:p-4 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[11px] font-bold tracking-wider opacity-85">
                      {numLabel}
                    </span>
                    <span className={`h-7 w-7 rounded-full border ${theme.border} flex items-center justify-center text-[11px] font-extrabold`}>
                      {theme.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold tracking-tight leading-snug line-clamp-2">
                      {prog.title}
                    </h3>
                    <p className="text-[11px] font-semibold opacity-85 mt-1.5 truncate">
                      {prog.code}
                    </p>
                  </div>
                </div>

                {/* Textured Striker Spine */}
                <div
                  aria-hidden="true"
                  className="-mx-2 -mb-2 h-2.5 bg-[#4A3628] border-t border-black/20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, transparent 2px, transparent 4px)",
                  }}
                />
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Counter & Circular Arrows */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {/* <span className="text-xs font-mono font-bold text-[#697586] mr-1">
          <strong className="text-[#102B46]">{String(openIdx + 1).padStart(2, "0")}</strong> /{" "}
          {String(total).padStart(2, "0")}
        </span> */}

        <button
          type="button"
          onClick={() => stepPortal(-1)}
          aria-label="Previous portal"
          className="h-9 w-9 rounded-full border border-[#CBD5E1] bg-white text-[#102B46] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors flex items-center justify-center shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stepPortal(1)}
          aria-label="Next portal"
          className="h-9 w-9 rounded-full border-2 border-[#1D4ED8] bg-white text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors flex items-center justify-center shadow-xs"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
