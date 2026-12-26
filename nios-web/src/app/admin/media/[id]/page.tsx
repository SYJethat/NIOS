"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ExternalLink, Trash2, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

const PHOTO_CATEGORIES = [
  "Events & Celebrations",
  "Conferences & Workshops",
  "MoUs & Collaborations",
  "Yoga & Sports",
  "Awards & Achievers",
  "AKAM & Cultural",
  "Institutional & General",
];

interface AlbumInfo {
  id: string;
  slug?: string;
  title: string;
  category: string;
  cover_image?: string;
  description?: string;
}

interface PhotoRow {
  id: number;
  title: string;
  category: string;
  caption?: string;
  image_url: string;
}

export default function AdminAlbumDetailPage() {
  const params = useParams<{ id: string }>();
  const albumId = decodeURIComponent(params.id);

  const [album, setAlbum] = useState<AlbumInfo | null>(null);
  const [photos, setPhotos] = useState<PhotoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [bulkCategory, setBulkCategory] = useState(PHOTO_CATEGORIES[0]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const [albRes, phoRes] = await Promise.all([
        fetch("/api/media?kind=albums"),
        fetch(`/api/media?kind=photos&album_id=${encodeURIComponent(albumId)}&limit=100`),
      ]);
      if (albRes.ok) {
        const ad = await albRes.json();
        const found = (ad.items || []).find(
          (a: AlbumInfo) => String(a.id) === albumId || String(a.slug) === albumId
        );
        if (found) setAlbum(found);
      }
      if (phoRes.ok) {
        const pd = await phoRes.json();
        setPhotos(pd.items || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [albumId]);

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setMsg(null);
    const uploaded: { title: string; caption: string; image_url: string }[] = [];
    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Uploading ${i + 1} / ${files.length}...`);
        const fd = new FormData();
        fd.append("file", files[i]);
        fd.append("folder", "gallery");
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (res.ok && data.url) {
          uploaded.push({
            title: files[i].name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
            caption: album?.title || albumId,
            image_url: data.url,
          });
        }
      }
      if (uploaded.length > 0) {
        setProgress(`Saving ${uploaded.length} photos to album...`);
        const saveRes = await fetch("/api/media/bulk-photos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            album_id: album?.id || albumId,
            category: bulkCategory,
            photos: uploaded,
          }),
        });
        if (saveRes.ok) {
          setMsg({
            type: "ok",
            text: `Uploaded and saved ${uploaded.length} photos to this album!`,
          });
          await load();
        } else {
          const err = await saveRes.json();
          setMsg({ type: "err", text: err.error || "Bulk save failed" });
        }
      }
    } finally {
      setUploading(false);
      setProgress("");
    }
  };

  const handleDeletePhoto = async (photoId: number) => {
    if (!confirm("Delete this photo from the album?")) return;
    await fetch(`/api/media/${photoId}?kind=photo`, { method: "DELETE" });
    await load();
  };

  return (
    <AdminShell
      title={album?.title || `Album: ${albumId}`}
      subtitle={`${album?.category || "Gallery"} • ${photos.length} photos in this album`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Link
          href="/admin/media"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Media &amp; Gallery Manager
        </Link>

        <Link
          href={`/gallery/${album?.slug || albumId}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
        >
          <ExternalLink className="w-3.5 h-3.5" /> View Live Album Page
        </Link>
      </div>

      {/* Inline Bulk Upload Section */}
      <div className="bg-white rounded-xl border border-[#DCE5F0] p-5 mb-6 space-y-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#102B46]">
              Bulk Upload Photos to This Album
            </h2>
            <p className="text-xs text-[#64748B]">
              Select multiple images at once to upload into <code>data/uploads/gallery/</code> and attach to this album.
            </p>
          </div>

          <select
            value={bulkCategory}
            onChange={(e) => setBulkCategory(e.target.value)}
            className="h-9 px-3 text-xs border border-[#DCE5F0] rounded-lg bg-white font-semibold"
          >
            {PHOTO_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>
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

        <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-[#174F7A]/40 rounded-xl bg-[#F8FAFC] hover:bg-blue-50/40 cursor-pointer text-center">
          <Upload className="w-6 h-6 text-[#174F7A]" />
          <span className="text-sm font-bold text-[#102B46]">
            {progress || "Click to Select Multiple Images (JPG, PNG, WEBP)"}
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

      {/* Album Photos Grid */}
      <div className="bg-white rounded-xl border border-[#DCE5F0] p-5 shadow-2xs">
        <h2 className="text-sm font-extrabold text-[#102B46] mb-4">
          Album Photographs ({photos.length})
        </h2>

        {loading ? (
          <p className="py-10 text-center text-xs text-[#64748B]">Loading photos...</p>
        ) : photos.length === 0 ? (
          <p className="py-10 text-center text-xs text-[#64748B]">
            No photos in this album yet. Use the Bulk Upload box above to add images.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {photos.map((p) => (
              <div
                key={p.id}
                className="border border-[#DCE5F0] rounded-xl overflow-hidden bg-white flex flex-col"
              >
                <a
                  href={p.image_url}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-[4/3] bg-slate-100 block overflow-hidden"
                >
                  <img
                    src={p.image_url}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </a>
                <div className="p-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-[#174F7A] truncate">
                      {p.category}
                    </p>
                    <p className="text-xs font-semibold text-[#102B46] truncate">
                      {p.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(p.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer shrink-0"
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
    </AdminShell>
  );
}
