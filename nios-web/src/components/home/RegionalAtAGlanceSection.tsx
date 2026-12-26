"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Globe2,
  MapPin,
  Users,
} from "lucide-react";
import { REGIONAL_CENTRES, type RegionalCentre } from "@/data/regional-centres";

interface StatCircle {
  value: string;
  label: string;
  sublabel: string;
  ringColor: string;
  valueColor: string;
  badgeBg: string;
  icon: React.ReactNode;
}

const LEFT_STATS: StatCircle[] = [
  {
    value: "20",
    label: "Regional Centres",
    sublabel: "(Pan-India)",
    ringColor: "border-[#B59B70]",
    valueColor: "text-[#8A6D3B]",
    badgeBg: "bg-[#B59B70]",
    icon: <MapPin className="w-4 h-4 text-white" />,
  },
  {
    value: "8,500+",
    label: "Study Centres",
    sublabel: "(AIs / AVIs / OBE)",
    ringColor: "border-[#6D28D9]",
    valueColor: "text-[#5B21B6]",
    badgeBg: "bg-[#6D28D9]",
    icon: <Building2 className="w-4 h-4 text-white" />,
  },
  {
    value: "45L+",
    label: "Learners",
    sublabel: "(Cumulative)",
    ringColor: "border-[#E15B78]",
    valueColor: "text-[#C8375B]",
    badgeBg: "bg-[#E15B78]",
    icon: <Users className="w-4 h-4 text-white" />,
  },
];

const RIGHT_STATS: StatCircle[] = [
  {
    value: "36",
    label: "States & UTs",
    sublabel: "(Nationwide Reach)",
    ringColor: "border-[#F59E0B]",
    valueColor: "text-[#B45309]",
    badgeBg: "bg-[#F59E0B]",
    icon: <Globe2 className="w-4 h-4 text-white" />,
  },
  {
    value: "1989",
    label: "Established",
    sublabel: "(Nov 1989, MoE)",
    ringColor: "border-[#5C7A75]",
    valueColor: "text-[#3F5955]",
    badgeBg: "bg-[#5C7A75]",
    icon: <CalendarDays className="w-4 h-4 text-white" />,
  },
  {
    value: "100+",
    label: "Academic & Voc",
    sublabel: "(Courses)",
    ringColor: "border-[#7CB342]",
    valueColor: "text-[#558B2F]",
    badgeBg: "bg-[#7CB342]",
    icon: <BookOpen className="w-4 h-4 text-white" />,
  },
];

function StatBadge({ stat }: { stat: StatCircle }) {
  return (
    <div className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
      {/* Overlapping Top-Left Icon Badge */}
      <div
        className={`absolute -top-1 -left-1 z-10 w-10 h-10 rounded-full ${stat.badgeBg} border-2 border-white shadow-md flex items-center justify-center`}
      >
        {stat.icon}
      </div>

      {/* Main White Circle with Colored Ring */}
      <div
        className={`w-full h-full rounded-full bg-white border-[7px] ${stat.ringColor} shadow-[0_10px_25px_rgba(0,0,0,0.35)] flex flex-col items-center justify-center text-center px-3`}
      >
        <span className={`text-lg sm:text-xl font-extrabold leading-tight ${stat.valueColor}`}>
          {stat.value}
        </span>
        <span className="text-[11px] sm:text-xs font-bold text-[#1E293B] leading-tight mt-0.5">
          {stat.label}
        </span>
        <span className="text-[10px] font-medium text-[#475569] leading-tight mt-0.5">
          {stat.sublabel}
        </span>
      </div>
    </div>
  );
}

const ZONES = ["All", "North", "South", "East", "West", "Central", "North-East"] as const;

export function RegionalAtAGlanceSection() {
  const [centres, setCentres] = useState(REGIONAL_CENTRES);
  const [activeZone, setActiveZone] = useState<(typeof ZONES)[number]>("All");

  useEffect(() => {
    let mounted = true;
    fetch("/api/regional-centres")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => {
        if (!mounted || !Array.isArray(data.items)) return;
        setCentres(data.items.map((centre: { code: string; city: string; state: string; zone: RegionalCentre["zone"]; portal_url?: string }) => ({
          code: String(centre.code).replace(/^RC-/, "").padStart(2, "0"),
          city: centre.city,
          state: centre.state,
          zone: centre.zone,
          portalUrl: centre.portal_url || "",
        })));
      })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  const sortedCentres = [...centres]
    .filter((centre) => activeZone === "All" || centre.zone === activeZone)
    .sort((a, b) => a.city.localeCompare(b.city));

  return (
    <section
      aria-labelledby="regional-centres-heading"
      className="relative overflow-hidden py-12 sm:py-16 text-white"
    >
      {/* Background Image + Warm Dark Overlay */}
      <Image
        src="/images/hero/hero-1.jpg"
        alt="NIOS Regional Centres Network Background"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#3D2419]/92 via-[#4B2C1D]/88 to-[#241610]/94"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Title & Golden Ornament Divider */}
        <div className="text-center mb-10">
          <h2
            id="regional-centres-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
          >
            NIOS Regional Centres at a Glance
          </h2>
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <span className="h-[1.5px] w-14 bg-[#EAB308]" />
            <span className="w-2 h-2 rotate-45 bg-[#EAB308]" />
            <span className="h-[1.5px] w-14 bg-[#EAB308]" />
          </div>
        </div>

        {/* 3-Part Layout: Left Circles | Center Checklist | Right Circles */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          {/* Left 3 Stat Circles */}
          <div className="xl:col-span-3 flex flex-row xl:flex-col flex-wrap items-center justify-center gap-5 sm:gap-6">
            {LEFT_STATS.map((stat) => (
              <StatBadge key={stat.label} stat={stat.label === "Regional Centres" ? { ...stat, value: String(centres.length) } : stat} />
            ))}
          </div>

          {/* Live Regional Centre Directory */}
          <div className="xl:col-span-6">
            <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter regional centres by zone">
              {ZONES.map((zone) => (
                <button key={zone} type="button" role="tab" aria-selected={activeZone === zone} onClick={() => setActiveZone(zone)} className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${activeZone === zone ? "border-[#FACC15] bg-[#FACC15] text-[#102B46]" : "border-white/25 bg-white/10 text-white hover:bg-white/20"}`}>
                  {zone}
                </button>
              ))}
            </div>
            <div className="grid max-h-[27rem] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
              {sortedCentres.slice(0, 6).map((rc) => (
                <a key={rc.code} href={rc.portalUrl || "/regional-centres"} target={rc.portalUrl ? "_blank" : undefined} rel={rc.portalUrl ? "noopener noreferrer" : undefined} title={`RC-${rc.code}: ${rc.city} (${rc.state}) — ${rc.zone} Zone`} className="group rounded-xl border border-white/15 bg-black/20 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#FACC15]/70 hover:bg-white/10">
                  <span className="text-sm font-bold text-white transition group-hover:text-[#FACC15]">{rc.city}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-white/70">RC-{rc.code} <span aria-hidden="true">•</span> {rc.state}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">{rc.zone} zone <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1"/></span>
                </a>
              ))}
              {sortedCentres.length === 0 && <p className="col-span-full rounded-xl bg-black/20 p-6 text-center text-sm text-white/75">No regional centres in this zone.</p>}
            </div>
            <div className="mt-5 flex justify-center">
              <Link href="/regional-centres" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-bold text-white transition-colors hover:border-[#EAB308] hover:bg-[#EAB308] hover:text-[#102B46]">
                <span>View All {centres.length} Regional Centres</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 3 Stat Circles */}
          <div className="xl:col-span-3 flex flex-row xl:flex-col flex-wrap items-center justify-center gap-5 sm:gap-6">
            {RIGHT_STATS.map((stat) => (
              <StatBadge key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
