"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Eye, ExternalLink, X } from "lucide-react";

interface Category {
  id: string;
  name: string;
  pages_count: number;
}

interface ScrapedPage {
  id: string;
  slug: string;
  url: string;
  category_id: string;
  subcategory: string;
  language: string;
  title: string;
  description: string;
}

export default function AdminScrapedPagesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<ScrapedPage[]>([]);
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((j) => setCategories(j.data?.items || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (category) params.set("category", category);
    if (language) params.set("language", language);
    if (q.trim()) params.set("q", q.trim());

    fetch(`/api/scraped/pages?${params}`)
      .then((r) => r.json())
      .then((j) => {
        setItems(j.data?.items || []);
        setTotal(j.data?.total || 0);
        setTotalPages(j.data?.total_pages || 1);
      })
      .finally(() => setLoading(false));
  }, [category, language, q, page]);

  const openDetail = async (id: string) => {
    const res = await fetch(`/api/scraped/pages/${id}`);
    const j = await res.json();
    setDetail(j.data || null);
  };

  return (
    <AdminShell
      title="Scraped Pages Explorer"
      subtitle="Browse, filter, and inspect all 2,952 categorized NIOS website pages."
    >
      <div className="bg-white rounded-xl border border-[#DCE5F0] p-4 mb-5 flex flex-wrap items-center gap-3">
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.pages_count})
            </option>
          ))}
        </select>

        <select
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs"
        >
          <option value="">All Languages</option>
          <option value="en">English (en)</option>
          <option value="hi">Hindi (hi)</option>
        </select>

        <input
          type="search"
          placeholder="Search page title, URL, or description..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs flex-1 min-w-[220px]"
        />
        <span className="text-xs font-semibold text-[#64748B]">
          {total.toLocaleString()} pages
        </span>
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Lang</th>
                <th className="px-4 py-3">Source URL</th>
                <th className="px-4 py-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    Loading pages...
                  </td>
                </tr>
              ) : (
                items.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-semibold text-[#102B46] max-w-xs truncate">
                      {p.title || p.slug}
                    </td>
                    <td className="px-4 py-2.5 text-[#334155]">{p.category_id}</td>
                    <td className="px-4 py-2.5 uppercase text-[#64748B]">{p.language}</td>
                    <td className="px-4 py-2.5 text-[#64748B] max-w-xs truncate">{p.url}</td>
                    <td className="px-4 py-2.5 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openDetail(p.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#102B46] text-white text-[11px] font-semibold cursor-pointer"
                      >
                        <Eye className="w-3 h-3" /> View
                      </button>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center p-1 text-[#102B46] hover:bg-slate-100 rounded"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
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

      {detail && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-[#DCE5F0] flex items-center justify-between">
              <h2 className="font-bold text-sm text-[#102B46] truncate">
                {String(detail.title || detail.url)}
              </h2>
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="p-1 hover:bg-slate-100 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <pre className="p-4 text-[11px] overflow-auto bg-[#F8FAFC] text-[#1E293B]">
              {JSON.stringify(detail, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
