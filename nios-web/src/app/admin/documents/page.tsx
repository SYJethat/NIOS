"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Download, ExternalLink, FileText, X } from "lucide-react";

interface DocItem {
  id: string;
  title: string;
  original_filename: string;
  category_id: string;
  scraper_category: string;
  file_ext: string;
  file_size: number;
  organized_path: string;
}

function formatBytes(bytes: number) {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

export default function AdminDocumentsPage() {
  const [items, setItems] = useState<DocItem[]>([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [extFilter, setExtFilter] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialExt = sp.get("ext") || "";
    if (initialExt) setExtFilter(initialExt);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (typeFilter) params.set("type", typeFilter);
    if (extFilter) params.set("ext", extFilter);
    if (q.trim()) params.set("q", q.trim());

    fetch(`/api/documents?${params}`)
      .then((r) => r.json())
      .then((j) => {
        setItems(j.data?.items || []);
        setTotal(j.data?.total || 0);
        setTotalPages(j.data?.total_pages || 1);
      })
      .finally(() => setLoading(false));
  }, [typeFilter, extFilter, q, page]);

  const toFileUrl = (organizedPath: string) => {
    const clean = (organizedPath || "").replace(/^\/+/, "");
    return `/${clean}`;
  };

  return (
    <AdminShell
      title="Documents Vault (13,090 Files)"
      subtitle="Search, preview PDFs in popup, and download all PDFs, Excel/CSV sheets, Word docs, and study materials."
    >
      <div className="bg-white rounded-xl border border-[#DCE5F0] p-4 mb-5 flex flex-wrap items-center gap-3">
        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs"
        >
          <option value="">All Document Groups</option>
          <option value="academic_material">Academic Material</option>
          <option value="circulars">Circulars</option>
          <option value="notifications">Notifications</option>
          <option value="tenders">Tenders</option>
          <option value="recruitment">Recruitment</option>
          <option value="reports">Reports</option>
          <option value="pdf_documents">PDF Documents</option>
        </select>

        <select
          value={extFilter}
          onChange={(e) => {
            setExtFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs"
        >
          <option value="">All Extensions</option>
          <option value=".pdf">.pdf</option>
          <option value=".xlsx">.xlsx</option>
          <option value=".xls">.xls</option>
          <option value=".csv">.csv</option>
          <option value=".doc">.doc</option>
          <option value=".docx">.docx</option>
          <option value=".mp3">.mp3</option>
          <option value=".mp4">.mp4</option>
          <option value=".zip">.zip</option>
          <option value=".rar">.rar</option>
        </select>

        <input
          type="search"
          placeholder="Search document title or filename..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs flex-1 min-w-[220px]"
        />
        <span className="text-xs font-semibold text-[#64748B]">
          {total.toLocaleString()} documents
        </span>
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
              <tr>
                <th className="px-4 py-3">Title / Filename</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    Loading documents...
                  </td>
                </tr>
              ) : (
                items.map((d) => {
                  const url = d.organized_path ? toFileUrl(d.organized_path) : "";
                  return (
                    <tr key={d.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-2.5 max-w-sm">
                        <p className="font-semibold text-[#102B46] truncate">{d.title}</p>
                        <p className="text-[11px] text-[#64748B] truncate">{d.original_filename}</p>
                      </td>
                      <td className="px-4 py-2.5 text-[#334155]">{d.category_id}</td>
                      <td className="px-4 py-2.5 uppercase text-[#64748B]">{d.file_ext}</td>
                      <td className="px-4 py-2.5 text-[#64748B]">{formatBytes(d.file_size)}</td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap space-x-1">
                        {url && d.file_ext === ".pdf" && (
                          <button
                            type="button"
                            onClick={() => setPreview({ title: d.title, url })}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E89B32] text-[#102B46] text-[11px] font-bold cursor-pointer"
                          >
                            <FileText className="w-3 h-3" /> Preview
                          </button>
                        )}
                        {url && (
                          <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#102B46] text-white text-[11px] font-semibold hover:bg-[#1C3D5E]"
                          >
                            <Download className="w-3 h-3" /> Open
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })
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

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#DCE5F0] bg-[#102B46] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{preview.title}</p>
                <p className="text-[11px] text-slate-300 font-mono truncate">{preview.url}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={preview.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E89B32] text-[#102B46] text-xs font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open in New Tab
                </a>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe src={preview.url} title={preview.title} className="w-full flex-1 bg-slate-100" />
          </div>
        </div>
      )}
    </AdminShell>
  );
}
