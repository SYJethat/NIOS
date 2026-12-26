import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ExternalLink, ShieldCheck, Users } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import { StudyCentresDirectory } from "@/components/learners/StudyCentresDirectory";

export const metadata: Metadata = {
  title: "Locate Study Centre | Learners Corner",
  description:
    "Locate NIOS Accredited Institutions (AIs), Vocational Institutions (AVIs), OBE Accredited Agencies (AAs), and Special Accredited Institutions (SAIED).",
};

const CENTRE_TYPES = [
  {
    code: "AI",
    title: "Accredited Institutions (Academic)",
    desc: "Secondary & Senior Secondary study centres providing academic counselling, Personal Contact Programmes (PCP), and TMA evaluation support.",
  },
  {
    code: "AVI",
    title: "Accredited Vocational Institutions",
    desc: "Skill training centres delivering hands-on Vocational Education & Training (VET) and practical assessments.",
  },
  {
    code: "SAIED",
    title: "Special Accredited Institutions",
    desc: "Specialized centres dedicated to Divyangjan / learners with disabilities and disadvantaged sections.",
  },
  {
    code: "OBE AA",
    title: "Open Basic Education Agencies",
    desc: "Accredited Agencies delivering Level A, B & C elementary education programmes equivalent to Classes III, V & VIII.",
  },
];

export default function LearnersStudyCentresPage() {
  return (
    <LearnerPageShell
      title="Locate Study Centre (AI / AVI / SAIED)"
      subtitle="NIOS delivers Personal Contact Programmes (PCP), TMA evaluation, and practical training through Accredited Institutions in India and abroad."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learners" },
        { label: "Locate Study Centre" },
      ]}
    >
      <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-[#102B46]">
            Locate Your Nearest Accredited Study Centre
          </h2>
          <p className="text-xs text-[#697586]">
            Search by State, District, or AI Code on the official SDMIS portal.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="https://sdmis.nios.ac.in/registration/locate-study-center"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A]"
          >
            <span>Locate Study Centre (SDMIS)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://eaccr.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E2E7ED] text-[#102B46] text-xs font-bold hover:border-[#174F7A]"
          >
            <span>e-Accreditation Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CENTRE_TYPES.map((c) => (
          <div
            key={c.code}
            className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
              <Building2 className="w-4 h-4" />
              <span>{c.code}</span>
            </div>
            <h3 className="text-base font-extrabold text-[#102B46]">{c.title}</h3>
            <p className="text-xs text-[#4A5568] leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>

      <StudyCentresDirectory />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/learners"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] flex items-center justify-between text-xs font-bold text-[#102B46]"
        >
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#174F7A]" />
            <span>Learner Support Centre (1800 180 9393)</span>
          </span>
          <ArrowRight className="w-4 h-4 text-[#174F7A]" />
        </Link>
        <Link
          href="/learners/faqs"
          className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] flex items-center justify-between text-xs font-bold text-[#102B46]"
        >
          <span className="inline-flex items-center gap-2">
            <Users className="w-4 h-4 text-[#174F7A]" />
            <span>Frequently Asked Questions</span>
          </span>
          <ArrowRight className="w-4 h-4 text-[#174F7A]" />
        </Link>
      </div>
    </LearnerPageShell>
  );
}
