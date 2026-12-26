"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, FileText, Search } from "lucide-react";
import { GALLERY_ALBUMS, type GalleryAlbum } from "@/data/gallery-albums";

const YEAR_FILTERS = [
  "All",
  "Achievers",
  "2026",
  "2025–2026",
  "2024–2025",
  "2024",
  "2023–2024",
  "2023",
  "2022",
  "Archives",
];

const CATEGORY_FILTERS = [
  "All",
  "Events & Celebrations",
  "Conferences & Workshops",
  "Yoga & Sports",
  "MoUs & Collaborations",
  "Awards & Achievers",
  "AKAM & Cultural",
] as const;

function classifyAlbumCategory(title: string, year: string): string {
  const t = `${title} ${year}`.toLowerCase();
  if (/yoga|sports|fit|marathon|run/.test(t)) return "Yoga & Sports";
  if (/mou|memorandum|visit|delegat|international|comosa/.test(t)) return "MoUs & Collaborations";
  if (/award|felicit|achiever|topper|unesco|prize|medal/.test(t)) return "Awards & Achievers";
  if (/akam|azadi|amrit|cultural|exhibition|painting|essay/.test(t)) return "AKAM & Cultural";
  if (/workshop|conference|seminar|symposium|training|orient|meeting|cbc/.test(t)) return "Conferences & Workshops";
  return "Events & Celebrations";
}

export function GalleryAlbumsBrowser({
  initialAlbums,
}: {
  initialAlbums?: GalleryAlbum[];
}) {
  const [albums, setAlbums] = useState<GalleryAlbum[]>(initialAlbums || GALLERY_ALBUMS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [query, setQuery] = useState("");
  const [albumPage, setAlbumPage] = useState(1);

  useEffect(() => {
    fetch("/api/media?kind=albums")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items && data.items.length > 0) {
          const staticMap = new Map(GALLERY_ALBUMS.map((a) => [a.slug, a]));
          setAlbums(
            data.items.map((row: Record<string, unknown>) => {
              const slug = String(row.slug || row.id);
              const base = staticMap.get(slug);
              return {
                slug,
                title: String(row.title || base?.title || slug),
                year: String(row.category || base?.year || "2026"),
                photoCount: Number(row.photo_count ?? base?.photoCount ?? 1),
                sourceUrl: base?.sourceUrl || `/gallery/${slug}`,
                coverImage: String(row.cover_image || base?.coverImage || "/uploads/gallery/gallery-1.jpg"),
                photos: base?.photos || [{ src: String(row.cover_image || "/uploads/gallery/gallery-1.jpg"), alt: String(row.title || slug) }],
              };
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return albums.filter((album) => {
      const cat = classifyAlbumCategory(album.title, album.year);
      const matchCat = selectedCategory === "All" || cat === selectedCategory;
      const matchYear =
        selectedYear === "All" ||
        album.year === selectedYear ||
        (selectedYear === "2022" && album.year === "2022–2023");
      const matchQ =
        !q ||
        album.title.toLowerCase().includes(q) ||
        album.year.toLowerCase().includes(q) ||
        cat.toLowerCase().includes(q);
      return matchCat && matchYear && matchQ;
    });
  }, [albums, selectedCategory, selectedYear, query]);

  const albumsPerPage = 12;
  const totalAlbumPages = Math.max(1, Math.ceil(filtered.length / albumsPerPage));
  const pagedAlbums = filtered.slice(
    (albumPage - 1) * albumsPerPage,
    albumPage * albumsPerPage
  );

  return (
    <section className="space-y-5">
      {/* Press Note Banner */}
      <a
        href="https://www.nios.ac.in/media/documents/notification/yr2025/Misc/IDY2025_pressnote.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-400 transition-colors"
      >
        <div className="flex items-start gap-2.5 text-xs text-[#102B46]">
          <FileText className="w-4 h-4 text-[#9A5B06] shrink-0 mt-0.5" />
          <span className="font-bold">
            राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान (एनआईओएस) में अंतर्राष्ट्रीय योग दिवस 2025 समारोह के सफल आयोजन पर प्रेस नोट (PDF)
          </span>
        </div>
        <span className="text-xs font-extrabold text-[#9A5B06] shrink-0">
          View Press Note →
        </span>
      </a>

      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#102B46]">
            Official Event &amp; Celebration Albums ({albums.length} Albums)
          </h2>
          <p className="text-xs text-[#697586] mt-0.5">
            Click any album to browse all scraped photographs and official event highlights.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search albums (Yoga Day, MoU, Republic...)"
            aria-label="Search photo gallery albums"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#E89B32] text-[#102B46] border-[#E89B32]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Year Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {YEAR_FILTERS.map((yr) => (
          <button
            key={yr}
            type="button"
            onClick={() => setSelectedYear(yr)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              selectedYear === yr
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            {yr}
          </button>
        ))}
      </div>

      <p className="text-xs text-[#697586]">
        Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
        {albums.length} official albums
      </p>

      {/* Albums Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pagedAlbums.map((album) => (
          <Link
            key={album.slug}
            href={`/gallery/${album.slug}`}
            className="group bg-white border border-[#E2E7ED] rounded-xl overflow-hidden hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={album.coverImage}
                alt={album.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#102B46]/85 text-white text-[10px] font-bold">
                {album.year}
              </span>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold inline-flex items-center gap-1">
                <Camera className="w-3 h-3 text-[#E89B32]" />
                <span>{album.photoCount} Photos</span>
              </span>
            </div>

            <div className="p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors line-clamp-2">
                {album.title}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A]">
                <span>Open Album</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {totalAlbumPages > 1 && (
        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-[#697586]">
            Album Page {albumPage} of {totalAlbumPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={albumPage <= 1}
              onClick={() => setAlbumPage((p) => p - 1)}
              className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={albumPage >= totalAlbumPages}
              onClick={() => setAlbumPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
