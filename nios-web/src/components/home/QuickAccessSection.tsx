"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { QuickAccessCard } from "@/components/ui/QuickAccessCard";
import {
  MotionCardItem,
  MotionTextReveal,
} from "@/components/ui/MotionPrimitives";
import { QUICK_ACCESS_ITEMS, type QuickAccessItem } from "@/data/homepage";

export function QuickAccessSection({ items }: { items?: QuickAccessItem[] }) {
  const quickItems = items && items.length > 0 ? items : QUICK_ACCESS_ITEMS;
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.75));
    el.scrollTo({
      left: el.scrollLeft + dir * step,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-labelledby="quick-access-heading"
      className="relative z-30 py-8 sm:py-12 bg-white"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionTextReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-5 sm:mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#174F7A]">
              Digital Learner Gateway
            </p>
            <h2
              id="quick-access-heading"
              className="text-2xl sm:text-3xl font-bold text-[#102B46] mt-1"
            >
              Quick Access Services
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#697586] max-w-md">
            Direct access to admissions, public &amp; on-demand examinations, results, and free study materials.
          </p>
        </MotionTextReveal>

        <div className="relative">
          {/* Extra top & side padding inside scroll track prevents tooltips from clipping */}
          <div
            ref={sliderRef}
            className="flex flex-nowrap md:grid md:grid-cols-6 lg:grid-cols-12 items-start gap-3 sm:gap-4 overflow-x-auto md:overflow-visible no-scrollbar pt-24 -mt-20 pb-2 px-6 md:px-0 -mx-2 md:mx-0 scroll-smooth"
          >
            {quickItems.map((item) => (
              <MotionCardItem
                key={item.id}
                className="w-[104px] sm:w-[116px] md:w-auto shrink-0 relative z-10 hover:z-[90] focus-within:z-[90]"
              >
                <QuickAccessCard
                  title={item.title}
                  description={item.description}
                  href={item.href}
                  external={item.external}
                  icon={item.icon}
                  accent={item.accent}
                />
              </MotionCardItem>
            ))}
          </div>

          {/* Mobile Slider Left / Right Arrows (< md) */}
          <button
            type="button"
            onClick={() => scrollSlider(-1)}
            aria-label="Scroll quick access services left"
            className="flex md:hidden absolute left-0 top-[44%] -translate-y-1/2 z-[95] w-8 h-8 rounded-full bg-white/95 border border-[#DCE5F0] text-[#102B46] items-center justify-center shadow-md hover:bg-[#174F7A] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollSlider(1)}
            aria-label="Scroll quick access services right"
            className="flex md:hidden absolute right-0 top-[44%] -translate-y-1/2 z-[95] w-8 h-8 rounded-full bg-white/95 border border-[#DCE5F0] text-[#102B46] items-center justify-center shadow-md hover:bg-[#174F7A] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
