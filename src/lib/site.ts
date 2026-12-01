export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const BOOKSY_URL =
  "https://booksy.com/pt-br/122429_barbearia-alcateia_barbearias_723335_rio-de-janeiro";
export const WHATSAPP_URL =
  "https://wa.me/5521992491885?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Barbearia%20Alcateia%20e%20tenho%20uma%20d%C3%BAvida.";
export const PHONE_DISPLAY = "(21) 99249-1885";
export const PHONE_TEL = "+5521992491885";
export const INSTAGRAM_URL = "https://www.instagram.com/barbearia_alcateia/";
export const INSTAGRAM_HANDLE = "@barbearia_alcateia";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Barbearia+Alcateia+Rua+Araguaia+676+Rio+de+Janeiro&query_place_id=ChIJYzAeyDrYmwARFRUqG712Ht0";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Barbearia+Alcateia,+Rua+Araguaia,+676,+Freguesia,+Rio+de+Janeiro&output=embed";

export const ADDRESS = {
  street: "Rua Araguaia, 676",
  district: "Freguesia (Jacarepaguá)",
  city: "Rio de Janeiro",
  region: "RJ",
  postalCode: "22745-270",
};

export const HOURS = [
  { label: "Terça a sexta", time: "9h às 19h" },
  { label: "Sábado", time: "9h às 16h" },
  { label: "Domingo e segunda", time: "Fechado" },
];

export const SINCE = 2017;

/** Services, no prices: Booksy holds prices and slots. */
export const SERVICES = [
  { name: "Corte adulto", text: "Máquina, tesoura ou os dois. Do social ao degradê navalhado.", cut: "degrade-detalhe" },
  { name: "Corte infantil", text: "Paciência de sobra e degradê de gente grande pros pequenos.", cut: "corte-infantil" },
  { name: "Barba", text: "Desenho, toalha quente e navalha no contorno.", cut: "barba-na-regua" },
  { name: "Cabelo e barba", text: "Os dois no mesmo horário. Você sai pronto de uma vez.", cut: "cabelo-barba" },
  { name: "Acabamento", text: "Pezinho e contorno em dia entre um corte e outro.", cut: "degrade-barba" },
  { name: "Sobrancelha", text: "Alinhada no detalhe, sem exagero.", cut: null },
];
