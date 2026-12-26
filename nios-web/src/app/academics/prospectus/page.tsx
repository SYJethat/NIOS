import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, FileText, GraduationCap } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "Prospectus | NIOS",
  description:
    "Official NIOS Academic Course Prospectus 2026-27, Open Basic Education (OBE) Prospectus, and Vocational Courses Prospectus.",
};

export default async function ProspectusPage() {
  const scraped = await getAcademicContent("prospectus", ACADEMICS_SCRAPED_DATA.prospectus);
  const academicCurrent = scraped.lists[0] ?? [];
  const obeList = scraped.lists[1] ?? [];
  const vocationalList = scraped.lists[2] ?? [];
  const academicPrevious = scraped.lists[4] ?? [];

  return (
    <AcademicsPageShell
      title="NIOS Prospectus"
      subtitle="Official Academic, Open Basic Education (OBE), and Vocational Courses Prospectuses with admission rules, fee structure, and subject schemes."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Prospectus" },
      ]}
    >
      {/* Direct Official Prospectus Portal */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-[#102B46]">
            Official NIOS Prospectus Archive
          </h2>
          <p className="text-xs text-[#697586]">
            Download official English, Hindi, and Urdu medium prospectus PDFs from nios.ac.in.
          </p>
        </div>
        <a
          href="https://www.nios.ac.in/student-information-section/prospectus.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] shrink-0"
        >
          <span>Open Official Prospectus Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Latest 2026-27 Prospectuses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <GraduationCap className="w-4 h-4 text-[#174F7A]" />
            <h2>Academic Course Prospectus (Secondary &amp; Sr. Secondary)</h2>
          </div>
          <ul className="space-y-2">
            {academicCurrent.map((item) => (
              <li
                key={item}
                className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg text-xs font-bold text-[#102B46] flex items-center justify-between gap-2"
              >
                <span>{item}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px]">
                  Latest
                </span>
              </li>
            ))}
          </ul>
          <a
            href="https://sdmis.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
          >
            <span>Online Admission for Secondary &amp; Sr. Secondary (SDMIS)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <BookOpen className="w-4 h-4 text-[#174F7A]" />
            <h2>Open Basic Education (OBE) Prospectus</h2>
          </div>
          <ul className="space-y-2">
            {obeList.map((item) => (
              <li
                key={item}
                className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg text-xs font-medium text-[#334155]"
              >
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/academics/obe"
            className="inline-block text-xs font-bold text-[#174F7A] hover:underline"
          >
            Explore OBE Programme →
          </Link>
        </section>
      </div>

      {/* Vocational & Previous Academic Prospectuses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <FileText className="w-4 h-4 text-[#174F7A]" />
            <h2>Vocational Courses Prospectus</h2>
          </div>
          <ul className="space-y-1.5">
            {vocationalList.map((item) => (
              <li
                key={item}
                className="text-xs text-[#4A5568] py-1.5 border-b border-[#F1F5F9] last:border-b-0"
              >
                • {item}
              </li>
            ))}
          </ul>
          <a
            href="https://voc.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
          >
            <span>Online Admission for Vocational Courses</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <FileText className="w-4 h-4 text-[#174F7A]" />
            <h2>Previous Academic Prospectuses</h2>
          </div>
          <ul className="space-y-1.5">
            {academicPrevious.map((item) => (
              <li
                key={item}
                className="text-xs text-[#4A5568] py-1.5 border-b border-[#F1F5F9] last:border-b-0"
              >
                • {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AcademicsPageShell>
  );
}
