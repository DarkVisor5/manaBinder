const demoBinders = [
  {
    id: "1",
    name: "Commander Staples",
    description: "Carte utili per Commander.",
    cardCount: 42,
  },
  {
    id: "2",
    name: "Trade Binder",
    description: "Carte disponibili per scambio.",
    cardCount: 128,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
      <section className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">I tuoi binder</h1>
            <p className="mt-2 text-zinc-400">
              Gestisci le tue collezioni digitali.
            </p>
          </div>

          <button className="rounded-xl bg-emerald-500 px-5 py-3 font-medium text-zinc-950 hover:bg-emerald-400">
            Nuovo binder
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {demoBinders.map((binder) => (
            <a
              key={binder.id}
              href={`/binders/${binder.id}`}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 hover:border-emerald-500"
            >
              <h2 className="text-xl font-semibold">{binder.name}</h2>
              <p className="mt-2 text-zinc-400">{binder.description}</p>
              <p className="mt-4 text-sm text-emerald-400">
                {binder.cardCount} carte
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}