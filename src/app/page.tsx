export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-emerald-400">
          ManaBinder
        </p>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Digitalizza i tuoi binder Magic e condividili con un QR code.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          Crea binder digitali, aggiungi carte tramite Scryfall e genera una
          pagina pubblica consultabile da altri giocatori.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="/dashboard"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-medium text-zinc-950 hover:bg-emerald-400"
          >
            Vai alla dashboard
          </a>

          <a
            href="/binder/commander-staples"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-medium text-zinc-100 hover:bg-zinc-900"
          >
            Vedi demo pubblica
          </a>
        </div>
      </section>
    </main>
  );
}