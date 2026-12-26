"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  ExternalLink,
  FileText,
  Pencil,
  Plus,
  Table2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

const VACANCY_CATEGORIES = [
  "Direct & Deputation",
  "Results & Merit Lists",
  "Skill Test & Shortlist",
  "Contractual & Walk-in",
  "Regular / Deputation",
  "Contractual Posts",
];

interface VacancyRow {
  id: string;
  title: string;
  category: string;
  href: string;
  description?: string;
  doc_type: "Portal" | "PDF";
  year: string;
  is_archive: number;
  is_new: number;
  sub_links_json?: string | null;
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

const EMPTY_VACANCY = {
  title: "",
  category: "Direct & Deputation",
  href: "",
  description: "",
  doc_type: "PDF" as "Portal" | "PDF",
  year: "2026",
  is_archive: false,
  is_new: true,
};

const EMPTY_MATRIX = {
  group_key: "direct_group_a_2026",
  title: "02 Group 'A' Posts on Direct Recruitment Basis",
  subtitle: "Last Date: 07 Dec, 2026",
  sno: "1.",
  post_name: "",
  pay_level: "Level-13 of 7th CPC (Rs. 1,23,100–2,15,900)",
  num_posts: "One (01)",
  post_group: "Group A",
  reservation_category: "UR",
  department: "",
};

export default function AdminVacanciesPage() {
  const [tab, setTab] = useState<"notices" | "matrices">("notices");
  const [items, setItems] = useState<VacancyRow[]>([]);
  const [matrices, setMatrices] = useState<MatrixRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCat, setSelectedCat] = useState("All");
  const [scope, setScope] = useState<"all" | "active" | "archive">("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_VACANCY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [editingMatrixId, setEditingMatrixId] = useState<number | null>(null);
  const [matrixForm, setMatrixForm] = useState(EMPTY_MATRIX);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/vacancies?matrices=1");
      if (res.ok) {
        const data = await res.json();
        setItems(Array.isArray(data.items) ? data.items : []);
        setMatrices(Array.isArray(data.matrices) ? data.matrices : []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "recruitment");
      fd.append("category", form.category);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, href: data.url, doc_type: "PDF" }));
        setMsg({
          type: "ok",
          text: `Uploaded to uploads/${data.folder || "recruitment"}/: ${data.url}`,
        });
      } else {
        setMsg({ type: "err", text: data.error || "Upload failed" });
      }
    } catch {
      setMsg({ type: "err", text: "Upload failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveVacancy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const res = editingId
        ? await fetch(`/api/vacancies/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          })
        : await fetch("/api/vacancies", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: err.error || "Failed to save vacancy" });
        return;
      }
      setMsg({
        type: "ok",
        text: editingId ? "Vacancy updated." : "Vacancy created.",
      });
      setEditingId(null);
      setForm(EMPTY_VACANCY);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteVacancy = async (id: string) => {
    if (!confirm("Delete this vacancy record?")) return;
    await fetch(`/api/vacancies/${id}`, { method: "DELETE" });
    await load();
  };

  const handleSaveMatrix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matrixForm.post_name.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const res =
        editingMatrixId !== null
          ? await fetch(`/api/vacancies/${editingMatrixId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ kind: "matrix", ...matrixForm }),
            })
          : await fetch("/api/vacancies", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ kind: "matrix", ...matrixForm }),
            });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: err.error || "Failed to save post matrix row" });
        return;
      }
      setMsg({
        type: "ok",
        text: editingMatrixId !== null ? "Post matrix row updated." : "Post matrix row added.",
      });
      setEditingMatrixId(null);
      setMatrixForm(EMPTY_MATRIX);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMatrix = async (id: number) => {
    if (!confirm("Delete this post matrix row?")) return;
    await fetch(`/api/vacancies/${id}?kind=matrix`, { method: "DELETE" });
    await load();
  };

  const catCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((v) => {
      const matchCat = selectedCat === "All" || v.category === selectedCat;
      const matchScope =
        scope === "all" ||
        (scope === "active" && !v.is_archive) ||
        (scope === "archive" && Boolean(v.is_archive));
      const matchQ =
        !query ||
        `${v.title} ${v.category} ${v.description || ""} ${v.year}`
          .toLowerCase()
          .includes(query);
      return matchCat && matchScope && matchQ;
    });
  }, [items, selectedCat, scope, q]);

  const perPage = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <AdminShell
      title="Vacancies & Recruitment Manager"
      subtitle="Manage all recruitment categories, PDFs, portal links, descriptions, and post pay matrices."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("notices");
              setMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "notices"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#102B46]"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Recruitment Notices ({items.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("matrices");
              setMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "matrices"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#102B46]"
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>Post Matrices &amp; Pay Levels ({matrices.length})</span>
          </button>
        </div>
        <a
          href="/recruitment"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live /recruitment
        </a>
      </div>

      {tab === "notices" ? (
        <>
          <form
            onSubmit={handleSaveVacancy}
            className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
                {editingId ? (
                  <Pencil className="w-4 h-4 text-[#E89B32]" />
                ) : (
                  <Plus className="w-4 h-4 text-[#E89B32]" />
                )}
                <span>
                  {editingId
                    ? "Edit Vacancy / Recruitment Notice"
                    : "Add Vacancy / Recruitment Notice"}
                </span>
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_VACANCY);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#64748B] hover:text-[#102B46] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Cancel Edit
                </button>
              )}
            </div>

            {msg && (
              <div
                className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                  msg.type === "ok"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {msg.text}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg bg-white"
              >
                {VACANCY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={form.doc_type}
                onChange={(e) =>
                  setForm({ ...form, doc_type: e.target.value as "Portal" | "PDF" })
                }
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg bg-white"
              >
                <option value="PDF">PDF Document</option>
                <option value="Portal">Recruitment Portal / Link</option>
              </select>
              <input
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                placeholder="Year (e.g. 2026)"
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <label className="flex items-center gap-2 text-xs font-bold text-[#102B46] px-2">
                <input
                  type="checkbox"
                  checked={form.is_new}
                  onChange={(e) => setForm({ ...form, is_new: e.target.checked })}
                />
                Mark as NEW
              </label>
              <label className="flex items-center gap-2 text-xs font-bold text-[#102B46] px-2">
                <input
                  type="checkbox"
                  checked={form.is_archive}
                  onChange={(e) => setForm({ ...form, is_archive: e.target.checked })}
                />
                Archive (2022–2025)
              </label>
            </div>

            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Vacancy Title *"
              className="w-full h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
            />

            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Descriptive details (last date, skill test venue, pay scale, eligibility, instructions)..."
              className="w-full p-3 text-xs border border-[#DCE5F0] rounded-lg"
            />

            <div className="flex flex-wrap items-center gap-3">
              <input
                value={form.href}
                onChange={(e) => setForm({ ...form, href: e.target.value })}
                placeholder="PDF URL (/uploads/recruitment/...) or Portal Link (https://recruitment.nios.ac.in/)"
                className="flex-1 min-w-[260px] h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <label className="h-10 px-3.5 rounded-lg border border-dashed border-[#174F7A] bg-blue-50/50 text-[#174F7A] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-blue-50">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? "Uploading PDF..." : "Upload PDF"}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <button
                type="submit"
                disabled={saving || uploading}
                className="px-5 h-10 rounded-lg bg-[#102B46] hover:bg-[#174F7A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update Vacancy" : "Save Vacancy"}
              </button>
            </div>
          </form>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <button
              type="button"
              onClick={() => {
                setSelectedCat("All");
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                selectedCat === "All"
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#102B46] border-[#DCE5F0]"
              }`}
            >
              All ({items.length})
            </button>
            {catCounts.map(([cat, cnt]) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  selectedCat === cat
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#102B46] border-[#DCE5F0]"
                }`}
              >
                {cat} ({cnt})
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
            <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#102B46]">
                Showing {paged.length} of {filtered.length} Recruitment Records
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={scope}
                  onChange={(e) => {
                    setScope(e.target.value as "all" | "active" | "archive");
                    setPage(1);
                  }}
                  className="h-8 px-2.5 border border-[#DCE5F0] rounded-lg text-xs bg-white"
                >
                  <option value="all">All (Active &amp; Archive)</option>
                  <option value="active">Active (2026)</option>
                  <option value="archive">Archived (2022–2025)</option>
                </select>
                <input
                  type="search"
                  placeholder="Search title, category, year..."
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setPage(1);
                  }}
                  className="px-3 h-8 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-64 bg-white"
                />
              </div>
            </div>

            <div className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  Loading vacancies...
                </div>
              ) : paged.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#64748B]">
                  No recruitment records match your filter.
                </div>
              ) : (
                paged.map((v) => (
                  <div
                    key={v.id}
                    className="p-4 flex items-start justify-between gap-4 hover:bg-[#F8FAFC]"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-[#174F7A] text-[10px] font-bold">
                          {v.category}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                          {v.year}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-bold">
                          {v.doc_type}
                        </span>
                        {Boolean(v.is_new) && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                            NEW
                          </span>
                        )}
                        {Boolean(v.is_archive) && (
                          <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold">
                            Archive
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#102B46]">{v.title}</p>
                      {v.description && (
                        <p className="text-[11px] text-[#475569] line-clamp-2">
                          {v.description}
                        </p>
                      )}
                      {v.href && (
                        <a
                          href={v.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[#174F7A] hover:underline break-all"
                        >
                          <FileText className="w-3 h-3 shrink-0" />
                          <span>{v.href}</span>
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(v.id);
                          setForm({
                            title: v.title || "",
                            category: v.category || "Direct & Deputation",
                            href: v.href || "",
                            description: v.description || "",
                            doc_type: v.doc_type || "PDF",
                            year: v.year || "2026",
                            is_archive: Boolean(v.is_archive),
                            is_new: Boolean(v.is_new),
                          });
                          setMsg(null);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="p-1.5 text-[#174F7A] hover:bg-blue-50 rounded cursor-pointer"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteVacancy(v.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-[#DCE5F0] flex items-center justify-between text-xs bg-[#F8FAFC]">
                <span className="text-[#64748B]">
                  Page {page} of {totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1 rounded border border-[#DCE5F0] bg-white disabled:opacity-40 cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1 rounded border border-[#DCE5F0] bg-white disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveMatrix}
            className="bg-white p-5 rounded-xl border border-[#DCE5F0] space-y-3 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
                {editingMatrixId !== null ? (
                  <Pencil className="w-4 h-4 text-[#E89B32]" />
                ) : (
                  <Plus className="w-4 h-4 text-[#E89B32]" />
                )}
                <span>
                  {editingMatrixId !== null
                    ? "Edit Post Matrix Row"
                    : "Add Post Matrix / Pay Level Row"}
                </span>
              </h2>
              {editingMatrixId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingMatrixId(null);
                    setMatrixForm(EMPTY_MATRIX);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#64748B] hover:text-[#102B46] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Cancel Edit
                </button>
              )}
            </div>

            {msg && (
              <div
                className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                  msg.type === "ok"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {msg.text}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <input
                  required
                  list="matrix-group-keys"
                  value={matrixForm.group_key}
                  onChange={(e) => setMatrixForm({ ...matrixForm, group_key: e.target.value })}
                  placeholder="Group Key (e.g. direct_group_a_2026 or special_2026)"
                  className="w-full h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
                />
                <datalist id="matrix-group-keys">
                  {Array.from(new Set(matrices.map((m) => m.group_key))).map((k) => (
                    <option key={k} value={k} />
                  ))}
                  <option value="special_recruitment_2026" />
                </datalist>
              </div>
              <input
                required
                value={matrixForm.title}
                onChange={(e) => setMatrixForm({ ...matrixForm, title: e.target.value })}
                placeholder="Matrix Section Title *"
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <input
                value={matrixForm.subtitle}
                onChange={(e) => setMatrixForm({ ...matrixForm, subtitle: e.target.value })}
                placeholder="Subtitle (e.g. Last Date: 07 Dec, 2026)"
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <input
                value={matrixForm.sno}
                onChange={(e) => setMatrixForm({ ...matrixForm, sno: e.target.value })}
                placeholder="S.No."
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <input
                required
                value={matrixForm.post_name}
                onChange={(e) => setMatrixForm({ ...matrixForm, post_name: e.target.value })}
                placeholder="Name of Post *"
                className="lg:col-span-2 h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <input
                value={matrixForm.pay_level}
                onChange={(e) => setMatrixForm({ ...matrixForm, pay_level: e.target.value })}
                placeholder="Pay Level"
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <input
                value={matrixForm.num_posts}
                onChange={(e) => setMatrixForm({ ...matrixForm, num_posts: e.target.value })}
                placeholder="No. of Posts"
                className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
              />
              <div className="flex gap-2">
                <input
                  value={matrixForm.post_group}
                  onChange={(e) => setMatrixForm({ ...matrixForm, post_group: e.target.value })}
                  placeholder="Group"
                  className="w-1/2 h-10 px-2 text-xs border border-[#DCE5F0] rounded-lg"
                />
                <input
                  value={matrixForm.reservation_category}
                  onChange={(e) =>
                    setMatrixForm({ ...matrixForm, reservation_category: e.target.value })
                  }
                  placeholder="Cat"
                  className="w-1/2 h-10 px-2 text-xs border border-[#DCE5F0] rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-5 h-9 rounded-lg bg-[#102B46] hover:bg-[#174F7A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingMatrixId !== null
                ? "Update Matrix Row"
                : "Add Matrix Row"}
            </button>
          </form>

          <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
                <tr>
                  <th className="px-4 py-3">Section / Group</th>
                  <th className="px-4 py-3">S.No</th>
                  <th className="px-4 py-3">Post Name</th>
                  <th className="px-4 py-3">Pay Matrix</th>
                  <th className="px-4 py-3">Posts / Group / Cat</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F6]">
                {matrices.map((m) => (
                  <tr key={m.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5">
                      <p className="font-bold text-[#102B46]">{m.title}</p>
                      <p className="text-[11px] text-[#64748B]">{m.subtitle || m.group_key}</p>
                    </td>
                    <td className="px-4 py-2.5">{m.sno}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#102B46]">{m.post_name}</td>
                    <td className="px-4 py-2.5 text-[#334155]">{m.pay_level}</td>
                    <td className="px-4 py-2.5 text-[#64748B]">
                      {[m.num_posts, m.post_group, m.reservation_category].filter(Boolean).join(" · ")}
                    </td>
                    <td className="px-4 py-2.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMatrixId(m.id);
                          setMatrixForm({
                            group_key: m.group_key || "",
                            title: m.title || "",
                            subtitle: m.subtitle || "",
                            sno: m.sno || "",
                            post_name: m.post_name || "",
                            pay_level: m.pay_level || "",
                            num_posts: m.num_posts || "",
                            post_group: m.post_group || "",
                            reservation_category: m.reservation_category || "",
                            department: m.department || "",
                          });
                          setMsg(null);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="p-1.5 text-[#174F7A] hover:bg-blue-50 rounded cursor-pointer mr-1"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMatrix(m.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
