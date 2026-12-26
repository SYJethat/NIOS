"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Eye, EyeOff, Pencil, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface HeroSlideRow {
  id: string;
  badge: string;
  title: string;
  title_hi: string;
  subtitle: string;
  image_url: string;
  primary_cta_label: string;
  primary_cta_href: string;
  sort_order: number;
  is_active: number;
}

export default function AdminHeroSlidesPage() {
  const [slides, setSlides] = useState<HeroSlideRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [badge, setBadge] = useState("NIOS Official");
  const [title, setTitle] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/hero/nios/Re-open.jpg");
  const [ctaLabel, setCtaLabel] = useState("Learn More");
  const [ctaHref, setCtaHref] = useState("/notifications");
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/hero-slides");
      if (res.ok) {
        const data = await res.json();
        const items: HeroSlideRow[] = data.items || [];
        setSlides(items);
        if (!editingId) {
          setSortOrder(items.length + 1);
        }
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
    setBadge("NIOS Official");
    setTitle("");
    setTitleHi("");
    setSubtitle("");
    setImageUrl("/images/hero/nios/Re-open.jpg");
    setCtaLabel("Learn More");
    setCtaHref("/notifications");
    setSortOrder(slides.length + 1);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "hero");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
        setMessage({ type: "ok", text: `Uploaded banner: ${data.url}` });
      } else {
        setMessage({ type: "err", text: data.error || "Upload failed" });
      }
    } catch {
      setMessage({ type: "err", text: "Upload request failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const payload = {
        badge,
        title,
        title_hi: titleHi,
        subtitle,
        image_url: imageUrl,
        primary_cta_label: ctaLabel,
        primary_cta_href: ctaHref,
        sort_order: Number(sortOrder) || 1,
        is_active: true,
      };

      const res = editingId
        ? await fetch(`/api/hero-slides/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/hero-slides", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok) {
        setMessage({
          type: "ok",
          text: editingId ? "Hero slide updated in database!" : "New hero slide saved to database!",
        });
        resetForm();
        await load();
      } else {
        setMessage({ type: "err", text: data.error || "Failed to save slide" });
      }
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (slide: HeroSlideRow) => {
    setEditingId(slide.id);
    setBadge(slide.badge || "NIOS Official");
    setTitle(slide.title || "");
    setTitleHi(slide.title_hi || "");
    setSubtitle(slide.subtitle || "");
    setImageUrl(slide.image_url || "");
    setCtaLabel(slide.primary_cta_label || "Learn More");
    setCtaHref(slide.primary_cta_href || "/notifications");
    setSortOrder(slide.sort_order || 1);
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleActive = async (slide: HeroSlideRow) => {
    await fetch(`/api/hero-slides/${slide.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !slide.is_active }),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this hero slide?")) return;
    await fetch(`/api/hero-slides/${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    await load();
  };

  return (
    <AdminShell
      title="Hero Slides Manager"
      subtitle="Connected to MySQL (hero_slides) & Upload API — changes appear live on the homepage."
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId ? <Pencil className="w-4 h-4 text-[#E89B32]" /> : <Plus className="w-4 h-4 text-[#E89B32]" />}
            {editingId ? `Edit Hero Slide (${editingId})` : "Add New Hero Slide"}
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

        {message && (
          <div
            className={`px-3 py-2 rounded-lg text-xs font-semibold ${
              message.type === "ok"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input
            required
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            placeholder="Badge (e.g., Admissions 2026)"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Slide Title (English) *"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            value={titleHi}
            onChange={(e) => setTitleHi(e.target.value)}
            placeholder="Slide Title (Hindi)"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Subtitle"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            required
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
            placeholder="CTA Label"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <div className="flex gap-2">
            <input
              required
              value={ctaHref}
              onChange={(e) => setCtaHref(e.target.value)}
              placeholder="CTA URL (/notifications or https://...)"
              className="flex-1 h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              title="Sort Order"
              className="w-20 h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              className="h-10 w-24 object-cover rounded border border-[#DCE5F0] bg-slate-100"
            />
          )}
          <input
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Banner Image URL"
            className="flex-1 min-w-[240px] h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <label className="inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#102B46] cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload Banner"}</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="px-5 h-10 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update Slide" : "Save Slide"}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Banner</th>
                <th className="px-4 py-3">Title & Badge</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[#64748B]">
                    Loading slides...
                  </td>
                </tr>
              ) : (
                slides.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold">{s.sort_order}</td>
                    <td className="px-4 py-3">
                      <img
                        src={s.image_url}
                        alt={s.title}
                        className="h-10 w-24 object-cover rounded border border-[#DCE5F0] bg-slate-100"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                        {s.badge}
                      </span>
                      <p className="font-bold text-[#102B46] mt-1">{s.title}</p>
                      <p className="font-mono text-[11px] text-[#64748B] truncate max-w-xs">{s.image_url}</p>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleActive(s)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                          s.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {s.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {s.is_active ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => startEdit(s)}
                        className="p-2 text-[#102B46] hover:bg-slate-100 rounded-lg cursor-pointer"
                        aria-label="Edit slide"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete slide"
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
      </div>
    </AdminShell>
  );
}
