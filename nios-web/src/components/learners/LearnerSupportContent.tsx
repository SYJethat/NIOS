import React from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Headphones, HelpCircle, Mail, Phone, Radio } from "lucide-react";
import { CONTACT_SCRAPED_DATA } from "@/data/contact-pages";

export function LearnerSupportContent({
  askTeacherHref = "/contact/ask-your-teacher",
  headquarterHref = "/contact/headquarter",
  studyCentresHref = "/study-centres",
}: {
  askTeacherHref?: string;
  headquarterHref?: string;
  studyCentresHref?: string;
}) {
  const { lscParagraphs, lscLists } = CONTACT_SCRAPED_DATA;
  const communicationModes = lscLists[0] ?? [];
  const operatingHours = lscLists[1] ?? [];
  const commonQueries = lscLists[2] ?? [];

  return (
    <>
      {/* Top Primary Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[#174F7A] font-bold text-sm">
            <Phone className="w-4 h-4" />
            <span>Toll-Free Helpline</span>
          </div>
          <a
            href="tel:18001809393"
            className="block text-2xl font-extrabold text-[#102B46] hover:text-[#174F7A] transition-colors"
          >
            1800 180 9393
          </a>
          <p className="text-xs text-[#697586] leading-relaxed">
            User-friendly Learner Support Centre on the pattern of a Call Centre for admissions,
            study material dispatch, TMA, and examination queries.
          </p>
        </div>

        <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[#174F7A] font-bold text-sm">
            <Mail className="w-4 h-4" />
            <span>Official Support Email</span>
          </div>
          <a
            href="mailto:lsc@nios.ac.in"
            className="block text-xl font-extrabold text-[#102B46] hover:text-[#174F7A] transition-colors"
          >
            lsc@nios.ac.in
          </a>
          <p className="text-xs text-[#697586] leading-relaxed">
            Include your Enrolment Number and Regional Centre code for faster resolution of your
            learner query.
          </p>
        </div>
      </div>

      {/* Institutional Overview */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <Headphones className="w-4 h-4 text-[#174F7A]" />
          <h2>About the Multi-Mode Learner Support Centre</h2>
        </div>
        <p className="text-sm text-[#4A5568] leading-relaxed text-justify">
          {lscParagraphs[2]}
        </p>
        <p className="text-sm text-[#4A5568] leading-relaxed text-justify">
          {lscParagraphs[3]}
        </p>
      </section>

      {/* Operating Hours & Modes of Communication */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3.5">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm uppercase tracking-wide">
            <Clock className="w-4 h-4 text-[#174F7A]" />
            <h2>Support Timings</h2>
          </div>
          <ul className="space-y-2.5">
            {operatingHours.map((slot) => (
              <li
                key={slot}
                className="flex items-start gap-2.5 p-3 bg-[#F6F7F9] border border-[#E2E7ED] rounded-lg text-sm text-[#102B46] font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                <span>{slot}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3.5">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm uppercase tracking-wide">
            <Radio className="w-4 h-4 text-[#174F7A]" />
            <h2>Queries Addressed Through</h2>
          </div>
          <ul className="space-y-2">
            {communicationModes.map((mode) => (
              <li
                key={mode}
                className="flex items-start gap-2.5 text-sm text-[#4A5568] py-1.5 border-b border-[#F1F5F9] last:border-b-0"
              >
                <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                <span>{mode}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Common Learner Questions Answered */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <HelpCircle className="w-4 h-4 text-[#174F7A]" />
          <h2>Information Provided by Learner Support Centre</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {commonQueries.map((query) => (
            <div
              key={query}
              className="flex items-start gap-2.5 p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg text-sm text-[#334155]"
            >
              <span className="text-[#174F7A] font-bold">•</span>
              <span>{query}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Support Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { label: "Ask Your Teacher", href: askTeacherHref },
          { label: "NIOS Headquarters", href: headquarterHref },
          { label: "Locate Study Centres", href: studyCentresHref },
          { label: "Frequently Asked Questions", href: "/faqs" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:bg-[#F8FAFC] transition-colors text-sm font-bold text-[#102B46]"
          >
            {item.label} →
          </Link>
        ))}
      </div>
    </>
  );
}
