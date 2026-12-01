/**
 * Public ratings. They change over time: update the values AND the date you
 * checked them. Shown as "consulta em <checkedOn>" next to each number and
 * used in the BarberShop schema (aggregateRating).
 */
export const RATINGS = {
  booksy: {
    label: "Booksy",
    score: 5.0,
    count: 221,
    checkedOn: "2026-12-01",
    url: "https://booksy.com/pt-br/122429_barbearia-alcateia_barbearias_723335_rio-de-janeiro",
  },
  google: {
    label: "Google",
    score: 4.8,
    count: 123,
    checkedOn: "2026-12-01",
    url: "https://www.google.com/maps/search/?api=1&query=Barbearia+Alcateia+Rua+Araguaia+676+Rio+de+Janeiro&query_place_id=ChIJYzAeyDrYmwARFRUqG712Ht0",
  },
} as const;

/**
 * Real reviews only. Paste quotes from Google or Booksy here (author first
 * name + source). Empty entries render as placeholders.
 */
export const REVIEWS: { quote: string; author: string; source: "Google" | "Booksy" }[] = [
  { quote: "", author: "", source: "Google" },
  { quote: "", author: "", source: "Booksy" },
  { quote: "", author: "", source: "Google" },
];

export const formatScore = (n: number) => n.toFixed(1).replace(".", ",");
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};
