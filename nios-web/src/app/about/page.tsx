import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { ABOUT_NIOS_SUMMARY } from "@/data/homepage";

export const metadata: Metadata = {
  title: "About NIOS",
  description: "Overview, history, mandate, and institutional governance of the National Institute of Open Schooling (NIOS).",
};

export default function AboutPage() {
  return (
    <AboutPageShell
      title="About National Institute of Open Schooling (NIOS)"
      subtitle="An autonomous institution under the Ministry of Education, Government of India, providing flexible, inclusive, and quality open schooling since November 1989."
      breadcrumbs={[{ label: "About NIOS" }]}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#102B46]">Institutional Mandate</h2>
        <p className="text-sm sm:text-base text-[#252E38] leading-relaxed">
          {ABOUT_NIOS_SUMMARY.description}
        </p>
        <p className="text-sm sm:text-base text-[#252E38] leading-relaxed">
          {ABOUT_NIOS_SUMMARY.secondaryText}
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/about/profile"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md hover:border-[#174F7A] transition-colors group"
        >
          <h3 className="text-base font-bold text-[#102B46] group-hover:text-[#174F7A]">
            Profile & History
          </h3>
          <p className="text-xs sm:text-sm text-[#697586] mt-1.5">
            Evolution from the CBSE Open School pilot project (1979) to National Open School (1989) and NIOS.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] mt-3">
            Read Profile <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href="/about/vision-mission"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md hover:border-[#174F7A] transition-colors group"
        >
          <h3 className="text-base font-bold text-[#102B46] group-hover:text-[#174F7A]">
            Vision, Mission & Quality Policy
          </h3>
          <p className="text-xs sm:text-sm text-[#697586] mt-1.5">
            Our commitment to sustainable inclusive learning with universal and flexible access to quality school education.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] mt-3">
            View Vision & Mission <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href="/about/chairman-message"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md hover:border-[#174F7A] transition-colors group"
        >
          <h3 className="text-base font-bold text-[#102B46] group-hover:text-[#174F7A]">
            Chairman&apos;s Message — Prof. Akhilesh Mishra
          </h3>
          <p className="text-xs sm:text-sm text-[#697586] mt-1.5">
            Read the Chairman&apos;s message on NEP 2020 initiatives, multilingual SLMs, On-Demand Examination System, and ULLAS.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] mt-3">
            Read Chairman&apos;s Message <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href="/about/leadership"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md hover:border-[#174F7A] transition-colors group"
        >
          <h3 className="text-base font-bold text-[#102B46] group-hover:text-[#174F7A]">
            Leadership &amp; Governance
          </h3>
          <p className="text-xs sm:text-sm text-[#697586] mt-1.5">
            Statutory General Body, Executive Board, Office of the Chairperson, and Academic &amp; Examination Committees.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] mt-3">
            View Governance <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </section>
    </AboutPageShell>
  );
}
