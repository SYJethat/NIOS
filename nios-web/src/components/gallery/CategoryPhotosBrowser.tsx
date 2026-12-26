"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Search, X } from "lucide-react";

interface PhotoItem {
  id: number;
  title: string;
  category: string;
  caption?: string;
  image_url: string;
}

interface CatCount {
  category: string;
  cnt: number;
}

export function CategoryPhotosBrowser() {
  const [items, setItems] = useState<PhotoItem[]>([]);
  const [categories, setCategories] = useState<CatCount[]>([]);
  const [selectedCat, setSelectedCat] = useState("All");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      kind: "photos",
      page: String(page),
      limit: "24",
    });
    if (selectedCat !== "All") params.set("category", selectedCat);
    if (q.trim()) params.set("q", q.trim());

    fetch(`/api/media?${params}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setItems(data.items || []);
          if (data.categories) setCategories(data.categories);
          setTotal(data.pagination?.total || 0);
          setTotalPages(data.pagination?.totalPages || 1);
        }
      })
      .finally(() => setLoading(false));
  }, [selectedCat, q, page]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i !== null ? (i + 1) % items.length : null));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i !== null ? (i - 1 + items.length) % items.length : null));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, items.length]);

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section className="space-y-4 pt-4 border-t border-[#E2E7ED]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#102B46]">
            All Gallery Photos by Category ({total.toLocaleString()})
          </h2>
          <p className="text-xs text-[#697586]">
            Live photos fetched from MySQL &amp; backend uploads repository. Click any photo to zoom.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#697586] absolute left-3 top-2.5" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="Search photos..."
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills from DB */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setSelectedCat("All");
            setPage(1);
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
            selectedCat === "All"
              ? "bg-[#102B46] text-white border-[#102B46]"
              : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
          }`}
        >
          All Categories
        </button>
        {categories.map((c) => (
          <button
            key={c.category}
            type="button"
            onClick={() => {
              setSelectedCat(c.category);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              selectedCat === c.category
                ? "bg-[#E89B32] text-[#102B46] border-[#E89B32]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            {c.category} ({c.cnt})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs text-[#697586]">Loading gallery photos...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {items.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group bg-white border border-[#E2E7ED] rounded-xl overflow-hidden text-left hover:border-[#174F7A] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={p.image_url}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-2">
                <p className="text-[10px] font-bold uppercase text-[#174F7A] truncate">
                  {p.category}
                </p>
                <p className="text-[11px] font-semibold text-[#102B46] truncate">
                  {p.title || "NIOS Photo"}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-2 text-xs">
        <span className="text-[#697586]">
          Page {page} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
          >
            Prev
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
          >
            Next
          </button>
        </div>
      </div>

      {activePhoto && lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#102B46] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{activePhoto.title || "NIOS Photo"}</p>
                <p className="text-[11px] text-slate-300">
                  {activePhoto.category} · {lightboxIdx + 1} / {items.length}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activePhoto.image_url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="relative p-4 bg-slate-900 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
                className="absolute left-3 p-2 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <img
                src={activePhoto.image_url}
                alt={activePhoto.title}
                className="max-h-[72vh] object-contain rounded-lg"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                className="absolute right-3 p-2 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
