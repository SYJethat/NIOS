"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  Search,
  Video,
} from "lucide-react";
import {
  COURSE_MATERIALS,
  CourseMaterialCategory,
} from "@/data/course-materials";

export interface LiveCourseMaterial {
  id: string;
  level: string;
  subject_code: string;
  subject_name: string;
  medium: string;
  pdf_url: string;
  video_url: string;
  sign_lang_url: string;
}

const CATEGORIES: Array<"All" | CourseMaterialCategory> = [
  "All",
  "Secondary",
  "Sr. Secondary",
  "Vocational",
  "Special & General",
];

const BADGE_STYLE: Record<CourseMaterialCategory, string> = {
  Secondary: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Sr. Secondary": "bg-blue-50 text-blue-700 border-blue-200",
  Vocational: "bg-amber-50 text-amber-800 border-amber-200",
  "Special & General": "bg-purple-50 text-purple-700 border-purple-200",
};

const POPULAR_MEDIUMS = [
  "All",
  "English",
  "Hindi",
  "Urdu",
  "Bengali",
  "Tamil",
  "Telugu",
  "Gujarati",
  "Marathi",
  "Odia",
  "Punjabi",
  "Malayalam",
];

const LIVE_PAGE_SIZE = 12;
const MODULE_PAGE_SIZE = 12;

export function StudyMaterialsBrowser({
  initialLiveItems,
}: {
  initialLiveItems?: LiveCourseMaterial[];
}) {
  const [category, setCategory] = useState<"All" | CourseMaterialCategory>("All");
  const [query, setQuery] = useState("");
  const [modulePage, setModulePage] = useState(1);

  // Live database course materials state
  const [liveItems, setLiveItems] = useState<LiveCourseMaterial[]>(
    initialLiveItems ?? []
  );
  const [liveLoading, setLiveLoading] = useState(!initialLiveItems?.length);
  const [liveLevel, setLiveLevel] = useState("All");
  const [liveMedium, setLiveMedium] = useState("All");
  const [liveQuery, setLiveQuery] = useState("");
  const [livePage, setLivePage] = useState(1);

  useEffect(() => {
    fetch("/api/course-materials")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items)) {
          setLiveItems(data.items);
        }
      })
      .catch(() => {})
      .finally(() => setLiveLoading(false));
  }, []);

  const liveLevels = useMemo(() => {
    const counts = new Map<string, number>();
    liveItems.forEach((m) => {
      if (m.level) counts.set(m.level, (counts.get(m.level) ?? 0) + 1);
    });
    return [
      { label: "All", count: liveItems.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [liveItems]);

  const filteredLive = useMemo(() => {
    const q = liveQuery.trim().toLowerCase();
    const med = liveMedium.toLowerCase();
    return liveItems.filter((item) => {
      const okLvl = liveLevel === "All" || item.level === liveLevel;
      const okMed =
        liveMedium === "All" ||
        (item.medium || "").toLowerCase().includes(med) ||
        item.subject_name.toLowerCase().includes(med);
      const okQ =
        !q ||
        item.subject_name.toLowerCase().includes(q) ||
        (item.subject_code || "").toLowerCase().includes(q) ||
        (item.medium || "").toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q);
      return okLvl && okMed && okQ;
    });
  }, [liveItems, liveLevel, liveMedium, liveQuery]);

  const totalLivePages = Math.max(1, Math.ceil(filteredLive.length / LIVE_PAGE_SIZE));
  const safeLivePage = Math.min(livePage, totalLivePages);
  const paginatedLive = filteredLive.slice(
    (safeLivePage - 1) * LIVE_PAGE_SIZE,
    safeLivePage * LIVE_PAGE_SIZE
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSE_MATERIALS.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  const totalModulePages = Math.max(1, Math.ceil(filtered.length / MODULE_PAGE_SIZE));
  const safeModulePage = Math.min(modulePage, totalModulePages);
  const paginatedModules = filtered.slice(
    (safeModulePage - 1) * MODULE_PAGE_SIZE,
    safeModulePage * MODULE_PAGE_SIZE
  );

  return (
    <div className="space-y-10">
      {/* Live Database Course Materials Section */}
      <section
        id="live-materials"
        className="space-y-4 p-5 sm:p-6 bg-white border border-[#E2E7ED] rounded-xl shadow-2xs"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
              Published Digital Course Materials ({liveItems.length} Subjects)
            </h2>
            <p className="text-xs text-[#697586] mt-0.5">
              Live Self-Learning Materials (PDFs, Videos &amp; Indian Sign Language) managed via NIOS Admin CMS.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={liveQuery}
              onChange={(e) => {
                setLiveQuery(e.target.value);
                setLivePage(1);
              }}
              placeholder="Search subject, code, medium..."
              aria-label="Search published course materials"
              className="w-full h-9 pl-9 pr-3 text-xs bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
        </div>

        {/* Dynamic Level Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {liveLevels.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setLiveLevel(label);
                setLivePage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                liveLevel === label
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-[#F8FAFC] text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {label === "All" ? "All Levels" : label} ({count})
            </button>
          ))}
        </div>

        {/* Interactive Medium Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#64748B] mr-1">
            <Globe className="w-3.5 h-3.5 text-[#E89B32]" aria-hidden="true" />
            Medium:
          </span>
          {POPULAR_MEDIUMS.map((med) => (
            <button
              key={med}
              type="button"
              onClick={() => {
                setLiveMedium(med);
                setLivePage(1);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                liveMedium === med
                  ? "bg-[#174F7A] text-white border-[#174F7A]"
                  : "bg-white text-[#475569] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {med}
            </button>
          ))}
        </div>

        {liveLoading ? (
          <p className="py-8 text-center text-xs text-[#64748B]">
            Loading published course materials…
          </p>
        ) : paginatedLive.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#64748B]">
            No published course materials matched your filter.
          </p>
        ) : (
          <div className="border border-[#E2E7ED] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#102B46] text-white">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Level</th>
                    <th className="px-4 py-2.5 font-semibold">Code</th>
                    <th className="px-4 py-2.5 font-semibold">Subject</th>
                    <th className="px-4 py-2.5 font-semibold">Medium</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Resources</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E7ED]">
                  {paginatedLive.map((m) => (
                    <tr key={m.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-2.5 font-semibold text-[#174F7A]">
                        {m.level}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[#64748B]">
                        {m.subject_code || "—"}
                      </td>
                      <td className="px-4 py-2.5 font-bold text-[#102B46]">
                        {m.subject_name}
                      </td>
                      <td className="px-4 py-2.5 text-[#475569]">
                        {m.medium || "English / Hindi"}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          {m.pdf_url &&
                            (m.pdf_url.startsWith("/study-materials/") ? (
                              <Link
                                href={m.pdf_url}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 text-[#102B46] font-bold hover:bg-[#102B46] hover:text-white transition-colors"
                              >
                                <BookOpen className="w-3 h-3" />
                                <span>Module</span>
                              </Link>
                            ) : (
                              <a
                                href={m.pdf_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-50 text-blue-700 font-bold hover:bg-blue-700 hover:text-white transition-colors"
                              >
                                <FileText className="w-3 h-3" />
                                <span>PDF</span>
                              </a>
                            ))}
                          {m.video_url && (
                            <a
                              href={m.video_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-50 text-amber-800 font-bold hover:bg-amber-600 hover:text-white transition-colors"
                            >
                              <Video className="w-3 h-3" />
                              <span>Video</span>
                            </a>
                          )}
                          {m.sign_lang_url && (
                            <a
                              href={m.sign_lang_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-700 hover:text-white transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>ISL</span>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalLivePages > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#E2E7ED] bg-[#F8FAFC] text-xs text-[#64748B]">
                <span>
                  Page <strong className="text-[#102B46]">{safeLivePage}</strong> of{" "}
                  <strong className="text-[#102B46]">{totalLivePages}</strong> ({filteredLive.length} subjects)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeLivePage <= 1}
                    onClick={() => setLivePage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#E2E7ED] bg-white font-bold text-[#102B46] disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={safeLivePage >= totalLivePages}
                    onClick={() => setLivePage((p) => Math.min(totalLivePages, p + 1))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#E2E7ED] bg-white font-bold text-[#102B46] disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Course Material Module Pages */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#102B46]">
              Subject-Wise Course Modules ({COURSE_MATERIALS.length} Modules)
            </h2>
            <p className="text-xs text-[#697586] mt-0.5">
              Browse Secondary, Senior Secondary, Vocational, Regional Medium &amp; Special Course modules.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setModulePage(1);
              }}
              placeholder="Search module..."
              aria-label="Search online course modules"
              className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setModulePage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#697586]">
          Showing <strong className="text-[#102B46]">{paginatedModules.length}</strong> of{" "}
          <strong className="text-[#102B46]">{filtered.length}</strong> course material pages
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {paginatedModules.map((item) => (
            <Link
              key={item.slug}
              href={`/study-materials/${item.slug}`}
              className="group p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${BADGE_STYLE[item.category]}`}
                  >
                    {item.category}
                  </span>
                  <BookOpen className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
                </div>
                <h3 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A]">
                <span>View Course Material</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        {totalModulePages > 1 && (
          <div className="flex items-center justify-between pt-2 text-xs text-[#64748B]">
            <span>
              Page <strong className="text-[#102B46]">{safeModulePage}</strong> of{" "}
              <strong className="text-[#102B46]">{totalModulePages}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeModulePage <= 1}
                onClick={() => setModulePage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#E2E7ED] bg-white font-bold text-[#102B46] disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={safeModulePage >= totalModulePages}
                onClick={() => setModulePage((p) => Math.min(totalModulePages, p + 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#E2E7ED] bg-white font-bold text-[#102B46] disabled:opacity-40"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
