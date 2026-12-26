import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  FileEdit,
  Mail,
  Phone,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "Student Information Section",
  description:
    "Central student information hub for NIOS e-Services, Old Result Verification, TMA & PCP, Admissions, and Examinations.",
};

const STUDENT_SECTIONS = [
  {
    title: "e-Services & Record Corrections",
    desc: "Apply online for name/DOB corrections, duplicate marksheets, migration certificates, and subject changes.",
    href: "/e-services",
    icon: FileEdit,
    cta: "Open e-Services",
  },
  {
    title: "Admission & Procedure Videos",
    desc: "Streams I–IV online registration guidelines, fee structure, eligibility, and step-by-step video tutorials.",
    href: "/admission/procedure-videos",
    icon: BookOpen,
    cta: "Watch Procedure Videos",
  },
  {
    title: "On-Demand & Public Examinations",
    desc: "Exam date sheets, hall tickets, ODES scheduling, and Tutor Marked Assignment (TMA) guidelines.",
    href: "/on-demand-examination",
    icon: ClipboardCheck,
    cta: "View ODES & Exams",
  },
  {
    title: "Results & Old Result Verification",
    desc: "Check Secondary, Sr. Secondary, Vocational, and previous examination results online.",
    href: "/results",
    icon: Award,
    cta: "Check Results",
  },
];

export default function StudentInformationPage() {
  return (
    <InnerPageShell
      title="Student Information Section"
      subtitle="Comprehensive learner gateway for e-Services, Result Verification, Tutor Marked Assignments (TMA) & PCP, Admissions, and Examinations."
      breadcrumbs={[{ label: "Student Information Section" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* 4 Core Student Gateway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {STUDENT_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.title}
              href={sec.href}
              className="group p-5 bg-white border border-[#E2E7ED] rounded-xl shadow-2xs hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="h-10 w-10 rounded-xl bg-blue-50 text-[#174F7A] border border-blue-200 flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-extrabold text-[#102B46] group-hover:text-[#174F7A]">
                  {sec.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {sec.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
                <span>{sec.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Previous Result Verification & TMA/PCP Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <h2 className="text-sm sm:text-base font-extrabold text-[#102B46]">
            Old Result Verification
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm">
            {[
              "Result for Secondary Examination (Previous Examination)",
              "Result for Sr. Secondary Examination (Previous Examination)",
              "Result for Vocational Education Examination (Previous Examination)",
            ].map((label) => (
              <li key={label}>
                <a
                  href="https://results.nios.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-red-700 hover:underline underline-offset-4"
                >
                  <span>{label}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <h2 className="text-sm sm:text-base font-extrabold text-[#102B46]">
            Tutor Marked Assignment (TMA) &amp; PCP
          </h2>
          <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed">
            Personal Contact Programme (PCP) classes and Tutor Marked Assignments (TMA) are
            conducted through your Accredited Institution (Study Centre) and uploaded via the
            SDMIS student dashboard before examination deadlines.
          </p>
          <a
            href="https://sdmis.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline underline-offset-4"
          >
            <span>Login to SDMIS Student Portal</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </section>
      </div>

      {/* Query / Support Bar */}
      <div className="p-5 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#E89B32]">
            For Any Learner Query
          </p>
          <p className="text-xs sm:text-sm text-white/90 mt-0.5">
            Reach the NIOS Learner Support Centre (LSC) toll-free helpline or email support.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold shrink-0">
          <a
            href="tel:18001809393"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#102B46] hover:bg-[#E89B32] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>1800 180 9393</span>
          </a>
          <a
            href="mailto:lsc@nios.ac.in"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>lsc@nios.ac.in</span>
          </a>
        </div>
      </div>
    </InnerPageShell>
  );
}
