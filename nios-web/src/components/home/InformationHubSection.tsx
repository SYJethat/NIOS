"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight } from "lucide-react";
import { REGIONAL_CENTRES, RegionalCentre } from "@/data/regional-centres";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

const ZONE_FILTERS: Array<"All" | RegionalCentre["zone"]> = [
  "All",
  "North",
  "South",
  "East",
  "West",
  "Central",
  "North-East",
];

export function InformationHubSection() {
  const [zoneFilter, setZoneFilter] = useState<"All" | RegionalCentre["zone"]>("All");
  const rcRowRef = useRef<HTMLDivElement>(null);

  const filteredCentres =
    zoneFilter === "All"
      ? REGIONAL_CENTRES
      : REGIONAL_CENTRES.filter((rc) => rc.zone === zoneFilter);

  const scrollCentres = (dir: -1 | 1) => {
    const el = rcRowRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="regional-centres-strip-heading"
      className="py-7 sm:py-9 bg-white overflow-x-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="space-y-4">
          <div className="flex flex-col items-center text-center gap-3">
            <h2
              id="regional-centres-strip-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#102B46]"
            >
              Regional Centres
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <div
                className="flex flex-wrap items-center justify-center gap-1.5"
                role="tablist"
                aria-label="Filter regional centres by zone"
              >
                {ZONE_FILTERS.map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    role="tab"
                    aria-selected={zoneFilter === zone}
                    onClick={() => setZoneFilter(zone)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors border cursor-pointer ${zoneFilter === zone
                      ? "bg-[#102B46] text-white border-[#102B46]"
                      : "bg-white text-[#102B46] border-[#E2E7ED] hover:border-[#174F7A]"
                      }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>

              <Link
                href="/regional-centres"
                className="inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-white border border-[#174F7A]/40 text-[11px] font-bold text-[#174F7A] hover:bg-[#174F7A] hover:text-white transition-colors shrink-0"
              >
                View All →
              </Link>
            </div>
          </div>

          {/* Horizontal Scrollable Regional Centre Cards */}
          <div className="relative">
            <div
              ref={rcRowRef}
              className="flex flex-nowrap gap-3.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1"
            >
              {filteredCentres.map((rc) => (
                <a
                  key={rc.code}
                  href={rc.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 snap-start min-w-[215px] sm:min-w-[235px] max-w-[260px] bg-white border border-[#E2E7ED] rounded-xl px-4 py-3 hover:border-[#174F7A] hover:shadow-sm transition-all flex items-center gap-3.5"
                >
                  <div className="h-11 w-11 rounded-full bg-[#EEF2FF] text-[#174F7A] flex items-center justify-center shrink-0 group-hover:bg-[#102B46] group-hover:text-white transition-colors">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] truncate">
                      {rc.city}
                    </p>
                    <p className="text-[11px] font-medium text-[#64748B] truncate mt-0.5">
                      {rc.code.startsWith("SC") ? rc.code : `RC-${rc.code}`} • {rc.state}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollCentres(-1)}
              aria-label="Scroll regional centres left"
              className="hidden sm:flex absolute left-1 sm:-left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-[#E2E7ED] text-[#102B46] items-center justify-center shadow-md hover:border-[#174F7A] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCentres(1)}
              aria-label="Scroll regional centres right"
              className="flex absolute right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-[#E2E7ED] text-[#102B46] items-center justify-center shadow-md hover:border-[#174F7A] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
