"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookA,
  Calendar,
  ChevronRight,
  ExternalLink,
  Globe,
  Info,
  Link2,
  Mail,
  Megaphone,
  Music,
  PhoneCall,
} from "lucide-react";
import type { NotificationCategory, NotificationItem } from "@/data/notifications";
import { MotionReveal, MotionTextReveal } from "@/components/ui/MotionPrimitives";

const ANNOUNCEMENT_FILTERS: Array<"All" | NotificationCategory> = [
  "All",
  "Notification",
  "Circular",
  "Tender",
  "Recruitment",
];

const INFORMATION_ABOUT_LINKS = [
  { label: "Admission", href: "https://sdmis.nios.ac.in/", external: true },
  { label: "Admission Procedure & Related Information", href: "/admission/procedure-videos" },
  { label: "On Demand Examination", href: "/on-demand-examination" },
  { label: "e-Services", href: "/e-services" },
  { label: "Accreditation / E-Accreditation", href: "https://eaccr.nios.ac.in/", external: true },
  { label: "Mukta Vidya Vani / Radio Vahini", href: "https://www.youtube.com/c/NIOSMuktaVidyaVaniRadioVahini", external: true },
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

const IMPORTANT_LINKS_GRID = [
  { label: "Meeting & Events", href: "/meeting-events", external: false },
  { label: "F.A.Q", href: "/faqs", external: false },
  { label: "R.T.I.", href: "/rti", external: false },
  { label: "Conferences & Workshop", href: "/info/conferences-workshop", external: false },
  { label: "Download Section", href: "/info/download-section", external: false },
  { label: "Statistical Report", href: "/info/statistical-report", external: false },
  { label: "Court Decisions", href: "/info/court-decisions", external: false },
  { label: "SWAYAM", href: "https://swayam.gov.in/", external: true },
  { label: "List of AI, AVI & OBE (Study Centres)", href: "/study-centres", external: false },
  { label: "Cancellation & Refund Policy", href: "/info/cancellation-refund-policy", external: false },
  { label: "NIOS Alumni", href: "https://www.nios.ac.in/alumini.aspx", external: true },
  { label: "Articles / Papers / Research Projects", href: "/info/articles-papers", external: false },
  { label: "Audio Gallery", href: "/media/audio-gallery", external: false },
  { label: "Provisions for Learners with Disability", href: "/study-materials/course-material-for-divyang-students", external: false },
  { label: "Proud Learners of NIOS", href: "/success-stories", external: false },
  { label: "CPGRAM", href: "https://pgportal.gov.in/", external: true },
];

const FEATURE_TOOLS = [
  {
    label: "Virtual Open School",
    href: "https://virtual.nios.ac.in/",
    borderTop: "border-t-[#1D4ED8]",
    circleBg: "bg-[#1D4ED8]",
    icon: Globe,
  },
  {
    label: "E-mail Accounts of NIOS Officials",
    href: "http://webmail.nios.ac.in/cdacmail/",
    borderTop: "border-t-emerald-600",
    circleBg: "bg-emerald-600",
    icon: Mail,
  },
  {
    label: "NIOS Song",
    href: "https://www.nios.ac.in/",
    borderTop: "border-t-rose-600",
    circleBg: "bg-rose-600",
    icon: Music,
  },
  {
    label: "Shabd (शब्द) by CSTT",
    href: "https://shabd.education.gov.in/",
    borderTop: "border-t-[#D95B26]",
    circleBg: "bg-[#D95B26]",
    icon: BookA,
  },
];

export function AnnouncementSection({ notifications }: { notifications?: NotificationItem[] }) {
  const [filter, setFilter] = useState<"All" | NotificationCategory>("All");
  const [liveItems, setLiveItems] = useState<NotificationItem[]>(notifications ?? []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/api/notifications?limit=40").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/tenders?limit=20").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/vacancies?archive=0").then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([notifRes, tenderRes, vacRes]) => {
      if (cancelled) return;
      const merged: NotificationItem[] = [];
      const seen = new Set<string>();

      const pushItem = (item: NotificationItem) => {
        const key = `${item.category}:${item.title}`;
        if (seen.has(key)) return;
        seen.add(key);
        merged.push(item);
      };

      if (Array.isArray(notifRes?.items)) {
        for (const n of notifRes.items) {
          pushItem({
            id: String(n.id),
            title: String(n.title),
            category: (n.category as NotificationCategory) || "Notification",
            date: String(n.published_date || n.year || ""),
            year: String(n.year || "2026"),
            department: String(n.department || ""),
            href: String(n.href || "/notifications"),
            isNew: Boolean(n.is_new),
          });
        }
      }

      if (Array.isArray(tenderRes?.items)) {
        for (const t of tenderRes.items) {
          pushItem({
            id: `tnd-${t.id}`,
            title: String(t.title),
            category: "Tender",
            date: String(t.published_date || t.year || ""),
            year: String(t.year || "2026"),
            department: String(t.department || "Tenders"),
            href: String(t.href || "/tenders"),
            isNew: Boolean(t.is_new),
          });
        }
      }

      if (Array.isArray(vacRes?.items)) {
        for (const v of vacRes.items.slice(0, 20)) {
          pushItem({
            id: `vac-${v.id}`,
            title: String(v.title),
            category: "Recruitment",
            date: String(v.year || "2026"),
            year: String(v.year || "2026"),
            department: String(v.category || "Recruitment"),
            href: String(v.href || "/recruitment"),
            isNew: Boolean(v.is_new),
          });
        }
      }

      if (merged.length > 0) {
        setLiveItems(merged);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? liveItems
        : liveItems.filter((n) => n.category === filter),
    [filter, liveItems]
  );

  return (
    <section
      aria-labelledby="announcements-section-heading"
      className="py-8 md:py-10 bg-gradient-to-b from-amber-50/70 via-white to-[#F8FAFC] border-y border-amber-200/70"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT SIDE (4 cols): Announcements */}
          <MotionReveal className="lg:col-span-5 flex flex-col">
            <MotionTextReveal className="lg:min-h-[82px] flex flex-col justify-end gap-2 mb-3.5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B45309] flex items-center gap-1.5">
                    <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Official Updates &amp; Circulars</span>
                  </p>
                  <h2
                    id="announcements-section-heading"
                    className="text-xl sm:text-2xl font-extrabold text-[#102B46] mt-0.5"
                  >
                    Announcements
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href="/notifications"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E89B32] hover:bg-[#D97706] text-[#102B46] text-[11px] font-extrabold transition-colors shadow-xs"
                  >
                    <span>All</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/recruitment"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#102B46] hover:bg-[#174F7A] text-white text-[11px] font-extrabold transition-colors shadow-xs"
                  >
                    <span>Vacancies</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className="flex flex-wrap gap-1"
                role="tablist"
                aria-label="Filter announcements"
              >
                {ANNOUNCEMENT_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={filter === cat}
                    onClick={() => setFilter(cat)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors border cursor-pointer ${filter === cat
                      ? "bg-[#102B46] text-white border-[#102B46]"
                      : "bg-white text-[#102B46] border-amber-200 hover:border-[#174F7A]"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </MotionTextReveal>

            {/* Announcements Vertical Marquee List */}
            <div className="flex-1 bg-white border border-amber-200/80 rounded-xl overflow-hidden shadow-xs">
              <div className="relative h-[380px] sm:h-[440px] lg:h-[520px] overflow-y-auto no-scrollbar">
                <ul
                  key={filter}
                  className={`divide-y divide-amber-200/60 ${filtered.length > 3 ? "animate-nios-vertical-marquee" : ""
                    }`}
                >
                  {(filtered.length > 3 ? [...filtered, ...filtered] : filtered).map(
                    (n, idx) => (
                      <li key={`${n.id}-${idx}`}>
                        <a
                          href={n.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={n.title}
                          className="group flex flex-nowrap items-center justify-between gap-2 px-3.5 py-2 hover:bg-amber-50/70 transition-colors"
                        >
                          <div className="flex flex-nowrap items-center gap-2 min-w-0 flex-1">
                            <span className="text-[9.5px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-[#174F7A] shrink-0">
                              {n.category}
                            </span>
                            <span className="text-[11px] sm:text-xs font-semibold text-blue-700 group-hover:text-red-700 group-hover:underline underline-offset-4 truncate">
                              {n.title}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            {n.isNew && (
                              <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase shrink-0">
                                New
                              </span>
                            )}
                            {/* {n.date && (
                              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] whitespace-nowrap">
                                <Calendar
                                  className="w-3.5 h-3.5 text-[#E89B32]"
                                  aria-hidden="true"
                                />
                                <span>{n.date}</span>
                              </span>
                            )} */}
                            <ExternalLink
                              className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#174F7A] transition-colors shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </MotionReveal>

          {/* CENTER (5 cols): Important Links (Institutional Services & Learner Directory) */}
          <MotionReveal delay={0.08} className="lg:col-span-4 flex flex-col">
            <MotionTextReveal delay={0.08} className="lg:min-h-[82px] flex items-end justify-between gap-3 mb-3.5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#174F7A] flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Institutional Services &amp; Directory</span>
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#102B46] mt-0.5">
                  Important Links
                </h2>
              </div>

              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#174F7A] border border-blue-200 shrink-0">
                16 Resources
              </span>
            </MotionTextReveal>

            <div className="flex-1 bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
              <div className="lg:h-[520px] lg:overflow-y-auto flex flex-col justify-between">
                <div className="p-3.5 grid grid-cols-2 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                  {IMPORTANT_LINKS_GRID.map((l) =>
                    l.external ? (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-semibold text-[#102B46] hover:bg-blue-50 hover:text-[#174F7A] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#E89B32] shrink-0" />
                        <span className="truncate">{l.label}</span>
                      </a>
                    ) : (
                      <Link
                        key={l.label}
                        href={l.href}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-semibold text-[#102B46] hover:bg-blue-50 hover:text-[#174F7A] transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#E89B32] shrink-0" />
                        <span className="truncate">{l.label}</span>
                      </Link>
                    )
                  )}
                </div>

                {/* 4 Colorful Feature Tools Bar */}
                <div className="bg-[#F8FAFC] border-t border-[#E2E7ED] p-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {FEATURE_TOOLS.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <a
                        key={tool.label}
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex flex-col items-center text-center gap-1.5 p-2.5 bg-white border border-[#E2E7ED] border-t-4 ${tool.borderTop} rounded-lg hover:shadow-sm transition-all`}
                      >
                        <div
                          className={`h-6 w-6 rounded-full ${tool.circleBg} text-white flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="text-[10px] font-bold text-[#102B46] leading-snug">
                          {tool.label}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* Women Helpline & Basic Literacy Highlights */}
                <div className="p-3 border-t border-[#E2E7ED] grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
                      <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase text-rose-700">Women Helpline</p>
                      <a href="tel:7827170170" className="text-[13px] font-extrabold text-rose-900">
                        7827-170-170
                      </a>
                    </div>
                  </div>
                  <a
                    href="https://www.nios.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg hover:border-amber-400 flex items-center justify-center text-center text-[11.5px] font-extrabold text-amber-900 leading-snug transition-colors"
                  >
                    NIOS-NLMA Basic Literacy Assessment
                  </a>
                  <a
                    href="https://www.nios.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg hover:border-emerald-400 flex items-center justify-center text-center text-[11.5px] font-extrabold text-emerald-900 leading-snug transition-colors"
                  >
                    Non Saakshar District
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* RIGHT SIDE (3 cols): Information About */}
          <MotionReveal delay={0.12} className="lg:col-span-3 flex flex-col">
            <MotionTextReveal delay={0.12} className="lg:min-h-[82px] flex items-end justify-between gap-3 mb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#174F7A] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quick Directory</span>
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#102B46] mt-0.5">
                  Information About
                </h2>
              </div>

              <Link
                href="/sitemap"
                className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#102B46] hover:bg-[#174F7A] text-white text-[11px] font-extrabold transition-colors shadow-xs shrink-0"
              >
                <span>All</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </MotionTextReveal>

            <div className="flex-1 bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs">
              <div className="lg:h-[520px] lg:overflow-y-auto divide-y divide-[#F1F5F9] flex flex-col justify-between">
                {INFORMATION_ABOUT_LINKS.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 px-3.5 py-2 hover:bg-[#F8FAFC] transition-colors text-xs"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <ChevronRight className="w-3.5 h-3.5 text-[#E89B32] shrink-0" />
                        <span className="font-semibold text-[#102B46] group-hover:text-[#174F7A] truncate">
                          {item.label}
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#174F7A] shrink-0" />
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="group flex items-center justify-between gap-2 px-3.5 py-2 hover:bg-[#F8FAFC] transition-colors text-xs"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <ChevronRight className="w-3.5 h-3.5 text-[#E89B32] shrink-0" />
                        <span className="font-semibold text-[#102B46] group-hover:text-[#174F7A] truncate">
                          {item.label}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {item.isNew && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase">
                            New
                          </span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#174F7A] group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  )
                )}
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
