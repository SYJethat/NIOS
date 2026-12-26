import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Sparkles,
  Video,
} from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import {
  StudyMaterialsBrowser,
  type LiveCourseMaterial,
} from "@/components/academics/StudyMaterialsBrowser";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { DOCUMENTS, type DocumentItem } from "@/data/documents";
import { fetchFromBackend } from "@/lib/backend";

export const metadata: Metadata = {
  title: "Online Study Materials | NIOS",
  description:
    "Free digital Self-Learning Materials (SLMs), textbooks, regional medium materials, syllabi, and sample question papers for NIOS learners.",
};

const COURSE_REPOSITORIES = [
  {
    level: "Secondary Courses (Class X)",
    badge: "Class X • 33+ Subjects",
    url: "/study-materials/secondary-courses",
    isInternal: true,
    internalHref: "/academics/secondary",
    desc: "Languages, Mathematics, Science & Tech, Social Science, Economics, Indian Culture & Heritage, Curricula 2020 & TMA.",
  },
  {
    level: "Senior Secondary (Class XII)",
    badge: "Class XII • Science, Commerce & Arts",
    url: "https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx",
    isInternal: false,
    internalHref: "/academics/senior-secondary",
    desc: "Physics, Chemistry, Biology, Mathematics, Accountancy, Political Science, Sociology, Curricula 2020 & TMA.",
  },
  {
    level: "Vocational, OBE & D.El.Ed",
    badge: "Skill & Teacher Education",
    url: "/vocational",
    isInternal: true,
    internalHref: "/academics/obe",
    desc: "Skill training manuals, भारतीय ज्ञान परंपरा (245–248 / 345–348), Open Basic Education (A/B/C) & D.El.Ed. archives.",
  },
];

export default async function StudyMaterialsPage() {
  const [liveRes, docsRes] = await Promise.all([
    fetchFromBackend<{ items?: LiveCourseMaterial[] }>("/api/course-materials", {
      items: [],
    }),
    fetchFromBackend<{ items?: Array<Record<string, unknown>> }>(
      "/api/publications-documents",
      { items: [] }
    ),
  ]);

  const liveItems = Array.isArray(liveRes.items) ? liveRes.items : [];
  const pdfCount = liveItems.filter((m) => Boolean(m.pdf_url)).length;
  const videoCount = liveItems.filter((m) => Boolean(m.video_url)).length;

  const backendDocs: DocumentItem[] = Array.isArray(docsRes.items)
    ? docsRes.items
        .map((d) => ({
          id: String(d.id ?? ""),
          title: String(d.title ?? ""),
          category: String(d.section ?? d.category ?? "Academic Material") as DocumentItem["category"],
          size: String(d.file_size ?? d.size ?? "PDF"),
          format: String(d.format ?? "PDF"),
          year: String(d.year ?? "2026"),
          language: String(d.language ?? "English / Hindi"),
          href: String(d.pdf_url ?? d.href ?? "#"),
        }))
        .filter((d) => Boolean(d.title && d.href))
    : [];

  const featuredDocs =
    backendDocs.length > 0
      ? backendDocs.slice(0, 6)
      : DOCUMENTS.filter(
          (d) => d.category === "Academic Material" || d.category === "Prospectus"
        );

  return (
    <AcademicsPageShell
      title="Online Study Materials"
      subtitle="Free downloadable Self-Learning Materials (SLMs), textbooks, video lectures, and Sign Language resources for OBE, Secondary, Senior Secondary, Vocational, and D.El.Ed. courses."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Online Study Materials" },
      ]}
    >
      {/* Live Overview Metrics */}
      <section className="p-5 sm:p-6 bg-gradient-to-r from-[#0B1F33] via-[#102B46] to-[#173D63] text-white rounded-xl shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#E89B32] text-[11px] font-bold">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>NIOS Digital Learning Repository</span>
            </span>
            <h2 className="text-base sm:text-lg font-extrabold">
              Open Access Self-Learning Materials
            </h2>
          </div>
          <Link
            href="/learners/tma"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E89B32] text-[#0B1F33] text-xs font-extrabold hover:bg-[#d98c24] transition-colors"
          >
            <span>Download TMAs (2026–27)</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-white/10 border border-white/15">
            <p className="text-xl font-extrabold">{liveItems.length || 134}</p>
            <p className="text-[11px] text-white/80">Published Subjects</p>
          </div>
          <div className="p-3 rounded-lg bg-white/10 border border-white/15">
            <p className="text-xl font-extrabold flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
              <span>{pdfCount || liveItems.length || 134}</span>
            </p>
            <p className="text-[11px] text-white/80">PDF Textbooks &amp; Guides</p>
          </div>
          <div className="p-3 rounded-lg bg-white/10 border border-white/15">
            <p className="text-xl font-extrabold flex items-center gap-1.5">
              <Video className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
              <span>{videoCount}+</span>
            </p>
            <p className="text-[11px] text-white/80">Video &amp; ISL Lessons</p>
          </div>
          <div className="p-3 rounded-lg bg-white/10 border border-white/15">
            <p className="text-xl font-extrabold flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
              <span>12+</span>
            </p>
            <p className="text-[11px] text-white/80">Regional Mediums</p>
          </div>
        </div>
      </section>

      {/* Course Repositories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COURSE_REPOSITORIES.map((box) => (
          <div
            key={box.level}
            className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] border-t-4 border-t-[#174F7A] rounded-xl hover:border-[#174F7A] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E7ED] text-[10px] font-bold text-[#174F7A]">
                <BookOpen className="w-3 h-3" />
                <span>{box.badge}</span>
              </span>
              <h2 className="text-base font-extrabold text-[#102B46]">{box.level}</h2>
              <p className="text-xs text-[#4A5568] leading-relaxed">{box.desc}</p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#E2E7ED]">
              {box.isInternal ? (
                <Link
                  href={box.url}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                >
                  <span>Browse Course Repository</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <a
                  href={box.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                >
                  <span>Open Official Course Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <div>
                <Link
                  href={box.internalHref}
                  className="text-[11px] font-semibold text-[#697586] hover:text-[#102B46]"
                >
                  View Programme Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Course Materials + Modules Browser */}
      <StudyMaterialsBrowser initialLiveItems={liveItems} />

      {/* Special Course Modules & Featured Academic Resources */}
      <section className="p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
          <Layers className="w-4 h-4 text-[#174F7A]" />
          <h2>Special Course Modules &amp; Exam Prep</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E7ED] rounded-lg">
            • भारतीय ज्ञान परंपरा (Indian Knowledge Tradition — 245–248 &amp; 345–348)
          </div>
          <div className="p-3 bg-white border border-[#E2E7ED] rounded-lg">
            • Syllabus Bifurcation, Sample Question Papers &amp; Marking Schemes
          </div>
          <div className="p-3 bg-white border border-[#E2E7ED] rounded-lg">
            • Tutor Marked Assignments (TMA) &amp; Previous Year Question Papers
          </div>
          <div className="p-3 bg-white border border-[#E2E7ED] rounded-lg">
            • Jan Swasthya (जन स्वास्थ्य) &amp; Indian Sign Language Video Lessons
          </div>
        </div>
      </section>

      {/* Featured Academic Documents (Dynamic from /api/documents) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#E2E7ED] pb-2">
          <h2 className="text-xl font-bold text-[#102B46]">Featured Academic Resources</h2>
          <Link
            href="/publications"
            className="text-xs font-bold text-blue-700 hover:underline"
          >
            View All Publications →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredDocs.map((d) => (
            <DocumentCard key={d.id} doc={d} />
          ))}
        </div>
      </section>
    </AcademicsPageShell>
  );
}
