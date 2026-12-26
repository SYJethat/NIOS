"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

interface SummaryData {
  total_categorized_files?: number;
  total_size_gib?: number;
  by_type?: Record<string, { count: number; size_mib: number }>;
  operational_folders?: Record<string, number>;
}

export default function AdminSystemPage() {
  const [mysqlHealth, setMysqlHealth] = useState<Record<string, unknown> | null>(null);
  const [sqliteHealth, setSqliteHealth] = useState<Record<string, unknown> | null>(null);
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    fetch("/api/health").then((r) => r.json()).then(setMysqlHealth).catch(() => {});
    fetch("/api/scraped/health").then((r) => r.json()).then((j) => setSqliteHealth(j.data || j)).catch(() => {});
    fetch("/api/summary").then((r) => r.json()).then((j) => setSummary(j.data || j)).catch(() => {});
  }, []);

  return (
    <AdminShell
      title="System, Databases & Storage Overview"
      subtitle="Live status of MySQL (nios_portal), SQLite FTS5 (nios_organized.db), and the 80.28 GiB file repository."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-[#DCE5F0] p-5">
          <h2 className="text-sm font-extrabold text-[#102B46] mb-3">
            MySQL Portal Database (nios_portal)
          </h2>
          <pre className="text-xs bg-[#F8FAFC] p-3 rounded-lg border border-[#EEF2F6] overflow-auto">
            {mysqlHealth ? JSON.stringify(mysqlHealth, null, 2) : "Loading..."}
          </pre>
        </div>

        <div className="bg-white rounded-xl border border-[#DCE5F0] p-5">
          <h2 className="text-sm font-extrabold text-[#102B46] mb-3">
            SQLite FTS5 Organized Store (nios_organized.db)
          </h2>
          <pre className="text-xs bg-[#F8FAFC] p-3 rounded-lg border border-[#EEF2F6] overflow-auto">
            {sqliteHealth ? JSON.stringify(sqliteHealth, null, 2) : "Loading..."}
          </pre>
        </div>
      </div>

      {summary && (
        <div className="bg-white rounded-xl border border-[#DCE5F0] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-sm font-extrabold text-[#102B46]">
              File Repository Breakdown ({summary.total_categorized_files?.toLocaleString()} files ·{" "}
              {summary.total_size_gib} GiB)
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
            {Object.entries(summary.by_type || {}).map(([k, v]) => (
              <div key={k} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#DCE5F0]">
                <p className="text-[11px] uppercase font-bold text-[#64748B]">{k}</p>
                <p className="text-lg font-extrabold text-[#102B46]">{v.count.toLocaleString()}</p>
                <p className="text-[11px] text-[#64748B]">{v.size_mib.toLocaleString()} MiB</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(summary.operational_folders || {}).map(([k, v]) => (
              <div key={k} className="p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A]">
                <p className="text-[11px] uppercase font-bold text-[#92400E]">{k}</p>
                <p className="text-lg font-extrabold text-[#78350F]">{v.toLocaleString()} files</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
