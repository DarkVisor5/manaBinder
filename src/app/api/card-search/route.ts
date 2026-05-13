import { searchCardByName } from "@/src/lib/scryfall";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return Response.json(
      { error: "Parametro di ricerca mancante" },
      { status: 400 },
    );
  }

  try {
    const card = await searchCardByName(query);

    return Response.json(card);
  } catch {
    return Response.json({ error: "Carta non trovata" }, { status: 404 });
  }
}