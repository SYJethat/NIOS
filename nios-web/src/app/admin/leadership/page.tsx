"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Eye, EyeOff, Pencil, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface DignitaryRow {
  id: string;
  role: string;
  name: string;
  image_url: string;
  href: string;
  sort_order: number;
  is_active: number;
}

export default function AdminLeadershipPage() {
  const [items, setItems] = useState<DignitaryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/logos/president.png");
  const [href, setHref] = useState("https://www.nios.ac.in/");
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leadership");
      if (res.ok) {
        const data = await res.json();
        const rows: DignitaryRow[] = data.items || [];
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
    setRole("");
    setName("");
    setImageUrl("/images/logos/president.png");
    setHref("https://www.nios.ac.in/");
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
      fd.append("folder", "leadership");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
        setMessage({ type: "ok", text: `Uploaded photo: ${data.url}` });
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
        role,
        name,
        image_url: imageUrl,
        href,
        sort_order: Number(sortOrder) || 1,
        is_active: true,
      };
      const res = editingId
        ? await fetch(`/api/leadership/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/leadership", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (res.ok) {
        setMessage({
          type: "ok",
          text: editingId ? "Leadership card updated!" : "Leadership card added!",
        });
        resetForm();
        await load();
      } else {
        setMessage({ type: "err", text: data.error || "Failed to save" });
      }
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (row: DignitaryRow) => {
    setEditingId(row.id);
    setRole(row.role);
    setName(row.name);
    setImageUrl(row.image_url);
    setHref(row.href);
    setSortOrder(row.sort_order);
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleActive = async (row: DignitaryRow) => {
    await fetch(`/api/leadership/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !row.is_active }),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this leadership card?")) return;
    await fetch(`/api/leadership/${id}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    await load();
  };

  return (
    <AdminShell
      title="Leadership & Dignitaries Manager"
      subtitle="Manage the homepage Leadership cards (President, PM, Education Ministers, Chairperson NIOS)."
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId ? <Pencil className="w-4 h-4 text-[#E89B32]" /> : <Plus className="w-4 h-4 text-[#E89B32]" />}
            {editingId ? `Edit Dignitary (${editingId})` : "Add New Dignitary"}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role (e.g., Chairperson, NIOS) *"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g., Prof. Akhilesh Mishra) *"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            required
            value={href}
            onChange={(e) => setHref(e.target.value)}
            placeholder="Profile Link URL *"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            placeholder="Sort Order"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              className="h-12 w-12 object-cover rounded-full border border-[#DCE5F0] bg-slate-100"
            />
          )}
          <input
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Photo URL"
            className="flex-1 min-w-[240px] h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <label className="inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#102B46] cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="px-5 h-10 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update Dignitary" : "Save Dignitary"}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Photo</th>
                <th className="px-4 py-3">Role & Name</th>
                <th className="px-4 py-3">Link</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-[#64748B]">
                    Loading leadership cards...
                  </td>
                </tr>
              ) : (
                items.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold">{d.sort_order}</td>
                    <td className="px-4 py-3">
                      <img
                        src={d.image_url}
                        alt={d.name}
                        className="h-10 w-10 object-cover rounded-full border border-[#DCE5F0] bg-slate-100"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[11px] font-bold uppercase text-[#1D4ED8]">{d.role}</p>
                      <p className="font-bold text-[#102B46]">{d.name}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#64748B] max-w-xs truncate">
                      {d.href}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleActive(d)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                          d.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {d.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {d.is_active ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => startEdit(d)}
                        className="p-2 text-[#102B46] hover:bg-slate-100 rounded-lg cursor-pointer"
                        aria-label="Edit dignitary"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(d.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete dignitary"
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
