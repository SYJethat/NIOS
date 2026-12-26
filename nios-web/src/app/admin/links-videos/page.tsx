"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ExternalLink } from "lucide-react";

interface VideoRow {
  id: string;
  url: string;
  source_page_url: string;
  platform: string;
  title: string;
}

interface LinkRow {
  id: string;
  url: string;
  source_page_url: string;
  domain: string;
  link_type: string;
  anchor_text: string;
}

export default function AdminLinksVideosPage() {
  const [tab, setTab] = useState<"videos" | "links">("videos");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [videos, setVideos] = useState<VideoRow[]>([]);
  const [links, setLinks] = useState<LinkRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (tab === "videos") {
      if (q.trim()) params.set("q", q.trim());
      fetch(`/api/videos?${params}`)
        .then((r) => r.json())
        .then((j) => {
          setVideos(j.data?.items || []);
          setTotal(j.data?.total || 0);
          setTotalPages(j.data?.total_pages || 1);
        })
        .finally(() => setLoading(false));
    } else {
      if (q.trim()) params.set("domain", q.trim());
      fetch(`/api/external-links?${params}`)
        .then((r) => r.json())
        .then((j) => {
          setLinks(j.data?.items || []);
          setTotal(j.data?.total || 0);
          setTotalPages(j.data?.total_pages || 1);
        })
        .finally(() => setLoading(false));
    }
  }, [tab, q, page]);

  return (
    <AdminShell
      title="Videos & External Links Catalog"
      subtitle="Browse all 10,642 indexed videos and 56,098 external portals/subdomains."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("videos");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "videos"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#334155]"
            }`}
          >
            Videos (10,642)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("links");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              tab === "links"
                ? "bg-[#102B46] text-white"
                : "bg-white border border-[#DCE5F0] text-[#334155]"
            }`}
          >
            External Links (56,098)
          </button>
        </div>

        <input
          type="search"
          placeholder={tab === "videos" ? "Search video title or URL..." : "Filter by domain..."}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-[#DCE5F0] rounded-lg text-xs w-full sm:w-72 bg-white"
        />
      </div>

      <div className="bg-white rounded-xl border border-[#DCE5F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#DCE5F0]">
              <tr>
                <th className="px-4 py-3">{tab === "videos" ? "Title" : "Anchor / Domain"}</th>
                <th className="px-4 py-3">{tab === "videos" ? "Platform" : "Type"}</th>
                <th className="px-4 py-3">Target URL</th>
                <th className="px-4 py-3 text-right">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[#64748B]">
                    Loading...
                  </td>
                </tr>
              ) : tab === "videos" ? (
                videos.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-semibold text-[#102B46] max-w-xs truncate">
                      {v.title || "Untitled Video"}
                    </td>
                    <td className="px-4 py-2.5 text-[#334155]">{v.platform}</td>
                    <td className="px-4 py-2.5 text-[#64748B] max-w-xs truncate">{v.url}</td>
                    <td className="px-4 py-2.5 text-right">
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center p-1 text-[#102B46] hover:bg-slate-100 rounded"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                links.map((l) => (
                  <tr key={l.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 max-w-xs">
                      <p className="font-semibold text-[#102B46] truncate">
                        {l.anchor_text || l.domain}
                      </p>
                      <p className="text-[11px] text-[#64748B] truncate">{l.domain}</p>
                    </td>
                    <td className="px-4 py-2.5 text-[#334155]">{l.link_type}</td>
                    <td className="px-4 py-2.5 text-[#64748B] max-w-xs truncate">{l.url}</td>
                    <td className="px-4 py-2.5 text-right">
                      <a
                        href={l.url}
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
            Total: {total.toLocaleString()} · Page {page} of {totalPages}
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
