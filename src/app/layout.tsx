// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import "../styles/custom.scss";

export const metadata: Metadata = {
  title: "Rick & Morty Explorer",
  description: "Browse characters from the Rick & Morty universe"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-6">
          <header className="rounded-2xl bg-gradient-to-br from-sky-500 via-emerald-400 to-slate-900 px-6 py-5 text-slate-50 shadow-2xl">
            <h1 className="text-2xl font-semibold tracking-wide">
              Rick &amp; Morty Explorer
            </h1>
            <p className="text-sm opacity-85">
              Search characters, view details &amp; episodes.
            </p>
          </header>

          <main className="flex-1 flex flex-col gap-4">{children}</main>

          <footer className="mt-2 border-t border-slate-700 pt-3 text-center text-xs text-slate-400">
            Data from{" "}
            <a
              href="https://rickandmortyapi.com"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Rick and Morty API
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}