"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Camera, Images, PlayCircle, Video, X } from "lucide-react";
import { GalleryAlbumsBrowser } from "@/components/gallery/GalleryAlbumsBrowser";
import { CategoryPhotosBrowser } from "@/components/gallery/CategoryPhotosBrowser";
import { VIDEO_RESOURCES } from "@/data/gallery";

interface DbVideo {
  id: string;
  title: string;
  category: string;
  duration?: string;
  url: string;
  description?: string;
}

function getYouTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export function GalleryClientHub() {
  const [activeTab, setActiveTab] = useState<"photos" | "albums" | "videos">("photos");
  const [albumCount, setAlbumCount] = useState<number>(62);
  const [photoCount, setPhotoCount] = useState<number>(4673);
  const [videos, setVideos] = useState<DbVideo[]>([]);
  const [videoPage, setVideoPage] = useState(1);
  const [activeVideo, setActiveVideo] = useState<DbVideo | null>(null);

  useEffect(() => {
    fetch("/api/media?kind=albums")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items) setAlbumCount(d.items.length);
      })
      .catch(() => {});

    fetch("/api/media?kind=photos&limit=1")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.pagination?.total) setPhotoCount(d.pagination.total);
      })
      .catch(() => {});

    fetch("/api/media?kind=videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items && d.items.length > 0) {
          setVideos(d.items);
        } else {
          setVideos(
            VIDEO_RESOURCES.map((v) => ({
              id: v.id,
              title: v.title,
              category: v.category,
              duration: v.duration,
              url: v.url,
              description: v.description,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const vidsPerPage = 12;
  const totalVidPages = Math.max(1, Math.ceil(videos.length / vidsPerPage));
  const pagedVideos = videos.slice(
    (videoPage - 1) * vidsPerPage,
    videoPage * vidsPerPage
  );

  return (
    <div className="space-y-6">
      {/* Live Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => setActiveTab("photos")}
          className="p-4 rounded-xl bg-[#102B46] text-white text-left hover:bg-[#174F7A] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <Images className="w-4 h-4 text-[#E89B32]" />
            <span className="text-xl font-extrabold">{photoCount.toLocaleString()}</span>
          </div>
          <p className="text-xs font-bold mt-2">Categorized Photos</p>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("albums")}
          className="p-4 rounded-xl bg-white border border-[#E2E7ED] text-[#102B46] text-left hover:border-[#174F7A] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <Camera className="w-4 h-4 text-[#174F7A]" />
            <span className="text-xl font-extrabold">{albumCount}</span>
          </div>
          <p className="text-xs font-bold mt-2">Official Event Albums</p>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("videos")}
          className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46] text-left hover:border-blue-400 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <Video className="w-4 h-4 text-blue-700" />
            <span className="text-xl font-extrabold">{videos.length || VIDEO_RESOURCES.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Official Video &amp; Telecast Series</p>
        </button>

        <Link
          href="/felicitations-awards/unesco-2021"
          className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46] hover:border-amber-400 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Award className="w-4 h-4 text-amber-700" />
            <span className="text-xl font-extrabold">UNESCO</span>
          </div>
          <p className="text-xs font-bold mt-2">2021 Award Ceremony Gallery →</p>
        </Link>
      </div>

      {/* Clean Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E7ED] pb-3">
        {[
          { id: "photos", label: `Photos by Category (${photoCount.toLocaleString()})`, icon: Images },
          { id: "albums", label: `Official Albums (${albumCount})`, icon: Camera },
          { id: "videos", label: `Videos & Telecasts (${videos.length || VIDEO_RESOURCES.length})`, icon: PlayCircle },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as "photos" | "albums" | "videos")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-[#102B46] text-white shadow-xs"
                  : "bg-white border border-[#E2E7ED] text-[#334155] hover:border-[#174F7A]"
              }`}
            >
              <Icon className="w-4 h-4 text-[#E89B32]" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "photos" && <CategoryPhotosBrowser />}
      {activeTab === "albums" && <GalleryAlbumsBrowser />}
      {activeTab === "videos" && (
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pagedVideos.map((v) => (
              <div
                key={v.id}
                className="bg-white border border-[#E2E7ED] rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#174F7A] transition-colors"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                    {v.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#102B46] mt-2 line-clamp-2">
                    {v.title}
                  </h3>
                  {v.description && (
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-2">
                      {v.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(v)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#102B46] hover:bg-[#174F7A] text-white text-xs font-bold cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#E89B32]" /> Watch Video
                </button>
              </div>
            ))}
          </div>

          {totalVidPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs">
              <span className="text-[#697586]">
                Page {videoPage} of {totalVidPages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={videoPage <= 1}
                  onClick={() => setVideoPage((p) => p - 1)}
                  className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={videoPage >= totalVidPages}
                  onClick={() => setVideoPage((p) => p + 1)}
                  className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>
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
              ) : (
                <video src={activeVideo.url} controls className="w-full max-h-[65vh]" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
