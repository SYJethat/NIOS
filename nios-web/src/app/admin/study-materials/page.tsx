"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  FileText,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUrlInput } from "@/components/admin/MediaUrlInput";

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

export default function AdminStudyMaterialsPage() {
  const [docs, setDocs] = useState<PublicationDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [sectionFilter, setSectionFilter] = useState("All");
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [docSection, setDocSection] = useState("Academic Material");
  const [docTitle, setDocTitle] = useState("");
  const [docAuthor, setDocAuthor] = useState("NIOS");
  const [docSize, setDocSize] = useState("PDF");
  const [docYear, setDocYear] = useState("2026");
  const [docLang, setDocLang] = useState("English / Hindi");
  const [docUrl, setDocUrl] = useState("");
  const [saving, setSaving] = useState(false);

  const loadDocs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/publications-documents");
      if (res.ok) {
        const json = await res.json();
        setDocs(json.items || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDocs();
  }, []);

  const resetForm = () => {
    setEditingDocId(null);
    setDocSection("Academic Material");
    setDocTitle("");
    setDocAuthor("NIOS");
    setDocSize("PDF");
    setDocYear("2026");
    setDocLang("English / Hindi");
    setDocUrl("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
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
          author_or_source: docAuthor,
          file_size: docSize,
          year: docYear,
          language: docLang,
          pdf_url: docUrl,
        }),
      });
      if (!res.ok) throw new Error("Failed to save study material document.");
      resetForm();
      await loadDocs();
      setMessage({
        type: "ok",
        text: editingDocId ? "Study material updated." : "Study material added.",
      });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this study material document?")) return;
    const res = await fetch(`/api/publications-documents/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingDocId === id) resetForm();
      await loadDocs();
      setMessage({ type: "ok", text: "Study material deleted." });
    }
  };

  const sections = useMemo(() => {
    const set = new Set<string>(["Academic Material", "Prospectus", "Syllabus", "Annual Report", "Journal"]);
    docs.forEach((d) => {
      if (d.section) set.add(d.section);
    });
    return ["All", ...Array.from(set)];
  }, [docs]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return docs.filter((d) => {
      const okSec = sectionFilter === "All" || d.section === sectionFilter;
      const okQ =
        !term ||
        `${d.title} ${d.section} ${d.language} ${d.year}`.toLowerCase().includes(term);
      return okSec && okQ;
    });
  }, [docs, sectionFilter, q]);

  const inputClass =
    "h-10 w-full rounded-lg border border-[#DCE5F0] bg-white px-3 text-sm focus:border-[#174F7A] focus:outline-none";

  return (
    <AdminShell
      title="Study Materials & Academic Resources"
      subtitle="Manage Featured Academic Resources, Prospectuses, Syllabi, and Study Material PDFs shown on /study-materials."
    >
      {/* Quick Link to Subject Course Materials */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] px-4 py-3 text-xs">
        <span className="text-[#475569]">
          Manage subject-wise PDFs, Videos &amp; ISL links in{" "}
          <Link href="/admin/course-materials" className="font-bold text-[#174F7A] hover:underline">
            Course Materials
          </Link>
          .
        </span>
        <Link
          href="/study-materials"
          target="_blank"
          className="inline-flex items-center gap-1 font-bold text-[#102B46] hover:text-[#174F7A]"
        >
          <span>View Public /study-materials</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="mb-6 space-y-4 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-[#102B46] flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#E89B32]" />
            <span>
              {editingDocId ? "Edit Study Material Document" : "Add Study Material / Academic Resource"}
            </span>
          </h2>
          {editingDocId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#102B46]"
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
            placeholder="Title *"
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
            placeholder="File Size (e.g. 4.2 MB)"
            value={docSize}
            onChange={(e) => setDocSize(e.target.value)}
          />
          <MediaUrlInput
            value={docUrl}
            onChange={setDocUrl}
            section="study-materials"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
            placeholder="PDF / Document URL *"
            buttonLabel="PDF/Doc"
            onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
            onError={(err) => setMessage({ type: "err", text: err })}
          />
        </div>

        <button
          disabled={saving}
          type="submit"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#102B46] px-4 text-xs font-bold text-white hover:bg-[#174F7A] disabled:opacity-60 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {saving ? "Saving…" : editingDocId ? "Update Material" : "Add Material"}
        </button>
      </form>

      <section className="overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F0] bg-[#F8FAFC] p-4">
          <p className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#174F7A]" />
            <span>Study Material Resources ({filtered.length})</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="h-9 rounded-lg border border-[#DCE5F0] bg-white px-2.5 text-xs font-semibold text-[#102B46]"
            >
              {sections.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Sections" : s}
                </option>
              ))}
            </select>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search study materials…"
                className="h-9 w-full rounded-lg border border-[#DCE5F0] bg-white pl-9 pr-3 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {loading ? (
            <p className="p-8 text-center text-sm text-slate-500">Loading study materials…</p>
          ) : filtered.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">No study materials found.</p>
          ) : (
            filtered.map((doc) => (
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
                      setDocAuthor(doc.author_or_source || "NIOS");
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
                    onClick={() => void handleDelete(doc.id)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </AdminShell>
  );
}
