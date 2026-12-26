"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  Eye,
  FileText,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

const TENDER_CATEGORIES = [
  "Open Tender",
  "Shortlist / Award / Result",
  "Limited / Quotation",
  "Corrigendum & Addendum",
  "E-Procurement / GeM",
];

const TENDER_STATUSES = ["Active", "Shortlisted", "Closed", "Archived"] as const;

interface TenderRow {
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

const EMPTY_FORM = {
  title: "",
  tender_no: "",
  category: "Open Tender",
  department: "Tenders",
  description: "",
  published_date: "",
  start_date: "",
  end_date: "",
  year: "2026",
  status: "Active" as "Active" | "Shortlisted" | "Closed" | "Archived",
  href: "",
  is_new: true,
};

export default function AdminTendersPage() {
  const [items, setItems] = useState<TenderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [previewPdf, setPreviewPdf] = useState<TenderRow | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/tenders");
      if (res.ok) {
        const data = await res.json();
        setItems(Array.isArray(data.items) ? data.items : []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "tenders");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, href: data.url }));
        setMsg({ type: "ok", text: `Uploaded to uploads/tenders/: ${data.url}` });
      } else {
        setMsg({ type: "err", text: data.error || "Upload failed" });
      }
    } catch {
      setMsg({ type: "err", text: "Upload failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const payload = {
        ...form,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      };
      const res = editingId
        ? await fetch(`/api/tenders/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/tenders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: err.error || "Failed to save tender" });
        return;
      }
      setMsg({ type: "ok", text: editingId ? "Tender updated." : "Tender created." });
      setEditingId(null);
      setForm(EMPTY_FORM);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this tender?")) return;
    await fetch(`/api/tenders/${id}`, { method: "DELETE" });
    await load();
  };

  const catCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of items) {
      counts.set(t.category, (counts.get(t.category) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((t) => {
      const matchCat = selectedCat === "All" || t.category === selectedCat;
      const matchStatus = selectedStatus === "All" || t.status === selectedStatus;
      const matchQ =
        !query ||
        `${t.title} ${t.tender_no || ""} ${t.category} ${t.description || ""} ${t.year}`
          .toLowerCase()
          .includes(query);
      return matchCat && matchStatus && matchQ;
    });
  }, [items, selectedCat, selectedStatus, q]);

  const perPage = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <AdminShell
      title="Tenders & Procurement Manager"
      subtitle="Manage Open Tenders, Shortlisted / Award Results, Quotations, Corrigendums, and PDF documents."
    >
      <div className="flex justify-end mb-4">
        <a
          href="/tenders"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live /tenders
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-3 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId ? (
              <Pencil className="w-4 h-4 text-[#E89B32]" />
            ) : (
              <Plus className="w-4 h-4 text-[#E89B32]" />
            )}
            <span>{editingId ? "Edit Tender Notice" : "Add New Tender Notice"}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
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
            {TENDER_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as TenderRow["status"] })
            }
            className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg bg-white"
          >
            {TENDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>
          <input
            value={form.tender_no}
            onChange={(e) => setForm({ ...form, tender_no: e.target.value })}
            placeholder="Tender / NIT No."
            className="h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
          />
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Tender Title *"
            className="sm:col-span-2 h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              title="Publish / Start Date"
              className="h-10 px-2 text-xs border border-[#DCE5F0] rounded-lg"
            />
            <input
              type="date"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              title="Closing / End Date"
              className="h-10 px-2 text-xs border border-[#DCE5F0] rounded-lg"
            />
          </div>
        </div>

        <textarea
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description / EMD / Bid Opening Details / Shortlist Notes..."
          className="w-full p-3 text-xs border border-[#DCE5F0] rounded-lg"
        />

        <div className="flex flex-wrap items-center gap-3">
          <input
            value={form.href}
            onChange={(e) => setForm({ ...form, href: e.target.value })}
            placeholder="Tender PDF URL (/uploads/tenders/...)"
            className="flex-1 min-w-[260px] h-10 px-3 text-xs border border-[#DCE5F0] rounded-lg"
          />
          <label className="h-10 px-3.5 rounded-lg border border-dashed border-[#174F7A] bg-blue-50/50 text-[#174F7A] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-blue-50">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? "Uploading PDF..." : "Upload Tender PDF"}</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,application/pdf"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
          <button
            type="submit"
            disabled={saving || uploading}
            className="px-5 h-10 rounded-lg bg-[#102B46] hover:bg-[#174F7A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : editingId ? "Update Tender" : "Save Tender"}
          </button>
        </div>
      </form>

      {/* Category Pills */}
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
            Showing {paged.length} of {filtered.length} Tenders
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setPage(1);
              }}
              className="h-8 px-2.5 border border-[#DCE5F0] rounded-lg text-xs bg-white"
            >
              <option value="All">All Statuses</option>
              {TENDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder="Search tender title, NIT no, year..."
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
            <div className="p-8 text-center text-xs text-[#64748B]">Loading tenders...</div>
          ) : paged.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B]">
              No tenders match your filter.
            </div>
          ) : (
            paged.map((t) => (
              <div
                key={t.id}
                className="p-4 flex items-start justify-between gap-4 hover:bg-[#F8FAFC]"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-[#174F7A] text-[10px] font-bold">
                      {t.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.status === "Shortlisted"
                          ? "bg-emerald-50 text-emerald-700"
                          : t.status === "Active"
                          ? "bg-amber-50 text-amber-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {t.status}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                      {t.year}
                    </span>
                    {t.tender_no && (
                      <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 text-[10px] font-bold">
                        {t.tender_no}
                      </span>
                    )}
                    {Boolean(t.is_new) && (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-bold">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#102B46]">{t.title}</p>
                  {t.description && (
                    <p className="text-[11px] text-[#475569] line-clamp-2">
                      {t.description}
                    </p>
                  )}
                  {t.href && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B] break-all">
                      <FileText className="w-3 h-3 shrink-0" />
                      <span>{t.href}</span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {t.href && (
                    <button
                      type="button"
                      onClick={() => setPreviewPdf(t)}
                      className="p-1.5 text-[#174F7A] hover:bg-blue-50 rounded cursor-pointer"
                      title="Preview PDF"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(t.id);
                      setForm({
                        title: t.title || "",
                        tender_no: t.tender_no || "",
                        category: t.category || "Open Tender",
                        department: t.department || "Tenders",
                        description: t.description || "",
                        published_date: t.published_date || "",
                        start_date: t.start_date || "",
                        end_date: t.end_date || "",
                        year: t.year || "2026",
                        status: t.status || "Active",
                        href: t.href || "",
                        is_new: Boolean(t.is_new),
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
                    onClick={() => handleDelete(t.id)}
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
    </AdminShell>
  );
}
