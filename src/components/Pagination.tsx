// components/Pagination.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";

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
    const params = new URLSearchParams(searchParams.toString());

    params.set("page", String(page));

    if (nameFilter.trim()) {
      params.set("name", nameFilter.trim());
    } else {
      params.delete("name");
    }

    router.push(`/?${params.toString()}`);
    router.refresh(); // 🔑 refresh server page with new page+name
  };

  if (totalPages <= 1) return null;

  const pagesToShow = Array.from(
    { length: Math.min(totalPages, 10) },
    (_, i) => i + 1
  );

  return (
    <nav
      className="mt-2 flex flex-wrap items-center justify-center gap-2"
      aria-label="Characters pagination"
    >
      <button
        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        disabled={currentPage <= 1}
        onClick={() => goToPage(currentPage - 1)}
      >
        Prev
      </button>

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

      <button
        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        disabled={currentPage >= totalPages}
        onClick={() => goToPage(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}
