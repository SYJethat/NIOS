"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, FileText, Search } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { DOCUMENTS, DocumentCategory } from "@/data/documents";

const DOC_CATS: Array<"All" | DocumentCategory> = [
  "All",
  "Prospectus",
  "Academic Material",
  "Vocational",
  "Report & Journal",
  "Policy & RTI",
];

const PUBLICATIONS_SIDEBAR = [
  { label: "Document Library", href: "/publications" },
  { label: "Academic & Vocational Prospectus", href: "/academics/prospectus" },
  { label: "About NIOS Publications", href: "/about/publication" },
  { label: "Online Study Materials", href: "/study-materials" },
  { label: "Digital Library & OER", href: "/digital-library" },
  { label: "Reports & Analytics", href: "/reports" },
  { label: "RTI Disclosures", href: "/rti" },
];

export default function PublicationsPage() {
  const [cat, setCat] = useState<"All" | DocumentCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCUMENTS.filter((d) => {
      const okCat = cat === "All" || d.category === cat;
      const okQ =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.year.includes(q);
      return okCat && okQ;
    });
  }, [cat, query]);

  return (
    <InnerPageShell
      title="Publications, Prospectuses & Document Library"
      subtitle="Official NIOS Prospectuses, Institutional Profiles, Open Learning Magazines, COMOSA Journals, Academic Materials, Vocational Norms, and RTI Compendiums."
      breadcrumbs={[{ label: "Publications" }]}
      sidebarTitle="Publications"
      sidebarLinks={PUBLICATIONS_SIDEBAR}
    >
      {/* Quick Reference Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <FileText className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{DOCUMENTS.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Official Publications Listed</p>
        </div>

        <Link
          href="/academics/prospectus"
          className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46] hover:border-blue-400 transition-colors"
        >
          <div className="flex items-center justify-between">
            <BookOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase text-blue-700">2026–27</span>
          </div>
          <p className="text-xs font-bold mt-2">Academic, OBE &amp; Vocational Prospectuses →</p>
        </Link>

        <a
          href="https://ijos.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46] hover:border-amber-400 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-[#9A5B06]">Journal</span>
            <ExternalLink className="w-4 h-4 text-[#9A5B06]" aria-hidden="true" />
          </div>
          <p className="text-xs font-bold mt-2">Indian Journal of Open Schooling (IJOS)</p>
        </a>
      </div>

      {/* Search & Category Filter */}
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#697586] absolute left-3 top-2.5" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents by title, category, or year..."
            aria-label="Search documents"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DOC_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                cat === c
                  ? "bg-[#102B46] text-white border-[#102B46]"
                  : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#697586]">
        Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
        {DOCUMENTS.length} publications
      </p>

      {filtered.length === 0 ? (
        <div className="p-8 text-center bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl text-sm text-[#697586]">
          No documents matched your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      )}
    </InnerPageShell>
  );
}
