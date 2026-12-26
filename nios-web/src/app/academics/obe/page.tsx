import type { Metadata } from "next";
import { BookOpen, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "Open Basic Education (OBE) | NIOS",
  description:
    "NIOS Open Basic Education (OBE) Programme at Levels A, B, and C (equivalent to Classes III, V, and VIII) for children, adolescents, and adults.",
};

export default async function ObePage() {
  const obeData = await getAcademicContent("obe", ACADEMICS_SCRAPED_DATA.obe);
  const obeLevels = [
    {
      level: "OBE Level A",
      equivalence: "Equivalent to Class III",
      target: "6–14 years & 14+ neo-literates",
    },
    {
      level: "OBE Level B",
      equivalence: "Equivalent to Class V",
      target: "Primary stage completers & out-of-school youth",
    },
    {
      level: "OBE Level C",
      equivalence: "Equivalent to Class VIII",
      target: "Elementary stage completion & bridge to Secondary (Class X)",
    },
  ];

  const obeLists = obeData.lists.filter(
    (lst) => lst.length > 0 && !lst.every((x) => x.length < 4)
  );

  return (
    <AcademicsPageShell
      title="Open Basic Education (OBE)"
      subtitle="Elementary education programme at Levels A, B, and C (equivalent to Classes III, V, and VIII) through Accredited Agencies across India."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Open Basic Education (OBE)" },
      ]}
    >
      {/* Registration Portal Banner */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-[#102B46]">
            OBE Registration &amp; Accreditation Portal
          </h2>
          <p className="text-xs text-[#697586]">
            Access the official SDMIS module for Open Basic Education registration &amp; Accredited Agencies (AAs).
          </p>
        </div>
        <a
          href="https://sdmis.nios.ac.in/modules/obe-registration/obe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] shrink-0"
        >
          <span>Open SDMIS OBE Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* OBE Levels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {obeLevels.map((lvl) => (
          <div
            key={lvl.level}
            className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
              <Layers className="w-4 h-4" />
              <span>{lvl.level}</span>
            </div>
            <h3 className="text-base font-extrabold text-[#102B46]">
              {lvl.equivalence}
            </h3>
            <p className="text-xs text-[#4A5568] leading-relaxed">{lvl.target}</p>
          </div>
        ))}
      </div>

      {/* Scraped OBE Overview */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <BookOpen className="w-4 h-4 text-[#174F7A]" />
          <h2>Programme Overview &amp; Indian Knowledge Tradition</h2>
        </div>
        {obeData.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="text-sm text-[#4A5568] leading-relaxed text-justify"
          >
            {p}
          </p>
        ))}
      </section>

      {/* OBE Subjects & Resources */}
      {obeLists.slice(0, 4).map((items, idx) => (
        <section
          key={idx}
          className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3"
        >
          <h3 className="text-sm font-extrabold text-[#102B46] uppercase tracking-wide">
            OBE Curriculum &amp; Implementation Details
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-[#334155] p-2.5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </AcademicsPageShell>
  );
}
