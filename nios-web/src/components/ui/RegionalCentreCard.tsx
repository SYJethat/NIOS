import React from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { RegionalCentre } from "@/data/regional-centres";

const ZONE_BADGE: Record<RegionalCentre["zone"], string> = {
  North: "bg-blue-50 text-blue-700 border-blue-200",
  South: "bg-emerald-50 text-emerald-700 border-emerald-200",
  East: "bg-amber-50 text-amber-800 border-amber-200",
  West: "bg-orange-50 text-orange-700 border-orange-200",
  Central: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "North-East": "bg-teal-50 text-teal-700 border-teal-200",
};

export function RegionalCentreCard({ centre }: { centre: RegionalCentre }) {
  return (
    <article className="group p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex items-center justify-between gap-3">
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#102B46] to-[#174F7A] text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
          <span className="text-[9px] uppercase tracking-wider text-white/80 font-semibold">RC</span>
          <span className="text-xs font-extrabold leading-none text-[#E89B32]">{centre.code}</span>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
              {centre.city}
            </h3>
            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${ZONE_BADGE[centre.zone]}`}
            >
              {centre.zone}
            </span>
          </div>
          <p className="text-xs font-medium text-[#697586] mt-1 inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#174F7A]" aria-hidden="true" />
            <span>{centre.state}</span>
          </p>
        </div>
      </div>

      <a
        href={centre.portalUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit Regional Centre ${centre.city} website`}
        className="p-2 rounded-full border border-[#E2E7ED] bg-[#F6F7F9] text-[#174F7A] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] transition-colors shrink-0"
      >
        <ExternalLink className="w-4 h-4" />
      </a>
    </article>
  );
}
