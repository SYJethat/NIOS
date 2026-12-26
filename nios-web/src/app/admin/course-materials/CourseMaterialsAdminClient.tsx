"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUrlInput } from "@/components/admin/MediaUrlInput";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

interface CourseMaterial {
  id: number | string;
  subject_name: string;
  level: string;
  subject_code?: string;
  medium?: string;
  pdf_url?: string;
  video_url?: string;
  sign_lang_url?: string;
  is_active?: boolean;
}

interface PublicationDoc {
  id: string;
  section: string;
  title: string;
  author_or_source: string;
  file_size: string;
  year: string;
  language: string;
  pdf_url: string;
}

type MaterialForm = Omit<CourseMaterial, "id">;
const EMPTY_FORM: MaterialForm = {
  subject_name: "",
  level: "Secondary",
  subject_code: "",
  medium: "English / Hindi",
  pdf_url: "",
  video_url: "",
  sign_lang_url: "",
  is_active: true,
};

const LEVELS = ["Secondary", "Senior Secondary", "Vocational", "OBE", "D.El.Ed."];
const PAGE_SIZE = 20;

export default function AdminCourseMaterialsPage() {
  const [activeTab, setActiveTab] = useState<"materials" | "documents">("materials");
  const [items, setItems] = useState<CourseMaterial[]>([]);
  const [q, setQ] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "hidden">("all");
  const [sortBy, setSortBy] = useState<"subject_name" | "level" | "subject_code">("subject_name");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<CourseMaterial["id"] | null>(null);
  const [form, setForm] = useState<MaterialForm>(EMPTY_FORM);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Featured Academic Documents state
  const [docs, setDocs] = useState<PublicationDoc[]>([]);
  const [docsLoading, setDocsLoading] = useState(true);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [docSection, setDocSection] = useState("Academic Material");
  const [docTitle, setDocTitle] = useState("");
  const [docSize, setDocSize] = useState("PDF");
  const [docYear, setDocYear] = useState("2026");
  const [docLang, setDocLang] = useState("English / Hindi");
  const [docUrl, setDocUrl] = useState("");

  const loadDocs = async () => {
    setDocsLoading(true);
    try {
      const res = await fetch("/api/publications-documents");
      if (res.ok) {
        const json = await res.json();
        setDocs(json.items || []);
      }
    } finally {
      setDocsLoading(false);
    }
  };

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/course-materials?all=1");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load course materials.");
      setItems(json.items || []);
    } catch (error) {
      setMessage({
        type: "err",
        text: error instanceof Error ? error.message : "Could not load course materials.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    void loadDocs();
  }, []);

  const reset = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const resetDocForm = () => {
    setEditingDocId(null);
    setDocSection("Academic Material");
    setDocTitle("");
    setDocSize("PDF");
    setDocYear("2026");
    setDocLang("English / Hindi");
    setDocUrl("");
  };

  const handleSaveDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const url = editingDocId
      ? `/api/publications-documents/${editingDocId}`
      : "/api/publications-documents";
    const method = editingDocId ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        section: docSection,
        title: docTitle,
        file_size: docSize,
        year: docYear,
        language: docLang,
        pdf_url: docUrl,
      }),
    });
    if (res.ok) {
      resetDocForm();
      await loadDocs();
      setMessage({
        type: "ok",
        text: editingDocId ? "Document updated." : "Document added.",
      });
    } else {
      setMessage({ type: "err", text: "Failed to save document." });
    }
  };

  const handleDeleteDoc = async (id: string) => {
    if (!window.confirm("Delete this document?")) return;
    const res = await fetch(`/api/publications-documents/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingDocId === id) resetDocForm();
      await loadDocs();
      setMessage({ type: "ok", text: "Document deleted." });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(
        editingId === null ? "/api/course-materials" : `/api/course-materials/${editingId}`,
        {
          method: editingId === null ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Could not save course material.");
      await load();
      reset();
      setMessage({
        type: "ok",
        text: editingId === null ? "Course material added." : "Course material updated.",
      });
    } catch (error) {
      setMessage({
        type: "err",
        text: error instanceof Error ? error.message : "Could not save course material.",
      });
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (m: CourseMaterial) => {
    const nextState = !(m.is_active ?? true);
    const res = await fetch(`/api/course-materials/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: nextState }),
    });
    if (res.ok) {
      await load();
      setMessage({
        type: "ok",
        text: `${m.subject_name} ${nextState ? "published" : "unpublished"}.`,
      });
    }
  };

  const handleDelete = async (id: CourseMaterial["id"]) => {
    if (!window.confirm("Delete this course material?")) return;
    const res = await fetch(`/api/course-materials/${id}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMessage({ type: "err", text: json.error || "Could not delete course material." });
      return;
    }
    if (editingId === id) reset();
    await load();
    setMessage({ type: "ok", text: "Course material deleted." });
  };

  const availableLevels = useMemo(() => {
    const set = new Set<string>(LEVELS);
    items.forEach((m) => {
      if (m.level) set.add(m.level);
    });
    return ["All", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items
      .filter((m) => {
        const okLevel = levelFilter === "All" || m.level === levelFilter;
        const active = m.is_active ?? true;
        const okStatus =
          statusFilter === "all" ||
          (statusFilter === "active" && active) ||
          (statusFilter === "hidden" && !active);
        const okQuery =
          !term ||
          `${m.subject_name} ${m.level} ${m.subject_code || ""} ${m.medium || ""}`
            .toLowerCase()
            .includes(term);
        return okLevel && okStatus && okQuery;
      })
      .sort((a, b) =>
        String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? ""))
      );
  }, [items, levelFilter, statusFilter, q, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const inputClass =
    "h-10 w-full rounded-lg border border-[#DCE5F0] bg-white px-3 text-sm focus:border-[#174F7A] focus:outline-none";
  const setField = <K extends keyof MaterialForm>(key: K, value: MaterialForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <AdminShell
      title="Course Materials Manager"
      subtitle="Manage all subject course materials, videos, sign-language resources, and featured academic documents."
    >
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[#DCE5F0] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("materials")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
            activeTab === "materials"
              ? "bg-[#102B46] text-white"
              : "bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A]"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Subject Course Materials ({items.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("documents")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
            activeTab === "documents"
              ? "bg-[#102B46] text-white"
              : "bg-white border border-[#DCE5F0] text-[#102B46] hover:border-[#174F7A]"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Featured Academic Documents ({docs.length})</span>
        </button>
      </div>

      {activeTab === "materials" && (
        <>
      <form
        onSubmit={handleSave}
        className="mb-6 space-y-4 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-sm"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-[#102B46]">
              {editingId === null ? "Add course material" : "Edit course material"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Add subject details, upload or link PDFs, video lectures, and sign-language resources.
            </p>
          </div>
          {editingId !== null && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#102B46]"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          )}
        </div>

        {message && (
          <p
            role="status"
            className={`rounded-lg px-3 py-2 text-xs font-semibold border ${
              message.type === "ok"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-rose-50 text-rose-800 border-rose-200"
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            required
            className={inputClass}
            aria-label="Subject name"
            placeholder="Subject name *"
            value={form.subject_name}
            onChange={(e) => setField("subject_name", e.target.value)}
          />
          <select
            className={inputClass}
            aria-label="Programme level"
            value={form.level}
            onChange={(e) => setField("level", e.target.value)}
          >
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <input
            className={inputClass}
            aria-label="Subject code"
            placeholder="Subject code (e.g. 202)"
            value={form.subject_code}
            onChange={(e) => setField("subject_code", e.target.value)}
          />
          <input
            className={inputClass}
            aria-label="Medium"
            placeholder="Medium (e.g. English / Hindi)"
            value={form.medium}
            onChange={(e) => setField("medium", e.target.value)}
          />
          <MediaUrlInput
            value={form.pdf_url || ""}
            onChange={(url) => setField("pdf_url", url)}
            section="course-materials"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
            placeholder="PDF / Document URL"
            ariaLabel="PDF or Document URL"
            buttonLabel="PDF/Doc"
            onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
            onError={(err) => setMessage({ type: "err", text: err })}
          />
          <MediaUrlInput
            value={form.video_url || ""}
            onChange={(url) => setField("video_url", url)}
            section="video"
            accept="video/*,.mp4,.webm,.mov,.m4v"
            placeholder="Video URL"
            ariaLabel="Video URL"
            buttonLabel="Video"
            onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
            onError={(err) => setMessage({ type: "err", text: err })}
          />
          <MediaUrlInput
            value={form.sign_lang_url || ""}
            onChange={(url) => setField("sign_lang_url", url)}
            section="video"
            accept="video/*,.mp4,.webm,.mov,.m4v,.pdf"
            placeholder="Sign-language resource URL"
            ariaLabel="Sign-language resource URL"
            buttonLabel="Upload"
            onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
            onError={(err) => setMessage({ type: "err", text: err })}
          />
          <label className="flex items-center gap-2 text-xs font-bold text-[#102B46] px-1">
            <input
              type="checkbox"
              checked={form.is_active ?? true}
              onChange={(e) => setField("is_active", e.target.checked)}
              className="h-4 w-4 rounded border-[#DCE5F0]"
            />
            <span>Published on public portal</span>
          </label>
        </div>

        <button
          disabled={saving}
          type="submit"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#102B46] px-4 text-xs font-bold text-white hover:bg-[#174F7A] disabled:opacity-60 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {saving ? "Saving…" : editingId === null ? "Add material" : "Save changes"}
        </button>
      </form>

      <section className="overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F0] p-4 bg-[#F8FAFC]">
          <p className="text-sm font-extrabold text-[#102B46]">
            Course materials{" "}
            <span className="ml-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs text-blue-800">
              {filtered.length}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by level"
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 rounded-lg border border-[#DCE5F0] bg-white px-2.5 text-xs font-semibold text-[#102B46]"
            >
              {availableLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "All" ? "All Levels" : lvl}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as "all" | "active" | "hidden");
                setPage(1);
              }}
              className="h-9 rounded-lg border border-[#DCE5F0] bg-white px-2.5 text-xs font-semibold text-[#102B46]"
            >
              <option value="all">All Status</option>
              <option value="active">Published</option>
              <option value="hidden">Hidden</option>
            </select>

            <select
              aria-label="Sort by"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "subject_name" | "level" | "subject_code")
              }
              className="h-9 rounded-lg border border-[#DCE5F0] bg-white px-2.5 text-xs font-semibold text-[#102B46]"
            >
              <option value="subject_name">Sort: Subject</option>
              <option value="level">Sort: Level</option>
              <option value="subject_code">Sort: Code</option>
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                aria-label="Filter course materials"
                placeholder="Search subject, code, medium…"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                className="h-9 w-full rounded-lg border border-[#DCE5F0] bg-white pl-9 pr-3 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {loading ? (
            <p className="p-8 text-center text-sm text-slate-500">
              Loading course materials…
            </p>
          ) : paginated.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">
              No course materials match your filters.
            </p>
          ) : (
            paginated.map((m) => {
              const active = m.is_active ?? true;
              return (
                <article
                  key={m.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#102B46]">{m.subject_name}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {active ? "Published" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {m.level} · {m.subject_code || "No code"} · {m.medium || "Medium not set"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {[
                        ["PDF", m.pdf_url],
                        ["Video", m.video_url],
                        ["Sign language", m.sign_lang_url],
                      ]
                        .filter(([, url]) => Boolean(url))
                        .map(([label, url]) => (
                          <a
                            key={label}
                            href={url as string}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:underline"
                          >
                            {label}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => void togglePublish(m)}
                      aria-label={active ? `Unpublish ${m.subject_name}` : `Publish ${m.subject_name}`}
                      title={active ? "Unpublish" : "Publish"}
                      className="rounded-lg p-2 text-emerald-700 hover:bg-emerald-50"
                    >
                      {active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-slate-500" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(m.id);
                        setForm({
                          subject_name: m.subject_name,
                          level: m.level,
                          subject_code: m.subject_code || "",
                          medium: m.medium || "",
                          pdf_url: m.pdf_url || "",
                          video_url: m.video_url || "",
                          sign_lang_url: m.sign_lang_url || "",
                          is_active: m.is_active ?? true,
                        });
                        setMessage(null);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      aria-label={`Edit ${m.subject_name}`}
                      className="rounded-lg p-2 text-[#174F7A] hover:bg-blue-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(m.id)}
                      aria-label={`Delete ${m.subject_name}`}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#DCE5F0] px-4 py-3 text-xs text-slate-600">
            <span>
              Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5F0] px-2.5 py-1.5 font-bold disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5F0] px-2.5 py-1.5 font-bold disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
        </>
      )}

      {activeTab === "documents" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveDoc}
            className="space-y-4 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-[#102B46]">
                {editingDocId ? "Edit Featured Document" : "Add Featured Academic Document"}
              </h2>
              {editingDocId && (
                <button
                  type="button"
                  onClick={resetDocForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600"
                >
                  <X className="h-4 w-4" /> Cancel
                </button>
              )}
            </div>

            {message && (
              <p
                role="status"
                className={`rounded-lg px-3 py-2 text-xs font-semibold border ${
                  message.type === "ok"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-rose-50 text-rose-800 border-rose-200"
                }`}
              >
                {message.text}
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <input
                required
                className={inputClass}
                placeholder="Document title *"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
              />
              <select
                className={inputClass}
                value={docSection}
                onChange={(e) => setDocSection(e.target.value)}
              >
                <option value="Academic Material">Academic Material</option>
                <option value="Prospectus">Prospectus</option>
                <option value="Syllabus">Syllabus</option>
                <option value="Annual Report">Annual Report</option>
                <option value="Journal">Journal</option>
              </select>
              <input
                className={inputClass}
                placeholder="Language (e.g. English / Hindi)"
                value={docLang}
                onChange={(e) => setDocLang(e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Year (e.g. 2026)"
                value={docYear}
                onChange={(e) => setDocYear(e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Size (e.g. 4.2 MB)"
                value={docSize}
                onChange={(e) => setDocSize(e.target.value)}
              />
              <MediaUrlInput
                value={docUrl}
                onChange={setDocUrl}
                section="documents"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
                placeholder="PDF / Document URL *"
                buttonLabel="PDF/Doc"
                onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
                onError={(err) => setMessage({ type: "err", text: err })}
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#102B46] px-4 text-xs font-bold text-white hover:bg-[#174F7A] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              {editingDocId ? "Update Document" : "Add Document"}
            </button>
          </form>

          <section className="overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm divide-y divide-slate-100">
            {docsLoading ? (
              <p className="p-8 text-center text-sm text-slate-500">Loading documents…</p>
            ) : docs.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">No featured documents found.</p>
            ) : (
              docs.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70"
                >
                  <div>
                    <h3 className="font-bold text-[#102B46]">{doc.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {doc.section} · {doc.language} · {doc.year} · {doc.file_size}
                    </p>
                    <a
                      href={doc.pdf_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:underline"
                    >
                      Open Document <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingDocId(doc.id);
                        setDocSection(doc.section);
                        setDocTitle(doc.title);
                        setDocSize(doc.file_size);
                        setDocYear(doc.year);
                        setDocLang(doc.language);
                        setDocUrl(doc.pdf_url);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="rounded-lg p-2 text-[#174F7A] hover:bg-blue-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteDoc(doc.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      )}
    </AdminShell>
  );
}
