"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Printer,
  Search,
  UserCheck,
} from "lucide-react";
import { REGIONAL_CENTRES, RegionalCentre } from "@/data/regional-centres";

const ZONES: Array<"All" | RegionalCentre["zone"]> = [
  "All",
  "North",
  "South",
  "East",
  "West",
  "Central",
  "North-East",
];

const ZONE_BADGE: Record<RegionalCentre["zone"], string> = {
  North: "bg-blue-50 text-blue-700 border-blue-200",
  South: "bg-emerald-50 text-emerald-700 border-emerald-200",
  East: "bg-amber-50 text-amber-800 border-amber-200",
  West: "bg-orange-50 text-orange-700 border-orange-200",
  Central: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "North-East": "bg-teal-50 text-teal-700 border-teal-200",
};

export function RegionalCentresBrowser({
  portalsHref = "/contact/official-portals",
}: {
  portalsHref?: string;
}) {
  const [centres, setCentres] = useState<RegionalCentre[]>(REGIONAL_CENTRES);
  const [zone, setZone] = useState<"All" | RegionalCentre["zone"]>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/regional-centres")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items)) {
          setCentres(
            data.items.map((r: Record<string, unknown>) => ({
              code: String(r.code || ""),
              city: String(r.city || ""),
              state: String(r.state || ""),
              zone: String(r.zone || "Central") as RegionalCentre["zone"],
              portalUrl: String(r.portal_url || ""),
              officeTitle: r.office_title ? String(r.office_title) : undefined,
              director: r.director_name ? String(r.director_name) : undefined,
              designation: r.designation ? String(r.designation) : undefined,
              address: r.address ? String(r.address) : undefined,
              tel: r.phone ? String(r.phone) : undefined,
              fax: r.fax ? String(r.fax) : undefined,
              emails: r.email
                ? String(r.email)
                    .split(",")
                    .map((e) => e.trim())
                    .filter(Boolean)
                : undefined,
              jurisdiction: r.jurisdiction ? String(r.jurisdiction) : undefined,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    return centres.filter((rc) => {
      const matchZone = zone === "All" || rc.zone === zone;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        [rc.city, rc.state, rc.zone, rc.code, rc.officeTitle, rc.director, rc.designation, rc.address, rc.tel, rc.fax, rc.jurisdiction, ...(rc.emails || [])]
          .some((value) => value?.toLowerCase().includes(q));
      return matchZone && matchQuery;
    });
  }, [centres, zone, query]);

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <MapPin className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{centres.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Active Regional &amp; Sub-Centres</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Globe className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">{new Set(centres.map((centre) => centre.zone)).size}</span>
          </div>
          <p className="text-xs font-bold mt-2">Geographic Zones Covered</p>
        </div>

        <Link
          href={portalsHref}
          className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46] hover:border-amber-400 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-[#9A5B06]">
              Websites
            </span>
            <span className="text-xl font-extrabold">{centres.filter((centre) => Boolean(centre.portalUrl)).length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Regional Subdomain Directory →</p>
        </Link>
      </div>

      {/* Zone Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl">
        <div className="flex flex-wrap gap-1.5">
          {ZONES.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                zone === z
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {z}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city, state, director, code..."
            aria-label="Filter regional centres"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
      </div>

      <p className="text-xs text-[#697586]">
        Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
        {centres.length} Regional Centres
      </p>

      {/* Rich Regional Centre Directory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((rc) => (
          <article
            key={rc.code}
            className="p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#102B46] to-[#174F7A] text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
                    <span className="text-[9px] uppercase tracking-wider text-white/80 font-semibold">
                      {rc.code.startsWith("SC") ? "SC" : "RC"}
                    </span>
                    <span className="text-xs font-extrabold leading-none text-[#E89B32]">
                      {rc.code.replace("SC-", "")}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-extrabold text-[#102B46]">
                        {rc.officeTitle || `Regional Centre - ${rc.city}`}
                      </h2>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${ZONE_BADGE[rc.zone]}`}
                      >
                        {rc.zone}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#174F7A] mt-0.5">
                      {rc.state}
                    </p>
                  </div>
                </div>

                {rc.portalUrl ? (
                  <a href={rc.portalUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${rc.city} Regional Centre website`} className="p-2 rounded-full border border-[#E2E7ED] bg-[#F6F7F9] text-[#174F7A] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] transition-colors shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : <span className="rounded-full border border-slate-200 px-2 py-1 text-[10px] text-slate-500">Portal unavailable</span>}
              </div>

              {rc.director && (
                <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg flex items-start gap-2">
                  <UserCheck className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#102B46]">{rc.director}</p>
                    {rc.designation && (
                      <p className="text-[#697586]">{rc.designation}</p>
                    )}
                  </div>
                </div>
              )}

              {rc.address && (
                <p className="text-xs text-[#4A5568] leading-relaxed flex items-start gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" />
                  <span>{rc.address}</span>
                </p>
              )}

              <div className="space-y-1.5 text-xs text-[#4A5568]">
                {rc.tel && (
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
                    <span>Tel: {rc.tel}</span>
                  </p>
                )}
                {rc.fax && (
                  <p className="flex items-center gap-2">
                    <Printer className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
                    <span>Fax: {rc.fax}</span>
                  </p>
                )}
                {rc.emails && rc.emails.length > 0 && (
                  <div className="flex items-start gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {rc.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="font-semibold text-[#174F7A] hover:underline"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {rc.jurisdiction && (
              <div className="pt-2.5 border-t border-[#F1F5F9] text-[11px] text-[#697586]">
                <strong className="text-[#102B46]">Jurisdiction:</strong>{" "}
                {rc.jurisdiction}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
