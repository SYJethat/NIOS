import React from "react";
import Image from "next/image";
import { ExternalLink, Play, PlayCircle } from "lucide-react";
import { VideoResource } from "@/data/gallery";

export function VideoCard({ video }: { video: VideoResource }) {
  return (
    <article className="group bg-white border border-[#E2E7ED] border-t-4 border-t-[#102B46] rounded-xl overflow-hidden hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        {/* Video Thumbnail Header */}
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block h-44 w-full bg-[#102B46] overflow-hidden"
        >
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102B46]/85 via-[#102B46]/25 to-transparent"
          />
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#102B46] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
            {video.category}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#E89B32] text-[#102B46] text-[10px] font-extrabold shadow-xs">
            {video.duration}
          </span>

          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="h-12 w-12 rounded-full bg-white/95 text-[#102B46] flex items-center justify-center shadow-lg group-hover:bg-[#E89B32] group-hover:scale-110 transition-all">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </span>
          </span>
        </a>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-base font-bold text-[#102B46] group-hover:text-[#174F7A] leading-snug transition-colors">
            {video.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#697586] leading-relaxed">
            {video.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5">
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <PlayCircle className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
          <span>Watch Video Resource</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
