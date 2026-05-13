"use client";

import { useState } from "react";

type CardResult = {
  id: string;
  name: string;
  set: string;
  collectorNumber: string;
  typeLine: string;
  manaCost: string;
  oracleText: string;
  imageUrl: string;
};

export default function CardSearch() {
  const [query, setQuery] = useState("");
  const [card, setCard] = useState<CardResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) {
      setError("Inserisci il nome di una carta.");
      return;
    }

    setIsLoading(true);
    setError("");
    setCard(null);

    try {
      const response = await fetch(
        `/api/card-search?q=${encodeURIComponent(query)}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Errore durante la ricerca");
      }

      setCard(data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Errore durante la ricerca",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
      <form onSubmit={handleSearch}>
        <label className="text-sm font-medium text-zinc-300">
          Cerca carta
        </label>

        <div className="mt-3 flex gap-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Es. Sol Ring"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none focus:border-emerald-500"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="rounded-xl bg-emerald-500 px-6 py-3 font-medium text-zinc-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Cerco..." : "Cerca"}
          </button>
        </div>
      </form>

      {error && (
        <p className="mt-4 rounded-xl border border-red-900 bg-red-950 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      {card && (
        <div className="mt-6 grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 md:grid-cols-[220px_1fr]">
          {card.imageUrl && (
            <img
              src={card.imageUrl}
              alt={card.name}
              className="w-full rounded-xl"
            />
          )}

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-400">
              {card.set} #{card.collectorNumber}
            </p>

            <h2 className="mt-2 text-2xl font-bold">{card.name}</h2>

            {card.manaCost && (
              <p className="mt-2 text-zinc-300">{card.manaCost}</p>
            )}

            <p className="mt-3 text-sm text-zinc-400">{card.typeLine}</p>

            {card.oracleText && (
              <p className="mt-5 whitespace-pre-line text-sm leading-6 text-zinc-300">
                {card.oracleText}
              </p>
            )}

            <button className="mt-6 rounded-xl bg-emerald-500 px-5 py-3 font-medium text-zinc-950 hover:bg-emerald-400">
              Aggiungi al binder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}