"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Archive,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Info,
  Search,
  UploadCloud,
} from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import {
  TMA_ARCHIVE_URL,
  TMA_NOTIFICATION_01_2022_PDF,
  TMA_REGIONAL_MEDIUMS,
  TMA_SECONDARY_ALL_PDF,
  TMA_SECONDARY_PREPAGES_PDF,
  TMA_SECONDARY_SUBJECTS,
  TMA_SR_SECONDARY_ALL_PDF,
  TMA_SR_SECONDARY_PREPAGES_PDF,
  TMA_SR_SECONDARY_SUBJECTS,
  type TmaItem,
  type TmaRegionalItem,
} from "@/data/tma-data";

type TmaTab = "secondary" | "sr-secondary" | "regional";

export function TmaDirectoryView() {
  const [activeTab, setActiveTab] = useState<TmaTab>("secondary");
  const [query, setQuery] = useState("");
  const [secItems, setSecItems] = useState<TmaItem[]>(TMA_SECONDARY_SUBJECTS);
  const [srSecItems, setSrSecItems] = useState<TmaItem[]>(TMA_SR_SECONDARY_SUBJECTS);
  const [regItems, setRegItems] = useState<TmaRegionalItem[]>(TMA_REGIONAL_MEDIUMS);

  useEffect(() => {
    fetch("/api/tma")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.subjects?.length) {
          setSecItems(
            data.subjects
              .filter((s: Record<string, unknown>) => s.level === "Secondary")
              .map((s: Record<string, unknown>) => ({
                code: String(s.code),
                subject: String(s.subject),
                href: String(s.pdf_url),
              }))
          );
          setSrSecItems(
            data.subjects
              .filter((s: Record<string, unknown>) => s.level === "Sr. Secondary")
              .map((s: Record<string, unknown>) => ({
                code: String(s.code),
                subject: String(s.subject),
                href: String(s.pdf_url),
              }))
          );
        }
        if (data?.regional?.length) {
          setRegItems(
            data.regional.map((r: Record<string, unknown>) => ({
              level: r.level === "Senior Secondary" ? "Senior Secondary" : "Secondary",
              language: String(r.language),
              label: String(r.label),
              href: String(r.file_url),
              type: r.file_type === "ZIP" ? "ZIP" : "PDF",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filteredSecondary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return secItems;
    return secItems.filter(
      (item) =>
        item.subject.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query, secItems]);

  const filteredSrSecondary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return srSecItems;
    return srSecItems.filter(
      (item) =>
        item.subject.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query, srSecItems]);

  const filteredRegional = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return regItems;
    return regItems.filter(
      (item) =>
        item.language.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q)
    );
  }, [query, regItems]);

  return (
    <LearnerPageShell
      title="Tutor Marked Assignments (TMA)"
      subtitle="Download Secondary & Senior Secondary subject-wise TMA booklets (2025–26 / 2026–27), regional medium packs, and upload TMAs via the SDMIS Student Portal."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learners" },
        { label: "Tutor Marked Assignments (TMA)" },
      ]}
    >
      {/* Official Online Upload & Notification Banner */}
      <div className="rounded-xl border border-[#174F7A]/20 bg-[#F4F8FB] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#174F7A] text-white text-[11px] font-bold uppercase tracking-wider">
              <Info className="w-3.5 h-3.5" />
              <span>Online TMA Provision</span>
            </div>
            <h2 className="text-base font-extrabold text-[#102B46]">
              Downloading &amp; Uploading TMAs via Student Portal
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5867] leading-relaxed">
              As per <strong>Notification 01/2022 (dt. 07 Jan 2022)</strong>, learners of Secondary and Senior Secondary courses can download and upload their Tutor Marked Assignments (TMAs) online directly through their SDMIS Student Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://sdmis.nios.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E37C22] hover:bg-[#c96a18] text-white text-xs font-extrabold transition-colors shadow-xs"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload TMA on SDMIS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={TMA_NOTIFICATION_01_2022_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A] text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#174F7A]" />
              <span>Notification 01/2022 (PDF)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Combined Downloads Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-[#DCE5F0] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
              Secondary (Class X)
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              {TMA_SECONDARY_SUBJECTS.length} Subjects
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={TMA_SECONDARY_ALL_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white hover:bg-[#174F7A] text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>All Subjects Combined (2025–26)</span>
            </a>
            <a
              href={TMA_SECONDARY_PREPAGES_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A] text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#174F7A]" />
              <span>TMA Initial Pages</span>
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE5F0] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
              Senior Secondary (Class XII)
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              {TMA_SR_SECONDARY_SUBJECTS.length} Subjects
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={TMA_SR_SECONDARY_ALL_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white hover:bg-[#174F7A] text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>All Subjects Combined (2025–26)</span>
            </a>
            <a
              href={TMA_SR_SECONDARY_PREPAGES_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A] text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#174F7A]" />
              <span>TMA Initial Pages</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DCE5F0] pb-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("secondary")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activeTab === "secondary"
                ? "bg-[#174F7A] text-white"
                : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Secondary ({TMA_SECONDARY_SUBJECTS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sr-secondary")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activeTab === "sr-secondary"
                ? "bg-[#174F7A] text-white"
                : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Sr. Secondary ({TMA_SR_SECONDARY_SUBJECTS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("regional")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              activeTab === "regional"
                ? "bg-[#174F7A] text-white"
                : "bg-[#F6F7F9] text-[#4B5867] hover:bg-[#E2E8F0]"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Regional Mediums ({TMA_REGIONAL_MEDIUMS.length})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subject or code..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCE5F0] bg-white text-xs text-[#102B46] placeholder:text-slate-400 focus:outline-none focus:border-[#174F7A]"
          />
        </div>
      </div>

      {/* Subject Grid */}
      {activeTab === "secondary" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSecondary.map((item) => (
            <a
              key={item.code}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#DCE5F0] bg-white hover:border-[#174F7A] hover:shadow-xs transition-all"
            >
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#174F7A]/10 text-[#174F7A] mb-1">
                  Code {item.code}
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] truncate">
                  {item.subject}
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-[#E37C22] shrink-0" />
            </a>
          ))}
          {filteredSecondary.length === 0 && (
            <p className="col-span-full text-sm text-slate-500 py-6 text-center">
              No Secondary TMA subjects matched &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      )}

      {activeTab === "sr-secondary" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSrSecondary.map((item) => (
            <a
              key={item.code}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#DCE5F0] bg-white hover:border-[#174F7A] hover:shadow-xs transition-all"
            >
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#E37C22]/15 text-[#B45309] mb-1">
                  Code {item.code}
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] truncate">
                  {item.subject}
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-[#E37C22] shrink-0" />
            </a>
          ))}
          {filteredSrSecondary.length === 0 && (
            <p className="col-span-full text-sm text-slate-500 py-6 text-center">
              No Senior Secondary TMA subjects matched &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      )}

      {activeTab === "regional" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredRegional.map((item, idx) => (
            <a
              key={`${item.level}-${item.language}-${idx}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[#DCE5F0] bg-white hover:border-[#174F7A] transition-all"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#102B46]/10 text-[#102B46]">
                    {item.level}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                    {item.type}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
                  {item.language}
                </p>
                <p className="text-xs text-[#4B5867] truncate">{item.label}</p>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-[#E37C22] shrink-0" />
            </a>
          ))}
          {filteredRegional.length === 0 && (
            <p className="col-span-full text-sm text-slate-500 py-6 text-center">
              No regional medium packs matched &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      )}

      {/* Archive Footer */}
      <div className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-[#4B5867]">
          <Archive className="w-4 h-4 text-[#174F7A] shrink-0" />
          <span>
            Looking for previous academic session Tutor Marked Assignments?
          </span>
        </div>
        <a
          href={TMA_ARCHIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#174F7A] hover:underline"
        >
          <span>Tutor Mark Assignment (Archive)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </LearnerPageShell>
  );
}
