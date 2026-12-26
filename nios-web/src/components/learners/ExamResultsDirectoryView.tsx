"use client";

import React, { useMemo, useState } from "react";
import { Calendar, ExternalLink, FileText, Search } from "lucide-react";
import {
  EXAM_DATESHEETS,
  EXAM_NOTIFICATIONS_ORDERS,
  RESULT_LINKS,
} from "@/data/exam-results";

export function ExamResultsDirectoryView() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredNotifications = useMemo(() => {
    if (!q) return EXAM_NOTIFICATIONS_ORDERS;
    return EXAM_NOTIFICATIONS_ORDERS.filter((item) =>
      item.title.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredResults = useMemo(() => {
    if (!q) return RESULT_LINKS;
    return RESULT_LINKS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search results, date sheets, notifications, D.El.Ed, ITI, ASHA..."
            aria-label="Search examination results and notifications"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
        <span className="text-xs text-[#697586] shrink-0">
          {filteredResults.length} Result Links • {filteredNotifications.length} Notices
        </span>
      </div>

      {/* Result & Result Verification Links */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between">
          <h2 className="text-sm font-extrabold">
            Result &amp; Result Verification Archive
          </h2>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">
            {filteredResults.length} Links
          </span>
        </div>
        <ul className="divide-y divide-[#F1F5F9]">
          {filteredResults.map((item) => (
            <li key={item.title}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors text-xs"
              >
                <div className="space-y-0.5">
                  <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-[#174F7A] text-[10px] font-bold mr-2">
                    {item.category}
                  </span>
                  <span className="font-semibold text-[#102B46] hover:text-[#174F7A]">
                    {item.title}
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Date Sheets (Academic & Vocational) */}
      <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
          <Calendar className="w-4 h-4 text-[#174F7A]" />
          <h2>Date Sheets (Academic &amp; Vocational)</h2>
        </div>
        <div className="space-y-2">
          {EXAM_DATESHEETS.map((ds) => (
            <a
              key={ds.title}
              href={ds.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] flex items-center justify-between gap-3 text-xs font-semibold text-[#102B46]"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-amber-50 text-[#9A5B06] border border-amber-200 text-[10px] font-bold mr-2">
                  {ds.category}
                </span>
                <span>{ds.title}</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Notifications / Office Orders / Guidelines */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#174F7A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#E89B32]" />
            <h2 className="text-sm font-extrabold">
              Examination Notifications, Office Orders &amp; Guidelines
            </h2>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">
            {filteredNotifications.length} PDFs
          </span>
        </div>
        <div className="max-h-[520px] overflow-y-auto divide-y divide-[#F1F5F9]">
          {filteredNotifications.map((notice) => (
            <a
              key={notice.title}
              href={notice.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors text-xs text-[#334155]"
            >
              <span className="leading-relaxed hover:text-[#174F7A] font-medium">
                {notice.title}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
