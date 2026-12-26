import type { Metadata } from "next";
import Link from "next/link";
import { Award, ExternalLink, FileCheck2, Phone, ShieldCheck } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import { ExamResultsDirectoryView } from "@/components/learners/ExamResultsDirectoryView";

export const metadata: Metadata = {
  title: "Examination Results & Verification | NIOS",
  description:
    "Check official NIOS Secondary, Senior Secondary, On-Demand, Vocational, ITI, D.El.Ed., and ASHA Examination Results, Date Sheets, and Exam Notifications.",
};

const RESULT_CATEGORIES = [
  {
    title: "Secondary & Sr. Secondary Results",
    desc: "Public Examination (April/Oct) & On-Demand Examination (ODES) result declarations.",
    href: "https://results.nios.ac.in/",
  },
  {
    title: "Vocational & NSQF Results",
    desc: "Results for 6-month, 1-year, and Stand-Alone Vocational courses.",
    href: "https://voc.nios.ac.in/",
  },
  {
    title: "ITI Learners & ASHA Certification",
    desc: "Results for NIOS–DGT ITI integrated learners and ASHA Trainers Certification.",
    href: "https://results.nios.ac.in/",
  },
  {
    title: "D.El.Ed. Archive & Records",
    desc: "Diploma in Elementary Education result records and verification portal.",
    href: "https://projects.nios.ac.in/",
  },
];

export default function ResultsPage() {
  return (
    <LearnerPageShell
      title="Examination Results & Verification"
      subtitle="Official result declarations for Public Examinations, On-Demand Examinations (ODE), Vocational courses, ITI learners, D.El.Ed., Date Sheets, and Exam Notifications."
      breadcrumbs={[{ label: "Results" }]}
    >
      {/* Primary Portal */}
      <div className="p-6 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E89B32]">
            Official Results Portal
          </p>
          <h2 className="text-xl font-bold mt-1">results.nios.ac.in</h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1">
            Enter your 12-digit Enrolment Number on the official portal to view and download your result.
          </p>
        </div>
        <a
          href="https://results.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold hover:bg-[#f0a848] shrink-0"
        >
          <span>Check Results Now</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RESULT_CATEGORIES.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-2.5"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Award className="w-4 h-4 text-[#174F7A]" />
                <ExternalLink className="w-4 h-4 text-[#697586] group-hover:text-[#174F7A]" />
              </div>
              <h3 className="text-sm font-extrabold text-[#102B46] group-hover:text-[#174F7A]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5568]">{item.desc}</p>
            </div>
          </a>
        ))}
      </div>

      {/* DigiLocker & Rechecking */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2 text-xs text-[#334155]">
          <div className="inline-flex items-center gap-2 font-bold text-[#102B46] text-sm">
            <ShieldCheck className="w-4 h-4 text-[#174F7A]" />
            <h3>DigiLocker Integration</h3>
          </div>
          <p className="leading-relaxed">
            NIOS digital Marks Statement-cum-Certificate, Migration Certificate, and Provisional
            Certificates are made available via the Government of India&apos;s DigiLocker platform.
          </p>
        </div>

        <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2 text-xs text-[#334155]">
          <div className="inline-flex items-center gap-2 font-bold text-[#102B46] text-sm">
            <FileCheck2 className="w-4 h-4 text-[#174F7A]" />
            <h3>Rechecking &amp; Re-Evaluation</h3>
          </div>
          <p className="leading-relaxed">
            Learners can apply online for Rechecking or Re-Evaluation of answer scripts via e-Services
            within the stipulated window after result declaration.{" "}
            <Link href="/e-services" className="font-bold text-[#174F7A] hover:underline">
              Explore e-Services →
            </Link>
          </p>
        </div>
      </div>

      {/* Complete Searchable Result, Date Sheet & Exam Notification Archive */}
      <ExamResultsDirectoryView />

      {/* Helpline Strip */}
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="inline-flex items-center gap-2 text-[#102B46] font-semibold">
          <Phone className="w-4 h-4 text-[#174F7A]" />
          <span>
            For any query — write to <strong>lsc@nios.ac.in</strong> or call Toll-Free{" "}
            <strong>1800 180 9393</strong>
          </span>
        </span>
        <Link href="/learners" className="font-bold text-[#174F7A] hover:underline">
          Learner Support Centre →
        </Link>
      </div>
    </LearnerPageShell>
  );
}
