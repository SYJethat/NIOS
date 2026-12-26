"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Archive,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  FileSpreadsheet,
  FileText,
  FolderArchive,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  MonitorPlay,
  Users,
  Video,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface DashboardStats {
  notifications: number;
  activeVacancies: number;
  regionalCentres: number;
  tmaSubjects: number;
  pendingQueries: number;
  activeHeroSlides: number;
  activeLeadership?: number;
  scrapedPages?: number;
  scrapedDocuments?: number;
}

interface FileStats {
  pdf: number;
  images: number;
  excel_and_csv: number;
  word_docs: number;
  videos_and_audio: number;
  archives: number;
}

interface AuditLogItem {
  id: number;
  action: string;
  table_name: string;
  record_id: string;
  admin_name: string | null;
  created_at: string;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [fileStats, setFileStats] = useState<FileStats | null>(null);
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [logPage, setLogPage] = useState(1);
  const [logTotalPages, setLogTotalPages] = useState(1);
  const [logTotal, setLogTotal] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/admin/stats?page=${logPage}&limit=10`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else {
          setStats(data.stats);
          setFileStats(data.fileStats || null);
          setLogs(data.auditLogs || []);
          setLogTotalPages(data.auditPagination?.totalPages || 1);
          setLogTotal(data.auditPagination?.total || 0);
        }
      })
      .catch(() => setError("Could not connect to MySQL database."));
  }, [logPage]);

  const cards = [
    {
      label: "Active Hero Slides",
      value: stats?.activeHeroSlides ?? "—",
      href: "/admin/hero-slides",
      icon: MonitorPlay,
      color: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      label: "Notifications & Circulars",
      value: stats?.notifications ?? "—",
      href: "/admin/notifications",
      icon: Bell,
      color: "bg-amber-50 text-amber-800 border-amber-200",
    },
    {
      label: "Active Vacancies (2026)",
      value: stats?.activeVacancies ?? "—",
      href: "/admin/vacancies",
      icon: Briefcase,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      label: "Regional Centres",
      value: stats?.regionalCentres ?? "—",
      href: "/admin/centres",
      icon: Building2,
      color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
    {
      label: "TMA Subjects",
      value: stats?.tmaSubjects ?? "—",
      href: "/admin/academics",
      icon: BookOpen,
      color: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      label: "Pending Learner Queries",
      value: stats?.pendingQueries ?? "—",
      href: "/admin/queries",
      icon: MessageSquare,
      color: "bg-rose-50 text-rose-700 border-rose-200",
    },
    {
      label: "Leadership Dignitaries",
      value: stats?.activeLeadership ?? "—",
      href: "/admin/leadership",
      icon: Users,
      color: "bg-teal-50 text-teal-700 border-teal-200",
    },
    {
      label: "Scraped Pages",
      value: stats?.scrapedPages?.toLocaleString() ?? "—",
      href: "/admin/scraped-pages",
      icon: Layers,
      color: "bg-sky-50 text-sky-700 border-sky-200",
    },
    {
      label: "Documents Vault",
      value: stats?.scrapedDocuments?.toLocaleString() ?? "—",
      href: "/admin/documents",
      icon: FileText,
      color: "bg-orange-50 text-orange-700 border-orange-200",
    },
  ];

  return (
    <AdminShell
      title="Portal Overview"
      subtitle="Live XAMPP MySQL statistics and recent administrative activity."
    >
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          <strong>Database Notice:</strong> {error}. Make sure XAMPP MySQL is
          running and <code className="font-mono">npm run db:setup</code> has
          been executed.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="p-5 bg-white rounded-xl border border-[#DCE5F0] hover:border-[#174F7A] transition-colors shadow-2xs flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  {c.label}
                </p>
                <p className="text-2xl font-extrabold text-[#102B46] mt-1">
                  {c.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl border ${c.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mb-8">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] mb-3">
          Seeded File Repository (PDF, Images, Excel/CSV & Media)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              label: "PDF Documents",
              value: fileStats?.pdf?.toLocaleString() ?? "—",
              href: "/admin/documents?ext=.pdf",
              icon: FileText,
              color: "text-red-700 bg-red-50 border-red-200",
            },
            {
              label: "Images",
              value: fileStats?.images?.toLocaleString() ?? "—",
              href: "/admin/repository",
              icon: ImageIcon,
              color: "text-emerald-700 bg-emerald-50 border-emerald-200",
            },
            {
              label: "Excel & CSV",
              value: fileStats?.excel_and_csv?.toLocaleString() ?? "—",
              href: "/admin/documents?ext=.xlsx",
              icon: FileSpreadsheet,
              color: "text-green-700 bg-green-50 border-green-200",
            },
            {
              label: "Word Docs",
              value: fileStats?.word_docs?.toLocaleString() ?? "—",
              href: "/admin/documents?ext=.docx",
              icon: BookOpen,
              color: "text-blue-700 bg-blue-50 border-blue-200",
            },
            {
              label: "Videos & Audio",
              value: fileStats?.videos_and_audio?.toLocaleString() ?? "—",
              href: "/admin/documents?ext=.mp4",
              icon: Video,
              color: "text-purple-700 bg-purple-50 border-purple-200",
            },
            {
              label: "ZIP / RAR",
              value: fileStats?.archives?.toLocaleString() ?? "—",
              href: "/admin/documents?ext=.zip",
              icon: FolderArchive,
              color: "text-amber-700 bg-amber-50 border-amber-200",
            },
          ].map((fc) => {
            const FIcon = fc.icon;
            return (
              <Link
                key={fc.label}
                href={fc.href}
                className="p-3.5 bg-white rounded-xl border border-[#DCE5F0] hover:border-[#174F7A] transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">
                    {fc.label}
                  </p>
                  <p className="text-lg font-extrabold text-[#102B46] mt-0.5">
                    {fc.value}
                  </p>
                </div>
                <div className={`p-2 rounded-lg border ${fc.color}`}>
                  <FIcon className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <section className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden shadow-2xs">
        <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#E89B32]" />
          <h2 className="text-sm font-bold">Recent Audit Logs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Table</th>
                <th className="px-4 py-3">Record ID</th>
                <th className="px-4 py-3">Admin</th>
                <th className="px-4 py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[#64748B]">
                    No audit activity recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-bold text-[#174F7A]">
                      {log.action}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      {log.table_name}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      {log.record_id}
                    </td>
                    <td className="px-4 py-2.5">{log.admin_name || "Admin"}</td>
                    <td className="px-4 py-2.5 text-xs text-[#64748B]">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[#E2E7ED] flex items-center justify-between text-xs">
          <span className="text-[#64748B]">
            Total: {logTotal.toLocaleString()} · Page {logPage} of {logTotalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={logPage <= 1}
              onClick={() => setLogPage((p) => p - 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={logPage >= logTotalPages}
              onClick={() => setLogPage((p) => p + 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
