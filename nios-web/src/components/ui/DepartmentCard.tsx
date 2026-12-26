import React from "react";
import { Building2, Check } from "lucide-react";
import { Department } from "@/data/departments";

export function DepartmentCard({ dept }: { dept: Department }) {
  return (
    <article className="p-5 bg-white border border-[#E2E7ED] rounded-md hover:border-[#174F7A] transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#174F7A]">
              {dept.headRole}
            </p>
            <h3 className="text-base font-bold text-[#102B46] mt-0.5">{dept.name}</h3>
            <p className="text-xs text-[#697586]">{dept.nameHi}</p>
          </div>
          <div className="h-9 w-9 rounded bg-[#F6F7F9] border border-[#E2E7ED] flex items-center justify-center text-[#174F7A] shrink-0">
            <Building2 className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        <p className="mt-3 text-sm text-[#252E38] leading-relaxed">{dept.mandate}</p>

        <ul className="mt-3.5 space-y-1.5 border-t border-[#E2E7ED] pt-3">
          {dept.keyFunctions.map((fn) => (
            <li key={fn} className="flex items-start gap-2 text-xs text-[#697586]">
              <Check className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{fn}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
