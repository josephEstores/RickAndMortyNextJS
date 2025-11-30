// app/page.tsx
import Link from "next/link";
import type { CharacterApiResponse } from "@/types/rickAndMorty";
import CharacterCard from "@/components/CharacterCard";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";

export const dynamic = "force-dynamic";

interface HomePageProps {
  // Next 16: searchParams is a Promise
  searchParams: Promise<{
    page?: string;
    name?: string;
  }>;
}

async function getCharacters(page: number, name: string) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (name.trim()) {
    params.set("name", name.trim());
  }

  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?${params.toString()}`,
    {
      // dynamic so every change of URL params gets fresh data
      cache: "no-store",
    }
  );

  if (!res.ok) {
    // API returns 404 when no characters are found for the search
    if (res.status === 404) {
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      } satisfies CharacterApiResponse;
    }

    throw new Error("Failed to fetch characters");
  }

  const data = (await res.json()) as CharacterApiResponse;
  return data;
}

export default async function Home(props: HomePageProps) {
  const { page: pageParam = "1", name: nameParam = "" } =
    await props.searchParams;

  const page = Number(pageParam) || 1;
  const name = nameParam;

  const { results: characters, info } = await getCharacters(page, name);

  return (
    <>
      <section className="flex flex-wrap items-center justify-between gap-3">
        <SearchBar />

        <div className="text-xs text-slate-300">
          {info.count > 0 ? (
            <span>
              Page <span className="font-semibold">{page}</span> of{" "}
              <span className="font-semibold">{info.pages}</span> —{" "}
              <span className="font-semibold">{info.count}</span> characters
            </span>
          ) : (
            <span>No characters found</span>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {characters.map((character) => (
          <Link
            key={character.id}
            href={`/character/${character.id}`}
            prefetch
          >
            <CharacterCard character={character} />
          </Link>
        ))}
      </section>

      {info.pages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={info.pages}
          nameFilter={name}
        />
      )}
    </>
  );
}
