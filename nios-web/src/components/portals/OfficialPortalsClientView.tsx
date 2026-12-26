"use client";

import React, { useMemo, useState } from "react";
import {
  ExternalLink,
  FileText,
  Globe,
  MapPin,
  Search,
  Share2,
  Smartphone,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { CONTACT_SIDEBAR_LINKS } from "@/components/contact/ContactPageShell";

interface PortalRow {
  sno: number;
  url: string;
  label: string;
  name: string;
  extraUrl?: string;
  extraLabel?: string;
}

const NIOS_PORTALS: PortalRow[] = [
  { sno: 1, url: "https://www.nios.ac.in/", label: "https://www.nios.ac.in/", name: "NIOS Official Website" },
  { sno: 2, url: "https://sdmis.nios.ac.in/", label: "https://sdmis.nios.ac.in/", name: "NIOS Web portal for Online admission (Academic & OBE)" },
  { sno: 3, url: "https://voc.nios.ac.in/", label: "https://voc.nios.ac.in/", name: "NIOS Web portal for Online admission in Vocational Courses" },
  { sno: 4, url: "https://asha.nios.ac.in/", label: "https://asha.nios.ac.in/", name: "NIOS Web portal for ASHA Certification Programme" },
  { sno: 5, url: "https://eaccr.nios.ac.in/", label: "https://eaccr.nios.ac.in/", name: "NIOS Web portal for Online Accreditation of AAs/AIs/AVIs" },
  { sno: 6, url: "https://exams.nios.ac.in/", label: "https://exams.nios.ac.in/", name: "NIOS Web portal for Online registration of Exam Centres" },
  { sno: 7, url: "https://results.nios.ac.in/", label: "https://results.nios.ac.in/", name: "NIOS Web portal for Online Result of NIOS examinations" },
  { sno: 8, url: "https://ggt.nios.ac.in/", label: "https://ggt.nios.ac.in/", name: "NIOS Web portal for Gender Green Teacher" },
  { sno: 9, url: "https://aarambhika.nios.ac.in/", label: "https://aarambhika.nios.ac.in/", name: "NIOS Web portal for Aarambhika Certificate Course" },
  { sno: 10, url: "https://bridge.nios.ac.in/", label: "https://bridge.nios.ac.in/", name: "NIOS Web portal for Bridge Course (Primary Teachers)" },
];

const RC_PORTALS: PortalRow[] = [
  { sno: 1, url: "https://rcallahabad.nios.ac.in/", label: "https://rcallahabad.nios.ac.in/", name: "NIOS Regional Centre - Prayagraj" },
  { sno: 2, url: "https://rcbengaluru.nios.ac.in/", label: "https://rcbengaluru.nios.ac.in/", name: "NIOS Regional Centre - Bengaluru" },
  { sno: 3, url: "https://rcbhopal.nios.ac.in/", label: "https://rcbhopal.nios.ac.in/", name: "NIOS Regional Centre - Bhopal" },
  { sno: 4, url: "https://rcbhubaneswar.nios.ac.in/", label: "https://rcbhubaneswar.nios.ac.in/", name: "NIOS Regional Centre - Bhubaneswar" },
  { sno: 5, url: "https://rcchennai.nios.ac.in/", label: "https://rcchennai.nios.ac.in/", name: "NIOS Regional Centre - Chennai" },
  { sno: 6, url: "https://rcchandigarh.nios.ac.in/", label: "https://rcchandigarh.nios.ac.in/", name: "NIOS Regional Centre - Chandigarh" },
  { sno: 7, url: "https://rcdehradun.nios.ac.in/", label: "https://rcdehradun.nios.ac.in/", name: "NIOS Regional Centre - Dehradun" },
  { sno: 8, url: "https://rcdelhi.nios.ac.in/", label: "https://rcdelhi.nios.ac.in/", name: "NIOS Regional Centre - Delhi" },
  { sno: 9, url: "https://rcgandhinagar.nios.ac.in/", label: "https://rcgandhinagar.nios.ac.in/", name: "NIOS Regional Centre - Gandhinagar" },
  { sno: 10, url: "https://rcguwahati.nios.ac.in/", label: "https://rcguwahati.nios.ac.in/", name: "NIOS Regional Centre - Guwahati" },
  { sno: 11, url: "https://rchyderabad.nios.ac.in/", label: "https://rchyderabad.nios.ac.in/", name: "NIOS Regional Centre - Hyderabad" },
  { sno: 12, url: "https://rcjaipur.nios.ac.in/", label: "https://rcjaipur.nios.ac.in/", name: "NIOS Regional Centre - Jaipur" },
  { sno: 13, url: "https://rckolkata.nios.ac.in/", label: "https://rckolkata.nios.ac.in/", name: "NIOS Regional Centre - Kolkata" },
  { sno: 14, url: "https://rckochi.nios.ac.in/", label: "https://rckochi.nios.ac.in/", name: "NIOS Regional Centre - Kochi" },
  { sno: 15, url: "https://rcpatna.nios.ac.in/", label: "https://rcpatna.nios.ac.in/", name: "NIOS Regional Centre - Patna" },
  { sno: 16, url: "https://rcpune.nios.ac.in/", label: "https://rcpune.nios.ac.in/", name: "NIOS Regional Centre - Pune" },
  { sno: 17, url: "https://rcraipur.nios.ac.in/", label: "https://rcraipur.nios.ac.in/", name: "NIOS Regional Centre - Raipur" },
  { sno: 18, url: "https://rcranchi.nios.ac.in/", label: "https://rcranchi.nios.ac.in/", name: "NIOS Regional Centre - Ranchi" },
  { sno: 19, url: "https://rcjammu.nios.ac.in/", label: "https://rcjammu.nios.ac.in/", name: "NIOS Regional Centre - Jammu" },
];

const SOCIAL_HANDLES: PortalRow[] = [
  { sno: 1, url: "https://www.facebook.com/NIOSHQ", label: "https://www.facebook.com/NIOSHQ", name: "NIOS Official Facebook account" },
  { sno: 2, url: "https://x.com/niostwit", label: "https://x.com/niostwit", name: "NIOS Official X (Twitter) account" },
  { sno: 3, url: "https://www.youtube.com/@nationalinstituteofopensch3427", label: "https://www.youtube.com/@nationalinstituteofopensch3427", name: "NIOS Official YouTube Channel" },
  { sno: 4, url: "https://www.instagram.com/nioshq/", label: "https://www.instagram.com/nioshq/", name: "NIOS Official Instagram account" },
];

const ANDROID_APPS: PortalRow[] = [
  {
    sno: 1,
    url: "https://play.google.com/store/apps/details?id=in.ac.nios.niyaman",
    label: "https://play.google.com/store/apps/details?id=in.ac.nios.niyaman",
    name: "NIOS नियमन (Niyaman) app for e-Accreditation",
  },
  {
    sno: 2,
    url: "https://nios.ac.in/media/documents/notification/yr2025/darpan_03_01_25.zip",
    label: 'NIOS "Darpan App" (Download Android APK)',
    name: 'NIOS "Darpan App"',
  },
  {
    sno: 3,
    url: "https://nios.ac.in/media/documents/notification/yr2026/NIOS_Netra_v2_Final.zip",
    label: '"NIOS Netra" App (Download Android APK)',
    name: '"NIOS Netra" App for Exam Centre Inspection',
    extraUrl: "https://nios.ac.in/media/documents/notification/yr2026/NIOS_Netra_Manual.pdf",
    extraLabel: "App User Guide / Manual (PDF)",
  },
];

function PortalTable({
  title,
  icon,
  urlHeader,
  nameHeader,
  rows,
}: {
  title: string;
  icon: React.ReactNode;
  urlHeader: string;
  nameHeader: string;
  rows: PortalRow[];
}) {
  if (rows.length === 0) return null;

  return (
    <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-bold flex items-center gap-2">
          {icon}
          <span>{title}</span>
        </h2>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white shrink-0">
          {rows.length} Listed
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
              <th className="px-4 py-3 font-bold w-16">S.No</th>
              <th className="px-4 py-3 font-bold">{urlHeader}</th>
              <th className="px-4 py-3 font-bold">{nameHeader}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E7ED]">
            {rows.map((row) => (
              <tr key={`${row.sno}-${row.url}`} className="hover:bg-blue-50/40 transition-colors">
                <td className="px-4 py-3 font-bold text-[#64748B]">{row.sno}</td>
                <td className="px-4 py-3">
                  <a
                    href={row.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-red-700 hover:underline underline-offset-4 break-all"
                  >
                    <span>{row.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </td>
                <td className="px-4 py-3 font-medium text-[#102B46]">
                  <span>{row.name}</span>
                  {row.extraUrl && (
                    <a
                      href={row.extraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:text-red-700 underline underline-offset-2"
                    >
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      <span>{row.extraLabel}</span>
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function OfficialPortalsClientView({
  sidebarVariant = "information",
}: {
  sidebarVariant?: "information" | "contact";
} = {}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filterRows = useMemo(
    () => (list: PortalRow[]) =>
      !q
        ? list
        : list.filter(
            (r) =>
              r.name.toLowerCase().includes(q) ||
              r.url.toLowerCase().includes(q) ||
              r.label.toLowerCase().includes(q)
          ),
    [q]
  );

  return (
    <InnerPageShell
      title="List of NIOS Official Portals"
      subtitle="Verified directory of official NIOS web portals, Regional Centre websites, official social media handles, and mobile applications."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "List of NIOS Official Portals" },
      ]}
      {...(sidebarVariant === "contact"
        ? { sidebarTitle: "Contact Us", sidebarLinks: CONTACT_SIDEBAR_LINKS }
        : { customSidebar: <InformationAboutSidebar /> })}
    >
      {/* Search Bar */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3.5 top-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search official portals, regional centres, social handles, or apps..."
            aria-label="Search official NIOS portals"
            className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
        <span className="text-xs font-semibold text-[#64748B] shrink-0">
          Verified Official <strong className="text-[#102B46]">*.nios.ac.in</strong> Directory
        </span>
      </div>

      {/* 4 Official Tables */}
      <PortalTable
        title="NIOS Portals and Related URLs"
        icon={<Globe className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />}
        urlHeader="Portal URL"
        nameHeader="Portal Name"
        rows={filterRows(NIOS_PORTALS)}
      />

      <PortalTable
        title="NIOS Regional Centres Websites"
        icon={<MapPin className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />}
        urlHeader="Portal URL"
        nameHeader="Portal Name"
        rows={filterRows(RC_PORTALS)}
      />

      <PortalTable
        title="NIOS Social Media Handles"
        icon={<Share2 className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />}
        urlHeader="Social Media URL"
        nameHeader="App Name & Details"
        rows={filterRows(SOCIAL_HANDLES)}
      />

      <PortalTable
        title="NIOS Android Applications at Google Play Store"
        icon={<Smartphone className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />}
        urlHeader="App URL"
        nameHeader="App Name & Details"
        rows={filterRows(ANDROID_APPS)}
      />
    </InnerPageShell>
  );
}
