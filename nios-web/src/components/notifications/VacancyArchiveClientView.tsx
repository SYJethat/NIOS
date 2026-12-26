"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Eye, FileText, Search, X } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

interface SubLink {
  label: string;
  href: string;
}

interface ArchiveVacancy {
  id: string;
  title: string;
  category: string;
  href: string;
  description?: string;
  year: string;
  sub_links_json?: string | null;
}

interface MatrixRow {
  id: number;
  group_key: string;
  title: string;
  sno: string;
  post_name: string;
  num_posts: string;
  department: string;
}

export function VacancyArchiveClientView() {
  const [items, setItems] = useState<ArchiveVacancy[]>([]);
  const [matrices, setMatrices] = useState<MatrixRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [previewPdf, setPreviewPdf] = useState<{ title: string; href: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/vacancies?archive=1&matrices=1")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          if (Array.isArray(data.items)) setItems(data.items);
          if (Array.isArray(data.matrices)) setMatrices(data.matrices);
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

  const years = useMemo(() => {
    const set = new Set<string>();
    for (const item of items) {
      if (item.year) set.add(item.year);
    }
    return ["All", ...Array.from(set).sort((a, b) => b.localeCompare(a))];
  }, [items]);

  const bhashaPosts = useMemo(
    () => matrices.filter((m) => m.group_key === "bharatiya_bhasha_2025"),
    [matrices]
  );

  const bridgePosts = useMemo(
    () => matrices.filter((m) => m.group_key === "bridge_course_2025"),
    [matrices]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const yMatch = year === "All" || item.year === year;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        (item.sub_links_json || "").toLowerCase().includes(q);
      return yMatch && qMatch;
    });
  }, [items, year, query]);

  return (
    <InnerPageShell
      title="Vacancy & Result Notification (Archive)"
      subtitle="Historical archive of NIOS recruitment notifications, merit lists, syllabi, and contractual engagements (2022–2025)."
      breadcrumbs={[
        { label: "Notifications", href: "/notifications" },
        { label: "Vacancies", href: "/recruitment" },
        { label: "Vacancy Archive" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/recruitment"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Active Vacancies (2026)</span>
        </Link>

        <a
          href="https://www.nios.ac.in/vacancy/vacancy_archive.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <span>Official Vacancy Archive Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Year Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DCE5F0] pb-3">
        <div className="flex flex-wrap gap-1.5">
          {years.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                year === y
                  ? "bg-[#174F7A] text-white"
                  : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
              }`}
            >
              {y === "All" ? `All Years (${items.length})` : `Year ${y}`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search archive..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCE5F0] bg-white text-xs text-[#102B46] placeholder:text-slate-400 focus:outline-none focus:border-[#174F7A]"
          />
        </div>
      </div>

      {/* Year 2025 Structured Tables from MySQL */}
      {(year === "All" || year === "2025") && !query.trim() && (
        <div className="space-y-4">
          {bhashaPosts.length > 0 && (
            <div className="rounded-xl border border-[#DCE5F0] bg-white overflow-hidden shadow-xs">
              <div className="px-4 py-3 bg-[#102B46] text-white text-xs sm:text-sm font-extrabold">
                {bhashaPosts[0].title ||
                  '2025 — "Learn One More Bharatiya Bhasha" Project Posts (Contractual)'}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#DCE5F0] text-[11px] font-extrabold uppercase text-[#102B46]">
                      <th className="px-3.5 py-2.5 w-14">S.No</th>
                      <th className="px-3.5 py-2.5">Post Name</th>
                      <th className="px-3.5 py-2.5 w-32">No. of Posts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {bhashaPosts.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-3.5 py-2 font-bold text-slate-500">{r.sno}</td>
                        <td className="px-3.5 py-2 font-semibold text-[#102B46]">{r.post_name}</td>
                        <td className="px-3.5 py-2 font-bold text-[#174F7A]">{r.num_posts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {bridgePosts.length > 0 && (
            <div className="rounded-xl border border-[#DCE5F0] bg-white overflow-hidden shadow-xs">
              <div className="px-4 py-3 bg-[#174F7A] text-white text-xs sm:text-sm font-extrabold">
                {bridgePosts[0].title ||
                  "2025 — Six Months Certificate Course (Bridge) in Primary Education Posts"}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#DCE5F0] text-[11px] font-extrabold uppercase text-[#102B46]">
                      <th className="px-3.5 py-2.5 w-14">S.No</th>
                      <th className="px-3.5 py-2.5">Post Name</th>
                      <th className="px-3.5 py-2.5 w-28">No. of Posts</th>
                      <th className="px-3.5 py-2.5">Cell / Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {bridgePosts.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-3.5 py-2 font-bold text-slate-500">{r.sno}</td>
                        <td className="px-3.5 py-2 font-semibold text-[#102B46]">{r.post_name}</td>
                        <td className="px-3.5 py-2 font-bold text-[#174F7A]">{r.num_posts}</td>
                        <td className="px-3.5 py-2 text-[#4B5867]">{r.department}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Archive Items List */}
      <div className="space-y-3">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-slate-100 animate-pulse border border-[#DCE5F0]"
              />
            ))}
          </div>
        ) : (
          filtered.map((item) => {
            let subLinks: SubLink[] = [];
            try {
              if (item.sub_links_json) {
                const parsed = JSON.parse(item.sub_links_json);
                if (Array.isArray(parsed)) subLinks = parsed;
              }
            } catch {}

            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#DCE5F0] bg-white p-4 space-y-2.5 hover:border-[#174F7A] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#102B46] text-white text-[10px] font-extrabold">
                      Year {item.year}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#174F7A]/10 text-[#174F7A] text-[10px] font-extrabold uppercase">
                      {item.category}
                    </span>
                  </div>
                  {item.href && subLinks.length === 0 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewPdf({ title: item.title, href: item.href })}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#102B46] text-white text-xs font-bold cursor-pointer hover:bg-[#174F7A]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View PDF</span>
                      </button>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#DCE5F0] hover:border-[#174F7A] text-xs font-bold text-[#174F7A]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>

                <p className="text-xs sm:text-sm font-semibold text-[#102B46] leading-snug">
                  {item.title}
                </p>

                {item.description && (
                  <p className="text-xs text-[#4B5867]">{item.description}</p>
                )}

                {subLinks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {subLinks.map((sub) => (
                      <button
                        key={`${item.id}-${sub.label}`}
                        type="button"
                        onClick={() =>
                          /\.pdf(\?|$)/i.test(sub.href)
                            ? setPreviewPdf({ title: sub.label, href: sub.href })
                            : window.open(sub.href, "_blank", "noopener,noreferrer")
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F4F8FB] border border-[#DCE5F0] hover:border-[#174F7A] hover:bg-[#174F7A] hover:text-white text-[11px] font-bold text-[#174F7A] transition-colors cursor-pointer"
                      >
                        <span>{sub.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {previewPdf && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#102B46] text-white flex items-center justify-between gap-3">
              <p className="text-sm font-bold truncate">{previewPdf.title}</p>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-[#E89B32] text-[#102B46] text-xs font-bold"
                >
                  Open New Tab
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
              className="w-full h-[75vh] bg-slate-100"
            />
          </div>
        </div>
      )}
    </InnerPageShell>
  );
}
