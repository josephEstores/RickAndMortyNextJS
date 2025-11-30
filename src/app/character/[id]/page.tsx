// app/character/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import type { Character, Episode } from "@/types/rickAndMorty";
import CharacterCard from "@/components/CharacterCard";

type CharacterParams = {
  id: string;
};

interface CharacterPageProps {
  // In Next 15/16 with sync dynamic APIs, params is a Promise
  params: Promise<CharacterParams>;
}

async function getCharacter(id: string): Promise<Character | null> {
  try {
    const res = await fetch(
      `https://rickandmortyapi.com/api/character/${id}`,
      {
        // avoid dev cache weirdness
        cache: "no-store",
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      console.error(
        `getCharacter: failed for id=${id}, status=${res.status} ${res.statusText}`
      );
      return null;
    }

    return (await res.json()) as Character;
  } catch (err) {
    console.error("getCharacter: network or fetch error", err);
    return null;
  }
}

async function getEpisodes(urls: string[]): Promise<Episode[]> {
  if (!urls.length) return [];

  const ids = urls
    .map((u) => u.split("/").pop())
    .filter(Boolean)
    .join(",");

  try {
    const res = await fetch(
      `https://rickandmortyapi.com/api/episode/${ids}`,
      {
        cache: "no-store",
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      console.error(
        `getEpisodes: failed for ids=${ids}, status=${res.status} ${res.statusText}`
      );
      return [];
    }

    const data = await res.json();
    if (Array.isArray(data)) return data as Episode[];
    return [data as Episode];
  } catch (err) {
    console.error("getEpisodes: network or fetch error", err);
    return [];
  }
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  // ✅ unwrap the promise first
  const { id } = await params;

  const character = await getCharacter(id);

  // handle missing / failed fetch gracefully
  if (!character) {
    return (
      <>
        <Link
          href="/"
          prefetch
          className="text-sm text-sky-400 hover:text-sky-300"
        >
          ← Back to all characters
        </Link>

        <div className="mt-4 rounded-2xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-100">
          <p className="font-semibold">Character not found or failed to load.</p>
          <p className="mt-1 text-xs text-red-200/80">
            Please check the URL or go back to the character list and try again.
          </p>
        </div>
      </>
    );
  }

  const episodes = await getEpisodes(character.episode);

  return (
    <>
      <Link
        href="/"
        prefetch
        className="text-sm text-sky-400 hover:text-sky-300"
      >
        ← Back to all characters
      </Link>

      <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        {/* Left: main card */}
        <section className="rounded-2xl border border-slate-700 bg-gradient-to-b from-slate-900 to-slate-950 p-4 shadow-2xl">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold text-white">{character.name}</h2>
          </div>

          <div className="my-4">
            <Image
              src={character.image}
              alt={character.name}
              width={400}
              height={400}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>

          <div className="space-y-1 text-sm text-slate-200">
            <p>
              <span className="font-semibold">Status:</span> {character.status}
            </p>
            <p>
              <span className="font-semibold">Species:</span>{" "}
              {character.species}
            </p>
            {character.type && (
              <p>
                <span className="font-semibold">Type:</span> {character.type}
              </p>
            )}
            <p>
              <span className="font-semibold">Gender:</span>{" "}
              {character.gender}
            </p>
            <p>
              <span className="font-semibold">Origin:</span>{" "}
              {character.origin.name}
            </p>
            <p>
              <span className="font-semibold">Last known location:</span>{" "}
              {character.location.name}
            </p>
          </div>
        </section>

        {/* Right: episodes + preview */}
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-700 bg-slate-900/80 p-4 shadow-2xl">
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Episodes
            </h3>
            {episodes.length === 0 && (
              <p className="text-sm text-slate-400">No episodes found.</p>
            )}

            {episodes.length > 0 && (
              <div className="episode-chip-list">
                {episodes.map((episode) => (
                  <span key={episode.id} className="episode-chip text-slate-400">
                    {episode.episode} — {episode.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Quick card preview
            </h3>
            <CharacterCard character={character} />
          </div>
        </section>
      </div>
    </>
  );
}