import React from "react";
import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { DocumentItem } from "@/data/documents";

export function DocumentCard({ doc }: { doc: DocumentItem }) {
  const isPdf = doc.href.toLowerCase().endsWith(".pdf");
  const isInternalPage = doc.href.startsWith("/") && !isPdf && !doc.href.startsWith("/documents/") && !doc.href.startsWith("/uploads/");

  const btnClass =
    "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#F6F7F9] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white hover:border-[#102B46] transition-colors";

  return (
    <article className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-sm transition-all flex flex-col justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-lg bg-[#F6F7F9] border border-[#E2E7ED] flex items-center justify-center text-[#174F7A] shrink-0">
          <FileText className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#174F7A]">
            {doc.category}
          </span>
          <h3 className="text-sm font-bold text-[#102B46] mt-0.5 leading-snug">
            {doc.title}
          </h3>
          <p className="text-xs text-[#697586] mt-1.5">
            {doc.format} • {doc.size} • {doc.language} • {doc.year}
          </p>
        </div>
      </div>

      {isInternalPage ? (
        <Link href={doc.href} className={btnClass}>
          <span>View Resource</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      ) : (
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClass}
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Access Document</span>
        </a>
      )}
    </article>
  );
}
