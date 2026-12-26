import React from "react";
import Link from "next/link";
import {
  Award,
  BookMarked,
  BookOpen,
  Building2,
  ClipboardCheck,
  Flag,
  Headphones,
  Image as ImageIcon,
  Library,
  Lock,
  MapPin,
  PlayCircle,
  UserPlus,
  Video,
} from "lucide-react";
import { QuickAccessItem } from "@/data/homepage";

const ICON_MAP = {
  UserPlus,
  ClipboardCheck,
  Award,
  BookOpen,
  Headphones,
  MapPin,
  Video,
  ImageIcon,
  Library,
  PlayCircle,
  BookMarked,
  Flag,
  Lock,
  Building2,
} as const;

const ACCENT_STYLES: Record<
  QuickAccessItem["accent"],
  { borderTop: string; iconBg: string; iconText: string; hoverBorder: string }
> = {
  blue: {
    borderTop: "border-t-[#1D4ED8]",
    iconBg: "bg-blue-50 border-blue-200 group-hover:bg-blue-600",
    iconText: "text-blue-700 group-hover:text-white",
    hoverBorder: "hover:border-blue-400",
  },
  emerald: {
    borderTop: "border-t-emerald-600",
    iconBg: "bg-emerald-50 border-emerald-200 group-hover:bg-emerald-600",
    iconText: "text-emerald-700 group-hover:text-white",
    hoverBorder: "hover:border-emerald-400",
  },
  amber: {
    borderTop: "border-t-amber-500",
    iconBg: "bg-amber-50 border-amber-200 group-hover:bg-amber-500",
    iconText: "text-amber-700 group-hover:text-white",
    hoverBorder: "hover:border-amber-400",
  },
  indigo: {
    borderTop: "border-t-indigo-600",
    iconBg: "bg-indigo-50 border-indigo-200 group-hover:bg-indigo-600",
    iconText: "text-indigo-700 group-hover:text-white",
    hoverBorder: "hover:border-indigo-400",
  },
  rose: {
    borderTop: "border-t-rose-600",
    iconBg: "bg-rose-50 border-rose-200 group-hover:bg-rose-600",
    iconText: "text-rose-700 group-hover:text-white",
    hoverBorder: "hover:border-rose-400",
  },
  teal: {
    borderTop: "border-t-teal-600",
    iconBg: "bg-teal-50 border-teal-200 group-hover:bg-teal-600",
    iconText: "text-teal-700 group-hover:text-white",
    hoverBorder: "hover:border-teal-400",
  },
  violet: {
    borderTop: "border-t-violet-600",
    iconBg: "bg-violet-50 border-violet-200 group-hover:bg-violet-600",
    iconText: "text-violet-700 group-hover:text-white",
    hoverBorder: "hover:border-violet-400",
  },
  red: {
    borderTop: "border-t-red-600",
    iconBg: "bg-red-50 border-red-200 group-hover:bg-red-600",
    iconText: "text-red-700 group-hover:text-white",
    hoverBorder: "hover:border-red-400",
  },
  sky: {
    borderTop: "border-t-sky-600",
    iconBg: "bg-sky-50 border-sky-200 group-hover:bg-sky-600",
    iconText: "text-sky-700 group-hover:text-white",
    hoverBorder: "hover:border-sky-400",
  },
  orange: {
    borderTop: "border-t-orange-500",
    iconBg: "bg-orange-50 border-orange-200 group-hover:bg-orange-500",
    iconText: "text-orange-700 group-hover:text-white",
    hoverBorder: "hover:border-orange-400",
  },
  navy: {
    borderTop: "border-t-[#102B46]",
    iconBg: "bg-slate-100 border-slate-300 group-hover:bg-[#102B46]",
    iconText: "text-[#102B46] group-hover:text-white",
    hoverBorder: "hover:border-[#102B46]",
  },
  purple: {
    borderTop: "border-t-purple-600",
    iconBg: "bg-purple-50 border-purple-200 group-hover:bg-purple-600",
    iconText: "text-purple-700 group-hover:text-white",
    hoverBorder: "hover:border-purple-400",
  },
};

export interface QuickAccessCardProps {
  title: string;
  description: string;
  href: string;
  external?: boolean;
  icon: string;
  accent?: QuickAccessItem["accent"];
}

export function QuickAccessCard({
  title,
  description,
  href,
  external,
  icon,
  accent = "blue",
}: QuickAccessCardProps) {
  const Icon = ICON_MAP[icon as keyof typeof ICON_MAP] || BookOpen;
  const style = ACCENT_STYLES[accent];
  const itemClass =
    "group relative z-10 hover:z-[90] focus-within:z-[90] flex flex-col items-center text-center gap-2 p-1.5 transition-all duration-200 focus-visible:outline-2";

  const inner = (
    <>
      {/* Styled Hover / Focus Description Tooltip */}
      <div
        role="tooltip"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-[100] w-44 rounded-lg bg-[#102B46] text-white px-3 py-2 text-[11px] leading-snug font-medium shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-200"
      >
        {description}
        <span
          aria-hidden="true"
          className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#102B46]"
        />
      </div>

      <div
        className={`h-16 w-16 sm:h-[70px] sm:w-[70px] rounded-full border-2 flex items-center justify-center transition-all duration-200 shadow-sm group-hover:scale-110 group-hover:shadow-md ${style.iconBg} ${style.iconText}`}
      >
        <Icon className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
      </div>
      <h3 className="text-[11px] sm:text-xs font-bold text-[#102B46] group-hover:text-[#174F7A] leading-tight line-clamp-2">
        {title}
      </h3>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={itemClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={itemClass}>
      {inner}
    </Link>
  );
}
