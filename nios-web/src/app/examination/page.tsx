import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";

export const metadata: Metadata = {
  title: "Examinations & Assessment | NIOS",
  description:
    "NIOS Public Examinations (April–May & Oct–Nov), On-Demand Examination System (ODES), hall tickets, TMA, and date sheets.",
};

export default function ExaminationPage() {
  return (
    <LearnerPageShell
      title="Examinations & Assessment"
      subtitle="Bi-annual Public Examinations and year-round On-Demand Examination System (ODES) for maximum learner flexibility."
      breadcrumbs={[{ label: "Examination" }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <Calendar className="w-4 h-4" />
            <span>Bi-Annual Schedule</span>
          </div>
          <h2 className="text-lg font-extrabold text-[#102B46]">Public Examinations</h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            Conducted twice a year in <strong>April–May</strong> and{" "}
            <strong>October–November</strong> at designated examination centres across India and
            overseas.
          </p>
        </div>

        <Link
          href="/on-demand-examination"
          className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-2.5"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Flexible Assessment</span>
          </div>
          <h2 className="text-lg font-extrabold text-[#102B46]">
            On-Demand Examination (ODES) →
          </h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            Book examination dates at NIOS Headquarters (NOIDA), Regional Centres, and Kendriya
            Vidyalaya centres when you feel prepared.
          </p>
        </Link>
      </div>

      {/* Official Examination Portal */}
      <div className="p-5 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-extrabold">Official NIOS Examination Portal</h3>
          <p className="text-xs text-white/80 mt-0.5">
            Pay examination fees, download hall tickets, and check official date sheets.
          </p>
        </div>
        <a
          href="https://exams.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold hover:bg-[#f0a848] shrink-0"
        >
          <span>Visit exams.nios.ac.in</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Related Exam Resources */}
      <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
          <FileText className="w-4 h-4 text-[#174F7A]" />
          <h2>Examination Guidelines &amp; Learner Services</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
          <a
            href="https://www.nios.ac.in/student-information-section/tutor-mark-assignment-status.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] flex items-center justify-between text-[#174F7A]"
          >
            <span>Tutor Marked Assignments (TMA)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.nios.ac.in/student-information-section/question-paper-of-previous-year-examination-academic.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] flex items-center justify-between text-[#174F7A]"
          >
            <span>Previous Year Question Papers</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/results"
            className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] text-[#102B46]"
          >
            Check Examination Results &amp; DigiLocker →
          </Link>
          <Link
            href="/notifications"
            className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] text-[#102B46]"
          >
            Date Sheets &amp; Exam Notifications →
          </Link>
        </div>
      </section>
    </LearnerPageShell>
  );
}
