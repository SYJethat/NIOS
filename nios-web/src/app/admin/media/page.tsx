"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

type MediaTab = "album" | "photo" | "video" | "audio";

const PHOTO_CATEGORIES = [
  "Events & Celebrations",
  "Conferences & Workshops",
  "MoUs & Collaborations",
  "Yoga & Sports",
  "Awards & Achievers",
  "AKAM & Cultural",
  "Institutional & General",
];

const VIDEO_CATEGORIES = [
  "Admission Procedure",
  "General & Institutional Videos",
  "Events & Gallery Videos",
  "Academic & Course Videos",
  "Media Gallery",
];

const AUDIO_CATEGORIES = [
  "Secondary Audio Lessons",
  "Sr. Secondary Audio Lessons",
  "OBE Audio Lessons",
  "Vocational Audio Lessons",
  "Mukta Vidya Vani",
  "Hindustani Music (242)",
  "Carnatic Music (243)",
];

interface MediaRow {
  id: string | number;
  slug?: string;
  title: string;
  category: string;
  url?: string;
  cover_image?: string;
  image_url?: string;
  album_id?: string;
  description?: string;
  caption?: string;
  mime_type?: string;
  folder?: string;
}

interface CatCount {
  category: string;
  cnt: number;
}

function getYouTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export default function AdminMediaPage() {
  const router = useRouter();
  const [tab, setTab] = useState<MediaTab>("album");
  const [albums, setAlbums] = useState<MediaRow[]>([]);
  const [photos, setPhotos] = useState<MediaRow[]>([]);
  const [photoCats, setPhotoCats] = useState<CatCount[]>([]);
  const [photoTotal, setPhotoTotal] = useState(0);
  const [photoTotalPages, setPhotoTotalPages] = useState(1);
  const [selectedPhotoCat, setSelectedPhotoCat] = useState("All");
  const [videos, setVideos] = useState<MediaRow[]>([]);
  const [audios, setAudios] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("2026");
  const [albumId, setAlbumId] = useState("");
  const [url, setUrl] = useState("");
  const [mimeType, setMimeType] = useState("");
  const [uploadFolder, setUploadFolder] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [searchQ, setSearchQ] = useState("");
  const [page, setPage] = useState(1);
  const [viewItem, setViewItem] = useState<MediaRow | null>(null);
  const [bulkTarget, setBulkTarget] = useState<{ id: string; title: string } | null>(null);
  const [bulkCategory, setBulkCategory] = useState(PHOTO_CATEGORIES[0]);
  const [bulkProgress, setBulkProgress] = useState<string>("");
  const [albumViewer, setAlbumViewer] = useState<{ id: string; title: string } | null>(null);
  const [albumPhotos, setAlbumPhotos] = useState<MediaRow[]>([]);
  const [loadingAlbumPhotos, setLoadingAlbumPhotos] = useState(false);

  const openAlbumPhotos = async (id: string, albumTitle: string) => {
    setAlbumViewer({ id, title: albumTitle });
    setLoadingAlbumPhotos(true);
    try {
      const res = await fetch(`/api/media?kind=photos&album_id=${encodeURIComponent(id)}&limit=100`);
      if (res.ok) {
        const d = await res.json();
        setAlbumPhotos(d.items || []);
      }
    } finally {
      setLoadingAlbumPhotos(false);
    }
  };

  const loadBase = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/media");
      if (res.ok) {
        const data = await res.json();
        setAlbums(data.albums || []);
        setVideos(data.videos || []);
        setAudios(data.audios || []);
        if (!albumId && data.albums?.[0]?.id) {
          setAlbumId(data.albums[0].id);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const loadPhotos = async (targetPage = page) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        kind: "photos",
        page: String(targetPage),
        limit: "20",
      });
      if (selectedPhotoCat !== "All") params.set("category", selectedPhotoCat);
      if (searchQ.trim()) params.set("q", searchQ.trim());

      const res = await fetch(`/api/media?${params}`);
      if (res.ok) {
        const data = await res.json();
        setPhotos(data.items || []);
        if (data.categories) setPhotoCats(data.categories);
        setPhotoTotal(data.pagination?.total || 0);
        setPhotoTotalPages(data.pagination?.totalPages || 1);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBase();
    loadPhotos(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tab === "photo") {
      loadPhotos(page);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, page, selectedPhotoCat, searchQ]);

  const resetForm = (nextTab: MediaTab = tab) => {
    setEditingId(null);
    setTitle("");
    setCategory(
      nextTab === "photo"
        ? PHOTO_CATEGORIES[0]
        : nextTab === "video"
        ? "Media Gallery"
        : nextTab === "audio"
        ? "Mukta Vidya Vani"
        : "2026"
    );
    setUrl("");
    setDescription("");
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append(
        "folder",
        tab === "audio" ? "audio" : tab === "video" ? "video" : "gallery"
      );
      if (category && (tab === "audio" || tab === "video")) {
        fd.append("category", category);
      }
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setUrl(data.url);
        setMimeType(data.mimeType || "");
        setUploadFolder(data.folder ? `uploads/${data.folder}` : "");
        setMsg({
          type: "ok",
          text: `Uploaded to uploads/${data.folder || "gallery"}/ (${data.mimeType || "file"}): ${data.url}`,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      let res: Response;
      if (editingId !== null) {
        const patchBody =
          tab === "album"
            ? { kind: "album", title, category, cover_image: url, description }
            : tab === "photo"
            ? { kind: "photo", title, category, image_url: url, caption: description }
            : {
                kind: tab,
                title,
                category,
                url,
                description,
                ...(mimeType ? { mime_type: mimeType } : {}),
                ...(uploadFolder ? { folder: uploadFolder } : {}),
              };
        res = await fetch(`/api/media/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patchBody),
        });
      } else {
        const postBody =
          tab === "album"
            ? {
                kind: "album",
                title,
                category,
                cover_image: url || "/uploads/gallery/gallery-1.jpg",
                description,
              }
            : tab === "photo"
            ? {
                kind: "photo",
                album_id: albumId || albums[0]?.id || "scraped-gallery-archive",
                title,
                category,
                caption: description,
                image_url: url,
              }
            : {
                kind: tab,
                title,
                category,
                url,
                description,
                ...(mimeType ? { mime_type: mimeType } : {}),
                ...(uploadFolder ? { folder: uploadFolder } : {}),
              };
        res = await fetch("/api/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postBody),
        });
      }

      const data = await res.json();
      if (res.ok) {
        const createdTitle = title;
        setMsg({
          type: "ok",
          text: editingId !== null ? "Media updated in MySQL!" : "Media added to MySQL!",
        });
        if (tab === "album" && editingId === null && data.id) {
          router.push(`/admin/media/${encodeURIComponent(String(data.id))}`);
          return;
        }
        resetForm();
        if (tab === "photo") await loadPhotos(page);
        else await loadBase();
      } else {
        setMsg({ type: "err", text: data.error || "Save failed" });
      }
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: MediaRow) => {
    setEditingId(item.id);
    setTitle(item.title || "");
    setCategory(item.category || (tab === "photo" ? PHOTO_CATEGORIES[0] : "2026"));
    setUrl(item.cover_image || item.image_url || item.url || "");
    setDescription(item.description || item.caption || "");
    if (item.album_id) setAlbumId(item.album_id);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string | number) => {
    if (!confirm("Delete this media item?")) return;
    await fetch(`/api/media/${id}?kind=${tab}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    if (tab === "photo") await loadPhotos(page);
    else await loadBase();
  };

  const rawList = tab === "album" ? albums : tab === "video" ? videos : audios;
  const filteredNonPhoto = rawList.filter((item) => {
    if (!searchQ.trim()) return true;
    const q = searchQ.toLowerCase();
    return (
      (item.title || "").toLowerCase().includes(q) ||
      (item.category || "").toLowerCase().includes(q) ||
      (item.description || item.caption || "").toLowerCase().includes(q)
    );
  });

  const limit = 20;
  const totalPages = tab === "photo" ? photoTotalPages : Math.max(1, Math.ceil(filteredNonPhoto.length / limit));
  const paged = tab === "photo" ? photos : filteredNonPhoto.slice((page - 1) * limit, page * limit);
  const totalCount = tab === "photo" ? photoTotal : filteredNonPhoto.length;

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !bulkTarget) return;
    setUploading(true);
    setMsg(null);
    const uploaded: { title: string; caption: string; image_url: string }[] = [];
    try {
      for (let i = 0; i < files.length; i++) {
        setBulkProgress(`Uploading ${i + 1} / ${files.length}...`);
        const fd = new FormData();
        fd.append("file", files[i]);
        fd.append("folder", "gallery");
        const upRes = await fetch("/api/upload", { method: "POST", body: fd });
        const upData = await upRes.json();
        if (upRes.ok && upData.url) {
          uploaded.push({
            title: files[i].name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
            caption: bulkTarget.title,
            image_url: upData.url,
          });
        }
      }
      if (uploaded.length > 0) {
        setBulkProgress(`Saving ${uploaded.length} photos to album...`);
        const saveRes = await fetch("/api/media/bulk-photos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            album_id: bulkTarget.id,
            category: bulkCategory,
            photos: uploaded,
          }),
        });
        if (saveRes.ok) {
          const target = bulkTarget;
          setMsg({
            type: "ok",
            text: `Bulk uploaded ${uploaded.length} photos to "${target.title}"!`,
          });
          setBulkTarget(null);
          await loadPhotos(1);
          await openAlbumPhotos(target.id, target.title);
        } else {
          const err = await saveRes.json();
          setMsg({ type: "err", text: err.error || "Bulk save failed" });
        }
      }
    } finally {
      setUploading(false);
      setBulkProgress("");
    }
  };

  const itemUrl = (m: MediaRow) => m.cover_image || m.image_url || m.url || "";

  return (
    <AdminShell
      title="Media & Gallery Manager"
      subtitle="Synced with /gallery — manage all 62 Albums, 4,673 Categorized Photos, Videos, and Audio."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "album", label: `Albums (${albums.length})` },
              { id: "photo", label: `Photos (${photoTotal.toLocaleString()})` },
              { id: "video", label: `Videos (${videos.length})` },
              { id: "audio", label: `Audios (${audios.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setPage(1);
                resetForm(t.id);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                tab === t.id
                  ? "bg-[#102B46] text-white"
                  : "bg-white border border-[#DCE5F0] text-[#102B46]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <Link
          href="/gallery"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live /gallery
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl border border-[#DCE5F0] mb-6 space-y-3 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#102B46] flex items-center gap-2">
            {editingId !== null ? (
              <Pencil className="w-4 h-4 text-[#E89B32]" />
            ) : (
              <Plus className="w-4 h-4 text-[#E89B32]" />
            )}
            {editingId !== null ? `Edit ${tab.toUpperCase()}` : `Add New ${tab.toUpperCase()}`}
          </h2>
          {editingId !== null && (
            <button
              type="button"
              onClick={() => resetForm()}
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title *"
            className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          {tab === "photo" || tab === "video" || tab === "audio" ? (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg bg-white"
            >
              {(tab === "photo"
                ? PHOTO_CATEGORIES
                : tab === "video"
                ? VIDEO_CATEGORIES
                : AUDIO_CATEGORIES
              ).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          ) : (
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category / Year"
              className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
            />
          )}
          {tab === "photo" ? (
            <select
              value={albumId}
              onChange={(e) => setAlbumId(e.target.value)}
              className="h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg bg-white"
            >
              {albums.map((a) => (
                <option key={a.id} value={String(a.id)}>
                  Album: {a.title}
                </option>
              ))}
            </select>
          ) : (
            <div />
          )}
        </div>

        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description / Caption..."
          className="w-full p-3 text-sm border border-[#DCE5F0] rounded-lg"
        />

        <div className="flex flex-wrap items-center gap-3">
          {url && (tab === "album" || tab === "photo") && (
            <img
              src={url}
              alt="Preview"
              className="h-10 w-16 object-cover rounded border border-[#DCE5F0] bg-slate-100"
            />
          )}
          <input
            required={tab !== "album"}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={
              tab === "album"
                ? "Cover Image URL (/uploads/gallery/...)"
                : tab === "photo"
                ? "Photo URL (/uploads/gallery/...)"
                : "Media / YouTube / MP3 / MP4 URL"
            }
            className="flex-1 min-w-[240px] h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg"
          />
          <label className="inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#102B46] cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? "Uploading..." : "Upload File"}</span>
            <input
              type="file"
              accept={
                tab === "audio"
                  ? "audio/*"
                  : tab === "video"
                  ? "video/*,image/*"
                  : "image/*"
              }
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
              : editingId !== null
              ? `Update ${tab}`
              : `Save ${tab}`}
          </button>
        </div>
      </form>

      {/* Photo Category Filter Pills (synced with /gallery) */}
      {tab === "photo" && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          <button
            type="button"
            onClick={() => {
              setSelectedPhotoCat("All");
              setPage(1);
            }}
            className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
              selectedPhotoCat === "All"
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#334155] border-[#DCE5F0]"
            }`}
          >
            All Categories
          </button>
          {photoCats.map((c) => (
            <button
              key={c.category}
              type="button"
              onClick={() => {
                setSelectedPhotoCat(c.category);
                setPage(1);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                selectedPhotoCat === c.category
                  ? "bg-[#E89B32] text-[#102B46] border-[#E89B32]"
                  : "bg-white text-[#334155] border-[#DCE5F0]"
              }`}
            >
              {c.category} ({c.cnt})
            </button>
          ))}
        </div>
      )}

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#102B46]">
            Showing {totalCount.toLocaleString()} {tab}s
          </span>
          <input
            type="search"
            placeholder="Search title, category, description..."
            value={searchQ}
            onChange={(e) => {
              setSearchQ(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-72"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase text-[#64748B]">
              <tr>
                {(tab === "album" || tab === "photo") && (
                  <th className="px-4 py-3">Preview</th>
                )}
                <th className="px-4 py-3">Title & Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-[#64748B]">
                    Loading media...
                  </td>
                </tr>
              ) : (
                paged.map((m) => {
                  const mUrl = itemUrl(m);
                  const desc = m.description || m.caption || "";
                  return (
                    <tr key={String(m.id)} className="hover:bg-slate-50">
                      {(tab === "album" || tab === "photo") && (
                        <td className="px-4 py-2.5">
                          {mUrl && (
                            <img
                              src={mUrl}
                              alt={m.title}
                              className="h-10 w-16 object-cover rounded border border-[#DCE5F0] bg-slate-100"
                            />
                          )}
                        </td>
                      )}
                      <td className="px-4 py-2.5 max-w-md">
                        <p className="font-bold text-[#102B46]">{m.title || "Untitled"}</p>
                        {desc && (
                          <p className="text-[11px] text-[#64748B] line-clamp-2 mt-0.5">
                            {desc}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-[#64748B]">
                        {m.category}
                      </td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap space-x-1">
                        {tab === "album" && (
                          <Link
                            href={`/admin/media/${encodeURIComponent(String(m.id))}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#174F7A] text-white text-[11px] font-bold"
                            title="Open Album Page & Bulk Upload"
                          >
                            <Eye className="w-3 h-3" /> Open Album
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => setViewItem(m)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E89B32] text-[#102B46] text-[11px] font-bold cursor-pointer"
                          title="View / Preview"
                        >
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(m)}
                          className="p-2 text-[#102B46] hover:bg-slate-100 rounded-lg cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-t border-[#DCE5F0] flex items-center justify-between text-xs">
          <span className="text-[#64748B]">
            Page {page} of {totalPages}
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

      {/* Album Photos Drawer Modal */}
      {albumViewer && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{albumViewer.title}</p>
                <p className="text-[11px] text-slate-300">
                  {albumPhotos.length} photos in album ({albumViewer.id})
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const target = albumViewer;
                    setAlbumViewer(null);
                    setBulkTarget(target);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Bulk Upload More
                </button>
                <button
                  type="button"
                  onClick={() => setAlbumViewer(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-auto">
              {loadingAlbumPhotos ? (
                <p className="py-12 text-center text-xs text-[#64748B]">Loading album photos...</p>
              ) : albumPhotos.length === 0 ? (
                <p className="py-12 text-center text-xs text-[#64748B]">
                  No photos in this album yet. Click &ldquo;Bulk Upload More&rdquo; to add images.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {albumPhotos.map((p) => (
                    <div
                      key={String(p.id)}
                      className="border border-[#DCE5F0] rounded-xl overflow-hidden bg-white flex flex-col"
                    >
                      <div className="aspect-[4/3] bg-slate-100">
                        <img
                          src={p.image_url || ""}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2 flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold text-[#102B46] truncate">
                          {p.title}
                        </p>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/media/${p.id}?kind=photo`, { method: "DELETE" });
                            await openAlbumPhotos(albumViewer.id, albumViewer.title);
                          }}
                          className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer shrink-0"
                          title="Delete photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bulk Upload Photos to Album Modal */}
      {bulkTarget && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">
                  Bulk Upload Photos to Album
                </p>
                <p className="text-[11px] text-[#E89B32] truncate">
                  {bulkTarget.title} ({bulkTarget.id})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBulkTarget(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#102B46] mb-1">
                  Photo Category
                </label>
                <select
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                  className="w-full h-10 px-3 text-sm border border-[#DCE5F0] rounded-lg bg-white"
                >
                  {PHOTO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-[#174F7A]/40 rounded-xl bg-[#F8FAFC] hover:bg-blue-50/40 cursor-pointer text-center">
                <Upload className="w-7 h-7 text-[#174F7A]" />
                <span className="text-sm font-bold text-[#102B46]">
                  {bulkProgress || "Select Multiple Images (JPG, PNG, WEBP)"}
                </span>
                <span className="text-xs text-[#64748B]">
                  All selected photos will be uploaded to uploads/gallery/ and linked to this album.
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  disabled={uploading}
                  onChange={handleBulkUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Media View / Preview Popup Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{viewItem.title || "Media Preview"}</p>
                <p className="text-[11px] text-slate-300">{viewItem.category}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {itemUrl(viewItem) && (
                  <a
                    href={itemUrl(viewItem)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setViewItem(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-auto space-y-4">
              {tab === "video" ? (
                getYouTubeEmbed(itemUrl(viewItem)) ? (
                  <iframe
                    src={getYouTubeEmbed(itemUrl(viewItem))!}
                    title={viewItem.title}
                    className="w-full aspect-video rounded-xl border border-[#DCE5F0]"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={itemUrl(viewItem)}
                    controls
                    className="w-full max-h-[55vh] rounded-xl bg-black"
                  />
                )
              ) : tab === "audio" ? (
                <audio src={itemUrl(viewItem)} controls className="w-full" />
              ) : (
                <img
                  src={itemUrl(viewItem)}
                  alt={viewItem.title}
                  className="w-full max-h-[60vh] object-contain rounded-xl bg-slate-100"
                />
              )}

              {(viewItem.description || viewItem.caption) && (
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#DCE5F0] text-xs text-[#334155]">
                  <p className="font-bold text-[#102B46] mb-1">Description</p>
                  <p>{viewItem.description || viewItem.caption}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
