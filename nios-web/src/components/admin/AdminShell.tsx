"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Database,
  ExternalLink,
  FileText,
  FolderArchive,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Library,
  LogOut,
  MessageSquare,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const CMS_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/hero-slides", label: "Hero Slides", icon: MonitorPlay },
  { href: "/admin/leadership", label: "Leadership", icon: Users },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/whats-new", label: "What’s New", icon: Sparkles },
  { href: "/admin/tenders", label: "Tenders", icon: FileText },
  { href: "/admin/vacancies", label: "Vacancies", icon: Briefcase },
  { href: "/admin/academics", label: "Academics & TMA", icon: BookOpen },
  { href: "/admin/course-materials", label: "Course Materials", icon: Library },
  { href: "/admin/study-materials", label: "Study Materials", icon: FileText },
  { href: "/admin/staff", label: "Staff Directory", icon: Users },
  { href: "/admin/centres", label: "Regional Centres", icon: Building2 },
  { href: "/admin/media", label: "Media & Gallery", icon: ImageIcon },
  { href: "/admin/success-stories", label: "Success Stories", icon: Award },
  { href: "/admin/queries", label: "Learner Queries", icon: MessageSquare },
];

const DATA_LINKS = [
  { href: "/admin/scraped-pages", label: "Scraped Pages", icon: Layers },
  { href: "/admin/documents", label: "Documents Vault", icon: FileText },
  { href: "/admin/repository", label: "File Repository", icon: FolderArchive },
  { href: "/admin/links-videos", label: "Videos & Links", icon: Globe },
  { href: "/admin/system", label: "System & DB", icon: Database },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const renderLink = (item: (typeof CMS_LINKS)[number]) => {
    const Icon = item.icon;
    const active =
      item.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
          active
            ? "bg-[#E89B32] text-[#102B46] font-bold"
            : "text-slate-200 hover:bg-white/10"
        }`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 lg:sticky lg:top-0 lg:h-screen bg-[#102B46] text-white shrink-0 flex flex-col border-r border-[#1C3D5E]">
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#E89B32] text-[#102B46] flex items-center justify-center font-extrabold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight">NIOS Admin CMS</p>
            <p className="text-[11px] text-slate-300">Full Portal & Data Manager</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-4 overflow-x-auto lg:overflow-y-auto flex lg:flex-col gap-2 lg:gap-4">
          <div className="flex lg:flex-col gap-1">
            <p className="hidden lg:block px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Portal CMS
            </p>
            {CMS_LINKS.map(renderLink)}
          </div>
          <div className="flex lg:flex-col gap-1">
            <p className="hidden lg:block px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Data Repository
            </p>
            {DATA_LINKS.map(renderLink)}
          </div>
        </nav>

        <div className="p-3 border-t border-white/10 flex lg:flex-col gap-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <header className="mb-6 pb-4 border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#102B46]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
