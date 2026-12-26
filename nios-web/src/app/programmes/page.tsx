import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMIC_PROGRAMMES, type Programme } from "@/data/programmes";
import { ProgrammeCard } from "@/components/ui/ProgrammeCard";
import { fetchFromBackend } from "@/lib/backend";

export const metadata: Metadata = {
  title: "Academic & Vocational Programmes | NIOS",
  description:
    "Open Basic Education (OBE), Secondary (Class X), Senior Secondary (Class XII), D.El.Ed., NIOS-DGT, and Vocational Education programmes offered by NIOS.",
};

const SPECIALIZED_SCHEMES = [
  {
    badge: "Teacher Education",
    title: "D.El.Ed (Diploma in Elementary Education)",
    desc: "Specifically designed teacher training programme for in-service untrained teachers working in primary and upper primary schools across India.",
    href: "/academics/dled",
    icon: GraduationCap,
  },
  {
    badge: "Skill + Academic",
    title: "NIOS–DGT Integrated Certification Scheme",
    desc: "Enables ITI learners and pass-outs to earn Secondary (Class X) and Senior Secondary (Class XII) certificates with Transfer of Credit (TOC).",
    href: "/academics/nios-dgt",
    icon: Award,
  },
  {
    badge: "Flexible Assessment",
    title: "On-Demand Examination System (ODES)",
    desc: "Appear for Secondary and Senior Secondary examinations year-round at NIOS HQ and designated KVS centres as per your readiness.",
    href: "/on-demand-examination",
    icon: CalendarClock,
  },
  {
    badge: "Livelihood & NSQF",
    title: "Vocational Education & Skill Courses",
    desc: "Job-oriented NSQF-aligned certificates and diplomas across IT, Agriculture, Healthcare, Hospitality, Beauty, and Engineering trades.",
    href: "/vocational",
    icon: Layers,
  },
];

const PATHWAY_COMPARISON = [
  {
    programme: "Open Basic Education (OBE)",
    level: "Levels A, B & C (Classes III, V & VIII)",
    eligibility: "6–14 yrs & 14+ neo-literates / out-of-school learners",
    flexibility: "Delivered through Accredited Agencies (AAs)",
    equivalence: "Equivalent to Classes III, V & VIII",
  },
  {
    programme: "Secondary Course",
    level: "Class X Equivalent",
    eligibility: "Minimum 14 years (no upper age limit); Class VIII pass or self-certificate",
    flexibility: "5-year admission validity, up to 9 exam chances + ODE",
    equivalence: "Equivalent to CBSE / CISCE / State Boards Class X",
  },
  {
    programme: "Senior Secondary Course",
    level: "Class XII Equivalent",
    eligibility: "Minimum 15 years; Secondary (Class X) pass from recognized board",
    flexibility: "5-year admission validity, Transfer of Credit (TOC) up to 2 subjects",
    equivalence: "Recognized by AIU, IITs, NITs, NEET-UG, UPSC & AICTE",
  },
  {
    programme: "Vocational Education",
    level: "6 Months to 2 Years (NSQF Aligned)",
    eligibility: "5th / 8th / 10th / 12th pass depending on trade",
    flexibility: "Standalone skill courses or combined with Academic subjects",
    equivalence: "Recognized for employment & entrepreneurship",
  },
];

export default async function ProgrammesPage() {
  const data = await fetchFromBackend<{ items?: Programme[] }>("/api/programmes", {
    items: ACADEMIC_PROGRAMMES,
  });
  const programmes =
    Array.isArray(data.items) && data.items.length > 0
      ? data.items
      : ACADEMIC_PROGRAMMES;

  return (
    <AcademicsPageShell
      title="Academic & Vocational Programmes"
      subtitle="Flexible, recognized school education from elementary level (OBE) through Secondary (Class X), Senior Secondary (Class XII), Teacher Education, and Vocational skill programmes."
      breadcrumbs={[{ label: "Academic Programmes" }]}
    >
      {/* Overview Highlights & Quick Actions */}
      <section className="p-5 sm:p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 bg-white border border-[#E2E7ED] rounded-xl">
            <p className="text-xl font-extrabold text-[#102B46]">{programmes.length}+</p>
            <p className="text-[11px] font-semibold text-[#64748B] mt-0.5">
              Core Academic Streams
            </p>
          </div>
          <div className="p-3.5 bg-white border border-[#E2E7ED] rounded-xl">
            <p className="text-xl font-extrabold text-[#174F7A]">5 Years</p>
            <p className="text-[11px] font-semibold text-[#64748B] mt-0.5">
              Admission Validity
            </p>
          </div>
          <div className="p-3.5 bg-white border border-[#E2E7ED] rounded-xl">
            <p className="text-xl font-extrabold text-[#E89B32]">9 Chances</p>
            <p className="text-[11px] font-semibold text-[#64748B] mt-0.5">
              Public &amp; ODE Exams
            </p>
          </div>
          <div className="p-3.5 bg-white border border-[#E2E7ED] rounded-xl">
            <p className="text-xl font-extrabold text-emerald-700">Pan-India</p>
            <p className="text-[11px] font-semibold text-[#64748B] mt-0.5">
              AIU &amp; AICTE Recognized
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://sdmis.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <span>Apply Online (SDMIS Portal)</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/academics/prospectus"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-[#E2E7ED] text-[#102B46] text-xs font-bold hover:border-[#174F7A] transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#E89B32]" aria-hidden="true" />
            <span>Prospectus (2026–27)</span>
          </Link>
          <Link
            href="/study-materials"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-[#E2E7ED] text-[#102B46] text-xs font-bold hover:border-[#174F7A] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#174F7A]" aria-hidden="true" />
            <span>Free Study Materials</span>
          </Link>
        </div>
      </section>

      {/* Core Programmes Grid (Dynamic from /api/programmes) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#E2E7ED] pb-2">
          <h2 className="text-lg font-extrabold text-[#102B46] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span>Core Academic &amp; Vocational Programmes</span>
          </h2>
          <span className="text-xs font-semibold text-[#64748B]">
            {programmes.length} Programmes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programmes.map((p) => (
            <div key={p.id} id={p.id} className="scroll-mt-24">
              <ProgrammeCard programme={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Specialized Schemes & Pathways */}
      <section className="space-y-4">
        <div className="border-b border-[#E2E7ED] pb-2">
          <h2 className="text-lg font-extrabold text-[#102B46]">
            Specialized Schemes &amp; Flexible Pathways
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SPECIALIZED_SCHEMES.map((scheme) => {
            const Icon = scheme.icon;
            return (
              <Link
                key={scheme.title}
                href={scheme.href}
                className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#174F7A]/10 text-[#174F7A] text-[10px] font-bold uppercase tracking-wider">
                      {scheme.badge}
                    </span>
                    <Icon className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
                    {scheme.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {scheme.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A]">
                  <span>Explore Scheme</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pathway Comparison Table */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-[#102B46]">
          Programme Pathways at a Glance
        </h2>
        <div className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#102B46] text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Programme</th>
                  <th className="px-4 py-3 font-semibold">Level / Duration</th>
                  <th className="px-4 py-3 font-semibold">Eligibility</th>
                  <th className="px-4 py-3 font-semibold">Flexibility</th>
                  <th className="px-4 py-3 font-semibold">Recognition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7ED]">
                {PATHWAY_COMPARISON.map((row) => (
                  <tr key={row.programme} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3 font-bold text-[#102B46]">
                      {row.programme}
                    </td>
                    <td className="px-4 py-3 text-[#174F7A] font-semibold">
                      {row.level}
                    </td>
                    <td className="px-4 py-3 text-[#475569]">{row.eligibility}</td>
                    <td className="px-4 py-3 text-[#475569]">{row.flexibility}</td>
                    <td className="px-4 py-3 text-[#475569]">{row.equivalence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Equivalency & National Recognition */}
      <section className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-3 shadow-2xs">
        <h2 className="text-base sm:text-lg font-extrabold text-[#102B46] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#174F7A]" aria-hidden="true" />
          <span>Equivalency &amp; National Recognition</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
          NIOS Secondary and Senior Secondary certificates are equivalent to certificates issued by
          other national and state boards (CBSE, CISCE, and State Boards) for higher education,
          technical institutions (AICTE), medical and engineering entrance examinations (NEET-UG, JEE),
          and public employment under Central and State Governments.
        </p>
        <div className="flex flex-wrap gap-4 pt-1">
          <Link
            href="/notifications"
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline underline-offset-4"
          >
            <span>View Equivalence Notifications &amp; Circulars</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/learners/tma"
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline underline-offset-4"
          >
            <span>Tutor Marked Assignments (TMA)</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </AcademicsPageShell>
  );
}
