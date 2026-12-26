import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { ACADEMIC_PROGRAMMES, type Programme } from "@/data/programmes";
import { fetchFromBackend } from "@/lib/backend";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "Senior Secondary Education (Class XII Equivalent) | NIOS",
  description:
    "NIOS Senior Secondary Course (Class XII Equivalent) — Humanities, Science, Commerce & Vocational subjects with national and university equivalence.",
};

export default async function SeniorSecondaryPage() {
  const [academicData, progRes] = await Promise.all([
    getAcademicContent("academic", ACADEMICS_SCRAPED_DATA.academic),
    fetchFromBackend<{ items?: Programme[] }>("/api/programmes", { items: ACADEMIC_PROGRAMMES }),
  ]);
  const programmes = Array.isArray(progRes.items) && progRes.items.length ? progRes.items : ACADEMIC_PROGRAMMES;
  const srSecProgramme = programmes.find((p) => p.id === "senior-secondary" || p.slug === "senior-secondary");

  return (
    <AcademicsPageShell
      title="Senior Secondary Education (Class XII Equivalent)"
      subtitle="Pre-degree certification recognized by AIU, Universities, IITs, NITs, and NEET-UG / AICTE approved institutions."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Sr. Secondary (Class XII)" },
      ]}
    >
      {/* Programme Highlights */}
      <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <GraduationCap className="w-4 h-4" />
            <span>{srSecProgramme?.level || "Senior Secondary Level"}</span>
          </div>
          <a
            href="https://sdmis.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A]"
          >
            <span>Apply Online (SDMIS)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <p className="text-sm text-[#334155] leading-relaxed text-justify">
          {srSecProgramme?.description}
        </p>
        {srSecProgramme && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {srSecProgramme.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-2 p-2.5 bg-white border border-[#E2E7ED] rounded-lg text-xs text-[#102B46] font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Academic Department Details */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <BookOpen className="w-4 h-4 text-[#174F7A]" />
          <h2>Academic &amp; Vocational Integration</h2>
        </div>
        {academicData.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="text-sm text-[#4A5568] leading-relaxed text-justify"
          >
            {p}
          </p>
        ))}
      </section>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <a
          href="https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46] flex items-center justify-between"
        >
          <span>Sr. Secondary Textbooks &amp; SLM</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#174F7A]" />
        </a>
        <Link
          href="/academics/prospectus"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
        >
          Download Course Prospectus →
        </Link>
        <Link
          href="/notifications"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
        >
          View Equivalence Notifications →
        </Link>
      </div>
    </AcademicsPageShell>
  );
}
