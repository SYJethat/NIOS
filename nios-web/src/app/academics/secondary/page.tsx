import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { ACADEMIC_PROGRAMMES, type Programme } from "@/data/programmes";
import { fetchFromBackend } from "@/lib/backend";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "Secondary Education (Class X Equivalent) | NIOS",
  description:
    "NIOS Secondary Course (Class X Equivalent) — flexible 5-year completion window, 9 examination chances, subject mediums, and online admission.",
};

export default async function SecondaryPage() {
  const [academicData, progRes] = await Promise.all([
    getAcademicContent("academic", ACADEMICS_SCRAPED_DATA.academic),
    fetchFromBackend<{ items?: Programme[] }>("/api/programmes", { items: ACADEMIC_PROGRAMMES }),
  ]);
  const programmes = Array.isArray(progRes.items) && progRes.items.length ? progRes.items : ACADEMIC_PROGRAMMES;
  const secProgramme = programmes.find((p) => p.id === "secondary" || p.slug === "secondary");

  return (
    <AcademicsPageShell
      title="Secondary Education (Class X Equivalent)"
      subtitle="Recognized Class X equivalent programme designed for flexible, learner-centric schooling with up to 9 examination chances over 5 years."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Secondary (Class X)" },
      ]}
    >
      {/* Programme Highlights */}
      <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <GraduationCap className="w-4 h-4" />
            <span>{secProgramme?.level || "Secondary Level"}</span>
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
          {secProgramme?.description}
        </p>
        {secProgramme && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {secProgramme.highlights.map((h) => (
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

      {/* Academic Department Context */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <BookOpen className="w-4 h-4 text-[#174F7A]" />
          <h2>Academic Department &amp; Curriculum Structure</h2>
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

      {/* Academic Units & Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <Link
          href="/study-materials/secondary-courses"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
        >
          Secondary Textbooks &amp; SLM →
        </Link>
        <Link
          href="/academics/prospectus"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
        >
          Download Course Prospectus →
        </Link>
        <Link
          href="/on-demand-examination"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
        >
          On-Demand Examination (ODES) →
        </Link>
      </div>
    </AcademicsPageShell>
  );
}
