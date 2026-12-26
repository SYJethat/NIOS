import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ExternalLink, ShieldCheck, Users } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Study Centres (Accredited Institutions)",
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

export default function StudyCentresPage() {
  return (
    <AboutPageShell
      title="Study Centres (Accredited Institutions)"
      subtitle="NIOS delivers Personal Contact Programmes (PCP), TMA evaluation, and practical training through Accredited Institutions in India and abroad."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Study Centres (AIs)" },
      ]}
    >
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Building2 className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">8,500+</span>
          </div>
          <p className="text-xs font-bold mt-2">Accredited Study Centres</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Users className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">4</span>
          </div>
          <p className="text-xs font-bold mt-2">Centre Categories (AI, AVI, SAIED, AA)</p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">Online</span>
          </div>
          <p className="text-xs font-bold mt-2">e-Accreditation Portal</p>
        </div>
      </div>

      {/* 4 Study Centre Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CENTRE_TYPES.map((c) => (
          <div
            key={c.code}
            className="p-5 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl shadow-2xs"
          >
            <span className="px-2.5 py-0.5 rounded-full bg-[#102B46] text-[#E89B32] text-xs font-extrabold">
              {c.code}
            </span>
            <h2 className="text-base font-bold text-[#102B46] mt-2.5">{c.title}</h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 leading-relaxed">
              {c.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Locate Study Centre & e-Accreditation Actions */}
      <div className="p-6 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[#102B46]">
            Locate a Study Centre or Apply for Accreditation
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Search active Study Centres on SDMIS or apply for institutional accreditation on
            e-Accreditation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="https://sdmis.nios.ac.in/registration/locate-study-center"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <span>Locate Study Centre</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://eaccr.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E7ED] bg-white text-[#102B46] text-xs font-bold hover:border-[#174F7A] transition-colors"
          >
            <span>e-Accreditation Portal</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Study Centre Corner Links */}
      <div className="p-5 bg-white border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
            Study Centre (AI / AVI / OBE) Corner
          </p>
          <p className="text-xs sm:text-sm text-[#252E38] mt-0.5">
            Access academic circulars, regional centre contacts, and coordinator guidelines.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/notifications"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:underline"
          >
            <span>Notice Board</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/regional-centres"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#102B46] hover:underline"
          >
            <span>Regional Centres</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AboutPageShell>
  );
}
