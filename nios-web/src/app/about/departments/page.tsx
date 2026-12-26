import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Globe, Landmark, Layers } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { DepartmentCard } from "@/components/ui/DepartmentCard";
import { DEPARTMENTS } from "@/data/departments";

export const metadata: Metadata = {
  title: "Departments & Units",
  description:
    "Academic, Vocational, Evaluation, Student Support Services, Administration, MPDD, Media, and R&D units of NIOS.",
};

export default function AboutDepartmentsPage() {
  return (
    <AboutPageShell
      title="Departments & Functional Units"
      subtitle="Specialized academic, evaluation, student support, vocational, media, and administrative wings operating from NIOS Headquarters, Sector-62, NOIDA."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Departments & Units" },
      ]}
    >
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Layers className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{DEPARTMENTS.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Specialized HQ Departments &amp; Units</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Building2 className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">NOIDA</span>
          </div>
          <p className="text-xs font-bold mt-2">Sector-62 Institutional Headquarters</p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Globe className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">20+</span>
          </div>
          <p className="text-xs font-bold mt-2">Coordinated Regional Centres</p>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {DEPARTMENTS.map((dept) => (
          <DepartmentCard key={dept.id} dept={dept} />
        ))}
      </div>

      {/* Bottom Governance & Network CTA */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Landmark className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-[#102B46]">
              Explore Statutory Governance &amp; Regional Network
            </p>
            <p className="text-xs text-[#64748B]">
              View the Executive Board, Chairperson&apos;s Office, or locate your Regional Centre.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/about/leadership"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <span>Leadership</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/regional-centres"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:border-[#174F7A] transition-colors"
          >
            <span>Regional Centres</span>
          </Link>
        </div>
      </div>
    </AboutPageShell>
  );
}
