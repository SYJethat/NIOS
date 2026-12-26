"use client";

import React, { useEffect, useState } from "react";
import {
  Archive,
  ExternalLink,
  FileText,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface NotifRow {
  id: string;
  title: string;
  category: string;
  published_date: string;
  start_date?: string | null;
  end_date?: string | null;
  year: string;
  department: string;
  href: string;
  is_new: number;
  is_archived: number;
}

const CATEGORIES = [
  "Notification",
  "Circular",
  "Recruitment",
  "Tender",
  "Admission",
  "Examination",
  "TMA",
  "Fake Website",
];

function toDateInput(val?: string | null): string {
  if (!val) return "";
  return String(val).slice(0, 10);
}

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<NotifRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Notification");
  const [publishedDate, setPublishedDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [year, setYear] = useState("2026");
  const [department, setDepartment] = useState("Academic");
  const [href, setHref] = useState("https://www.nios.ac.in/");

  const [filterCat, setFilterCat] = useState("All");
  const [searchQ, setSearchQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pdfPreview, setPdfPreview] = useState<{ title: string; url: string } | null>(null);

  const load = async (targetPage = page) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(targetPage),
        limit: "25",
      });
      if (filterCat !== "All") params.set("category", filterCat);
      if (searchQ.trim()) params.set("q", searchQ.trim());

      const res = await fetch(`/api/notifications?${params}`);
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
        setTotal(data.pagination?.total || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPublishedDate(new Date().toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    load(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filterCat, searchQ]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Notification");
    setPublishedDate(new Date().toISOString().slice(0, 10));
    setStartDate("");
    setEndDate("");
    setYear("2026");
    setDepartment("Academic");
    setHref("https://www.nios.ac.in/");
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const folder =
        category === "Tender"
          ? "tenders"
          : category === "Circular"
          ? "circulars"
          : category === "Recruitment"
          ? "recruitment"
          : "notifications";
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setHref(data.url);
        setMsg({ type: "ok", text: `Uploaded PDF: ${data.url}` });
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
    setSaving(true);
    setMsg(null);
    try {
      const payload = {
        title,
        category,
        published_date: publishedDate,
        start_date: startDate || null,
        end_date: endDate || null,
        year,
        department,
        href,
        is_new: true,
        is_archived: false,
      };
      const res = editingId
        ? await fetch(`/api/notifications/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/notifications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (res.ok) {
        setMsg({
          type: "ok",
          text: editingId
            ? "Notification updated in MySQL!"
            : "Notification published to MySQL!",
        });
        resetForm();
        await load();
      } else {
        setMsg({ type: "err", text: data.error || "Save failed" });
      }
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: NotifRow) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setPublishedDate(item.published_date || "");
    setStartDate(toDateInput(item.start_date));
    setEndDate(toDateInput(item.end_date));
    setYear(item.year || "2026");
    setDepartment(item.department || "");
    setHref(item.href || "");
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleNew = async (item: NotifRow) => {
    await fetch(`/api/notifications/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_new: !item.is_new }),
    });
    await load();
  };

  const toggleArchive = async (item: NotifRow) => {
    await fetch(`/api/notifications/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_archived: !item.is_archived }),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this notification?")) return;
    await fetch(`/api/notifications/${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    await load();
  };

  const filtered = items.filter((item) => {
    if (filterCat !== "All" && item.category !== filterCat) return false;
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        (item.department || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <AdminShell
      title="Notifications, Circulars & Tenders"
      subtitle="Full CRUD with Publish Date, Start Date, End Date, PDF Upload, and Popup PDF Preview."
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId ? (
              <Pencil className="w-4 h-4 text-[#E89B32]" />
            ) : (
              <Plus className="w-4 h-4 text-[#E89B32]" />
            )}
            {editingId
              ? `Edit Notification (${editingId})`
              : "Publish New Notification"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg bg-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Department
            </label>
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Department"
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Publish Date
            </label>
            <input
              type="date"
              value={publishedDate.length === 10 ? publishedDate : ""}
              onChange={(e) => {
                setPublishedDate(e.target.value);
                if (e.target.value) setYear(e.target.value.slice(0, 4));
              }}
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Year
            </label>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="Year"
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Start Date (Optional)
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              End Date (Optional)
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-[#64748B] mb-1">
              Notification Title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter notification / circular / tender title"
              className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            required
            value={href}
            onChange={(e) => setHref(e.target.value)}
            placeholder="PDF URL (/uploads/... or https://...)"
            className="flex-1 min-w-[240px] h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <label className="inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#102B46] cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload PDF"}</span>
            <input
              type="file"
              accept=".pdf,application/pdf,image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="px-5 h-10 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : editingId
              ? "Update Notification"
              : "Publish Notification"}
          </button>
        </div>
      </form>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#DCE5F0] p-4 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilterCat(cat);
                setPage(1);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                filterCat === cat
                  ? "bg-[#102B46] text-white"
                  : "bg-slate-100 text-[#334155] hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search notifications..."
          value={searchQ}
          onChange={(e) => {
            setSearchQ(e.target.value);
            setPage(1);
          }}
          className="px-3 py-1.5 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-64"
        />
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Category & Dept</th>
                <th className="px-4 py-3">Title & Document</th>
                <th className="px-4 py-3">Publish / Start / End Dates</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[#64748B]">
                    Loading notifications...
                  </td>
                </tr>
              ) : (
                filtered.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-bold">
                        {n.category}
                      </span>
                      <p className="text-[11px] text-[#64748B] mt-1">
                        {n.department}
                      </p>
                    </td>
                    <td className="px-4 py-3 max-w-md">
                      <p className="font-semibold text-[#102B46]">{n.title}</p>
                      {n.href && (
                        <button
                          type="button"
                          onClick={() =>
                            setPdfPreview({ title: n.title, url: n.href })
                          }
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A] hover:underline cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#E89B32]" />
                          <span>View PDF / Document in Popup</span>
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B] whitespace-nowrap">
                      <div>
                        <span className="font-semibold text-[#334155]">Pub:</span>{" "}
                        {n.published_date || "—"}
                      </div>
                      <div>
                        <span className="font-semibold text-[#334155]">Start:</span>{" "}
                        {toDateInput(n.start_date) || "—"}
                      </div>
                      <div>
                        <span className="font-semibold text-[#334155]">End:</span>{" "}
                        {toDateInput(n.end_date) || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap space-y-1">
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleNew(n)}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                            n.is_new
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          {n.is_new ? "NEW" : "Standard"}
                        </button>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleArchive(n)}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                            n.is_archived
                              ? "bg-slate-200 text-slate-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          <Archive className="w-3 h-3" />
                          {n.is_archived ? "Archived" : "Active"}
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() =>
                          setPdfPreview({ title: n.title, url: n.href })
                        }
                        className="p-2 text-[#174F7A] hover:bg-blue-50 rounded-lg cursor-pointer"
                        title="Preview PDF in Popup"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(n)}
                        className="p-2 text-[#102B46] hover:bg-slate-100 rounded-lg cursor-pointer"
                        title="Edit Notification"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(n.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Delete Notification"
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
        <div className="p-3 border-t border-[#DCE5F0] flex items-center justify-between text-xs">
          <span className="text-[#64748B]">
            Total: {total.toLocaleString()} · Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* PDF Popup Modal */}
      {pdfPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#DCE5F0] bg-[#102B46] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{pdfPreview.title}</p>
                <p className="text-[11px] text-slate-300 font-mono truncate">
                  {pdfPreview.url}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfPreview.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open in New Tab
                </a>
                <button
                  type="button"
                  onClick={() => setPdfPreview(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                  aria-label="Close popup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={pdfPreview.url}
              title={pdfPreview.title}
              className="w-full flex-1 bg-slate-100"
            />
          </div>
        </div>
      )}
    </AdminShell>
  );
}
