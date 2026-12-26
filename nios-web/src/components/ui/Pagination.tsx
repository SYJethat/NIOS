import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-4">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#E2E7ED] bg-white text-xs font-semibold text-[#102B46] disabled:opacity-40 hover:bg-[#F6F7F9]"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span>Prev</span>
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? "page" : undefined}
          className={`px-3 py-1.5 rounded border text-xs font-bold transition-colors ${
            p === currentPage
              ? "bg-[#102B46] text-white border-[#102B46]"
              : "bg-white text-[#252E38] border-[#E2E7ED] hover:bg-[#F6F7F9]"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#E2E7ED] bg-white text-xs font-semibold text-[#102B46] disabled:opacity-40 hover:bg-[#F6F7F9]"
      >
        <span>Next</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </nav>
  );
}
