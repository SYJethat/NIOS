"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";

const FAQS = [
  {
    q: "Is NIOS recognized by the Government of India and Universities?",
    a: "Yes. NIOS is an autonomous institution under the Ministry of Education, Government of India (established Nov 1989). Its Secondary and Senior Secondary certificates are equivalent to CBSE, CISCE, and State Boards for higher education, AIU equivalence, AICTE institutions, NEET-UG/JEE, and public employment.",
  },
  {
    q: "How do I apply for admission to NIOS?",
    a: "All admissions are processed 100% online through the official Student Data Management Information System (SDMIS) at https://sdmis.nios.ac.in/ across Streams I, II, III, and IV.",
  },
  {
    q: "What is the On-Demand Examination System (ODES)?",
    a: "ODES enables registered NIOS learners to appear for examinations on dates of their choice at NIOS Headquarters (NOIDA) and designated Kendriya Vidyalayas (except during April, May, October & November public exam months).",
  },
  {
    q: "How many chances does a learner get to complete Secondary or Sr. Secondary?",
    a: "A learner's admission is valid for 5 years, during which they get up to 9 chances to appear in examinations and accumulate credits.",
  },
  {
    q: "How can I contact the NIOS Learner Support Centre?",
    a: "You can call the Toll-Free Helpline 1800 180 9393 or email lsc@nios.ac.in with your Enrolment Number and Regional Centre details.",
  },
  {
    q: "Where can I download free NIOS textbooks and study materials?",
    a: "Digital Self-Learning Materials (SLMs) in PDF format are freely available in the Online Study Materials section and on the NIOS Digital Library.",
  },
];

export default function FaqsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <LearnerPageShell
      title="Frequently Asked Questions (FAQs)"
      subtitle="Answers to common questions regarding NIOS recognition, admission streams, examinations, study materials, and learner support."
      breadcrumbs={[{ label: "FAQs" }]}
    >
      {/* Official Bilingual FAQ PDFs */}
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold text-[#102B46]">
          Official NIOS FAQ Compendiums:
        </span>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://www.nios.ac.in/faq.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:border-[#174F7A]"
          >
            <span>FAQs in English &amp; Hindi (Official)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <Link
            href="/contact/learner-support"
            className="px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A]"
          >
            Ask LSC (1800 180 9393)
          </Link>
        </div>
      </div>

      <div className="divide-y divide-[#E2E7ED] border border-[#E2E7ED] rounded-xl bg-white overflow-hidden">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F6F7F9] transition-colors cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-[#102B46]">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#174F7A] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[#252E38] leading-relaxed bg-[#F6F7F9]/60">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </LearnerPageShell>
  );
}
