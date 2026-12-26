"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  ListVideo,
  Play,
  PlayCircle,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { LEARNER_SIDEBAR_LINKS } from "@/components/learners/LearnerPageShell";
import { MEDIA_SIDEBAR_LINKS } from "@/components/media/MediaPageShell";

interface AdmissionVideo {
  id: string;
  youtubeId: string;
  title: string;
  url: string;
  topic: string;
  summary: string;
}

const PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PLcmCiVjGnp8IjuRkgdi8O7lNXNE-CEYD2";

const ADMISSION_VIDEOS: AdmissionVideo[] = [
  {
    id: "v-courses",
    youtubeId: "4sXRDxXwhJA",
    title: "Courses and Official Websites",
    url: "https://www.youtube.com/watch?v=4sXRDxXwhJA",
    topic: "Overview & Official Portals",
    summary:
      "Introduction to NIOS Academic & Vocational courses and how to identify official NIOS websites.",
  },
  {
    id: "v-sessions",
    youtubeId: "UyQC-SweW0E",
    title: "Admission Sessions",
    url: "https://www.youtube.com/watch?v=UyQC-SweW0E",
    topic: "Academic Calendar & Blocks",
    summary:
      "Detailed walkthrough of Block 1 (April/May) and Block 2 (October/November) admission cycles.",
  },
  {
    id: "v-scheme",
    youtubeId: "NpNZ-BbiLag",
    title: "Scheme of Admission",
    url: "https://www.youtube.com/watch?v=NpNZ-BbiLag",
    topic: "Streams I, II, III & IV",
    summary:
      "Understanding NIOS admission streams, Transfer of Credit (TOC), and subject selection rules.",
  },
  {
    id: "v-eligibility",
    youtubeId: "t-zPWbChjuQ",
    title: "Admission Eligibility for Sec. and Sr. Sec. courses",
    url: "https://www.youtube.com/watch?v=t-zPWbChjuQ",
    topic: "Eligibility & Documents",
    summary:
      "Minimum age, prior qualification criteria, and required documents for Class X & Class XII enrolment.",
  },
  {
    id: "v-fee-s1",
    youtubeId: "kGd-2OBcdH4",
    title: "Admission Fee - Stream 1",
    url: "https://www.youtube.com/watch?v=kGd-2OBcdH4",
    topic: "Fee Structure (Stream I)",
    summary:
      "Step-by-step guide to online registration fee payment and additional subject fees for Stream 1.",
  },
  {
    id: "v-fee-s234",
    youtubeId: "76a6J32Rlks",
    title: "Admission Fee - Stream 2, 3 and 4",
    url: "https://www.youtube.com/watch?v=76a6J32Rlks",
    topic: "Fee Structure (Streams II–IV)",
    summary:
      "Fee breakdown for Stream 2 and On-Demand Examination (ODE) Streams 3 & 4 learners.",
  },
  {
    id: "v-tma",
    youtubeId: "Gp9OPLYErHw",
    title: "TMA (Frequently Asked Questions)",
    url: "https://www.youtube.com/watch?v=Gp9OPLYErHw",
    topic: "Tutor Marked Assignments",
    summary:
      "Answers to common learner questions regarding TMA submission, deadlines, and weightage.",
  },
];

function extractYtId(url: string): string {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{6,})/);
  return m ? m[1] : "";
}

export function AdmissionVideosClientView({
  sidebarVariant = "information",
}: {
  sidebarVariant?: "information" | "learners" | "media";
} = {}) {
  const [videos, setVideos] = useState<AdmissionVideo[]>(ADMISSION_VIDEOS);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    fetch("/api/media?kind=videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items) {
          const adm = data.items
            .filter((v: Record<string, unknown>) =>
              String(v.category || "").toLowerCase().includes("admission")
            )
            .map((v: Record<string, unknown>) => ({
              id: String(v.id),
              youtubeId: extractYtId(String(v.url || "")),
              title: String(v.title),
              url: String(v.url),
              topic: String(v.category || "Admission Procedure"),
              summary: String(v.description || ""),
            }))
            .filter((v: AdmissionVideo) => Boolean(v.youtubeId || v.url));
          setVideos(adm);
          setActiveIdx(0);
        }
      })
      .catch(() => {});
  }, []);

  const current = videos[activeIdx] || videos[0] || ADMISSION_VIDEOS[0];

  return (
    <InnerPageShell
      title="Admission Procedure & Videos"
      subtitle="NIOS Videos on Admission Procedure & Related Information — Official step-by-step video guides for learners."
      breadcrumbs={[
        {
          label:
            sidebarVariant === "learners"
              ? "Learners Corner"
              : sidebarVariant === "media"
              ? "Media Gallery"
              : "Student Information Section",
          href:
            sidebarVariant === "learners"
              ? "/learners"
              : sidebarVariant === "media"
              ? "/media"
              : "/learner-support",
        },
        { label: "Admission Procedure & Videos" },
      ]}
      {...(sidebarVariant === "learners"
        ? { sidebarTitle: "Learners Corner", sidebarLinks: LEARNER_SIDEBAR_LINKS }
        : sidebarVariant === "media"
        ? { sidebarTitle: "Media Gallery", sidebarLinks: MEDIA_SIDEBAR_LINKS }
        : { customSidebar: <InformationAboutSidebar /> })}
    >
      {/* Top Playlist Action Banner */}
      <div className="p-4 sm:p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
            <ListVideo className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
              Official YouTube Series
            </p>
            <h2 className="text-sm sm:text-base font-bold text-[#102B46]">
              NIOS Videos on Admission Procedure &amp; Related Information ({videos.length} Videos)
            </h2>
          </div>
        </div>

        <a
          href={PLAYLIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shrink-0 self-start sm:self-center"
        >
          <PlayCircle className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
          <span>Play List - All Videos</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {videos.length > 0 ? <>
      {/* Featured Embedded Player */}
      <div className="bg-white border border-[#E2E7ED] rounded-2xl overflow-hidden shadow-sm">
        <div className="aspect-video w-full bg-black">
          {current.youtubeId ? (
            <iframe
              key={current.youtubeId}
              src={`https://www.youtube.com/embed/${current.youtubeId}?rel=0`}
              title={current.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={current.url}
              controls
              src={current.url}
              className="w-full h-full"
            />
          )}
        </div>
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2E7ED]">
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-[#174F7A] text-[11px] font-bold">
              {current.topic}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-[#102B46]">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">{current.summary}</p>
          </div>

          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E7ED] bg-[#F8FAFC] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors shrink-0 self-start sm:self-center"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Video Selector List */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#102B46]">
          Select a Video Topic
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {videos.map((vid, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.div
                key={vid.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? "bg-[#102B46] text-white border-[#102B46] shadow-md"
                    : "bg-white text-[#102B46] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <span
                    className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? "bg-[#E89B32] text-[#102B46]"
                        : "bg-blue-50 text-[#174F7A]"
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isSelected ? "text-[#E89B32]" : "text-[#174F7A]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} • {vid.topic}
                    </p>
                    <h4 className="text-xs sm:text-sm font-bold leading-snug">
                      {vid.title}
                    </h4>
                    <p
                      className={`text-[11px] leading-relaxed line-clamp-2 ${
                        isSelected ? "text-white/80" : "text-[#64748B]"
                      }`}
                    >
                      {vid.summary}
                    </p>
                  </div>
                </button>

                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${vid.title} on YouTube`}
                  className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                    isSelected
                      ? "text-white/80 hover:text-white"
                      : "text-[#64748B] hover:text-[#174F7A]"
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>

      </> : <p className="rounded-xl border border-dashed border-[#DCE5F0] bg-white p-8 text-center text-sm text-slate-600">No admission videos are currently available.</p>}

      {/* Bottom CTA to Online Admission */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
            Ready to Apply?
          </p>
          <p className="text-sm font-bold text-[#102B46] mt-0.5">
            Proceed to NIOS Online Admission Guidelines &amp; SDMIS Registration
          </p>
        </div>
        <Link
          href="/admission"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-extrabold hover:bg-[#f0a848] transition-colors shrink-0 self-start sm:self-center"
        >
          <span>Go to Admission Page</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </InnerPageShell>
  );
}
