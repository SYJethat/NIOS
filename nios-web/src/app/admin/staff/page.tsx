"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ExternalLink, GraduationCap, Pencil, Plus, Trash2, Upload, UserCircle2, Users, X } from "lucide-react";

const STAFF_CATEGORIES = [
  "Administration & HQ",
  "Academic Department",
  "Regional Centres",
  "Evaluation",
  "Vocational Education",
  "Student Support Services",
  "Media & IT",
  "Chairman Office",
];

const STAFF_TYPES = [
  { value: "regular", label: "Regular / Directory" },
  { value: "hq_officer", label: "HQ Officer" },
  { value: "academic_brief", label: "Academic Faculty" },
  { value: "ask_teacher", label: "Ask Your Teacher" },
] as const;

interface StaffItem {
  id: number | string;
  sno?: string;
  name: string;
  designation: string;
  department: string;
  category?: string;
  email?: string;
  phone?: string;
  photo_url?: string;
  mime_type?: string;
  folder?: string;
  staff_type?: string;
}

interface CountRow {
  category?: string;
  department?: string;
  cnt: number;
}

interface FacultyItem {
  slug: string;
  name: string;
  designation: string;
  department: string;
  image?: string;
  description?: string;
  sourceUrl?: string;
}

const EMPTY_FACULTY_FORM = {
  slug: "",
  name: "",
  designation: "",
  department: "Academic Department",
  image: "",
  description: "",
  sourceUrl: "",
};

const EMPTY_FORM = {
  name: "",
  designation: "",
  department: "Administration",
  category: "Administration & HQ",
  staff_type: "regular",
  email: "",
  phone: "",
  photo_url: "",
  mime_type: "",
  folder: "",
};

export default function AdminStaffPage() {
  const [activeTab, setActiveTab] = useState<"directory" | "faculty">("directory");
  const [items, setItems] = useState<StaffItem[]>([]);
  const [faculty, setFaculty] = useState<FacultyItem[]>([]);
  const [catCounts, setCatCounts] = useState<CountRow[]>([]);
  const [deptCounts, setDeptCounts] = useState<CountRow[]>([]);
  const [q, setQ] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingFacultySlug, setEditingFacultySlug] = useState<string | null>(null);
  const [facultyForm, setFacultyForm] = useState(EMPTY_FACULTY_FORM);
  const [facultyQ, setFacultyQ] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const [staffRes, facRes] = await Promise.all([
        fetch("/api/staff?type=all"),
        fetch("/api/faculty"),
      ]);
      const json = await staffRes.json();
      setItems(json.items || json.data || (Array.isArray(json) ? json : []));
      setCatCounts(Array.isArray(json.categories) ? json.categories : []);
      setDeptCounts(Array.isArray(json.departments) ? json.departments : []);
      if (facRes.ok) {
        const facJson = await facRes.json();
        setFaculty(Array.isArray(facJson.items) ? facJson.items : []);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFacultyPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "staff");
      fd.append("category", facultyForm.department.trim() || "Academic_Department");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setFacultyForm((prev) => ({ ...prev, image: data.url }));
        setMsg({
          type: "ok",
          text: `Uploaded faculty photo to uploads/${data.folder || "staff"}/: ${data.url}`,
        });
      } else {
        setMsg({ type: "err", text: data.error || "Photo upload failed" });
      }
    } catch {
      setMsg({ type: "err", text: "Photo upload failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleFacultySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facultyForm.name.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const res = editingFacultySlug
        ? await fetch(`/api/faculty/${editingFacultySlug}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(facultyForm),
          })
        : await fetch("/api/faculty", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(facultyForm),
          });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: err.error || "Failed to save faculty profile" });
        return;
      }
      setMsg({
        type: "ok",
        text: editingFacultySlug ? "Faculty profile updated." : "Faculty profile added.",
      });
      setEditingFacultySlug(null);
      setFacultyForm(EMPTY_FACULTY_FORM);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleFacultyDelete = async (slug: string) => {
    if (!confirm("Delete this faculty profile?")) return;
    await fetch(`/api/faculty/${slug}`, { method: "DELETE" });
    await load();
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "staff");
      fd.append("category", form.department.trim() || form.category || "General");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({
          ...prev,
          photo_url: data.url,
          mime_type: data.mimeType || "image/jpeg",
          folder: data.folder ? `uploads/${data.folder}` : "uploads/staff",
        }));
        setMsg({
          type: "ok",
          text: `Uploaded to uploads/${data.folder || "staff"}/ (${data.mimeType || "image"}): ${data.url}`,
        });
      } else {
        setMsg({ type: "err", text: data.error || "Photo upload failed" });
      }
    } catch {
      setMsg({ type: "err", text: "Photo upload failed" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const res =
        editingId !== null
          ? await fetch(`/api/staff/${editingId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(form),
            })
          : await fetch("/api/staff", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(form),
            });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ type: "err", text: err.error || "Failed to save staff record" });
        return;
      }
      setMsg({
        type: "ok",
        text: editingId !== null ? "Staff record updated." : "Staff record added.",
      });
      resetForm();
      await load();
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (s: StaffItem) => {
    setEditingId(s.id);
    setForm({
      name: s.name || "",
      designation: s.designation || "",
      department: s.department || "",
      category: s.category || "Administration & HQ",
      staff_type: s.staff_type || "regular",
      email: s.email || "",
      phone: s.phone || "",
      photo_url: s.photo_url || "",
      mime_type: s.mime_type || "",
      folder: s.folder || "",
    });
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number | string) => {
    if (!confirm("Delete this staff record?")) return;
    await fetch(`/api/staff/${id}`, { method: "DELETE" });
    await load();
  };

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((s) => {
      const matchCat = selectedCat === "All" || (s.category || "Administration & HQ") === selectedCat;
      const matchDept = selectedDept === "All" || (s.department || "") === selectedDept;
      const matchQ =
        !query ||
        `${s.name} ${s.designation} ${s.department} ${s.category || ""} ${s.email || ""}`
          .toLowerCase()
          .includes(query);
      return matchCat && matchDept && matchQ;
    });
  }, [items, selectedCat, selectedDept, q]);

  const perPage = 25;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <AdminShell
      title="Staff Directory Manager"
      subtitle="Manage NIOS headquarters, academic & regional staff with category-wise & department-wise photo uploads."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab("directory");
              setMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              activeTab === "directory"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#102B46]"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Staff Directory ({items.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("faculty");
              setMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              activeTab === "faculty"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#102B46]"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic &amp; Vocational Faculty ({faculty.length})</span>
          </button>
        </div>
        <a
          href="/contact/staff-list"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live /contact/staff-list
        </a>
      </div>

      {activeTab === "directory" ? (
        <>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-[#DCE5F0] p-5 mb-6 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId !== null ? (
              <Pencil className="w-4 h-4 text-[#E89B32]" />
            ) : (
              <Plus className="w-4 h-4 text-[#E89B32]" />
            )}
            <span>{editingId !== null ? "Edit Staff Record" : "Add New Staff Member"}</span>
          </h2>
          {editingId !== null && (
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
          <input
            type="text"
            placeholder="Full Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
          />
          <input
            type="text"
            placeholder="Designation *"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            required
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs bg-white"
          >
            {STAFF_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>
          <div>
            <input
              type="text"
              list="staff-dept-options"
              placeholder="Department (e.g. Administration)"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
            />
            <datalist id="staff-dept-options">
              {deptCounts.map((d) => (
                <option key={d.department} value={d.department} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            value={form.staff_type}
            onChange={(e) => setForm({ ...form, staff_type: e.target.value })}
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs bg-white"
          >
            {STAFF_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                Type: {t.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Email / Office"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
          />
          <input
            type="text"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
          />
          <div className="flex items-center gap-2">
            {form.photo_url ? (
              <img
                src={form.photo_url}
                alt="Staff preview"
                className="h-10 w-10 rounded-full object-cover border border-[#DCE5F0] shrink-0"
              />
            ) : (
              <UserCircle2 className="h-9 w-9 text-slate-300 shrink-0" />
            )}
            <label className="flex-1 h-10 px-3 rounded-lg border border-dashed border-[#174F7A] bg-blue-50/50 text-[#174F7A] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-blue-50">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            placeholder="Photo URL (/uploads/staff/...)"
            value={form.photo_url}
            onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
            className="flex-1 min-w-[240px] h-9 px-3 border border-[#DCE5F0] rounded-lg text-xs"
          />
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex items-center justify-center gap-1.5 bg-[#102B46] text-white text-xs font-bold px-5 h-9 rounded-lg hover:bg-[#1C3D5E] cursor-pointer disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>
              {saving
                ? "Saving..."
                : editingId !== null
                ? "Update Staff"
                : "Add Staff"}
            </span>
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
        {catCounts.map((c) => (
          <button
            key={c.category}
            type="button"
            onClick={() => {
              setSelectedCat(c.category || "All");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              selectedCat === c.category
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#102B46] border-[#DCE5F0]"
            }`}
          >
            {c.category} ({c.cnt})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
        <div className="p-4 border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-bold text-[#102B46]">
            Showing {paged.length} of {filtered.length} Staff Members
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value);
                setPage(1);
              }}
              className="h-8 px-2.5 border border-[#DCE5F0] rounded-lg text-xs bg-white"
            >
              <option value="All">All Departments</option>
              {deptCounts.map((d) => (
                <option key={d.department} value={d.department}>
                  {d.department} ({d.cnt})
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder="Search name, designation, department..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              className="px-3 h-8 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-64"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
              <tr>
                <th className="px-4 py-3">Photo &amp; Name</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Category / Department</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    Loading staff directory...
                  </td>
                </tr>
              ) : paged.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    No staff members found.
                  </td>
                </tr>
              ) : (
                paged.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        {s.photo_url ? (
                          <img
                            src={s.photo_url}
                            alt={s.name}
                            className="h-9 w-9 rounded-full object-cover border border-[#DCE5F0] shrink-0 bg-slate-100"
                          />
                        ) : (
                          <span className="h-9 w-9 rounded-full bg-slate-100 text-[#102B46] font-bold flex items-center justify-center shrink-0">
                            {(s.name || "S").charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div>
                          <p className="font-semibold text-[#102B46]">{s.name}</p>
                          {s.staff_type && (
                            <span className="text-[10px] text-[#64748B] uppercase">
                              {s.staff_type}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-[#334155]">{s.designation || "—"}</td>
                    <td className="px-4 py-2.5">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-[#174F7A] text-[10px] font-bold mb-0.5">
                        {s.category || "Administration & HQ"}
                      </span>
                      <p className="text-[#64748B]">{s.department || "—"}</p>
                    </td>
                    <td className="px-4 py-2.5 text-[#64748B]">
                      {[s.email, s.phone].filter(Boolean).join(" · ") || "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => startEdit(s)}
                        className="p-1.5 text-[#174F7A] hover:bg-blue-50 rounded cursor-pointer mr-1"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-[#DCE5F0] flex items-center justify-between text-xs">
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
            onSubmit={handleFacultySubmit}
            className="bg-white rounded-xl border border-[#DCE5F0] p-5 space-y-4 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
                {editingFacultySlug ? (
                  <Pencil className="w-4 h-4 text-[#E89B32]" />
                ) : (
                  <Plus className="w-4 h-4 text-[#E89B32]" />
                )}
                <span>
                  {editingFacultySlug
                    ? `Edit Faculty Profile (${editingFacultySlug})`
                    : "Add Academic / Vocational Faculty Profile"}
                </span>
              </h2>
              {editingFacultySlug && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingFacultySlug(null);
                    setFacultyForm(EMPTY_FACULTY_FORM);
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={facultyForm.name}
                onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
              />
              <input
                type="text"
                required
                placeholder="Designation / Role *"
                value={facultyForm.designation}
                onChange={(e) => setFacultyForm({ ...facultyForm, designation: e.target.value })}
                className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
              />
              <select
                value={facultyForm.department}
                onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })}
                className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs bg-white"
              >
                <option value="Academic Department">Academic Department</option>
                <option value="Vocational Department">Vocational Department</option>
              </select>
              <input
                type="text"
                disabled={Boolean(editingFacultySlug)}
                placeholder="Profile Slug (auto if blank)"
                value={facultyForm.slug}
                onChange={(e) => setFacultyForm({ ...facultyForm, slug: e.target.value })}
                className="h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs disabled:bg-slate-50"
              />
            </div>

            <textarea
              rows={6}
              placeholder="Full Faculty Description / Qualification / Specialization / Experience / Contributions (separate paragraphs by new lines)..."
              value={facultyForm.description}
              onChange={(e) => setFacultyForm({ ...facultyForm, description: e.target.value })}
              className="w-full p-3 border border-[#DCE5F0] rounded-lg text-xs"
            />

            <div className="flex flex-wrap items-center gap-3">
              {facultyForm.image ? (
                <img
                  src={facultyForm.image}
                  alt="Faculty preview"
                  className="h-10 w-10 rounded-lg object-cover border border-[#DCE5F0] shrink-0"
                />
              ) : (
                <UserCircle2 className="h-9 w-9 text-slate-300 shrink-0" />
              )}
              <input
                type="text"
                placeholder="Photo URL (/uploads/staff/...)"
                value={facultyForm.image}
                onChange={(e) => setFacultyForm({ ...facultyForm, image: e.target.value })}
                className="flex-1 min-w-[220px] h-10 px-3 border border-[#DCE5F0] rounded-lg text-xs"
              />
              <label className="h-10 px-3.5 rounded-lg border border-dashed border-[#174F7A] bg-blue-50/50 text-[#174F7A] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-blue-50">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFacultyPhotoUpload}
                  className="hidden"
                />
              </label>
              <button
                type="submit"
                disabled={saving || uploading}
                className="inline-flex items-center gap-1.5 bg-[#102B46] text-white text-xs font-bold px-5 h-10 rounded-lg hover:bg-[#1C3D5E] cursor-pointer disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {saving
                    ? "Saving..."
                    : editingFacultySlug
                    ? "Update Faculty"
                    : "Add Faculty"}
                </span>
              </button>
            </div>
          </form>

          <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
            <div className="p-4 border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold text-[#102B46]">
                Academic &amp; Vocational Faculty Profiles ({faculty.length})
              </p>
              <input
                type="search"
                placeholder="Search faculty..."
                value={facultyQ}
                onChange={(e) => setFacultyQ(e.target.value)}
                className="px-3 h-8 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-64"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
                  <tr>
                    <th className="px-4 py-3">Photo &amp; Name</th>
                    <th className="px-4 py-3">Designation &amp; Dept</th>
                    <th className="px-4 py-3">Full Description Preview</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F6]">
                  {faculty
                    .filter((f) =>
                      !facultyQ.trim()
                        ? true
                        : `${f.name} ${f.designation} ${f.department} ${f.description || ""}`
                            .toLowerCase()
                            .includes(facultyQ.trim().toLowerCase())
                    )
                    .map((f) => (
                      <tr key={f.slug} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2.5">
                            {f.image ? (
                              <img
                                src={f.image}
                                alt={f.name}
                                className="h-10 w-10 rounded-lg object-cover border border-[#DCE5F0] shrink-0 bg-slate-100"
                              />
                            ) : (
                              <span className="h-10 w-10 rounded-lg bg-[#102B46] text-white font-bold flex items-center justify-center shrink-0">
                                {f.name
                                  .replace(/^(Dr\.|Ms\.|Sh\.|Smt\.|\(Ms\.\))\s*/gi, "")
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </span>
                            )}
                            <div>
                              <p className="font-bold text-[#102B46]">{f.name}</p>
                              <a
                                href={`/about/staff-list/${f.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] text-[#174F7A] hover:underline"
                              >
                                /about/staff-list/{f.slug} ↗
                              </a>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-[#174F7A] text-[10px] font-bold mb-0.5">
                            {f.department}
                          </span>
                          <p className="text-[#334155]">{f.designation}</p>
                        </td>
                        <td className="px-4 py-2.5 max-w-md text-[#64748B]">
                          <p className="line-clamp-2">{f.description || "—"}</p>
                        </td>
                        <td className="px-4 py-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingFacultySlug(f.slug);
                              setFacultyForm({
                                slug: f.slug,
                                name: f.name || "",
                                designation: f.designation || "",
                                department: f.department || "Academic Department",
                                image: f.image || "",
                                description: f.description || "",
                                sourceUrl: f.sourceUrl || "",
                              });
                              setMsg(null);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="p-1.5 text-[#174F7A] hover:bg-blue-50 rounded cursor-pointer mr-1"
                            title="Edit Full Profile"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFacultyDelete(f.slug)}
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
        </div>
      )}
    </AdminShell>
  );
}
