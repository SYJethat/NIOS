"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NotificationCategory, NotificationItem } from "@/data/notifications";
import { NotificationCard } from "@/components/ui/NotificationCard";

const TABS: Array<"All" | NotificationCategory> = [
  "All",
  "Notification",
  "Circular",
  "Tender",
  "Recruitment",
];

export function LatestUpdatesSection() {
  const [activeTab, setActiveTab] = useState<"All" | NotificationCategory>("All");
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/api/notifications?limit=30").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/tenders?limit=15").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/vacancies?archive=0").then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ])
      .then(([notifRes, tenderRes, vacRes]) => {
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
          for (const v of vacRes.items.slice(0, 15)) {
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

        setItems(merged);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(
    () =>
      activeTab === "All"
        ? items.slice(0, 6)
        : items.filter((n) => n.category === activeTab).slice(0, 6),
    [activeTab, items]
  );

  return (
    <section aria-labelledby="latest-updates-heading" className="py-14 sm:py-16 bg-[#F6F7F9] border-y border-[#E2E7ED]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#174F7A]">
              Official Gazette & Notices
            </p>
            <h2 id="latest-updates-heading" className="text-2xl sm:text-3xl font-bold text-[#102B46] mt-1">
              Latest Notifications, Circulars & Tenders
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter updates">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded text-xs font-bold transition-colors border ${
                  activeTab === tab
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-xl bg-white/80 animate-pulse border border-[#E2E7ED]"
              />
            ))
          ) : filtered.length === 0 ? (
            <p className="text-sm text-[#64748B] py-6 text-center bg-white rounded-xl border border-[#E2E7ED]">
              No updates found in this category.
            </p>
          ) : (
            filtered.map((item) => (
              <NotificationCard key={item.id} item={item} />
            ))
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#174F7A]">
            <Link href="/circulars" className="hover:underline underline-offset-4">
              Circulars Archive →
            </Link>
            <Link href="/tenders" className="hover:underline underline-offset-4">
              Tender Notices →
            </Link>
            <Link href="/recruitment" className="hover:underline underline-offset-4">
              Vacancies & Recruitment →
            </Link>
          </div>
          <Link
            href="/notifications"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <span>View All Notifications</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
