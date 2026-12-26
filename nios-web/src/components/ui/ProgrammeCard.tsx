import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Programme } from "@/data/programmes";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="group flex flex-col bg-white border border-[#E2E7ED] rounded-md overflow-hidden hover:border-[#174F7A] hover:shadow-md transition-all duration-200">
      <div className="relative h-44 w-full bg-[#102B46] overflow-hidden">
        <Image
          src={programme.image}
          alt={programme.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B46]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded bg-[#E89B32] text-[#102B46] text-[11px] font-bold">
          {programme.code}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#174F7A]">
            {programme.level}
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#102B46]">{programme.title}</h3>
          <p className="mt-2 text-sm text-[#697586] leading-relaxed">{programme.description}</p>

          <ul className="mt-4 space-y-1.5">
            {programme.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-xs text-[#252E38]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2E7ED]">
          <Link
            href={programme.href}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174F7A] hover:text-[#102B46]"
          >
            <span>Programme Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
