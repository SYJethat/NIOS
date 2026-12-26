"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink, Music, Radio, Search, Volume2 } from "lucide-react";

interface AudioEntry {
  id?: string;
  title: string;
  category: string;
  url: string;
  description?: string;
  mime_type?: string;
}

export function AudioGalleryClientView() {
  const [items, setItems] = useState<AudioEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/media?kind=audios")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      const cat = item.category || "Audio Gallery";
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, category, query]);

  return (
    <div className="space-y-5">
      {/* Radio Vahini & Mukta Vidya Vani Banner */}
      <div className="p-5 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E89B32]">
            <Radio className="w-4 h-4" />
            <span>24×7 Educational Audio Broadcast</span>
          </div>
          <h2 className="text-lg font-extrabold">
            Mukta Vidya Vani &amp; Radio Vahini
          </h2>
          <p className="text-xs text-white/80">
            Live academic interaction, educational podcasts, and Hindustani &amp; Carnatic classical music modules.
          </p>
        </div>
        <a
          href="https://www.youtube.com/c/NIOSMuktaVidyaVaniRadioVahini"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold hover:bg-[#f0a848] shrink-0"
        >
          <span>Open Mukta Vidya Vani</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Filter & Search */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="relative w-full">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search raga, lesson, audio..."
            aria-label="Search audio gallery"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              category === "All"
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            All ({items.length})
          </button>
          {categoryCounts.map(([cat, cnt]) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {cat} ({cnt})
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#697586]">
        {loading ? (
          "Loading audio tracks from database..."
        ) : (
          <>
            Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
            {items.length} official audio tracks
          </>
        )}
      </p>

      {/* Audio Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-xl bg-slate-100 animate-pulse border border-[#E2E7ED]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-[#E2E7ED] bg-[#F8FAFC] text-sm text-[#697586]">
          No audio tracks found matching your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.slice((page - 1) * 24, page * 24).map((track, idx) => (
            <div
              key={`${track.id || track.url}-${idx}`}
              className="p-4 bg-white border border-[#E2E7ED] rounded-xl space-y-3 hover:border-[#174F7A] transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-[#174F7A] border border-blue-200 text-[10px] font-bold">
                    <Music className="w-3 h-3" />
                    <span>{track.category}</span>
                  </span>
                  <h3 className="text-sm font-extrabold text-[#102B46] line-clamp-2">
                    {track.title}
                  </h3>
                </div>
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${track.title} audio file`}
                  className="p-1.5 rounded-lg border border-[#E2E7ED] text-[#174F7A] hover:bg-[#F8FAFC] shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </a>
              </div>
              <audio
                controls
                preload="none"
                src={track.url}
                className="w-full h-9"
              />
            </div>
          ))}
        </div>
      )}

      {filtered.length > 24 && (
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Page {page} of {Math.max(1, Math.ceil(filtered.length / 24))} ({filtered.length} tracks)
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setPage((p) => Math.min(Math.max(1, Math.ceil(filtered.length / 24)), p + 1))
              }
              disabled={page >= Math.max(1, Math.ceil(filtered.length / 24))}
              className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
