"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_PHOTOS, GalleryPhoto } from "@/data/gallery";

export function GalleryGrid({ limit }: { limit?: number }) {
  const photos = limit ? GALLERY_PHOTOS.slice(0, limit) : GALLERY_PHOTOS;
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelected(photo)}
            className="group text-left bg-white border border-[#E2E7ED] rounded-md overflow-hidden hover:border-[#174F7A] hover:shadow-md transition-all"
          >
            <div className="relative h-52 w-full bg-[#102B46] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#102B46]/0 group-hover:bg-[#102B46]/30 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-white text-[#102B46] shadow">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#174F7A]">
                {photo.category}
              </p>
              <h3 className="text-sm font-bold text-[#102B46] mt-0.5">{photo.title}</h3>
              <p className="text-xs text-[#697586] mt-1 line-clamp-2">{photo.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 bg-[#102B46] text-white">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#E89B32] font-semibold">
                  {selected.category}
                </p>
                <h3 className="text-sm sm:text-base font-bold">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="p-1.5 rounded hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-[55vh] w-full bg-[#0B1F33]">
              <Image
                src={selected.src}
                alt={selected.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3 text-sm text-[#252E38] bg-[#F6F7F9] border-t border-[#E2E7ED]">
              {selected.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
