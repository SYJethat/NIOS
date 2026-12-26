"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Share2,
  Smartphone,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

type PortalCategory = "Web Portals" | "Social Media" | "Android Apps";

interface OfficialDirectoryItem {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  category: PortalCategory;
  extraUrl?: string;
  extraLabel?: string;
}

const OFFICIAL_DIRECTORY_ITEMS: OfficialDirectoryItem[] = [
  // 10 Official Web Portals
  { id: "wp-1", name: "NIOS Official Website", subtitle: "www.nios.ac.in", url: "https://www.nios.ac.in/", category: "Web Portals" },
  { id: "wp-2", name: "Online Admission (Academic & OBE)", subtitle: "sdmis.nios.ac.in", url: "https://sdmis.nios.ac.in/", category: "Web Portals" },
  { id: "wp-3", name: "Vocational Courses Portal", subtitle: "voc.nios.ac.in", url: "https://voc.nios.ac.in/", category: "Web Portals" },
  { id: "wp-4", name: "ASHA Certification Programme", subtitle: "asha.nios.ac.in", url: "https://asha.nios.ac.in/", category: "Web Portals" },
  { id: "wp-5", name: "Online Accreditation (e-Accr)", subtitle: "eaccr.nios.ac.in", url: "https://eaccr.nios.ac.in/", category: "Web Portals" },
  { id: "wp-6", name: "Exam Centres Registration", subtitle: "exams.nios.ac.in", url: "https://exams.nios.ac.in/", category: "Web Portals" },
  { id: "wp-7", name: "Online Examination Results", subtitle: "results.nios.ac.in", url: "https://results.nios.ac.in/", category: "Web Portals" },
  { id: "wp-8", name: "Gender Green Teacher", subtitle: "ggt.nios.ac.in", url: "https://ggt.nios.ac.in/", category: "Web Portals" },
  { id: "wp-9", name: "Aarambhika Certificate Course", subtitle: "aarambhika.nios.ac.in", url: "https://aarambhika.nios.ac.in/", category: "Web Portals" },
  { id: "wp-10", name: "Bridge Course (Primary Teachers)", subtitle: "bridge.nios.ac.in", url: "https://bridge.nios.ac.in/", category: "Web Portals" },

  // 4 Official Social Media Handles
  { id: "sm-1", name: "NIOS Official Facebook", subtitle: "facebook.com/NIOSHQ", url: "https://www.facebook.com/NIOSHQ", category: "Social Media" },
  { id: "sm-2", name: "NIOS Official X (Twitter)", subtitle: "x.com/niostwit", url: "https://x.com/niostwit", category: "Social Media" },
  { id: "sm-3", name: "NIOS Official YouTube", subtitle: "@nationalinstituteofopensch3427", url: "https://www.youtube.com/@nationalinstituteofopensch3427", category: "Social Media" },
  { id: "sm-4", name: "NIOS Official Instagram", subtitle: "instagram.com/nioshq", url: "https://www.instagram.com/nioshq/", category: "Social Media" },

  // 3 Official Android Apps
  { id: "ap-1", name: "NIOS नियमन (Niyaman) App", subtitle: "Google Play • e-Accreditation", url: "https://play.google.com/store/apps/details?id=in.ac.nios.niyaman", category: "Android Apps" },
  { id: "ap-2", name: "NIOS \"Darpan App\"", subtitle: "Download Android APK", url: "https://nios.ac.in/media/documents/notification/yr2025/darpan_03_01_25.zip", category: "Android Apps" },
  { id: "ap-3", name: "NIOS Netra App", subtitle: "Exam Centre Inspection APK", url: "https://nios.ac.in/media/documents/notification/yr2026/NIOS_Netra_v2_Final.zip", category: "Android Apps", extraUrl: "https://nios.ac.in/media/documents/notification/yr2026/NIOS_Netra_Manual.pdf", extraLabel: "User Manual (PDF)" },
];

const CATEGORIES: Array<"All" | PortalCategory> = [
  "All",
  "Web Portals",
  "Social Media",
  "Android Apps",
];

const CATEGORY_META: Record<
  PortalCategory,
  { circleBg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  "Web Portals": { circleBg: "bg-[#174F7A]", icon: Globe },
  "Social Media": { circleBg: "bg-[#B45309]", icon: Share2 },
  "Android Apps": { circleBg: "bg-[#15803D]", icon: Smartphone },
};

export function OfficialPortalsStripSection() {
  const [selectedCat, setSelectedCat] = useState<"All" | PortalCategory>("All");
  const rowRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (selectedCat === "All") return OFFICIAL_DIRECTORY_ITEMS;
    return OFFICIAL_DIRECTORY_ITEMS.filter((item) => item.category === selectedCat);
  }, [selectedCat]);

  const scrollRow = (dir: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="official-portals-strip-heading"
      className="py-7 sm:py-9 bg-white border-b border-[#E2E7ED] overflow-x-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="space-y-4">
          {/* Header + Centered Category Tabs + View All */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#174F7A]">
                Verified Official Ecosystem (17 Links)
              </p>
              <h2
                id="official-portals-strip-heading"
                className="text-lg sm:text-xl font-extrabold text-[#102B46] mt-0.5"
              >
                Official NIOS Portals, Social &amp; Android Apps
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div
                className="flex flex-wrap gap-1"
                role="tablist"
                aria-label="Filter official NIOS portals"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCat === cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${selectedCat === cat
                        ? "bg-[#102B46] text-white border-[#102B46]"
                        : "bg-[#F8FAFC] text-[#102B46] border-[#E2E7ED] hover:border-[#174F7A]"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <Link
                href="/official-portals"
                className="inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-[#E89B32] text-[#102B46] text-[11px] font-extrabold hover:bg-[#D97706] transition-colors shrink-0"
              >
                Directory →
              </Link>
            </div>
          </div>

          {/* Horizontal Scrollable Circular-Icon Cards */}
          <div className="relative">
            <div
              ref={rowRef}
              className="flex flex-nowrap gap-3.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1"
            >
              {filtered.map((item) => {
                const meta = CATEGORY_META[item.category];
                const Icon = meta.icon;
                return (
                  <div
                    key={item.id}
                    className="group shrink-0 snap-start min-w-[240px] sm:min-w-[260px] max-w-[280px] bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl px-4 py-3 hover:bg-white hover:border-[#174F7A] hover:shadow-sm transition-all flex items-center gap-3.5"
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`h-11 w-11 rounded-full ${meta.circleBg} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                      aria-label={item.name}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </a>

                    <div className="min-w-0 flex-1">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]"
                      >
                        <span className="truncate">{item.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-60" />
                      </a>
                      <p className="text-[11px] font-medium text-[#64748B] truncate mt-0.5">
                        {item.subtitle}
                      </p>
                      {item.extraUrl && (
                        <a
                          href={item.extraUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-[10px] font-bold text-[#174F7A] hover:underline mt-0.5"
                        >
                          {item.extraLabel} →
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll official portals left"
              className="hidden sm:flex absolute left-1 sm:-left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-[#E2E7ED] text-[#102B46] items-center justify-center shadow-md hover:border-[#174F7A] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll official portals right"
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
