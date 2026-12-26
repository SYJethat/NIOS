import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ExternalLink, FileText } from "lucide-react";
import { NotificationItem } from "@/data/notifications";

const BADGE_STYLE: Record<NotificationItem["category"], string> = {
  Notification: "bg-blue-50 text-[#174F7A] border-blue-200",
  Circular: "bg-indigo-50 text-[#102B46] border-indigo-200",
  Tender: "bg-amber-50 text-[#9A5B06] border-amber-200",
  Recruitment: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

const BORDER_ACCENT: Record<NotificationItem["category"], string> = {
  Notification: "border-l-[#174F7A]",
  Circular: "border-l-[#102B46]",
  Tender: "border-l-[#E89B32]",
  Recruitment: "border-l-emerald-600",
};

export function NotificationCard({ item }: { item: NotificationItem }) {
  const isPdf = item.href.toLowerCase().endsWith(".pdf");
  const isInternal = item.href.startsWith("/");

  const actionClass =
    "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-blue-200 bg-blue-50/70 text-xs font-bold text-blue-700 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-colors shrink-0 self-start sm:self-center shadow-2xs";

  const titleLinkClass =
    "text-sm sm:text-[15px] font-bold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4 leading-snug transition-colors block";

  return (
    <article
      className={`group p-4 sm:p-5 bg-white border border-[#E2E7ED] border-l-4 ${BORDER_ACCENT[item.category]} rounded-xl hover:border-blue-300 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
    >
      <div className="space-y-2 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${BADGE_STYLE[item.category]}`}
          >
            {item.category}
          </span>
          {item.isNew && (
            <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold uppercase">
              New
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[#475569] font-semibold">
            <Calendar className="w-3.5 h-3.5 text-[#E89B32]" aria-hidden="true" />
            <span>{item.date || item.year}</span>
          </span>
          <span className="text-[#64748B] font-medium">• {item.department}</span>
        </div>

        <h3>
          {isInternal ? (
            <Link href={item.href} className={titleLinkClass}>
              {item.title}
            </Link>
          ) : (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={titleLinkClass}
            >
              {item.title}
            </a>
          )}
        </h3>
      </div>

      {isInternal ? (
        <Link href={item.href} className={actionClass}>
          <span>View Advisory</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      ) : (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClass}
        >
          {isPdf ? (
            <>
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </>
          ) : (
            <>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Notice</span>
            </>
          )}
        </a>
      )}
    </article>
  );
}
