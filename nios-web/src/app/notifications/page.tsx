"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Briefcase,
  Calendar,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { Pagination } from "@/components/ui/Pagination";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { NOTIFICATIONS, NotificationCategory, type NotificationItem } from "@/data/notifications";

const CATEGORIES: Array<"All" | NotificationCategory> = [
  "All",
  "Notification",
  "Circular",
  "Tender",
  "Recruitment",
];
const YEARS = ["All", "2026", "2025", "2024", "2023"];
const PAGE_SIZE = 15;

const CATEGORY_STYLES: Record<
  string,
  {
    link: string;
    badge: string;
    rowHover: string;
    accent: string;
    icon: string;
  }
> = {
  Notification: {
    link: "text-blue-700 group-hover:text-blue-900",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    rowHover: "hover:bg-blue-50/50",
    accent: "border-l-blue-600",
    icon: "text-blue-600",
  },
  Circular: {
    link: "text-indigo-700 group-hover:text-indigo-900",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    rowHover: "hover:bg-indigo-50/50",
    accent: "border-l-indigo-600",
    icon: "text-indigo-600",
  },
  Tender: {
    link: "text-amber-700 group-hover:text-amber-900",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    rowHover: "hover:bg-amber-50/50",
    accent: "border-l-amber-500",
    icon: "text-amber-600",
  },
  Recruitment: {
    link: "text-emerald-700 group-hover:text-emerald-900",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    rowHover: "hover:bg-emerald-50/50",
    accent: "border-l-emerald-600",
    icon: "text-emerald-600",
  },
};

const DEFAULT_CATEGORY_STYLE = CATEGORY_STYLES.Notification;

export default function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>(NOTIFICATIONS);
  const [category, setCategory] = useState<"All" | NotificationCategory>("All");
  const [year, setYear] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("/api/notifications?limit=100")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items?.length) {
          setItems(
            data.items.map((r: Record<string, unknown>) => ({
              id: String(r.id),
              title: String(r.title),
              category: String(r.category) as NotificationCategory,
              date: String(r.published_date || r.year || ""),
              year: String(r.year || "2026"),
              department: String(r.department || "Administration"),
              href: String(r.href),
              isNew: Boolean(r.is_new),
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | NotificationCategory, number> = {
      All: items.length,
      Notification: 0,
      Circular: 0,
      Tender: 0,
      Recruitment: 0,
    };
    for (const n of items) {
      if (n.category in counts) counts[n.category] += 1;
    }
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((n) => {
      const okCat = category === "All" || n.category === category;
      const okYear = year === "All" || n.year === year;
      const okQ =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.department.toLowerCase().includes(q);
      return okCat && okYear && okQ;
    });
  }, [items, category, year, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hasFilters = category !== "All" || year !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setCategory("All");
    setYear("All");
    setQuery("");
    setPage(1);
  };

  return (
    <InnerPageShell
      title="Notifications, Circulars & Official Notices"
      subtitle="Search and filter official NIOS notifications, administrative circulars, tenders, and recruitment announcements."
      breadcrumbs={[{ label: "Notifications" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Quick Category Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => {
            setCategory("All");
            setPage(1);
          }}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            category === "All"
              ? "bg-[#102B46] text-white border-[#102B46] shadow-md"
              : "bg-white text-[#102B46] border-[#E2E7ED] hover:border-[#174F7A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <Bell
              className={`w-4 h-4 ${category === "All" ? "text-[#E89B32]" : "text-[#174F7A]"}`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{categoryCounts.All}</span>
          </div>
          <p className="text-xs font-bold mt-2">All Official Notices</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setCategory("Notification");
            setPage(1);
          }}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            category === "Notification"
              ? "bg-[#174F7A] text-white border-[#174F7A] shadow-md"
              : "bg-blue-50/70 text-[#102B46] border-blue-200 hover:border-[#174F7A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <FileCheck2
              className={`w-4 h-4 ${
                category === "Notification" ? "text-[#E89B32]" : "text-blue-700"
              }`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{categoryCounts.Notification}</span>
          </div>
          <p className="text-xs font-bold mt-2">Notifications</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setCategory("Tender");
            setPage(1);
          }}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            category === "Tender"
              ? "bg-[#B45309] text-white border-[#B45309] shadow-md"
              : "bg-amber-50/80 text-[#102B46] border-amber-200 hover:border-amber-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <FileSpreadsheet
              className={`w-4 h-4 ${category === "Tender" ? "text-white" : "text-amber-700"}`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{categoryCounts.Tender}</span>
          </div>
          <p className="text-xs font-bold mt-2">Tender Notices</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setCategory("Recruitment");
            setPage(1);
          }}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            category === "Recruitment"
              ? "bg-emerald-700 text-white border-emerald-700 shadow-md"
              : "bg-emerald-50/80 text-[#102B46] border-emerald-200 hover:border-emerald-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <Briefcase
              className={`w-4 h-4 ${
                category === "Recruitment" ? "text-white" : "text-emerald-700"
              }`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{categoryCounts.Recruitment}</span>
          </div>
          <p className="text-xs font-bold mt-2">Vacancies &amp; Jobs</p>
        </button>
      </div>

      {/* Fake Website Public Safety Callout */}
      <Link
        href="/fake-website"
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200 border-l-4 border-l-rose-600 hover:bg-rose-100/70 transition-colors"
      >
        <div className="flex items-start sm:items-center gap-3">
          <span className="h-9 w-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-rose-800">
              Important Public Advisory
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#102B46]">
              Beware of Fake Websites, YouTube &amp; Telegram Channels impersonating NIOS.
            </p>
          </div>
        </div>
        <span className="text-xs font-extrabold text-rose-700 group-hover:underline shrink-0 self-end sm:self-center">
          View Advisory List →
        </span>
      </Link>

      {/* Search & Filter Toolbar */}
      <div className="p-4 sm:p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3.5 shadow-2xs">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#697586] absolute left-3.5 top-3"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search notifications by title or department..."
              aria-label="Search notifications"
              className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by year"
              className="h-10 px-3.5 text-xs sm:text-sm font-semibold bg-white border border-[#E2E7ED] rounded-lg text-[#102B46] focus:border-[#174F7A] focus:outline-none"
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y === "All" ? "All Years" : `Year ${y}`}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-white border border-[#E2E7ED] text-xs font-bold text-[#64748B] hover:text-[#102B46] hover:border-[#102B46] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  category === c
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                {c} ({categoryCounts[c]})
              </button>
            ))}
          </div>

          <p className="text-xs font-semibold text-[#64748B]">
            Showing <strong className="text-[#102B46]">{paginated.length}</strong> of{" "}
            <strong className="text-[#102B46]">{filtered.length}</strong> results
          </p>
        </div>
      </div>

      {/* Results List (Blue Links, No Cards) */}
      <div>
        {paginated.length === 0 ? (
          <div className="p-10 text-center bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
            <p className="text-sm font-semibold text-[#64748B]">
              No notifications matched your current filter criteria.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
            <ul className="divide-y divide-[#E2E7ED]">
              {paginated.map((item) => {
                const isInternal = item.href.startsWith("/");
                const isPdf = item.href.toLowerCase().endsWith(".pdf");
                const style =
                  CATEGORY_STYLES[item.category] ?? DEFAULT_CATEGORY_STYLE;

                const linkContent = (
                  <div
                    className={`flex items-start justify-between gap-4 px-5 py-3.5 border-l-4 ${style.accent} ${style.rowHover} transition-colors group`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      {isPdf ? (
                        <FileText
                          className={`w-4 h-4 shrink-0 mt-0.5 ${style.icon}`}
                          aria-hidden="true"
                        />
                      ) : (
                        <ExternalLink
                          className={`w-4 h-4 shrink-0 mt-0.5 ${style.icon}`}
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 space-y-1.5">
                        <span
                          className={`text-sm font-semibold ${style.link} group-hover:underline underline-offset-4 leading-snug block`}
                        >
                          {item.title}
                        </span>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#64748B]">
                          <span
                            className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${style.badge}`}
                          >
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#E89B32]" aria-hidden="true" />
                            <span>{item.date || item.year}</span>
                          </span>
                          <span>•</span>
                          <span>{item.department}</span>
                        </div>
                      </div>
                    </div>

                    {item.isNew && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold uppercase tracking-wide shrink-0 self-center">
                        New
                      </span>
                    )}
                  </div>
                );

                return (
                  <li key={item.id}>
                    {isInternal ? (
                      <Link href={item.href} className="block">
                        {linkContent}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {linkContent}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </InnerPageShell>
  );
}
