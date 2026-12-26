"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ExternalLink, Search } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { NotificationCard } from "@/components/ui/NotificationCard";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { ProgrammeCard } from "@/components/ui/ProgrammeCard";
import { RegionalCentreCard } from "@/components/ui/RegionalCentreCard";
import { NOTIFICATIONS } from "@/data/notifications";
import { DOCUMENTS } from "@/data/documents";
import { ACADEMIC_PROGRAMMES } from "@/data/programmes";
import { REGIONAL_CENTRES } from "@/data/regional-centres";

function SearchResultsContent() {
  const params = useSearchParams();
  const initialQ = params.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [dbResults, setDbResults] = useState<
    Array<{ id: string | number; title: string; category: string; meta: string; href: string; result_type: string }>
  >([]);

  const q = query.trim().toLowerCase();

  useEffect(() => {
    if (!q) return;
    const controller = new AbortController();
    fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.results) setDbResults(data.results);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [q]);

  const activeDbResults = q ? dbResults : [];

  const results = useMemo(() => {
    if (!q) {
      return {
        programmes: ACADEMIC_PROGRAMMES,
        notifications: NOTIFICATIONS.slice(0, 4),
        documents: DOCUMENTS.slice(0, 4),
        centres: REGIONAL_CENTRES.slice(0, 6),
      };
    }
    return {
      programmes: ACADEMIC_PROGRAMMES.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q)
      ),
      notifications: NOTIFICATIONS.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.department.toLowerCase().includes(q)
      ),
      documents: DOCUMENTS.filter(
        (d) => d.title.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)
      ),
      centres: REGIONAL_CENTRES.filter(
        (r) =>
          r.city.toLowerCase().includes(q) ||
          r.state.toLowerCase().includes(q) ||
          r.zone.toLowerCase().includes(q)
      ),
    };
  }, [q]);

  const totalCount =
    results.programmes.length +
    results.notifications.length +
    results.documents.length +
    results.centres.length +
    activeDbResults.length;

  return (
    <div className="space-y-8">
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md">
        <div className="relative">
          <Search className="w-4 h-4 text-[#697586] absolute left-3.5 top-3" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programmes, notifications, documents, or regional centres..."
            aria-label="Global portal search"
            className="w-full h-10 pl-10 pr-4 text-sm bg-white border border-[#E2E7ED] rounded focus:border-[#174F7A] focus:outline-none"
          />
        </div>
        <p className="text-xs text-[#697586] mt-2">
          {q ? `Showing ${totalCount} results for "${query}"` : "Showing featured NIOS resources across all categories"}
        </p>
      </div>

      {totalCount === 0 ? (
        <div className="p-10 text-center bg-[#F6F7F9] border border-[#E2E7ED] rounded-md text-sm text-[#697586]">
          No resources matched &ldquo;{query}&rdquo;. Try searching for &ldquo;Secondary&rdquo;, &ldquo;AICTE&rdquo;, &ldquo;Tender&rdquo;, or &ldquo;Delhi&rdquo;.
        </div>
      ) : (
        <>
          {results.programmes.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#102B46]">
                Academic Programmes ({results.programmes.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {results.programmes.map((p) => (
                  <ProgrammeCard key={p.id} programme={p} />
                ))}
              </div>
            </section>
          )}

          {results.notifications.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#102B46]">
                Notifications, Circulars & Tenders ({results.notifications.length})
              </h2>
              <div className="space-y-3">
                {results.notifications.map((n) => (
                  <NotificationCard key={n.id} item={n} />
                ))}
              </div>
            </section>
          )}

          {results.documents.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#102B46]">
                Documents & Publications ({results.documents.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.documents.map((d) => (
                  <DocumentCard key={d.id} doc={d} />
                ))}
              </div>
            </section>
          )}

          {activeDbResults.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#102B46]">
                Database Search Results ({activeDbResults.length})
              </h2>
              <div className="divide-y divide-[#E2E7ED] bg-white border border-[#E2E7ED] rounded-lg">
                {activeDbResults.map((item, idx) => {
                  const isExt = item.href.startsWith("http");
                  return (
                    <div key={`${item.result_type}-${item.id}-${idx}`} className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#EBF1F6] text-[#174F7A] mr-2">
                          {item.result_type}
                        </span>
                        <span className="text-xs text-[#697586]">{item.category}</span>
                        <p className="text-sm font-semibold text-[#102B46] mt-1">{item.title}</p>
                      </div>
                      {isExt ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:underline"
                        >
                          Open <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={item.href || "/"}
                          className="shrink-0 text-xs font-bold text-[#174F7A] hover:underline"
                        >
                          View
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {results.centres.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#102B46]">
                Regional Centres ({results.centres.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.centres.map((r) => (
                  <RegionalCentreCard key={r.code} centre={r} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <InnerPageShell
      title="Search NIOS Portal"
      subtitle="Search across academic programmes, notifications, circulars, tenders, documents, and regional centres."
      breadcrumbs={[{ label: "Search" }]}
    >
      <Suspense fallback={<div className="p-6 text-sm text-[#697586]">Loading search...</div>}>
        <SearchResultsContent />
      </Suspense>
    </InnerPageShell>
  );
}
