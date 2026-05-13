import CardSearch from "@/src/components/CardSearch";
const demoCards = [
  {
    id: "1",
    name: "Sol Ring",
    set: "LTC",
    collectorNumber: "284",
    imageUrl:
      "https://cards.scryfall.io/normal/front/6/6/66d98219-5ec2-45f4-b0b2-b3a426a5a7b0.jpg",
  },
  {
    id: "2",
    name: "Arcane Signet",
    set: "LTC",
    collectorNumber: "279",
    imageUrl:
      "https://cards.scryfall.io/normal/front/b/4/b4b121dc-fd28-4b52-a635-3340c331f0a5.jpg",
  },
];

export default async function BinderDetailPage({
  params,
}: {
  params: Promise<{ binderId: string }>;
}) {
  const { binderId } = await params;

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
      <section className="mx-auto max-w-6xl">
        <a href="/dashboard" className="text-sm text-zinc-400 hover:text-white">
          ← Torna alla dashboard
        </a>

        <div className="mt-8 flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-400">
              Binder #{binderId}
            </p>
            <h1 className="mt-2 text-3xl font-bold">Commander Staples</h1>
            <p className="mt-2 text-zinc-400">
              Carte utili per Commander, ramp, removal e staples generiche.
            </p>
          </div>

          <a
            href="/binder/commander-staples"
            className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium hover:bg-zinc-900"
          >
            Pagina pubblica
          </a>
        </div>

        <CardSearch />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {demoCards.map((card) => (
            <article
              key={card.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4"
            >
              <img src={card.imageUrl} alt={card.name} className="rounded-xl" />

              <div className="mt-4">
                <h2 className="font-semibold">{card.name}</h2>
                <p className="text-sm text-zinc-400">
                  {card.set} #{card.collectorNumber}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}