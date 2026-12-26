"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  MotionCardItem,
  MotionReveal,
  MotionStaggerContainer,
  MotionTextReveal,
} from "@/components/ui/MotionPrimitives";

export interface DignitaryItem {
  id?: string;
  role: string;
  name: string;
  image: string;
  href: string;
}

export function MandateLeadershipSection({
  dignitaries,
}: {
  dignitaries?: DignitaryItem[];
}) {
  const [list, setList] = useState<DignitaryItem[]>(dignitaries ?? []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/leadership")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items)) {
          const active = data.items
            .filter((d: Record<string, unknown>) => d.is_active === undefined || Boolean(d.is_active))
            .map((d: Record<string, unknown>) => ({
              id: String(d.id || ""),
              role: String(d.role || ""),
              name: String(d.name || ""),
              image: String(d.image_url || d.image || ""),
              href: String(d.href || "/about/leadership"),
            }));
          setList(active);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return (
    <section
      aria-labelledby="mandate-leadership-heading"
      className="py-8 sm:py-10 bg-[#F6F7F9] border-b border-[#E2E7ED]"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Institutional Mandate Intro */}
        <MotionReveal className="p-4 sm:p-6 bg-white border border-[#E2E7ED] rounded-xl shadow-xs space-y-2">
          <MotionTextReveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#174F7A]">
              National Institute of Open Schooling (NIOS) • Established November 1989
            </p>
            <h2
              id="mandate-leadership-heading"
              className="text-lg sm:text-xl font-bold text-[#102B46] mt-0.5"
            >
              Established Under National Policy on Education 1986
            </h2>
          </MotionTextReveal>
          <MotionTextReveal delay={0.1}>
            {/* Concise text on mobile */}
            <p className="sm:hidden text-xs text-[#252E38] leading-relaxed text-justify">
              The National Institute of Open Schooling (NIOS), established in November 1989 by the
              Ministry of Education, Govt. of India, offers{" "}
              <Link
                href="/programmes#obe"
                className="font-semibold text-[#174F7A] underline underline-offset-2"
              >
                Open Basic Education
              </Link>
              , Secondary, Senior Secondary, and Vocational courses up to pre-degree level.
            </p>
            {/* Full text on tablet & desktop */}
            <p className="hidden sm:block text-[13px] text-[#252E38] leading-relaxed text-justify">
              The National Institute of Open Schooling (NIOS) formerly known as National Open
              School (NOS) was established in November, 1989 as an autonomous organisation in
              pursuance of National Policy on Education 1986 by the Ministry of Education (MOE),
              Government of India. NIOS is providing a number of Vocational, Life Enrichment and
              community oriented courses besides General and Academic Courses at Secondary and
              Senior Secondary level. It also offers Elementary level Courses through its{" "}
              <Link
                href="/programmes#obe"
                className="font-semibold text-[#174F7A] hover:text-[#102B46] underline underline-offset-2"
              >
                Open Basic Education Programmes (OBE)
              </Link>
              . Government of India through a{" "}
              <Link
                href="/about/profile"
                className="font-semibold text-[#174F7A] hover:text-[#102B46] underline underline-offset-2"
              >
                gazette notification
              </Link>{" "}
              vested NIOS with the authority to examine and certify learners registered with it
              upto pre degree level courses whether Academic, Technical or Vocational. Association
              of Indian Universities,{" "}
              <Link
                href="/notifications"
                className="font-semibold text-[#174F7A] hover:text-[#102B46] underline underline-offset-2"
              >
                vide letter No. EV/11(354)/91/25 July, 1991
              </Link>{" "}
              issued Equivalence of Senior Secondary Certificate Examination of NIOS.
            </p>
            <div className="pt-3">
              <Link
                href="/about/profile"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shadow-xs"
              >
                <span>View More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </MotionTextReveal>
        </MotionReveal>

        {/* 5-Card Dignitaries Grid: 3 + 2 on mobile/tablet, 5 on desktop */}
        <MotionStaggerContainer className="grid grid-cols-6 lg:grid-cols-5 gap-2.5 sm:gap-4">
          {list.map((d, idx) => (
            <MotionCardItem
              key={d.name}
              className={`h-full ${
                idx < 3 ? "col-span-2 lg:col-span-1" : "col-span-3 lg:col-span-1"
              }`}
            >
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden h-full p-2.5 sm:p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#1D4ED8]/50 hover:shadow-md transition-all flex flex-col items-center text-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-6 -right-6 w-14 h-14 rounded-full bg-[#EFF4FF] group-hover:bg-[#DBEAFE] transition-colors"
                />

                <div className="relative mb-2 sm:mb-3">
                  <div className="relative h-16 w-16 sm:h-24 sm:w-24 lg:h-28 lg:w-28 rounded-full overflow-hidden border-2 border-[#1D4ED8]/25 group-hover:border-[#E89B32] transition-colors bg-[#F6F7F9]">
                    {d.image ? (
                      <img
                        src={d.image}
                        alt={d.name}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-[#102B46] text-white font-extrabold text-sm">
                        {d.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 sm:bottom-0.5 sm:right-0.5 h-5 w-5 sm:h-7 sm:w-7 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-md border-2 border-white group-hover:scale-110 transition-transform"
                  >
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>

                <p className="text-[8.5px] sm:text-[9.5px] font-extrabold uppercase tracking-wider text-[#1D4ED8] leading-tight">
                  {d.role}
                </p>
                <p className="text-[11px] sm:text-sm font-bold text-[#102B46] mt-0.5 group-hover:text-[#1D4ED8] transition-colors leading-snug">
                  {d.name}
                </p>
              </a>
            </MotionCardItem>
          ))}
        </MotionStaggerContainer>

        {/* Full-Width Chairperson Message Banner */}
        {/* <MotionReveal delay={0.12} className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#16388A] via-[#174098] to-[#102B46] text-white p-4 sm:p-6 shadow-md flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="relative h-16 w-16 rounded-full overflow-hidden border-3 border-white/25 shrink-0 bg-white">
              <Image
                src="/images/leadership/chairperson-akhilesh-mishra.jpg"
                alt="Prof. Akhilesh Mishra, Chairperson NIOS"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="max-w-3xl">
              <p className="text-sm sm:text-base italic leading-relaxed text-white/95">
                &ldquo;Our mission at NIOS is to &lsquo;reach the unreached&rsquo;. Through
                AI-powered adaptive learning, we are bringing world-class education to every
                corner of India, ensuring that no learner is left behind.&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                — PROF. AKHILESH MISHRA, CHAIRPERSON NIOS
              </p>
            </div>
          </div>

          <Link
            href="/about/chairman-message"
            className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#102B46] text-[11px] font-extrabold uppercase tracking-wider hover:bg-[#E89B32] hover:text-[#102B46] transition-colors shadow-sm"
          >
            Read Chairperson&apos;s Message
          </Link>
        </MotionReveal> */}
      </div>
    </section>
  );
}
