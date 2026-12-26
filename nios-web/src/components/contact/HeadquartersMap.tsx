"use client";

import { useState } from "react";
import { Map, Satellite } from "lucide-react";

const MAP_QUERY = "National Institute of Open Schooling, A-24/25, Sector 62, Noida, Uttar Pradesh 201309";

const MAPS = {
  street: {
    label: "Street",
    icon: Map,
    src: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed&t=m`,
  },
  satellite: {
    label: "Satellite",
    icon: Satellite,
    src: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed&t=k`,
  },
} as const;

type MapView = keyof typeof MAPS;

export function HeadquartersMap() {
  const [view, setView] = useState<MapView>("street");
  const selectedMap = MAPS[view];

  return (
    <section className="overflow-hidden rounded-xl border border-[#E2E7ED] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#E2E7ED] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-extrabold text-[#102B46]">Visit NIOS Headquarters</h2>
          <p className="mt-1 text-xs text-[#697586]">A-24/25, Institutional Area, Sector-62, NOIDA – 201309</p>
        </div>
        <div className="inline-flex w-fit rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-1" role="tablist" aria-label="Map view">
          {(Object.entries(MAPS) as [MapView, (typeof MAPS)[MapView]][]).map(([key, map]) => {
            const Icon = map.icon;
            const isSelected = view === key;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="headquarters-map"
                onClick={() => setView(key)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E89B32] ${isSelected ? "bg-[#102B46] text-white shadow-sm" : "text-[#174F7A] hover:bg-white"}`}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {map.label}
              </button>
            );
          })}
        </div>
      </div>
      <div id="headquarters-map" role="tabpanel" className="h-72 bg-[#F8FAFC] sm:h-80">
        <iframe
          key={view}
          className="h-full w-full border-0"
          src={selectedMap.src}
          title={`NIOS Headquarters ${selectedMap.label.toLowerCase()} map`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
