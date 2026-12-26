import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MatchboxPortalsCarousel } from "@/components/home/MatchboxPortalsCarousel";
import { MotionReveal, MotionTextReveal } from "@/components/ui/MotionPrimitives";

export function OfficialPortalsSection() {
  return (
    <section aria-labelledby="programmes-heading" className="py-14 sm:py-16 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionTextReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#174F7A]">
              Courses &amp; Equivalency
            </p>
            <h2
              id="programmes-heading"
              className="text-2xl sm:text-3xl font-bold text-[#102B46] mt-1"
            >
              Academic &amp; Vocational Programmes
            </h2>
          </div>
          <Link
            href="/programmes"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F9] border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:bg-[#102B46] hover:text-white transition-colors"
          >
            <span>Explore All Programmes</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </MotionTextReveal>

        <MotionReveal delay={0.1}>
          <MatchboxPortalsCarousel />
        </MotionReveal>
      </div>
    </section>
  );
}
