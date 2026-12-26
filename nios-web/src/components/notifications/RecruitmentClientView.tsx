"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  Briefcase,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import {
  OFFICIAL_VACANCY_URL,
  RECRUITMENT_PORTAL_URL,
  SKILL_TEST_ASSISTANT_INFO,
} from "@/data/vacancies";

interface VacancyItem {
  id: string;
  title: string;
  category: string;
  href: string;
  description?: string;
  doc_type: "Portal" | "PDF";
  is_new: number;
  year: string;
  is_archive: number;
}

interface MatrixRow {
  id: number;
  group_key: string;
  title: string;
  subtitle: string;
  sno: string;
  post_name: string;
  pay_level: string;
  num_posts: string;
  post_group: string;
  reservation_category: string;
  department: string;
}

function PostMatrixTable({
  title,
  subtitle,
  rows,
}: {
  title: string;
  subtitle?: string;
  rows: MatrixRow[];
}) {
  return (
    <div className="rounded-xl border border-[#DCE5F0] bg-white overflow-hidden shadow-xs">
      <div className="px-4 sm:px-5 py-3 bg-[#102B46] text-white flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs sm:text-sm font-extrabold">{title}</h3>
        {subtitle && (
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E89B32] text-[#102B46]">
            {subtitle}
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#DCE5F0] text-[11px] font-extrabold uppercase tracking-wider text-[#102B46]">
              <th className="px-3.5 py-2.5">S. No.</th>
              <th className="px-3.5 py-2.5">Name of the Post</th>
              <th className="px-3.5 py-2.5">Level in the Pay Matrix</th>
              <th className="px-3.5 py-2.5">No. of Posts</th>
              <th className="px-3.5 py-2.5">Group</th>
              <th className="px-3.5 py-2.5">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-[#F8FAFC]">
                <td className="px-3.5 py-2.5 font-bold text-slate-500">{r.sno}</td>
                <td className="px-3.5 py-2.5 font-bold text-[#102B46]">{r.post_name}</td>
                <td className="px-3.5 py-2.5 text-[#4B5867]">{r.pay_level}</td>
                <td className="px-3.5 py-2.5 font-semibold text-[#174F7A]">{r.num_posts}</td>
                <td className="px-3.5 py-2.5 text-[#4B5867]">{r.post_group}</td>
                <td className="px-3.5 py-2.5 font-semibold text-[#102B46]">
                  {r.reservation_category}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RecruitmentClientView() {
  const [items, setItems] = useState<VacancyItem[]>([]);
  const [matrices, setMatrices] = useState<MatrixRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [previewPdf, setPreviewPdf] = useState<VacancyItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/vacancies?archive=0&matrices=1")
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

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [items]);

  const matrixGroups = useMemo(() => {
    const archiveKeys = new Set(["bharatiya_bhasha_2025", "bridge_course_2025"]);
    const groups = new Map<string, { group_key: string; title: string; subtitle: string; rows: MatrixRow[] }>();
    for (const m of matrices) {
      if (archiveKeys.has(m.group_key)) continue;
      if (!groups.has(m.group_key)) {
        groups.set(m.group_key, {
          group_key: m.group_key,
          title: m.title || m.group_key,
          subtitle: m.subtitle || "",
          rows: [],
        });
      }
      groups.get(m.group_key)!.rows.push(m);
    }
    return Array.from(groups.values());
  }, [matrices]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const qMatch =
        !q ||
        `${item.title} ${item.description || ""} ${item.category}`
          .toLowerCase()
          .includes(q);
      return catMatch && qMatch;
    });
  }, [items, category, query]);

  const perPage = 25;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <InnerPageShell
      title="Vacancies & Recruitment"
      subtitle="Official NIOS recruitment advertisements, Group 'A', 'B' & 'C' deputation/direct posts, skill test notices, final merit lists, and walk-in interviews."
      breadcrumbs={[
        { label: "Notifications", href: "/notifications" },
        { label: "Vacancies & Recruitment" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Official Recruitment Portal Banner */}
      <div className="rounded-xl bg-[#102B46] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E89B32]">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Official NIOS Recruitment Portal</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold">
            Online Application Portal (recruitment.nios.ac.in)
          </h2>
          <p className="text-xs text-white/80">
            Submit online applications for Direct Recruitment, Deputation, and Contractual Consultant positions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href={RECRUITMENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-extrabold hover:bg-[#f0a848] transition-colors"
          >
            <span>Apply Online</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={OFFICIAL_VACANCY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
          >
            <span>NIOS Vacancy Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Category Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#DCE5F0] pb-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              category === "All"
                ? "bg-[#174F7A] text-white"
                : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
            }`}
          >
            All ({items.length})
          </button>
          {categories.map(([cat, cnt]) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#174F7A] text-white"
                  : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
              }`}
            >
              {cat} ({cnt})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search post or notice..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCE5F0] bg-white text-xs text-[#102B46] placeholder:text-slate-400 focus:outline-none focus:border-[#174F7A]"
          />
        </div>
      </div>

      {/* Year 2026 — Dynamic Post Matrix Cards & Assistant Skill Test Info */}
      {(category === "All" || category === "Direct & Deputation") && !query.trim() && (
        <div className="space-y-4">
          {matrixGroups.map((grp, idx) => (
            <React.Fragment key={grp.group_key}>
              <PostMatrixTable
                title={grp.title}
                subtitle={grp.subtitle || undefined}
                rows={grp.rows}
              />
              {idx === 0 && (
                <div className="rounded-xl border border-[#DCE5F0] bg-[#F4F8FB] p-4 sm:p-5 space-y-2">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#102B46]">
                    {SKILL_TEST_ASSISTANT_INFO.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4B5867]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
                      <span>
                        <strong>Skill Test Date:</strong> {SKILL_TEST_ASSISTANT_INFO.date} •{" "}
                        <strong>Reporting Time:</strong> {SKILL_TEST_ASSISTANT_INFO.reportingTime}
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5 sm:col-span-2">
                      <MapPin className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" />
                      <span>
                        <strong>Test Venue:</strong> {SKILL_TEST_ASSISTANT_INFO.venue}
                      </span>
                    </p>
                  </div>
                  <div className="pt-1">
                    <a
                      href={SKILL_TEST_ASSISTANT_INFO.mockTestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#174F7A] hover:underline"
                    >
                      <span>Open Mock Test Portal (DigiALM)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Vacancy List */}
      <div className="space-y-3">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-20 rounded-xl bg-slate-100 animate-pulse border border-[#DCE5F0]"
              />
            ))}
          </div>
        ) : paged.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            No recruitment notices matched your search.
          </p>
        ) : (
          paged.map((item) => {
            const isPdf = item.doc_type === "PDF" || /\.pdf(\?|$)/i.test(item.href);
            return (
              <div
                key={item.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-[#DCE5F0] bg-white hover:border-[#174F7A] hover:shadow-xs transition-all"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#174F7A]/10 text-[#174F7A]">
                      {item.category}
                    </span>
                    {Boolean(item.is_new) && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase">
                        New
                      </span>
                    )}
                    {item.year && (
                      <span className="text-[10px] font-bold text-[#64748B]">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#102B46] leading-snug">
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-xs text-[#4B5867] leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                {item.href && (
                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                    {isPdf ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewPdf(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View PDF</span>
                        </button>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#DCE5F0] text-xs font-bold text-[#174F7A] hover:border-[#174F7A]"
                          title="Open PDF in new tab"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#DCE5F0] hover:bg-[#174F7A] hover:text-white hover:border-[#174F7A] text-xs font-bold text-[#174F7A] transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Open Portal</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="text-[#697586]">
            Page {page} of {totalPages} ({filtered.length} notices)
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

      {/* Vacancy Archive Link */}
      <div className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#4B5867]">
          <Archive className="w-4 h-4 text-[#174F7A] shrink-0" />
          <span>Looking for older recruitment advertisements and results?</span>
        </div>
        <Link
          href="/recruitment/archive"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#174F7A] hover:underline"
        >
          <span>Vacancy Archive (2022–2025)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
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
