// components/CharacterCard.tsx
import Image from "next/image";
import type { Character } from "@/types/rickAndMorty";

interface Props {
  character: Character;
}

function getStatusClasses(status: Character["status"]) {
  switch (status) {
    case "Alive":
      return "inline-flex items-center gap-1 rounded-full bg-emerald-900/40 px-2 py-0.5 text-[0.7rem] text-emerald-200";
    case "Dead":
      return "inline-flex items-center gap-1 rounded-full bg-rose-900/40 px-2 py-0.5 text-[0.7rem] text-rose-200";
    default:
      return "inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 text-[0.7rem] text-slate-200";
  }
}

function getDotClasses(status: Character["status"]) {
  switch (status) {
    case "Alive":
      return "h-2 w-2 rounded-full bg-emerald-400";
    case "Dead":
      return "h-2 w-2 rounded-full bg-rose-400";
    default:
      return "h-2 w-2 rounded-full bg-slate-400";
  }
}

export default function CharacterCard({ character }: Props) {
  return (
    <article className="flex flex-col gap-2 rounded-xl border border-slate-700 bg-gradient-to-b from-slate-900 via-slate-950 to-black p-3 shadow-xl transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-2xl">
      <div className="flex gap-3">
        <Image
          src={character.image}
          alt={character.name}
          width={80}
          height={80}
          className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
        />
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-sm font-semibold text-slate-200">{character.name}</h3>

          <div className={getStatusClasses(character.status)}>
            <span className={getDotClasses(character.status)} />
            <span>
              {character.status} — {character.species}
            </span>
          </div>

          <p className="text-xs text-slate-300">
            <span className="font-semibold text-slate-200">Last seen:</span>{" "}
            {character.location.name}
          </p>
        </div>
      </div>
    </article>
  );
}