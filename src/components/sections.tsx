"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cutById } from "@/lib/cuts";
import { formatDate, formatScore, RATINGS, REVIEWS } from "@/lib/ratings";
import { ADDRESS, BOOKSY_URL, HOURS, MAPS_EMBED_URL, MAPS_URL, SERVICES, SINCE } from "@/lib/site";
import { AlcateiaSymbol } from "./brand";
import { BooksyButton, InstagramButton, WhatsAppButton } from "./cta";
import { ArrowIcon, CalendarIcon, ChatIcon, CoffeeIcon, DropIcon, ScissorsIcon, SnowIcon, StarIcon } from "./icons";
import { EASE, MaskImage, Reveal, SplitTitle, useIsMobile } from "./motion";

/** Section number + tracked label beside a big masked title. */
function Heading({ n, label, id, text, tone = "dark", className = "" }: { n: string; label: string; id: string; text: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <div>
      <p className={`label flex items-center gap-3 ${tone === "light" ? "text-ink/60" : "text-mist"}`}>
        <span className={tone === "light" ? "text-red-ink" : "text-red-label"}>{n}</span>
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        <span>{label}</span>
      </p>
      <SplitTitle
        id={id}
        text={text}
        accent={tone === "light" ? "text-red-ink" : "text-red-hot"}
        className={`mt-6 text-[clamp(3rem,8.5vw,7.5rem)] ${tone === "light" ? "text-ink" : "text-paper"} ${className}`}
      />
    </div>
  );
}

const PERKS: { icon: ReactNode; text: string }[] = [
  { icon: <CalendarIcon className="size-7" />, text: "Hora marcada, agendamento online" },
  { icon: <ScissorsIcon className="size-7" />, text: "Cabelo e barba no mesmo horário" },
  { icon: <SnowIcon className="size-7" />, text: "Ambiente climatizado" },
  { icon: <DropIcon className="size-7" />, text: "Hidratação" },
  { icon: <CoffeeIcon className="size-7" />, text: "Cafezinho por conta da casa" },
  { icon: <ChatIcon className="size-7" />, text: "Resenha boa, sempre" },
];

/** 03 · A casa / Os irmãos */
export function House() {
  return (
    <section id="casa" aria-labelledby="casa-title" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[92rem] px-5 py-28 sm:px-10 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Heading n="03" label="A casa" id="casa-title" text="Coisa de *família.*" tone="light" />
            <Reveal as="p" className="mt-8 max-w-[46ch] text-lg leading-relaxed text-ink/80">
              A Alcateia é tocada pelos irmãos Éverton, o Tom, e Érika. Desde {SINCE} na Freguesia, com a mesma regra: aqui você é
              chamado pelo nome e sai do jeito que pediu.
            </Reveal>
            <Reveal as="p" delay={0.08} className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink/80">
              Parede de tijolo, sofá vermelho, ar-condicionado ligado e o café passado. Senta, que a resenha já começou.
            </Reveal>
            <ul className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {PERKS.map((p, i) => (
                <Reveal as="li" key={p.text} delay={i * 0.05} className="flex items-center gap-4 border-t border-rule-light pt-5">
                  <span className="text-red-ink">{p.icon}</span>
                  <span className="font-semibold">{p.text}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="relative grid grid-cols-6 gap-4 lg:col-span-5 lg:col-start-8">
            <MaskImage className="photo grain relative col-span-6 aspect-[3/4]">
              <Image src="/images/alcateia-site-equipe-tom-erika.webp" alt="Tom e Érika, os irmãos que comandam a Barbearia Alcateia, na loja da Freguesia" fill sizes="(min-width:1024px) 38vw, 92vw" className="object-cover object-[50%_35%]" />
            </MaskImage>
            <MaskImage className="photo relative col-span-3 -mt-24 aspect-[9/16] border-4 border-paper" delay={0.1}>
              <Image src="/images/alcateia-ig-03-capa-equipe-cafezinho.jpg" alt="Tom oferecendo um cafezinho, com Érika ao fundo" fill sizes="(min-width:1024px) 180px, 45vw" className="object-cover" />
            </MaskImage>
            <MaskImage className="photo relative col-span-3 mt-6 aspect-[9/16]" delay={0.16}>
              <Image src="/images/alcateia-ig-06-capa-equipe-tom-erika-piscada.jpg" alt="Tom e Érika fazendo careta juntos" fill sizes="(min-width:1024px) 180px, 45vw" className="object-cover" />
            </MaskImage>
          </div>
        </div>

        {/* the pencil sketch of the team at the façade, as a signature detail */}
        <div className="mt-24 grid items-center gap-10 border-t border-rule-light pt-16 lg:grid-cols-12">
          <MaskImage className="relative aspect-[9/16] max-w-[300px] lg:col-span-3">
            <Image src="/images/alcateia-ig-07-capa-ilustracao-equipe-fachada.jpg" alt="Ilustração a lápis de Tom e Érika na fachada da Alcateia" fill sizes="300px" className="object-cover" />
          </MaskImage>
          <Reveal className="lg:col-span-7 lg:col-start-5">
            <p className="display text-[clamp(2.2rem,5vw,4.4rem)] text-ink">
              Nove anos de Freguesia. <span className="text-red-ink">Muita história</span> passou por essa porta.
            </p>
            <p className="label mt-6 text-ink/60">Desde 01 de agosto de {SINCE}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * 04 · Serviços: editorial list, no prices. Each service shows a cut: on
 * desktop in the sticky column when its row is hovered or focused, on phones
 * and tablets as a thumbnail in the row.
 */
export function Services() {
  const mobile = useIsMobile();
  const [shown, setShown] = useState<number | null>(null);
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative bg-ink">
      <div className="mx-auto grid max-w-[92rem] gap-14 px-5 py-28 sm:px-10 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Heading n="04" label="Serviços" id="servicos-title" text="O que sai *daqui.*" />
            <Reveal className="mt-10">
              <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer" className="group label inline-flex min-h-12 items-center gap-3 text-paper">
                Ver horários e valores no Booksy
                <ArrowIcon className="size-5 text-red-hot transition-transform duration-300 group-hover:translate-x-1" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </Reveal>
            <div aria-hidden="true" className="relative mt-10 hidden aspect-[4/5] w-[min(100%,20rem)] lg:block">
              <span className="absolute inset-0 border border-rule" />
              <span className="label absolute inset-0 flex items-center justify-center px-6 text-center text-[0.8rem] text-mist">
                Passe o mouse num serviço
              </span>
              {SERVICES.map((s, i) =>
                s.cut ? (
                  <span key={s.name} className={`service-peek grain absolute inset-0 overflow-hidden ${shown === i ? "is-on" : ""}`}>
                    <Image src={cutById(s.cut).src} alt="" fill sizes="320px" className="object-cover" />
                  </span>
                ) : null
              )}
            </div>
          </div>
        </div>
        <ol className="border-t border-rule lg:col-span-7" onPointerLeave={() => setShown(null)}>
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.name}
              className="service-row relative border-b border-rule"
              onPointerEnter={() => setShown(i)}
              onFocus={() => setShown(i)}
              onBlur={() => setShown(null)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: mobile ? 0.5 : 0.7, ease: EASE, delay: i * 0.06 }}
            >
              <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 py-7">
                <span className="grid flex-1 gap-2 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-6">
                  <span className="label text-red-label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(2rem,4vw,3.2rem)] text-paper">{s.name}</span>
                  <span className="text-base leading-relaxed text-paper/70 md:text-lg">{s.text}</span>
                </span>
                {s.cut ? (
                  <span className="grain relative aspect-[4/5] w-20 shrink-0 overflow-hidden sm:w-24 lg:hidden">
                    <Image src={cutById(s.cut).src} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                ) : null}
                <span className="sr-only">Agendar no Booksy (abre em nova aba)</span>
              </a>
              <span aria-hidden="true" className="underline-draw absolute inset-x-0 -bottom-px h-[2px] bg-red" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Count-up for the rating numbers. */
function CountUp({ to, decimals = 0, className = "" }: { to: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const fmt = (v: number) => v.toFixed(decimals).replace(".", ",");
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const c = animate(0, to, { duration: 1.1, ease: EASE, onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {fmt(to)}
    </span>
  );
}

/** 05 · Avaliações: both public scores with their date, plus slots for real quotes. */
export function Reviews() {
  const list = [RATINGS.booksy, RATINGS.google];
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="relative bg-ink-2">
      <div className="mx-auto max-w-[92rem] px-5 py-28 sm:px-10 lg:py-40">
        <Heading n="05" label="Avaliações" id="avaliacoes-title" text="Quem senta, *volta.*" />
        <div className="mt-16 grid gap-px bg-rule md:grid-cols-2">
          {list.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.08} className="bg-ink-2 p-8 sm:p-12">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block">
                <p className="label text-mist">{r.label}</p>
                <p className="display mt-4 text-[clamp(5rem,12vw,9rem)] leading-none text-paper">
                  <CountUp to={r.score} decimals={1} />
                </p>
                <p className="mt-3 flex gap-1 text-red-hot" aria-label={`${formatScore(r.score)} de 5 estrelas`}>
                  {Array.from({ length: 5 }).map((_, k) => (
                    <StarIcon key={k} className="size-6" />
                  ))}
                </p>
                <p className="mt-5 text-lg text-paper/80">
                  <CountUp to={r.count} /> avaliações
                </p>
                <p className="label mt-2 text-mist">Consulta em {formatDate(r.checkedOn)}</p>
                <span className="label mt-6 inline-flex min-h-12 items-center gap-2 text-paper">
                  Ver no {r.label}
                  <ArrowIcon className="size-5 text-red-hot transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="sr-only">(abre em nova aba)</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal as="li" key={i} delay={i * 0.06} className="border-t border-rule pt-6">
              {r.quote ? (
                <>
                  <p className="text-lg leading-relaxed text-paper/85">“{r.quote}”</p>
                  <p className="label mt-4 text-mist">
                    {r.author} · {r.source}
                  </p>
                </>
              ) : (
                <p className="text-base text-mist">
                  <span className="placeholder-slot">[colar avaliação real do {r.source}]</span>
                </p>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 06 · Como chegar */
export function Location() {
  return (
    <section id="onde" aria-labelledby="onde-title" className="relative bg-paper text-ink">
      <div className="mx-auto grid max-w-[92rem] gap-14 px-5 py-28 sm:px-10 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-5">
          <Heading n="06" label="Como chegar" id="onde-title" text="Rua *Araguaia,* 676." tone="light" />
          <Reveal>
            <address className="mt-8 text-lg leading-relaxed not-italic">
              {ADDRESS.street} · {ADDRESS.district}
              <br />
              {ADDRESS.city} - {ADDRESS.region} · CEP {ADDRESS.postalCode}
            </address>
            <dl className="mt-10 border-t border-ink/15">
              {HOURS.map((h) => (
                <div key={h.label} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
                  <dt className="label text-ink/70">{h.label}</dt>
                  <dd className={`display text-2xl ${h.time === "Fechado" ? "text-ink/45" : "text-ink"}`}>{h.time}</dd>
                </div>
              ))}
            </dl>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-cut btn-ghost mt-10 inline-flex min-h-14 items-center gap-3 px-6 text-ink">
              <span className="label text-[0.95rem] tracking-[0.16em]">Como chegar</span>
              <ArrowIcon className="size-5" />
              <span className="sr-only">(abre o Google Maps em nova aba)</span>
            </a>
          </Reveal>
        </div>
        <div className="grid gap-4 lg:col-span-6 lg:col-start-7">
          <MaskImage className="photo grain relative aspect-[4/5] sm:aspect-[16/12]">
            <Image src="/images/alcateia-site-fachada.webp" alt="Fachada vermelha da Barbearia Alcateia com o símbolo na vitrine" fill sizes="(min-width:1024px) 46vw, 92vw" className="object-cover object-[50%_35%]" data-cursor="Ver" />
          </MaskImage>
          <MaskImage className="map-frame aspect-[16/10]" delay={0.1}>
            <iframe title="Mapa: Barbearia Alcateia, Rua Araguaia 676, Freguesia" src={MAPS_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" allowFullScreen />
          </MaskImage>
        </div>
      </div>
    </section>
  );
}

/** Closing call, with a cut beside it. */
export function FinalCTA() {
  const cut = cutById("degrade-barba");
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-ink">
      <AlcateiaSymbol className="pointer-events-none absolute top-1/2 left-[-10%] w-[min(60vw,640px)] -translate-y-1/2 text-paper opacity-[0.04]" />
      <div className="relative mx-auto grid max-w-[92rem] gap-14 px-5 py-32 sm:px-10 lg:grid-cols-12 lg:items-center lg:py-44">
        <div className="lg:col-span-7">
          <SplitTitle id="cta-title" text="Entre para a *Alcateia.*" accent="text-red-hot" className="max-w-[12ch] text-[clamp(3.6rem,10vw,9rem)] text-paper" />
          <Reveal className="mt-12 flex flex-wrap items-center gap-3">
            <BooksyButton />
            <WhatsAppButton className="text-paper" />
            <InstagramButton className="text-paper" />
          </Reveal>
        </div>
        <figure className="relative w-[min(78vw,22rem)] lg:col-span-4 lg:col-start-9 lg:w-full lg:max-w-[480px]">
          <MaskImage className="grain relative aspect-[480/606]">
            <Image src={cut.src} alt={cut.alt} fill sizes="(min-width:1024px) 30vw, 78vw" className="object-cover" />
          </MaskImage>
          <span aria-hidden="true" className="absolute top-0 bottom-0 -left-3 w-[3px] bg-red" />
          <figcaption className="label mt-4 flex items-center justify-between text-[0.8rem] text-mist">
            <span className="text-paper">{cut.caption}</span>
            <span className="hidden sm:inline">Seu corte é o próximo</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
