"use client";

import React, { useEffect, useState } from "react";
import { Award, Eye, EyeOff, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUrlInput } from "@/components/admin/MediaUrlInput";

type StoryCategory = "Academic" | "Vocational" | "Arts & Sports" | "Inspiration";

interface StoryRow {
  id: string;
  name: string;
  enrollment_no: string | null;
  tag: string;
  category: StoryCategory;
  image_url: string | null;
  paragraphs: string[];
  report_url: string | null;
  report_label: string | null;
  sort_order: number;
  is_active: boolean;
}

const CATEGORIES: StoryCategory[] = [
  "Academic",
  "Vocational",
  "Arts & Sports",
  "Inspiration",
];

export default function AdminSuccessStoriesPage() {
  const [items, setItems] = useState<StoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [tag, setTag] = useState("");
  const [category, setCategory] = useState<StoryCategory>("Academic");
  const [imageUrl, setImageUrl] = useState("");
  const [storyText, setStoryText] = useState("");
  const [reportUrl, setReportUrl] = useState("");
  const [reportLabel, setReportLabel] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/success-stories?all=1");
      if (res.ok) {
        const data = await res.json();
        const rows: StoryRow[] = data.items || [];
        setItems(rows);
        if (!editingId) setSortOrder(rows.length + 1);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEnrollmentNo("");
    setTag("");
    setCategory("Academic");
    setImageUrl("");
    setStoryText("");
    setReportUrl("");
    setReportLabel("");
    setSortOrder(items.length + 1);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("section", "stories");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setImageUrl(data.url);
      setMessage({ type: "ok", text: `Uploaded ${data.fileName}` });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Upload failed",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const paragraphs = storyText
        .split(/\n{2,}|\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      if (paragraphs.length === 0) {
        throw new Error("Please enter at least one story paragraph.");
      }

      const payload = {
        name,
        enrollment_no: enrollmentNo.trim() || null,
        tag,
        category,
        image_url: imageUrl.trim() || null,
        paragraphs,
        report_url: reportUrl.trim() || null,
        report_label: reportLabel.trim() || null,
        sort_order: Number(sortOrder) || 0,
      };

      const url = editingId
        ? `/api/success-stories/${editingId}`
        : "/api/success-stories";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save story");

      setMessage({
        type: "ok",
        text: editingId ? "Success story updated." : "Success story created.",
      });
      resetForm();
      await load();
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (row: StoryRow) => {
    setEditingId(row.id);
    setName(row.name);
    setEnrollmentNo(row.enrollment_no ?? "");
    setTag(row.tag);
    setCategory(row.category);
    setImageUrl(row.image_url ?? "");
    setStoryText(row.paragraphs.join("\n\n"));
    setReportUrl(row.report_url ?? "");
    setReportLabel(row.report_label ?? "");
    setSortOrder(row.sort_order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleActive = async (row: StoryRow) => {
    await fetch(`/api/success-stories/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !row.is_active }),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this success story permanently?")) return;
    await fetch(`/api/success-stories/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <AdminShell
      title="Success Stories Manager"
      subtitle="Add, edit, reorder, or hide alumni success stories shown on /success-stories."
    >
      {message && (
        <div
          className={`mb-4 px-4 py-2.5 rounded-lg text-xs font-semibold border ${
            message.type === "ok"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-rose-50 text-rose-800 border-rose-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 p-5 bg-white border border-[#E2E7ED] rounded-xl shadow-2xs space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span>{editingId ? "Edit Success Story" : "Add New Success Story"}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#64748B] hover:text-[#102B46]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Learner Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Arjun Sharma"
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Highlight Tag *
            </label>
            <input
              required
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="e.g., Soka University, Japan"
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as StoryCategory)}
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none bg-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Enrolment Number
            </label>
            <input
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
              placeholder="Optional"
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Sort Order
            </label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Photo URL / Upload
            </label>
            <div className="flex gap-2">
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/images/stories/..."
                className="flex-1 h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
              />
              <label className="inline-flex items-center gap-1 px-3 h-9 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] cursor-pointer hover:border-[#174F7A]">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{uploading ? "..." : "Upload"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Report PDF / Document URL (Optional)
            </label>
            <MediaUrlInput
              value={reportUrl}
              onChange={setReportUrl}
              section="stories"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
              placeholder="https://... or /documents/..."
              buttonLabel="PDF/Doc"
              className="w-full h-9 px-3 text-xs border border-[#DCE5F0] rounded-lg focus:border-[#174F7A] focus:outline-none bg-white"
              onUploaded={(name) => setMessage({ type: "ok", text: `Uploaded ${name}` })}
              onError={(err) => setMessage({ type: "err", text: err })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Report Button Label
            </label>
            <input
              value={reportLabel}
              onChange={(e) => setReportLabel(e.target.value)}
              placeholder="e.g., Read Full Report (PDF)"
              className="w-full h-9 px-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#102B46] mb-1">
            Story Paragraphs * (separate paragraphs with a blank line)
          </label>
          <textarea
            required
            rows={4}
            value={storyText}
            onChange={(e) => setStoryText(e.target.value)}
            placeholder="Write the learner's success story..."
            className="w-full p-3 text-xs border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{saving ? "Saving..." : editingId ? "Update Story" : "Add Story"}</span>
        </button>
      </form>

      {/* Stories Table */}
      <div className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
        <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E7ED] flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#102B46]">
            All Success Stories ({items.length})
          </h3>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs text-[#64748B]">
            Loading success stories...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#102B46] text-white">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Order</th>
                  <th className="px-4 py-2.5 font-semibold">Name</th>
                  <th className="px-4 py-2.5 font-semibold">Category</th>
                  <th className="px-4 py-2.5 font-semibold">Tag</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7ED]">
                {items.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-semibold">{row.sort_order}</td>
                    <td className="px-4 py-2.5">
                      <p className="font-bold text-[#102B46]">{row.name}</p>
                      {row.enrollment_no && (
                        <p className="text-[11px] text-[#64748B]">
                          {row.enrollment_no}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-2.5">{row.category}</td>
                    <td className="px-4 py-2.5 text-[#475569]">{row.tag}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          row.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {row.is_active ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleActive(row)}
                          title={row.is_active ? "Hide story" : "Show story"}
                          className="p-1.5 rounded border border-[#E2E7ED] hover:bg-slate-100"
                        >
                          {row.is_active ? (
                            <Eye className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(row)}
                          title="Edit story"
                          className="p-1.5 rounded border border-[#E2E7ED] hover:bg-blue-50 text-blue-700"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id)}
                          title="Delete story"
                          className="p-1.5 rounded border border-[#E2E7ED] hover:bg-rose-50 text-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
