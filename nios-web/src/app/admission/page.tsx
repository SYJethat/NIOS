import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, FileText, GraduationCap, Phone, ShieldCheck } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";

export const metadata: Metadata = {
  title: "Online Admission | NIOS",
  description:
    "NIOS Online Admission Streams I, II, III & IV, Vocational & ITI Learner Admissions, Prospectus, and SDMIS registration portal.",
};

const STREAMS = [
  {
    stream: "Stream 1 (Block I & II)",
    target:
      "Fresh learners for Secondary (Class X) & Senior Secondary (Class XII) Public Examinations (April–May & October–November).",
  },
  {
    stream: "Stream 2",
    target:
      "Learners who appeared in Public Exam of another recognized board but could not clear, seeking Transfer of Credit (TOC).",
  },
  {
    stream: "Stream 3",
    target:
      "On-Demand Examination (ODE) registration for Secondary level learners throughout the year.",
  },
  {
    stream: "Stream 4",
    target:
      "On-Demand Examination (ODE) registration for Senior Secondary level learners throughout the year.",
  },
];

export default function AdmissionPage() {
  return (
    <LearnerPageShell
      title="Online Admission"
      subtitle="100% online registration through the Student Data Management Information System (SDMIS) across Academic Streams I–IV, Vocational Courses, and ITI Learners."
      breadcrumbs={[{ label: "Admission" }]}
    >
      {/* SDMIS Banner */}
      <div className="p-6 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#E89B32]">
            Official Admission Portal
          </p>
          <h2 className="text-xl font-bold mt-1">
            Student Data Management Information System (SDMIS)
          </h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1">
            Apply online, upload documents, track admission status, and download ID cards.
          </p>
        </div>
        <a
          href="https://sdmis.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold hover:bg-[#f0a848] shrink-0"
        >
          <span>Apply on sdmis.nios.ac.in</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Admission Categories from NIOS Official Admission Page */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Courses</span>
          </div>
          <h3 className="text-base font-extrabold text-[#102B46]">
            Secondary (10th) &amp; Sr. Secondary (12th)
          </h3>
          <p className="text-xs text-[#4A5568]">
            Admission for all Streams under Academic Courses via SDMIS.
          </p>
          <div className="pt-1 flex flex-wrap gap-3 text-xs font-bold">
            <a
              href="https://sdmis.nios.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#174F7A] hover:underline inline-flex items-center gap-1"
            >
              <span>Apply Online</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link href="/academics/prospectus" className="text-[#102B46] hover:underline">
              Academic Prospectus →
            </Link>
          </div>
        </div>

        <div className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <BookOpen className="w-4 h-4" />
            <span>Vocational &amp; Skill Programmes</span>
          </div>
          <h3 className="text-base font-extrabold text-[#102B46]">
            Vocational Education Courses
          </h3>
          <p className="text-xs text-[#4A5568]">
            NSQF-aligned skill and livelihood programmes through Accredited Vocational Institutions.
          </p>
          <div className="pt-1 flex flex-wrap gap-3 text-xs font-bold">
            <a
              href="https://voc.nios.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#174F7A] hover:underline inline-flex items-center gap-1"
            >
              <span>Apply on voc.nios.ac.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link href="/vocational" className="text-[#102B46] hover:underline">
              Explore Sectors →
            </Link>
          </div>
        </div>

        <Link
          href="/academics/nios-dgt"
          className="p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-1.5"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <ShieldCheck className="w-4 h-4" />
            <span>NIOS–DGT Scheme</span>
          </div>
          <h3 className="text-base font-extrabold text-[#102B46]">
            Admission for ITI Learners →
          </h3>
          <p className="text-xs text-[#4A5568]">
            Integrated academic certification (Secondary &amp; Sr. Secondary) for ITI trainees &amp; pass-outs.
          </p>
        </Link>

        <Link
          href="/academics/obe"
          className="p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-1.5"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174F7A]">
            <FileText className="w-4 h-4" />
            <span>Elementary Level</span>
          </div>
          <h3 className="text-base font-extrabold text-[#102B46]">
            Open Basic Education (OBE) &amp; Special Projects →
          </h3>
          <p className="text-xs text-[#4A5568]">
            Levels A, B &amp; C (equivalent to Classes III, V &amp; VIII) and NEPIA Project admissions.
          </p>
        </Link>
      </div>

      {/* Admission Streams Table */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-[#102B46]">Admission Streams (I–IV)</h2>
        <div className="overflow-x-auto border border-[#E2E7ED] rounded-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#102B46] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Stream</th>
                <th className="px-4 py-3 font-semibold">Eligibility &amp; Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED] bg-white">
              {STREAMS.map((s) => (
                <tr key={s.stream} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-bold text-[#102B46] whitespace-nowrap">
                    {s.stream}
                  </td>
                  <td className="px-4 py-3 text-[#252E38]">{s.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Helpline Footer */}
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="inline-flex items-center gap-2 text-[#102B46] font-semibold">
          <Phone className="w-4 h-4 text-[#174F7A]" />
          <span>
            For any query — email <strong>lsc@nios.ac.in</strong> or call Toll-Free{" "}
            <strong>1800 180 9393</strong>
          </span>
        </span>
        <Link href="/contact/learner-support" className="font-bold text-[#174F7A] hover:underline">
          Learner Support Centre →
        </Link>
      </div>
    </LearnerPageShell>
  );
}
