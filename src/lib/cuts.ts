// The shop's own cut photos (no AI images). All of them carry the same colour
// treatment, baked in public/cortes/. Instagram files are 480–512px wide: the
// layouts never show them larger than their own width.

export type CutTag = "degrade" | "barba" | "infantil";

export interface Cut {
  id: string;
  src: string;
  alt: string;
  /** label shown on the photo and in the lightbox */
  caption: string;
  width: number;
  height: number;
  tags: CutTag[];
  /** rhythm in the film strip: share of the row height */
  size: "lg" | "md" | "sm";
}

export const CUT_FILTERS: { tag: CutTag | "todos"; label: string }[] = [
  { tag: "todos", label: "Todos" },
  { tag: "degrade", label: "Degradê" },
  { tag: "barba", label: "Barba" },
  { tag: "infantil", label: "Infantil" },
];

export const CUTS: Cut[] = [
  {
    id: "barba-na-regua",
    src: "/cortes/barba-na-regua.webp",
    alt: "Cliente de perfil com barba desenhada na régua e degradê alto, parede de tijolo ao fundo",
    caption: "Barba na régua",
    width: 1000,
    height: 1290,
    tags: ["barba", "degrade"],
    size: "lg",
  },
  {
    id: "degrade-barba",
    src: "/cortes/degrade-barba.webp",
    alt: "Cliente de perfil com degradê baixo e barba cheia alinhada",
    caption: "Degradê + barba",
    width: 480,
    height: 606,
    tags: ["degrade", "barba"],
    size: "md",
  },
  {
    id: "corte-infantil",
    src: "/cortes/corte-infantil.webp",
    alt: "Menino de perfil com corte degradê na cadeira vermelha",
    caption: "Corte infantil",
    width: 512,
    height: 640,
    tags: ["infantil", "degrade"],
    size: "sm",
  },
  {
    id: "degrade-detalhe",
    src: "/cortes/degrade-detalhe.webp",
    alt: "Detalhe do degradê na lateral, rente na orelha e subindo até o topo",
    caption: "Degradê",
    width: 480,
    height: 660,
    tags: ["degrade"],
    size: "md",
  },
  {
    id: "cabelo-barba",
    src: "/cortes/cabelo-barba.webp",
    alt: "Cliente grisalho com cabelo curto e barba branca aparada",
    caption: "Cabelo + barba",
    width: 512,
    height: 640,
    tags: ["barba"],
    size: "lg",
  },
  {
    id: "na-tesoura",
    src: "/cortes/na-tesoura.webp",
    alt: "Érika finalizando o corte de um cliente na Alcateia",
    caption: "Na tesoura da Érika",
    width: 739,
    height: 1600,
    tags: [],
    size: "sm",
  },
];

/** The hero's cycling stack: strongest result first. */
export const HERO_CUTS = ["barba-na-regua", "degrade-barba", "corte-infantil", "cabelo-barba"].map(
  (id) => CUTS.find((c) => c.id === id)!
);

export const cutById = (id: string) => CUTS.find((c) => c.id === id)!;
