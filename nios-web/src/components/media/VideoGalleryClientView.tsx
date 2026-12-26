"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink, PlayCircle, Search, Video, X } from "lucide-react";

interface VideoEntry {
  id?: string;
  title: string;
  url: string;
  category?: string;
  description?: string;
  mime_type?: string;
  folder?: string;
}

function getYouTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function isDirectVideoFile(video: VideoEntry): boolean {
  if (video.mime_type?.startsWith("video/") && video.mime_type !== "video/youtube") {
    return true;
  }
  return (
    video.url.startsWith("/uploads/") ||
    /\.(mp4|webm|mov)(\?|$)/i.test(video.url)
  );
}

export function VideoGalleryClientView() {
  const [items, setItems] = useState<VideoEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);
  const q = query.trim().toLowerCase();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/media?kind=videos")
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
      const cat = item.category || "Media Gallery";
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const cat = item.category || "Media Gallery";
      const matchCat = category === "All" || cat === category;
      const matchQ = !q || item.title.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, category, q]);

  const perPage = 24;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-5">
      {/* Search Toolbar */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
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
            placeholder="Search videos (Foundation Day, Yoga Day, D.El.Ed, APAAR, Conference...)"
            aria-label="Search video gallery"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
        <a
          href="https://www.nios.ac.in/video-gallery.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] shrink-0"
        >
          <span>Official NIOS Video Gallery</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setCategory("All");
            setPage(1);
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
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
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
              category === cat
                ? "bg-[#102B46] text-white border-[#102B46]"
                : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
            }`}
          >
            {cat} ({cnt})
          </button>
        ))}
      </div>

      <p className="text-xs text-[#697586]">
        {loading ? (
          "Loading videos from database..."
        ) : (
          <>
            Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
            {items.length} official videos
          </>
        )}
      </p>

      {/* Video Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl bg-slate-100 animate-pulse border border-[#E2E7ED]"
            />
          ))}
        </div>
      ) : paged.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-[#E2E7ED] bg-[#F8FAFC] text-sm text-[#697586]">
          No videos found matching your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {paged.map((video, idx) => (
            <button
              key={`${video.id || video.url}-${idx}`}
              type="button"
              onClick={() => setActiveVideo(video)}
              className="group p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex items-start justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="h-9 w-9 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center shrink-0">
                  <Video className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase text-[#174F7A]">
                    {video.category || "Media Gallery"}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors line-clamp-2">
                    {video.title}
                  </p>
                </div>
              </div>
              <PlayCircle className="w-4 h-4 text-[#E89B32] shrink-0 mt-1" />
            </button>
          ))}
        </div>
      )}

      {totalPages > 1 && (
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
      )}

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#102B46] text-white flex items-center justify-between">
              <p className="text-sm font-bold truncate">{activeVideo.title}</p>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-black">
              {getYouTubeEmbed(activeVideo.url) ? (
                <iframe
                  src={getYouTubeEmbed(activeVideo.url)!}
                  title={activeVideo.title}
                  className="w-full aspect-video rounded-lg"
                  allowFullScreen
                />
              ) : isDirectVideoFile(activeVideo) ? (
                <video src={activeVideo.url} controls autoPlay className="w-full max-h-[65vh]" />
              ) : (
                <div className="py-12 px-6 text-center text-white space-y-4">
                  <p className="text-sm text-slate-300">
                    This resource is hosted as an external NIOS page or document.
                  </p>
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-extrabold hover:bg-[#f0aa48]"
                  >
                    <span>Open Resource</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
