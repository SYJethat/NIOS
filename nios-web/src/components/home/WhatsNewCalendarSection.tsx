"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MotionReveal, MotionTextReveal } from "@/components/ui/MotionPrimitives";

interface WhatsNewItem {
  id: string;
  date: string;
  title: string;
  image: string;
  href: string;
  external?: boolean;
}

const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  {
    id: "wn-1",
    date: "27 November 2026",
    title:
      "NIOS launches AI-Driven Learning Management System (LMS) & interactive digital content initiative for Secondary and Senior Secondary learners.",
    image: "/images/gallery/gallery-1.jpg",
    href: "/notifications",
  },
  {
    id: "wn-2",
    date: "6 November 2026",
    title:
      "AICTE issues formal circular reaffirming nationwide recognition of NIOS qualifications for admission into AICTE-approved technical institutions.",
    image: "/images/gallery/gallery-2.jpg",
    href: "https://www.nios.ac.in/media/documents/notification/yr2025/Misc/AICTE_NIOS.pdf",
    external: true,
  },
  {
    id: "wn-3",
    date: "18 October 2026",
    title:
      "Pan-India Vocational Skill Demonstration & Accreditation workshop held at NIOS Headquarters, NOIDA for AVI coordinators.",
    image: "/images/gallery/gallery-3.jpg",
    href: "/vocational",
  },
  {
    id: "wn-4",
    date: "4 October 2026",
    title:
      "Regional Directors & Study Centre Coordinators Annual Meet concludes with roadmap for Stream I–IV learner support expansion.",
    image: "/images/gallery/gallery-5.jpg",
    href: "/regional-centres",
  },
  {
    id: "wn-5",
    date: "22 September 2026",
    title:
      "NIOS Media Unit expands PM e-VIDYA & Indian Sign Language (ISL) video modules for inclusive open schooling.",
    image: "/images/gallery/gallery-6.jpg",
    href: "/gallery",
  },
  {
    id: "wn-6",
    date: "10 September 2026",
    title:
      "On-Demand Examination (ODE) & Public Exam hall ticket and date sheet portal updated for upcoming assessment cycle.",
    image: "/images/gallery/gallery-4.jpg",
    href: "/examination",
  },
];

type HolidayType = "gazetted" | "restricted";

interface HolidayEntry {
  type: HolidayType;
  label: string;
}

// Fixed national holidays recurring every year (month 0-indexed: "M-D")
const RECURRING_HOLIDAYS: Record<string, HolidayEntry> = {
  "0-1": { type: "restricted", label: "New Year's Day (RH)" },
  "0-26": { type: "gazetted", label: "Republic Day" },
  "3-14": { type: "restricted", label: "Dr. B.R. Ambedkar Jayanti (RH)" },
  "7-15": { type: "gazetted", label: "Independence Day" },
  "9-2": { type: "gazetted", label: "Mahatma Gandhi Jayanti" },
  "11-24": { type: "restricted", label: "Christmas Eve (RH)" },
  "11-25": { type: "gazetted", label: "Christmas Day" },
};

// Key format: "YYYY-M-D" (month 0-indexed) — Govt. of India / NIOS Holidays 2025–2027
const HOLIDAYS_BY_DATE: Record<string, HolidayEntry> = {
  // 2025
  "2025-0-6": { type: "restricted", label: "Guru Gobind Singh Jayanti (RH)" },
  "2025-0-14": { type: "restricted", label: "Makar Sankranti / Pongal (RH)" },
  "2025-1-2": { type: "restricted", label: "Basant Panchami (RH)" },
  "2025-1-26": { type: "gazetted", label: "Maha Shivaratri" },
  "2025-2-14": { type: "gazetted", label: "Holi" },
  "2025-2-31": { type: "gazetted", label: "Id-ul-Fitr" },
  "2025-3-6": { type: "restricted", label: "Ram Navami (RH)" },
  "2025-3-10": { type: "gazetted", label: "Mahavir Jayanti" },
  "2025-3-18": { type: "gazetted", label: "Good Friday" },
  "2025-4-12": { type: "gazetted", label: "Buddha Purnima" },
  "2025-5-7": { type: "gazetted", label: "Id-ul-Zuha (Bakrid)" },
  "2025-6-6": { type: "gazetted", label: "Muharram" },
  "2025-7-9": { type: "restricted", label: "Raksha Bandhan (RH)" },
  "2025-7-16": { type: "gazetted", label: "Janmashtami" },
  "2025-8-5": { type: "gazetted", label: "Milad-un-Nabi" },
  "2025-9-2": { type: "gazetted", label: "Mahatma Gandhi Jayanti / Dussehra" },
  "2025-9-20": { type: "gazetted", label: "Diwali (Deepavali)" },
  "2025-9-22": { type: "restricted", label: "Govardhan Puja (RH)" },
  "2025-10-5": { type: "gazetted", label: "Guru Nanak Jayanti" },
  "2025-10-24": { type: "restricted", label: "Guru Tegh Bahadur's Martyrdom Day (RH)" },

  // 2026
  "2026-0-3": { type: "restricted", label: "Hazrat Ali's Birthday (RH)" },
  "2026-0-14": { type: "restricted", label: "Makar Sankranti / Pongal (RH)" },
  "2026-0-23": { type: "restricted", label: "Basant Panchami (RH)" },
  "2026-1-15": { type: "restricted", label: "Maha Shivaratri (RH)" },
  "2026-2-4": { type: "gazetted", label: "Holi" },
  "2026-2-21": { type: "gazetted", label: "Id-ul-Fitr" },
  "2026-2-26": { type: "gazetted", label: "Ram Navami" },
  "2026-2-31": { type: "gazetted", label: "Mahavir Jayanti" },
  "2026-3-3": { type: "gazetted", label: "Good Friday" },
  "2026-4-1": { type: "gazetted", label: "Buddha Purnima" },
  "2026-4-27": { type: "gazetted", label: "Id-ul-Zuha (Bakrid)" },
  "2026-5-26": { type: "gazetted", label: "Muharram" },
  "2026-7-26": { type: "gazetted", label: "Milad-un-Nabi" },
  "2026-7-28": { type: "restricted", label: "Raksha Bandhan (RH)" },
  "2026-8-4": { type: "gazetted", label: "Janmashtami" },
  "2026-9-20": { type: "gazetted", label: "Dussehra (Vijaya Dashami)" },
  "2026-10-8": { type: "gazetted", label: "Diwali (Deepavali)" },
  "2026-10-24": { type: "gazetted", label: "Guru Nanak Jayanti" },
  "2026-11-23": { type: "restricted", label: "Hazrat Ali's Birthday / Year-End (RH)" },

  // 2027
  "2027-0-14": { type: "restricted", label: "Makar Sankranti / Pongal (RH)" },
  "2027-2-6": { type: "gazetted", label: "Maha Shivaratri" },
  "2027-2-10": { type: "gazetted", label: "Id-ul-Fitr" },
  "2027-2-22": { type: "gazetted", label: "Holi" },
  "2027-2-26": { type: "gazetted", label: "Good Friday" },
  "2027-3-15": { type: "gazetted", label: "Ram Navami" },
  "2027-3-19": { type: "gazetted", label: "Mahavir Jayanti" },
  "2027-4-17": { type: "gazetted", label: "Id-ul-Zuha (Bakrid)" },
  "2027-4-20": { type: "gazetted", label: "Buddha Purnima" },
  "2027-5-16": { type: "gazetted", label: "Muharram" },
  "2027-7-15": { type: "gazetted", label: "Independence Day" },
  "2027-7-16": { type: "gazetted", label: "Milad-un-Nabi" },
  "2027-7-24": { type: "gazetted", label: "Janmashtami" },
  "2027-9-9": { type: "gazetted", label: "Dussehra" },
  "2027-9-29": { type: "gazetted", label: "Diwali (Deepavali)" },
  "2027-10-14": { type: "gazetted", label: "Guru Nanak Jayanti" },
};

function getHoliday(year: number, month: number, day: number): HolidayEntry | undefined {
  return HOLIDAYS_BY_DATE[`${year}-${month}-${day}`] || RECURRING_HOLIDAYS[`${month}-${day}`];
}

const YEAR_OPTIONS = [2024, 2025, 2026, 2027, 2028];

const MONTH_NAMES = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function WhatsNewCalendarSection() {
  const [pageIdx, setPageIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [newsItems, setNewsItems] = useState(WHATS_NEW_ITEMS);
  const totalPages = Math.max(1, Math.ceil(newsItems.length / 2));

  useEffect(() => {
    fetch("/api/whats-new?active=1")
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length) {
          setNewsItems(data.items.map((item: { id: string; title: string; date_label: string; image_url: string; href: string; external: number }) => ({
            id: item.id, title: item.title, date: item.date_label, image: item.image_url || "/images/gallery/gallery-1.jpg", href: `/whats-new/${encodeURIComponent(item.id)}`, external: false,
          })));
        } else if (Array.isArray(data.items)) setNewsItems([]);
      })
      .catch(() => undefined);
  }, []);

  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const visibleItems = newsItems.slice(pageIdx * 2, pageIdx * 2 + 2);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideDir(1);
      setPageIdx((prev) => (prev + 1) % totalPages);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, totalPages]);

  const stepNews = (dir: -1 | 1) => {
    setSlideDir(dir);
    setPageIdx((prev) => (prev + dir + totalPages) % totalPages);
  };

  const stepMonth = (dir: -1 | 1) => {
    setSelectedDay(null);
    setViewMonth((prevMonth) => {
      const next = prevMonth + dir;
      if (next < 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      if (next > 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return next;
    });
  };

  const monthHolidays = useMemo(() => {
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const list: Array<{ day: number; entry: HolidayEntry }> = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const entry = getHoliday(viewYear, viewMonth, d);
      if (entry) {
        list.push({ day: d, entry });
      }
    }
    return list;
  }, [viewYear, viewMonth]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; dayOfWeek: number }> = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, dayOfWeek: i % 7 });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, dayOfWeek: (firstDay + d - 1) % 7 });
    }
    const trailing = (7 - (cells.length % 7)) % 7;
    for (let i = 0; i < trailing; i++) {
      cells.push({ day: null, dayOfWeek: (cells.length) % 7 });
    }
    return cells;
  }, [viewYear, viewMonth]);

  return (
    <section
      className="py-12 md:py-16 bg-white border-b border-[#E8EDF4]"
      aria-labelledby="whats-new-calendar-heading"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: What's New */}
          <MotionReveal className="flex flex-col">
            <MotionTextReveal>
              <h2
                id="whats-new-calendar-heading"
                className="text-xl sm:text-2xl font-bold text-[#102B46] mb-4"
              >
                What&apos;s New
              </h2>
            </MotionTextReveal>

            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="flex-1 bg-[#F2F4FB] rounded-2xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden"
            >
              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.div
                  key={pageIdx}
                  custom={slideDir}
                  initial={{ opacity: 0, x: slideDir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir * -28 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="grid grid-cols-2 gap-3 sm:gap-5"
                >
                  {visibleItems.map((item) => {
                    const cardContent = (
                      <>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0]">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 46vw, 280px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5 flex-1">
                          <span className="text-[10px] sm:text-xs text-[#64748B] font-medium">
                            {item.date}
                          </span>
                          <p className="text-[11px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#1E3A8A] font-medium line-clamp-4 group-hover:text-[#0F172A] transition-colors">
                            {item.title}
                          </p>
                        </div>
                      </>
                    );

                    return item.external ? (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(16,43,70,0.06)] border border-[#E6EAF5] hover:shadow-md transition-all flex flex-col"
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(16,43,70,0.06)] border border-[#E6EAF5] hover:shadow-md transition-all flex flex-col"
                      >
                        {cardContent}
                      </Link>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Pagination Arrows */}
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => stepNews(-1)}
                  aria-label="Previous What's New items"
                  className="w-8 h-8 rounded-full bg-white border border-[#CBD5E1] text-[#334155] flex items-center justify-center hover:border-[#102B46] hover:text-[#102B46] transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepNews(1)}
                  aria-label="Next What's New items"
                  className="w-8 h-8 rounded-full bg-white border border-[#CBD5E1] text-[#334155] flex items-center justify-center hover:border-[#102B46] hover:text-[#102B46] transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Calendar */}
          <MotionReveal delay={0.12} className="flex flex-col">
            <MotionTextReveal delay={0.12}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#102B46] mb-4">
                Calendar
              </h2>
            </MotionTextReveal>

            <div className="flex-1 bg-[#F2F4FB] rounded-2xl p-4 sm:p-5 flex flex-col justify-center">
              <div className="bg-white rounded-xl shadow-[0_4px_18px_rgba(16,43,70,0.06)] border border-[#E6EAF5] overflow-hidden">
                {/* Month & Year Selector Header */}
                <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <button
                    type="button"
                    onClick={() => stepMonth(-1)}
                    aria-label="Previous month"
                    className="bg-[#E3EEFA] hover:bg-[#D2E3F7] text-[#1E3A8A] px-3 py-2.5 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 px-2">
                    <select
                      aria-label="Select month"
                      value={viewMonth}
                      onChange={(e) => {
                        setSelectedDay(null);
                        setViewMonth(Number(e.target.value));
                      }}
                      className="text-xs sm:text-sm font-bold text-[#0F172A] bg-transparent cursor-pointer focus:outline-none"
                    >
                      {MONTH_NAMES.map((m, idx) => (
                        <option key={m} value={idx}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Select year"
                      value={viewYear}
                      onChange={(e) => {
                        setSelectedDay(null);
                        setViewYear(Number(e.target.value));
                      }}
                      className="text-xs sm:text-sm font-bold text-[#174F7A] bg-transparent cursor-pointer focus:outline-none"
                    >
                      {YEAR_OPTIONS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        setViewYear(today.getFullYear());
                        setViewMonth(today.getMonth());
                        setSelectedDay(today.getDate());
                      }}
                      className="ml-1 px-2 py-0.5 rounded bg-white border border-[#CBD5E1] text-[10px] font-bold text-[#174F7A] hover:bg-[#102B46] hover:text-white transition-colors cursor-pointer"
                    >
                      Today
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => stepMonth(1)}
                    aria-label="Next month"
                    className="bg-[#E3EEFA] hover:bg-[#D2E3F7] text-[#1E3A8A] px-3 py-2.5 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Weekday Header */}
                <div className="grid grid-cols-7 text-center border-b border-[#F1F5F9]">
                  {WEEKDAYS.map((day) => (
                    <div
                      key={day}
                      className="py-2 text-[11px] font-bold tracking-wider text-[#0F172A]"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Dates Grid */}
                <div className="grid grid-cols-7 text-center text-xs sm:text-[13px]">
                  {calendarCells.map((cell, idx) => {
                    if (cell.day === null) {
                      return <div key={`empty-${idx}`} className="h-9" />;
                    }

                    const holidayKey = `${viewYear}-${viewMonth}-${cell.day}`;
                    const holiday = getHoliday(viewYear, viewMonth, cell.day);
                    const isToday =
                      viewYear === today.getFullYear() &&
                      viewMonth === today.getMonth() &&
                      cell.day === today.getDate();
                    const isWeekend =
                      cell.dayOfWeek === 0 || cell.dayOfWeek === 6;
                    const isSelected = selectedDay === cell.day;

                    let cellClass = "text-[#1E293B] font-medium hover:bg-[#F1F5F9]";
                    if (holiday?.type === "gazetted") {
                      cellClass = "bg-[#C8102E] text-white font-semibold";
                    } else if (holiday?.type === "restricted") {
                      cellClass = "bg-[#15803D] text-white font-semibold";
                    } else if (isToday) {
                      cellClass = "bg-[#E6F0FC] text-[#0F172A] font-extrabold ring-1 ring-inset ring-[#174F7A]";
                    } else if (isWeekend) {
                      cellClass = "text-[#1D4ED8] font-medium hover:bg-[#F1F5F9]";
                    }

                    return (
                      <button
                        type="button"
                        key={holidayKey}
                        onClick={() => setSelectedDay(cell.day)}
                        title={
                          holiday
                            ? holiday.label
                            : isToday
                              ? "Today"
                              : isWeekend
                                ? "Weekly Holiday"
                                : undefined
                        }
                        className={`h-9 flex items-center justify-center transition-colors cursor-pointer ${cellClass} ${
                          isSelected ? "ring-2 ring-inset ring-[#E89B32]" : ""
                        }`}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>

                {/* Monthly Holidays List */}
                <div className="px-3.5 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0] space-y-1.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                    Holidays in {MONTH_NAMES[viewMonth]} {viewYear}
                  </p>
                  {monthHolidays.length === 0 ? (
                    <p className="text-[11px] text-[#64748B]">
                      No Gazetted or Restricted Holidays listed this month.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {monthHolidays.map(({ day, entry }) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-opacity cursor-pointer ${
                            entry.type === "gazetted"
                              ? "bg-rose-50 text-[#C8102E] border-rose-200"
                              : "bg-emerald-50 text-[#15803D] border-emerald-200"
                          }`}
                        >
                          <span>{day} {MONTH_NAMES[viewMonth].slice(0, 3)}:</span>
                          <span>{entry.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Holiday Legend */}
                <div className="px-4 py-2.5 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#1E293B]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-[2px] bg-[#C8102E] inline-block shrink-0" />
                    <span>Gazetted Holiday</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-[2px] bg-[#15803D] inline-block shrink-0" />
                    <span>Restricted Holiday</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-[2px] bg-[#1D4ED8] inline-block shrink-0" />
                    <span>Weekly Holiday</span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
