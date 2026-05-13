export type ScryfallCard = {
  id: string;
  name: string;
  set: string;
  collector_number: string;
  type_line: string;
  mana_cost?: string;
  oracle_text?: string;
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
  };
  card_faces?: {
    image_uris?: {
      small?: string;
      normal?: string;
      large?: string;
    };
  }[];
};

export async function searchCardByName(cardName: string) {
  const encodedName = encodeURIComponent(cardName.trim());

  const response = await fetch(
    `https://api.scryfall.com/cards/named?fuzzy=${encodedName}`,
  );

  if (!response.ok) {
    throw new Error("Carta non trovata");
  }

  const card: ScryfallCard = await response.json();

  return {
    id: card.id,
    name: card.name,
    set: card.set.toUpperCase(),
    collectorNumber: card.collector_number,
    typeLine: card.type_line,
    manaCost: card.mana_cost ?? "",
    oracleText: card.oracle_text ?? "",
    imageUrl:
      card.image_uris?.normal ??
      card.card_faces?.[0]?.image_uris?.normal ??
      "",
  };
}