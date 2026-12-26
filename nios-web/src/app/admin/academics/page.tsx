"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  GraduationCap,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUrlInput } from "@/components/admin/MediaUrlInput";

interface TmaRow {
  id: number;
  level: "Secondary" | "Sr. Secondary";
  code: string;
  subject: string;
  pdf_url: string;
  session_year: string;
}

interface ProgrammeRow {
  id: string;
  slug: string;
  code: string;
  title: string;
  titleHi: string;
  level: string;
  description: string;
  highlights: string[];
  image: string;
  href: string;
  sort_order?: number;
}

interface AcademicPageRow {
  slug: string;
  title: string;
  subtitle: string;
  content_json?: string;
}

type ActiveTab = "tma" | "programmes" | "pages";
const PAGE_SIZE = 20;

export default function AdminAcademicsPage() {
  const [tab, setTab] = useState<ActiveTab>("tma");
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // TMA State
  const [tmas, setTmas] = useState<TmaRow[]>([]);
  const [tmaLoading, setTmaLoading] = useState(true);
  const [editingTmaId, setEditingTmaId] = useState<number | null>(null);
  const [level, setLevel] = useState<"Secondary" | "Sr. Secondary">("Secondary");
  const [code, setCode] = useState("");
  const [subject, setSubject] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [sessionYear, setSessionYear] = useState("2026-27");
  const [tmaLevelFilter, setTmaLevelFilter] = useState("All");
  const [tmaQuery, setTmaQuery] = useState("");
  const [tmaPage, setTmaPage] = useState(1);
  const [uploadingTma, setUploadingTma] = useState(false);

  // Programmes State
  const [programmes, setProgrammes] = useState<ProgrammeRow[]>([]);
  const [editingProgId, setEditingProgId] = useState<string | null>(null);
  const [progSlug, setProgSlug] = useState("");
  const [progCode, setProgCode] = useState("");
  const [progTitle, setProgTitle] = useState("");
  const [progTitleHi, setProgTitleHi] = useState("");
  const [progLevel, setProgLevel] = useState("");
  const [progDesc, setProgDesc] = useState("");
  const [progHighlights, setProgHighlights] = useState("");
  const [progImage, setProgImage] = useState("/images/programmes/secondary.jpg");
  const [progHref, setProgHref] = useState("/academics/secondary");
  const [progSort, setProgSort] = useState(1);

  // Academic Pages State
  const [academicPages, setAcademicPages] = useState<AcademicPageRow[]>([]);
  const [selectedSlug, setSelectedSlug] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [pageSubtitle, setPageSubtitle] = useState("");
  const [pageJson, setPageJson] = useState("");

  const loadTmas = async () => {
    setTmaLoading(true);
    try {
      const res = await fetch("/api/tma");
      if (res.ok) {
        const data = await res.json();
        setTmas(data.subjects || []);
      }
    } finally {
      setTmaLoading(false);
    }
  };

  const loadProgrammes = async () => {
    const res = await fetch("/api/programmes");
    if (res.ok) {
      const data = await res.json();
      setProgrammes(data.items || []);
    }
  };

  const loadAcademicPages = async () => {
    const res = await fetch("/api/pages/academics");
    if (res.ok) {
      const data = await res.json();
      setAcademicPages(data.items || []);
    }
  };

  useEffect(() => {
    void loadTmas();
    void loadProgrammes();
    void loadAcademicPages();
  }, []);

  // --- TMA Handlers ---
  const resetTmaForm = () => {
    setEditingTmaId(null);
    setLevel("Secondary");
    setCode("");
    setSubject("");
    setPdfUrl("");
    setSessionYear("2026-27");
  };

  const handleUploadTmaPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingTma(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("section", "tma");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setPdfUrl(data.url);
      setMessage({ type: "ok", text: `Uploaded ${data.fileName}` });
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Upload failed" });
    } finally {
      setUploadingTma(false);
    }
  };

  const handleSaveTma = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const url = editingTmaId ? `/api/tma/${editingTmaId}` : "/api/tma";
    const method = editingTmaId ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        level,
        code,
        subject,
        pdf_url: pdfUrl,
        session_year: sessionYear,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      resetTmaForm();
      await loadTmas();
      setMessage({
        type: "ok",
        text: editingTmaId ? "TMA subject updated." : "TMA subject saved.",
      });
    } else {
      setMessage({ type: "err", text: data.error || "Failed to save TMA subject." });
    }
  };

  const handleDeleteTma = async (id: number) => {
    if (!window.confirm("Delete this TMA subject?")) return;
    const res = await fetch(`/api/tma/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingTmaId === id) resetTmaForm();
      await loadTmas();
      setMessage({ type: "ok", text: "TMA subject deleted." });
    }
  };

  const filteredTmas = useMemo(() => {
    const q = tmaQuery.trim().toLowerCase();
    return tmas.filter((t) => {
      const okLvl = tmaLevelFilter === "All" || t.level === tmaLevelFilter;
      const okQ =
        !q ||
        t.code.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.session_year.toLowerCase().includes(q);
      return okLvl && okQ;
    });
  }, [tmas, tmaLevelFilter, tmaQuery]);

  const totalTmaPages = Math.max(1, Math.ceil(filteredTmas.length / PAGE_SIZE));
  const safeTmaPage = Math.min(tmaPage, totalTmaPages);
  const paginatedTmas = filteredTmas.slice(
    (safeTmaPage - 1) * PAGE_SIZE,
    safeTmaPage * PAGE_SIZE
  );

  // --- Programme Handlers ---
  const resetProgForm = () => {
    setEditingProgId(null);
    setProgSlug("");
    setProgCode("");
    setProgTitle("");
    setProgTitleHi("");
    setProgLevel("");
    setProgDesc("");
    setProgHighlights("");
    setProgImage("/images/programmes/secondary.jpg");
    setProgHref("/academics/secondary");
    setProgSort(programmes.length + 1);
  };

  const handleSaveProgramme = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const highlights = progHighlights
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      slug: progSlug,
      code: progCode,
      title: progTitle,
      title_hi: progTitleHi,
      level: progLevel,
      description: progDesc,
      highlights,
      image_url: progImage,
      href: progHref,
      sort_order: Number(progSort) || 0,
    };

    const url = editingProgId ? `/api/programmes/${editingProgId}` : "/api/programmes";
    const method = editingProgId ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      resetProgForm();
      await loadProgrammes();
      setMessage({
        type: "ok",
        text: editingProgId ? "Programme updated." : "Programme created.",
      });
    } else {
      setMessage({ type: "err", text: data.error || "Failed to save programme." });
    }
  };

  const handleDeleteProgramme = async (id: string) => {
    if (!window.confirm("Delete this programme?")) return;
    const res = await fetch(`/api/programmes/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadProgrammes();
      setMessage({ type: "ok", text: "Programme deleted." });
    }
  };

  // --- Academic Page Handlers ---
  const selectAcademicPage = async (slug: string) => {
    setSelectedSlug(slug);
    const res = await fetch(`/api/pages/academics?slug=${encodeURIComponent(slug)}`);
    if (res.ok) {
      const data = await res.json();
      const row = data.items?.[0];
      if (row) {
        setPageTitle(row.title || "");
        setPageSubtitle(row.subtitle || "");
        setPageJson(
          typeof row.content_json === "string"
            ? row.content_json
            : JSON.stringify(row.content_json || {}, null, 2)
        );
      }
    }
  };

  const handleSaveAcademicPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlug) return;
    setMessage(null);
    const res = await fetch("/api/pages/academics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: selectedSlug,
        title: pageTitle,
        subtitle: pageSubtitle,
        content_json: pageJson,
      }),
    });
    if (res.ok) {
      await loadAcademicPages();
      setMessage({ type: "ok", text: `Saved academic page "${selectedSlug}".` });
    } else {
      setMessage({ type: "err", text: "Failed to save academic page." });
    }
  };

  return (
    <AdminShell
      title="Academics & TMA Manager"
      subtitle="Manage Tutor Marked Assignments (TMAs), Academic Programmes, and Academic Page content."
    >
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[#DCE5F0] pb-3">
        <button
          type="button"
          onClick={() => setTab("tma")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
            tab === "tma"
              ? "bg-[#102B46] text-white"
              : "bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A]"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>TMA Subjects ({tmas.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab("programmes")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
            tab === "programmes"
              ? "bg-[#102B46] text-white"
              : "bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A]"
          }`}
        >
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Academic Programmes ({programmes.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab("pages")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
            tab === "pages"
              ? "bg-[#102B46] text-white"
              : "bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A]"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Academic Pages ({academicPages.length})</span>
        </button>
      </div>

      {message && (
        <div
          role="status"
          className={`mb-5 rounded-lg border px-4 py-2.5 text-xs font-semibold ${
            message.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* TAB 1: TMA SUBJECTS */}
      {tab === "tma" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveTma}
            className="bg-white p-5 rounded-xl border border-[#DCE5F0] space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#E89B32]" />
                <span>{editingTmaId ? "Edit TMA Subject" : "Add / Update TMA Subject"}</span>
              </h2>
              {editingTmaId && (
                <button
                  type="button"
                  onClick={resetTmaForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#102B46]"
                >
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as "Secondary" | "Sr. Secondary")}
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg bg-white"
              >
                <option value="Secondary">Secondary (10th)</option>
                <option value="Sr. Secondary">Sr. Secondary (12th)</option>
              </select>
              <input
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Code (e.g., 211)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject Name"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <div className="flex gap-1.5">
                <input
                  required
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  placeholder="PDF URL"
                  className="h-10 flex-1 px-3 text-sm border border-[#DCE5F0] rounded-lg"
                />
                <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#DCE5F0] bg-[#F8FAFC] px-2.5 text-xs font-bold text-[#102B46]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingTma ? "..." : "PDF"}</span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleUploadTmaPdf}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                value={sessionYear}
                onChange={(e) => setSessionYear(e.target.value)}
                placeholder="Session (2026-27)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="px-5 h-10 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer"
            >
              {editingTmaId ? "Update TMA Subject" : "Save TMA Subject"}
            </button>
          </form>

          <div className="bg-white border border-[#DCE5F0] rounded-xl overflow-hidden shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F0] p-4 bg-[#F8FAFC]">
              <p className="text-xs font-extrabold text-[#102B46]">
                TMA Subjects ({filteredTmas.length})
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={tmaLevelFilter}
                  onChange={(e) => {
                    setTmaLevelFilter(e.target.value);
                    setTmaPage(1);
                  }}
                  className="h-9 rounded-lg border border-[#DCE5F0] bg-white px-2.5 text-xs font-semibold"
                >
                  <option value="All">All Levels</option>
                  <option value="Secondary">Secondary</option>
                  <option value="Sr. Secondary">Sr. Secondary</option>
                </select>
                <div className="relative w-56">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="search"
                    value={tmaQuery}
                    onChange={(e) => {
                      setTmaQuery(e.target.value);
                      setTmaPage(1);
                    }}
                    placeholder="Search code or subject…"
                    className="h-9 w-full rounded-lg border border-[#DCE5F0] bg-white pl-8 pr-3 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#102B46] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Level</th>
                    <th className="px-4 py-3 font-semibold">Code</th>
                    <th className="px-4 py-3 font-semibold">Subject</th>
                    <th className="px-4 py-3 font-semibold">Session</th>
                    <th className="px-4 py-3 font-semibold">PDF</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE5F0]">
                  {tmaLoading ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        Loading TMA subjects…
                      </td>
                    </tr>
                  ) : paginatedTmas.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        No TMA subjects matched your filter.
                      </td>
                    </tr>
                  ) : (
                    paginatedTmas.map((t) => (
                      <tr key={t.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-2.5 font-semibold text-[#174F7A]">{t.level}</td>
                        <td className="px-4 py-2.5 font-mono">{t.code}</td>
                        <td className="px-4 py-2.5 font-medium text-[#102B46]">{t.subject}</td>
                        <td className="px-4 py-2.5 text-[#64748B]">{t.session_year}</td>
                        <td className="px-4 py-2.5">
                          <a
                            href={t.pdf_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                          >
                            PDF <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                        <td className="px-4 py-2.5 text-right space-x-1">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTmaId(t.id);
                              setLevel(t.level);
                              setCode(t.code);
                              setSubject(t.subject);
                              setPdfUrl(t.pdf_url);
                              setSessionYear(t.session_year);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            aria-label={`Edit ${t.subject}`}
                            className="p-1.5 rounded text-blue-700 hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteTma(t.id)}
                            aria-label={`Delete ${t.subject}`}
                            className="p-1.5 rounded text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {totalTmaPages > 1 && (
              <div className="flex items-center justify-between border-t border-[#DCE5F0] px-4 py-3 text-xs text-slate-600">
                <span>
                  Page <strong>{safeTmaPage}</strong> of <strong>{totalTmaPages}</strong>
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={safeTmaPage <= 1}
                    onClick={() => setTmaPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5F0] px-2.5 py-1 font-bold disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    disabled={safeTmaPage >= totalTmaPages}
                    onClick={() => setTmaPage((p) => Math.min(totalTmaPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5F0] px-2.5 py-1 font-bold disabled:opacity-40"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ACADEMIC PROGRAMMES */}
      {tab === "programmes" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveProgramme}
            className="bg-white p-5 rounded-xl border border-[#DCE5F0] space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#102B46]">
                {editingProgId ? "Edit Programme" : "Add Programme"}
              </h2>
              {editingProgId && (
                <button
                  type="button"
                  onClick={resetProgForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500"
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input
                required
                value={progSlug}
                onChange={(e) => setProgSlug(e.target.value)}
                placeholder="Slug (e.g., secondary)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={progCode}
                onChange={(e) => setProgCode(e.target.value)}
                placeholder="Code (e.g., SEC-X)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={progLevel}
                onChange={(e) => setProgLevel(e.target.value)}
                placeholder="Level (e.g., Class X Equivalent)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={progTitle}
                onChange={(e) => setProgTitle(e.target.value)}
                placeholder="Title (English)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                value={progTitleHi}
                onChange={(e) => setProgTitleHi(e.target.value)}
                placeholder="Title (Hindi)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={progHref}
                onChange={(e) => setProgHref(e.target.value)}
                placeholder="Target Route (e.g., /academics/secondary)"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
              <MediaUrlInput
                value={progImage}
                onChange={setProgImage}
                section="programmes"
                accept="image/*"
                placeholder="Image URL"
                buttonLabel="Image"
                onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
                onError={(err) => setMessage({ type: "err", text: err })}
              />
              <input
                type="number"
                value={progSort}
                onChange={(e) => setProgSort(Number(e.target.value))}
                placeholder="Sort Order"
                className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
              />
            </div>

            <textarea
              required
              rows={3}
              value={progDesc}
              onChange={(e) => setProgDesc(e.target.value)}
              placeholder="Programme description…"
              className="w-full p-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
            <textarea
              rows={3}
              value={progHighlights}
              onChange={(e) => setProgHighlights(e.target.value)}
              placeholder="Highlights (one per line)…"
              className="w-full p-3 text-sm border border-[#DCE5F0] rounded-lg"
            />

            <button
              type="submit"
              className="px-5 h-10 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer"
            >
              {editingProgId ? "Update Programme" : "Create Programme"}
            </button>
          </form>

          <div className="bg-white border border-[#DCE5F0] rounded-xl divide-y divide-[#DCE5F0]">
            {programmes.map((p) => (
              <div
                key={p.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#102B46]">
                    {p.title} <span className="text-xs font-normal text-slate-500">({p.level})</span>
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{p.description}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProgId(p.id);
                      setProgSlug(p.slug);
                      setProgCode(p.code);
                      setProgTitle(p.title);
                      setProgTitleHi(p.titleHi);
                      setProgLevel(p.level);
                      setProgDesc(p.description);
                      setProgHighlights((p.highlights || []).join("\n"));
                      setProgImage(p.image);
                      setProgHref(p.href);
                      setProgSort(p.sort_order ?? 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="p-2 rounded text-blue-700 hover:bg-blue-50"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteProgramme(p.id)}
                    className="p-2 rounded text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ACADEMIC PAGES CONTENT */}
      {tab === "pages" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DCE5F0] rounded-xl divide-y divide-[#DCE5F0] self-start">
            <div className="px-4 py-3 bg-[#F8FAFC] text-xs font-extrabold text-[#102B46]">
              Academic Page Records
            </div>
            {academicPages.map((pg) => (
              <button
                key={pg.slug}
                type="button"
                onClick={() => void selectAcademicPage(pg.slug)}
                className={`w-full text-left px-4 py-3 text-xs transition-colors ${
                  selectedSlug === pg.slug
                    ? "bg-[#102B46] text-white font-bold"
                    : "hover:bg-slate-50 text-[#102B46]"
                }`}
              >
                <div className="font-bold">{pg.title}</div>
                <div className="opacity-75 text-[11px]">slug: {pg.slug}</div>
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSaveAcademicPage}
            className="lg:col-span-2 bg-white border border-[#DCE5F0] rounded-xl p-5 space-y-3"
          >
            {!selectedSlug ? (
              <p className="text-xs text-slate-500 py-8 text-center">
                Select an academic page from the left to edit its content.
              </p>
            ) : (
              <>
                <h2 className="text-sm font-extrabold text-[#102B46]">
                  Editing: {selectedSlug}
                </h2>
                <input
                  required
                  value={pageTitle}
                  onChange={(e) => setPageTitle(e.target.value)}
                  placeholder="Page Title"
                  className="h-10 w-full px-3 text-sm border border-[#DCE5F0] rounded-lg"
                />
                <input
                  value={pageSubtitle}
                  onChange={(e) => setPageSubtitle(e.target.value)}
                  placeholder="Page Subtitle"
                  className="h-10 w-full px-3 text-sm border border-[#DCE5F0] rounded-lg"
                />
                <textarea
                  rows={12}
                  value={pageJson}
                  onChange={(e) => setPageJson(e.target.value)}
                  className="w-full p-3 font-mono text-xs border border-[#DCE5F0] rounded-lg"
                />
                <button
                  type="submit"
                  className="px-5 h-10 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A]"
                >
                  Save Academic Page
                </button>
              </>
            )}
          </form>
        </div>
      )}
    </AdminShell>
  );
}
