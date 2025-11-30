// components/SearchBar.tsx
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const nameFromUrl = searchParams.get("name") ?? "";
  const [name, setName] = useState(nameFromUrl);

  // Keep the input in sync with the URL (back/forward etc.)
  useEffect(() => {
    setName(nameFromUrl);
  }, [nameFromUrl]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (name.trim()) {
      params.set("name", name.trim());
    } else {
      params.delete("name");
    }

    // Reset to page 1 whenever the search changes
    params.delete("page");

    router.push(`/?${params.toString()}`);
    router.refresh(); // 🔑 re-run app/page.tsx on server
  };

  return (
    <form
      className="flex w-full flex-wrap items-center gap-2 sm:max-w-md"
      onSubmit={onSubmit}
    >
      <input
        type="text"
        placeholder="Search characters by name…"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 rounded-full border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/40 placeholder:text-slate-500 focus:ring-2"
      />
      <button
        type="submit"
        className="rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg hover:brightness-110"
      >
        Search
      </button>
    </form>
  );
}
