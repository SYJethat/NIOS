"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  ExternalLink,
  FileCheck2,
  FileText,
  RotateCcw,
  Search,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { NotificationCard } from "@/components/ui/NotificationCard";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { NOTIFICATIONS, type NotificationItem } from "@/data/notifications";

const YEARS = ["All", "2026", "2025", "2024", "2023"];

export function CircularsClientView() {
  const [dbItems, setDbItems] = useState<NotificationItem[]>(NOTIFICATIONS);

  useEffect(() => {
    fetch("/api/notifications?limit=100")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items && data.items.length > 0) {
          setDbItems(
            data.items.map((n: Record<string, unknown>) => ({
              id: String(n.id),
              title: String(n.title),
              category: n.category as NotificationItem["category"],
              date: String(n.published_date || n.year || "2026"),
              year: String(n.year || "2026"),
              department: String(n.department || "Administration"),
              href: String(n.href || "#"),
              isNew: Boolean(n.is_new),
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const allItems = useMemo(
    () =>
      dbItems.filter(
        (n) => n.category === "Circular" || n.category === "Notification"
      ),
    [dbItems]
  );

  const [typeFilter, setTypeFilter] = useState<"All" | "Circular" | "Notification">("All");
  const [year, setYear] = useState("All");
  const [query, setQuery] = useState("");

  const circularCount = allItems.filter((i) => i.category === "Circular").length;
  const notificationCount = allItems.filter((i) => i.category === "Notification").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const okType = typeFilter === "All" || item.category === typeFilter;
      const okYear = year === "All" || item.year === year;
      const okQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q);
      return okType && okYear && okQ;
    });
  }, [allItems, typeFilter, year, query]);

  const hasFilters = typeFilter !== "All" || year !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setTypeFilter("All");
    setYear("All");
    setQuery("");
  };

  return (
    <InnerPageShell
      title="Circulars & Office Orders"
      subtitle="Official administrative circulars, equivalence orders, and departmental directives issued by NIOS."
      breadcrumbs={[
        { label: "Notifications", href: "/notifications" },
        { label: "Circulars" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <button
          type="button"
          onClick={() => setTypeFilter("All")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            typeFilter === "All"
              ? "bg-[#102B46] text-white border-[#102B46] shadow-md"
              : "bg-white text-[#102B46] border-[#E2E7ED] hover:border-[#174F7A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <FileText
              className={`w-4 h-4 ${typeFilter === "All" ? "text-[#E89B32]" : "text-[#174F7A]"}`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{allItems.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">All Circulars &amp; Directives</p>
        </button>

        <button
          type="button"
          onClick={() => setTypeFilter("Circular")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            typeFilter === "Circular"
              ? "bg-[#174F7A] text-white border-[#174F7A] shadow-md"
              : "bg-indigo-50/70 text-[#102B46] border-indigo-200 hover:border-[#174F7A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <Building2
              className={`w-4 h-4 ${typeFilter === "Circular" ? "text-[#E89B32]" : "text-indigo-700"}`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{circularCount}</span>
          </div>
          <p className="text-xs font-bold mt-2">Administrative Office Orders</p>
        </button>

        <button
          type="button"
          onClick={() => setTypeFilter("Notification")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            typeFilter === "Notification"
              ? "bg-blue-700 text-white border-blue-700 shadow-md"
              : "bg-blue-50/70 text-[#102B46] border-blue-200 hover:border-blue-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <FileCheck2
              className={`w-4 h-4 ${typeFilter === "Notification" ? "text-[#E89B32]" : "text-blue-700"}`}
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold">{notificationCount}</span>
          </div>
          <p className="text-xs font-bold mt-2">Equivalence &amp; Public Notices</p>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 sm:p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3 shadow-2xs">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#697586] absolute left-3.5 top-3"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search circulars or equivalence orders..."
              aria-label="Search circulars"
              className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              aria-label="Filter circulars by year"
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
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by notice type">
            {(["All", "Circular", "Notification"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={typeFilter === t}
                onClick={() => setTypeFilter(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  typeFilter === t
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <p className="text-xs font-semibold text-[#64748B]">
            Showing <strong className="text-[#102B46]">{filtered.length}</strong> official{" "}
            {filtered.length === 1 ? "order" : "orders"}
          </p>
        </div>
      </div>

      {/* Circulars List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="p-10 text-center bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
            <p className="text-sm font-semibold text-[#64748B]">
              No circulars matched your filter criteria.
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
          filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
            >
              <NotificationCard item={item} />
            </motion.div>
          ))
        )}
      </div>

      {/* Official Archive CTA */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
            Official NIOS Repository
          </p>
          <p className="text-sm font-bold text-[#102B46] mt-0.5">
            Access historical Office Orders &amp; Circulars on nios.ac.in
          </p>
        </div>
        <a
          href="https://www.nios.ac.in/notice-boardoffice-order.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shrink-0 self-start sm:self-center"
        >
          <span>Open NIOS Notice Board</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </InnerPageShell>
  );
}
