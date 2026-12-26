"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bell, Pause, Play } from "lucide-react";
import { NOTIFICATIONS } from "@/data/notifications";

type TickerItem = { id: string; title: string; category: string; href: string; isNew?: boolean };

export function AnnouncementTicker() {
  const [items, setItems] = useState<TickerItem[]>(NOTIFICATIONS.slice(0, 10));
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      fetch("/api/notifications?limit=50&archived=0&latest=1"),
      fetch("/api/tenders?status=Active&limit=50"),
      fetch("/api/vacancies?archive=0"),
    ])
      .then(async (responses) => Promise.all(responses.map((response) => response.ok ? response.json() : null)))
      .then(([notifications, tenders, vacancies]) => {
        if (!mounted || (!notifications && !tenders && !vacancies)) return;
        type ApiItem = { id: string; title: string; category?: string; href?: string; is_new?: number | boolean; created_at?: string; published_date?: string; year?: string };
        const entries: Array<TickerItem & { timestamp: number; source: string }> = [];
        const append = (rows: ApiItem[] | undefined, type: string, fallbackHref: string) => {
          for (const item of rows || []) {
            entries.push({
              id: `${type}-${item.id}`,
              title: item.title,
              category: type === "notification" ? item.category || "Notification" : type,
              href: item.href || fallbackHref,
              isNew: Boolean(item.is_new),
              timestamp: Date.parse(item.created_at || item.published_date || item.year || "") || 0,
              source: type,
            });
          }
        };
        append(notifications?.items, "notification", "/notifications");
        append(tenders?.items, "Tender", "/tenders");
        append(vacancies?.items, "Vacancy", "/recruitment");
        const streams = ["notification", "Tender", "Vacancy"].map((source) =>
          entries.filter((item) => item.source === source).sort((a, b) => b.timestamp - a.timestamp)
        );
        const mixedEntries: typeof entries = [];
        for (let index = 0; streams.some((stream) => index < stream.length); index++) {
          for (const stream of streams) {
            if (stream[index]) mixedEntries.push(stream[index]);
          }
        }
        const unique = new Map<string, (typeof entries)[number]>();
        mixedEntries.forEach((item) => {
          const key = `${item.title.trim().toLowerCase()}|${item.href}`;
          if (!unique.has(key)) unique.set(key, item);
        });
        setItems([...unique.values()].slice(0, 10));
      })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-label="Important Announcements"
      className="w-full bg-[#F6F7F9] border-b border-[#E2E7ED] overflow-hidden"
    >
      <div className="w-full px-3 sm:px-6 py-1 flex items-center gap-3">
        {/* Left Fixed Label */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-red-700 text-white text-[11px] font-bold uppercase tracking-wider shrink-0 z-10 shadow-sm">
          <Bell className="w-3.5 h-3.5 text-white" aria-hidden="true" />
          {/* <span>Latest 10</span> */}
        </span>

        {/* Full-Width Continuous Marquee Track */}
        <div className="relative flex-1 overflow-hidden">
          <div
            className="flex w-max items-center gap-8 animate-nios-marquee"
            style={{ animationPlayState: paused ? "paused" : undefined }}
          >
            {items.length ? [...items, ...items].map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="inline-flex items-center gap-2.5 shrink-0">
                <span className="px-2 py-0.5 rounded bg-[#E89B32]/20 text-[#9A5B06] text-[10px] font-extrabold uppercase">
                  {item.category}
                </span>
                {item.isNew && (
                  <span className="px-1.5 py-0.5 rounded bg-red-700 text-white text-[9px] font-bold uppercase">
                    New
                  </span>
                )}
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm font-semibold text-blue-700 hover:text-red-700 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-blue-700 hover:text-red-700 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    {item.title}
                  </a>
                )}
                <span className="text-[#CBD5E1] pl-3" aria-hidden="true">•</span>
              </div>
            )) : <span className="text-xs font-medium text-slate-500">No recent announcements, tenders, or vacancies.</span>}
          </div>
        </div>

        {/* Right Fixed Controls */}
        <div className="flex items-center gap-2.5 shrink-0 z-10 bg-[#F6F7F9] pl-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume announcements marquee" : "Pause announcements marquee"}
            className="p-1.5 rounded border border-[#E2E7ED] bg-white text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <Link
            href="/notifications"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:text-[#102B46] whitespace-nowrap"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
