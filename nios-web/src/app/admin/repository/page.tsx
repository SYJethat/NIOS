"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Download } from "lucide-react";

const SECTIONS = [
  { id: "tenders", label: "Tenders" },
  { id: "circulars", label: "Circulars" },
  { id: "notifications", label: "Notifications" },
  { id: "recruitment", label: "Recruitment" },
  { id: "study-materials", label: "Study Materials" },
  { id: "examination", label: "Examination" },
  { id: "academics", label: "Academics" },
  { id: "admissions", label: "Admissions" },
  { id: "regional-centres", label: "Regional Centres" },
  { id: "reports", label: "Reports" },
  { id: "rti", label: "RTI" },
  { id: "student-support", label: "Student Support" },
  { id: "gallery", label: "Gallery" },
  { id: "hero", label: "Hero Banners" },
  { id: "leadership", label: "Leadership" },
  { id: "logos", label: "Logos" },
  { id: "about", label: "About" },
  { id: "documents", label: "Portal Docs" },
  { id: "general", label: "General" },
  { id: "unclassified", label: "Unclassified" },
];

interface RepoFile {
  name: string;
  ext: string;
  size: number;
  relative_path: string;
  category: string;
  download_url: string;
}

export default function AdminRepositoryPage() {
  const [group, setGroup] = useState("tenders");
  const [ext, setExt] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [items, setItems] = useState<RepoFile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ group, page: String(page), limit: "30" });
    if (q.trim()) params.set("q", q.trim());
    if (ext) params.set("ext", ext);

    fetch(`/api/repository?${params}`)
      .then((r) => r.json())
      .then((j) => {
        setItems(j.data?.items || []);
        setTotal(j.data?.total || 0);
        setTotalPages(j.data?.total_pages || 1);
      })
      .finally(() => setLoading(false));
  }, [group, ext, q, page]);

  return (
    <AdminShell
      title="Section File Repository (data/uploads)"
      subtitle="Browse and download all 22,400+ files organized section-wise inside nios-backend/data/uploads/."
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        {SECTIONS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setGroup(g.id);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              group === g.id
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#334155] hover:bg-slate-50"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
        <div className="p-4 border-b border-[#DCE5F0] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#102B46]">
            {total.toLocaleString()} files in uploads/{group}/
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={ext}
              onChange={(e) => {
                setExt(e.target.value);
                setPage(1);
              }}
              className="px-3 py-1.5 border border-[#DCE5F0] rounded-lg text-xs bg-white"
            >
              <option value="">All Extensions</option>
              <option value=".pdf">.pdf</option>
              <option value=".jpg">.jpg</option>
              <option value=".jpeg">.jpeg</option>
              <option value=".png">.png</option>
              <option value=".xlsx">.xlsx</option>
              <option value=".xls">.xls</option>
              <option value=".mp4">.mp4</option>
              <option value=".mp3">.mp3</option>
              <option value=".zip">.zip</option>
              <option value=".rar">.rar</option>
            </select>
            <input
              type="search"
              placeholder="Filter by filename..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              className="px-3 py-1.5 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
              <tr>
                <th className="px-4 py-3">Filename</th>
                <th className="px-4 py-3">Section</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3 text-right">File</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[#64748B]">
                    Scanning uploads/{group}...
                  </td>
                </tr>
              ) : (
                items.map((f) => (
                  <tr key={f.relative_path} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-semibold text-[#102B46]">{f.name}</td>
                    <td className="px-4 py-2.5 text-[#334155]">uploads/{f.category}</td>
                    <td className="px-4 py-2.5 text-[#64748B]">
                      {(f.size / 1024).toFixed(1)} KB
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <a
                        href={f.download_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E89B32] text-[#102B46] text-[11px] font-bold"
                      >
                        <Download className="w-3 h-3" /> View
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-t border-[#DCE5F0] flex items-center justify-between text-xs">
          <span className="text-[#64748B]">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 rounded border border-[#DCE5F0] disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
