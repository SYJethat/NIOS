"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Building2,
  CalendarDays,
  ChevronRight,
  ExternalLink,
  Globe,
  GraduationCap,
  Laptop,
  Mail,
} from "lucide-react";

interface InfoSidebarItem {
  label: string;
  href: string;
  external?: boolean;
  isNew?: boolean;
}

const INFORMATION_ABOUT_ITEMS: InfoSidebarItem[] = [
  { label: "Admission", href: "https://sdmis.nios.ac.in/", external: true },
  {
    label: "Admission Procedure & Related Information",
    href: "/admission/procedure-videos",
  },
  { label: "On Demand Examination", href: "/on-demand-examination" },
  { label: "e-Services", href: "/e-services" },
  {
    label: "Accreditation / E-Accreditation",
    href: "https://eaccr.nios.ac.in/",
    external: true,
  },
  {
    label: "Mukta Vidya Vani / Radio Vahini",
    href: "https://www.youtube.com/c/NIOSMuktaVidyaVaniRadioVahini",
    external: true,
  },
  { label: "Felicitations / Awards", href: "/felicitations-awards" },
  { label: "Notice Board / Office Order", href: "/notifications" },
  { label: "Circulars & Directives", href: "/circulars" },
  { label: "Tender Notice", href: "/tenders" },
  { label: "Vacancy", href: "/recruitment", isNew: true },
  { label: "Fake Website Advisory", href: "/fake-website" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "NIOS Official Web Portals", href: "/official-portals" },
  { label: "Library", href: "https://niosopac.libsys10.in/", external: true },
];

const QUICK_RESOURCE_TILES = [
  {
    label: "NIOS OPEN EDUCATIONAL RESOURCES",
    href: "http://oer.nios.ac.in/",
    icon: Globe,
    bg: "bg-sky-600",
  },
  {
    label: "STUDENT INFORMATION SECTION",
    href: "/student-information",
    icon: GraduationCap,
    bg: "bg-emerald-600",
    external: false,
  },
  {
    label: "ONLINE COURSE MATERIAL",
    href: "/study-materials",
    icon: Laptop,
    bg: "bg-amber-600",
    external: false,
  },
  {
    label: "STUDY CENTRE (AI/AVI/OBE) CORNER",
    href: "/study-centres",
    icon: Building2,
    bg: "bg-indigo-600",
    external: false,
  },
  {
    label: "E-MAIL ACCOUNTS OF NIOS OFFICIAL",
    href: "http://webmail.nios.ac.in/cdacmail/",
    icon: Mail,
    bg: "bg-teal-600",
  },
];

export function InformationAboutSidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4">
      {/* 1. Information About Menu */}
      <aside
        aria-label="Information About navigation"
        className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs"
      >
        <div className="px-4 py-3 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
          <h2 className="text-xs font-extrabold uppercase tracking-wider">
            Information About
          </h2>
        </div>

        <ul className="divide-y divide-[#E2E7ED]">
          {INFORMATION_ABOUT_ITEMS.map((item) => {
            const active = !item.external && pathname === item.href;
            const rowClass = `flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs transition-colors ${
              active
                ? "bg-[#102B46]/5 font-bold text-[#102B46] border-l-4 border-[#E89B32]"
                : "font-medium text-[#252E38] hover:bg-[#F6F7F9] hover:text-[#174F7A]"
            }`;

            return (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClass}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate">{item.label}</span>
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase shrink-0">
                          New
                        </span>
                      )}
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#697586] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link href={item.href} className={rowClass}>
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate">{item.label}</span>
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase shrink-0">
                          New
                        </span>
                      )}
                    </span>
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#697586] shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </aside>

      {/* 2. Meeting and Events Highlight Banner */}
      <Link
        href="/meeting-events"
        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#D95326] to-[#E86F2C] text-white font-bold text-xs shadow-xs hover:brightness-105 transition-all"
      >
        <span className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Meeting and Events</span>
        </span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </Link>

      {/* 3. 5 Quick Resource Tile Cards */}
      <div className="space-y-2.5">
        {QUICK_RESOURCE_TILES.map((tile) => {
          const Icon = tile.icon;
          const tileClass =
            "group flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F6F8] border border-[#E2E7ED] hover:bg-white hover:border-[#174F7A] hover:shadow-xs transition-all";
          const tileInner = (
            <>
              <span
                className={`h-11 w-14 rounded-lg ${tile.bg} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-extrabold text-[#252E38] group-hover:text-[#102B46] leading-snug">
                {tile.label}
              </span>
            </>
          );

          return tile.external === false ? (
            <Link key={tile.label} href={tile.href} className={tileClass}>
              {tileInner}
            </Link>
          ) : (
            <a
              key={tile.label}
              href={tile.href}
              target="_blank"
              rel="noopener noreferrer"
              className={tileClass}
            >
              {tileInner}
            </a>
          );
        })}
      </div>
    </div>
  );
}
