"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Link,
  Search,
  Sparkles,
  X,
} from "lucide-react";

interface TenderItem {
  id: string;
  title: string;
  tender_no?: string;
  category: string;
  department?: string;
  description?: string;
  published_date?: string;
  start_date?: string | null;
  end_date?: string | null;
  year: string;
  status: "Active" | "Shortlisted" | "Closed" | "Archived";
  href: string;
  is_new: number;
}

export function TendersClientView() {
  const [items, setItems] = useState<TenderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [previewPdf, setPreviewPdf] = useState<TenderItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/tenders")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    const shortlisted = items.filter(
      (i) => i.status === "Shortlisted" || i.category.includes("Shortlist")
    ).length;
    const active = items.filter((i) => i.status === "Active").length;
    const corrigendum = items.filter((i) =>
      i.category.includes("Corrigendum")
    ).length;
    return { total: items.length, active, shortlisted, corrigendum };
  }, [items]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const years = useMemo(() => {
    const set = new Set<string>();
    for (const item of items) {
      if (item.year) set.add(item.year);
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchFilter =
        activeFilter === "All"
          ? true
          : activeFilter === "Shortlisted"
          ? item.status === "Shortlisted" || item.category.includes("Shortlist")
          : activeFilter === "Active"
          ? item.status === "Active"
          : item.category === activeFilter;
      const matchYear = yearFilter === "All" || item.year === yearFilter;
      const matchQ =
        !q ||
        `${item.title} ${item.tender_no || ""} ${item.category} ${item.description || ""} ${item.year}`
          .toLowerCase()
          .includes(q);
      return matchFilter && matchYear && matchQ;
    });
  }, [items, activeFilter, yearFilter, query]);

  const perPage = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <p className="text-[11px] uppercase tracking-wider text-slate-300 font-bold">
            Total Tenders
          </p>
          <p className="text-2xl font-extrabold mt-1">{stats.total}</p>
        </div>
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <p className="text-[11px] uppercase tracking-wider text-amber-800 font-bold">
            Active / Open
          </p>
          <p className="text-2xl font-extrabold mt-1">{stats.active}</p>
        </div>
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#102B46]">
          <p className="text-[11px] uppercase tracking-wider text-emerald-800 font-bold">
            Shortlisted / Awarded
          </p>
          <p className="text-2xl font-extrabold mt-1">{stats.shortlisted}</p>
        </div>
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <p className="text-[11px] uppercase tracking-wider text-[#174F7A] font-bold">
            Corrigendum
          </p>
          <p className="text-2xl font-extrabold mt-1">{stats.corrigendum}</p>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search tenders by title, NIT number, keyword..."
              className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
          <select
            value={yearFilter}
            onChange={(e) => {
              setYearFilter(e.target.value);
              setPage(1);
            }}
            className="h-9 px-3 text-xs bg-white border border-[#E2E7ED] rounded-lg font-semibold text-[#102B46]"
          >
            <option value="All">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                Year {y}
              </option>
            ))}
          </select>
        </div>

        {/* Shortlist & Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveFilter("All");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              activeFilter === "All"
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("Shortlisted");
              setPage(1);
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              activeFilter === "Shortlisted"
                ? "bg-emerald-700 text-white border-emerald-700"
                : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Shortlisted &amp; Results ({stats.shortlisted})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("Active");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              activeFilter === "Active"
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            Active Tenders ({stats.active})
          </button>
          {categories.map(([cat, cnt]) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                activeFilter === cat
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {cat} ({cnt})
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#697586]">
        {loading ? (
          "Loading tender notices from database..."
        ) : (
          <>
            Showing <strong className="text-[#102B46]">{paged.length}</strong> of{" "}
            <strong className="text-[#102B46]">{filtered.length}</strong> tender notices
          </>
        )}
      </p>

      {/* Tender Cards */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl bg-slate-100 animate-pulse border border-[#E2E7ED]"
            />
          ))}
        </div>
      ) : paged.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-[#E2E7ED] bg-[#F8FAFC] text-sm text-[#697586]">
          No tender notices found matching your filter.
        </div>
      ) : (
        <div className="space-y-3">
          {paged.map((tender) => (
            <div
              key={tender.id}
              className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#174F7A]  text-[10px] font-bold">
                    {tender.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      tender.status === "Shortlisted"
                        ? "bg-emerald-50 text-emerald-700 "
                        : tender.status === "Active"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tender.status}
                  </span>
                  {Boolean(tender.is_new) && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                 New
                    </span>
                  )}
                  {tender.tender_no && (
                    <span className="text-[11px] font-bold text-[#102B46]">
                      {tender.tender_no}
                    </span>
                  )}
                  {(tender.start_date || tender.published_date || tender.year) && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#697586]">
                      <Calendar className="w-3 h-3" />
                      {tender.start_date || tender.published_date || tender.year}
                      {tender.end_date ? ` → Closing: ${tender.end_date}` : ""}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-blue-600  hover:text-red-800 " title={tender.title}>
                  {tender.title}
                </h3>
                {tender.description && (
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    {tender.description}
                  </p>
                )}
              </div>

              {tender.href && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewPdf(tender)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg  text-red-600 text-xs font-bold hover:cursor-pointer"
                  >
                    {/* <Eye className="w-3.5 h-3.5" /> */}
                    <span>View PDF</span>
                  </button>
                  <a
                    href={tender.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E2E7ED] bg-[#F8FAFC] text-xs font-bold text-[#102B46] hover:border-[#174F7A]"
                    title="Open in new tab"
                  >
                    {/* <FileText className="w-3.5 h-3.5" /> */}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="text-[#697586]">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {previewPdf && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-full overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#102B46] text-white flex items-center justify-between gap-3">
              <p className="text-sm truncate">{previewPdf.title}</p>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-[#E89B32] text-[#102B46] text-xs font-bold"
                >
                  <Link className="w-3 h-3" />

                </a>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={previewPdf.href}
              title={previewPdf.title}
              className="w-full h-[90vh] bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
