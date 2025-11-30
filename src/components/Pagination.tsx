"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

// React Icons
import {
  MdFirstPage,
  MdLastPage,
  MdNavigateBefore,
  MdNavigateNext,
} from "react-icons/md";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  nameFilter: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  nameFilter,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = (page: number) => {
    const safePage = Math.min(Math.max(page, 1), totalPages);
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(safePage));

    if (nameFilter.trim()) {
      params.set("name", nameFilter.trim());
    } else {
      params.delete("name");
    }

    router.push(`/?${params.toString()}`);
    router.refresh();
  };

  if (totalPages <= 1) return null;

  // Windowed pagination: 10 pages per window
  const windowSize = 10;

  const { pagesToShow } = useMemo(() => {
    const currentWindow = Math.floor((currentPage - 1) / windowSize);
    const start = currentWindow * windowSize + 1;
    const end = Math.min(start + windowSize - 1, totalPages);

    return {
      startPage: start,
      endPage: end,
      pagesToShow: Array.from({ length: end - start + 1 }, (_, i) => start + i),
    };
  }, [currentPage, totalPages]);

  const pageOptions = useMemo(
    () =>
      Array.from({ length: totalPages }, (_, i) => {
        const page = i + 1;
        return (
          <option key={page} value={page}>
            Page {page}
          </option>
        );
      }),
    [totalPages]
  );

  return (
    <div className="mt-4 flex flex-col items-center gap-3">
        
      <div className="flex-items-center gap-2 text-xs text-slate-300">
        <label htmlFor="jump-to-page" className="text-slate-500 px-2">
          Jump to:
        </label>

        <select
          id="jump-to-page"
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 outline-none"
          value={currentPage}
          onChange={(e) => goToPage(Number(e.target.value))}
        >
          {pageOptions}
        </select>
      </div>
      {/* Pagination Row */}
      <nav
        className="flex flex-wrap items-center justify-center gap-2"
        aria-label="Characters pagination"
      >
        {/* First */}
        <button
          className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:opacity-40"
          disabled={currentPage === 1}
          onClick={() => goToPage(1)}
        >
          <MdFirstPage size={15} />
          <span className="hidden sm:inline">First</span>
        </button>

        {/* Prev */}
        <button
          className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:opacity-40"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          <MdNavigateBefore size={15} />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Numeric Page Buttons */}
        {pagesToShow.map((page) => (
          <button
            key={page}
            className={`rounded-full border px-3 py-1 text-xs ${
              page === currentPage
                ? "border-transparent bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950"
                : "border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400"
            }`}
            onClick={() => goToPage(page)}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:opacity-40"
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          <span className="hidden sm:inline">Next</span>
          <MdNavigateNext size={15} />
        </button>

        {/* Last */}
        <button
          className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:opacity-40"
          disabled={currentPage === totalPages}
          onClick={() => goToPage(totalPages)}
        >
          <span className="hidden sm:inline">Last</span>
          <MdLastPage size={15} />
        </button>
      </nav>

    </div>
  );
}
