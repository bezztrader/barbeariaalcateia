"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { type Cut, CUT_FILTERS, CUTS, type CutTag } from "@/lib/cuts";
import { BooksyButton, InstagramButton } from "./cta";
import { useLightbox } from "./gallery";
import { EASE, SplitTitle, useMedia, usePrefersReducedMotion } from "./motion";

/** Share of the strip's height each rhythm size takes (desktop film strip). */
const ROW = { lg: 1, md: 0.8, sm: 0.64 } as const;
/** Width on phones and tablets; the photo's own width and a height cap (ROW × 58svh) limit it. */
const SWIPE = { lg: 82, md: 72, sm: 62 } as const;
// alternate top / bottom / middle so the strip reads as an editorial rhythm
const ALIGN = ["self-end", "self-start", "self-center"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

function CutCard({
  cut,
  index,
  pinned,
  onOpen,
  onFocus,
  thumbRef,
  hidden,
}: {
  cut: Cut;
  index: number;
  pinned: boolean;
  onOpen: () => void;
  onFocus: () => void;
  thumbRef: (node: HTMLElement | null) => void;
  hidden: boolean;
}) {
  const ratio = cut.width / cut.height;
  // never larger than the file itself: IG photos are 480–512px wide
  const frame = pinned
    ? { height: `min(${ROW[cut.size] * 100}%, ${cut.height}px)`, aspectRatio: `${ratio}` }
    : { width: `min(${SWIPE[cut.size]}vw, ${cut.width}px, calc(${ROW[cut.size] * 58}svh * ${ratio.toFixed(3)}))`, aspectRatio: `${ratio}` };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`relative flex shrink-0 flex-col gap-3 ${pinned ? `h-full justify-center ${ALIGN[index % 3]}` : "snap-start self-end"}`}
    >
      <motion.div
        // bottom-up wipe the first time it slides into view
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE }}
        style={frame}
        className={pinned ? "max-h-full" : ""}
      >
        <button
          type="button"
          ref={thumbRef}
          onClick={onOpen}
          onFocus={onFocus}
          data-cursor="Ver"
          aria-label={`Ampliar: ${cut.caption}`}
          className="cut-frame grain h-full w-full"
          style={{ opacity: hidden ? 0 : 1 }}
        >
          <Image
            src={cut.src}
            alt={cut.alt}
            fill
            sizes={`(min-width: 1024px) ${Math.min(cut.width, 520)}px, ${SWIPE[cut.size]}vw`}
            className="object-cover"
            draggable={false}
          />
          <span aria-hidden="true" className="cut-line" />
        </button>
      </motion.div>
      <p className="label flex items-center gap-3 text-[0.8rem] text-mist">
        <span className="text-red-label">{pad(index + 1)}</span>
        <span className="text-paper">{cut.caption}</span>
      </p>
    </motion.li>
  );
}

/**
 * 02 · Os cortes, the signature section. Desktop: pinned, the strip runs
 * sideways as you scroll down. Phones, tablets and reduced motion: a swipe
 * carousel with snap and a progress bar. Chips filter with layout animation.
 */
export function CutsShowcase() {
  const reduce = usePrefersReducedMotion();
  const wide = useMedia("(min-width: 1024px)");
  const pinned = wide && !reduce;

  const [filter, setFilter] = useState<CutTag | "todos">("todos");
  const list = useMemo(() => (filter === "todos" ? CUTS : CUTS.filter((c) => c.tags.includes(filter))), [filter]);
  const { open, thumbRef, active, viewer } = useLightbox(list);

  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);

  // how far the strip has to travel sideways = how long the section pins
  useLayoutEffect(() => {
    const t = track.current;
    const v = viewport.current;
    if (!t || !v || !pinned) return;
    // offsetWidth, not scrollWidth: layout animations scale the cards for a moment
    const measure = () => setDistance(Math.max(0, t.offsetWidth - v.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    ro.observe(v);
    return () => ro.disconnect();
  }, [pinned, list]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const { scrollXProgress } = useScroll({ container: viewport });
  const progress = pinned ? scrollYProgress : scrollXProgress;
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  // a new filter starts the swipe carousel and the counter from the first photo again
  const pick = (tag: CutTag | "todos") => {
    setFilter(tag);
    setCurrent(1);
    viewport.current?.scrollTo({ left: 0 });
  };

  // keyboard: in the pinned strip a focused card can sit off-screen (it moves by
  // transform), so scroll the page to the point where the strip shows it
  const reveal = (i: number) => {
    const s = section.current;
    const card = track.current?.children[i] as HTMLElement | undefined;
    if (!pinned || !s || !card || distance === 0) return;
    const want = Math.min(1, Math.max(0, (card.offsetLeft - window.innerWidth * 0.2) / distance));
    const top = s.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + want * (s.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  // counter follows the strip's progress: first photo at the start, last at the end
  useMotionValueEvent(progress, "change", (p) => setCurrent(Math.round(p * (list.length - 1)) + 1));

  return (
    <section
      ref={section}
      id="cortes"
      aria-labelledby="cortes-title"
      className="relative bg-ink"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "pt-28 pb-24"}>
        <div className={`mx-auto grid w-full max-w-[92rem] gap-6 px-5 sm:px-10 lg:grid-cols-12 lg:items-end ${pinned ? "pt-24 pb-6" : "pb-10"}`}>
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-3 text-mist">
              <span className="text-red-label">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              <span>Na cadeira da Alcateia</span>
            </p>
            <SplitTitle
              id="cortes-title"
              text="O trabalho *fala.*"
              accent="text-red-hot"
              className={`mt-5 text-paper ${pinned ? "text-[clamp(3rem,6vw,5.6rem)]" : "text-[clamp(3rem,8.5vw,7.5rem)]"}`}
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <p className="max-w-[40ch] text-lg text-paper/75 lg:text-right">
              Cliente de verdade, corte de verdade. Toque numa foto pra ver grande e agendar o mesmo.
            </p>
            <div role="group" aria-label="Filtrar cortes" className="flex flex-wrap gap-2">
              {CUT_FILTERS.map((f) => {
                const on = filter === f.tag;
                return (
                  <button
                    key={f.tag}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(f.tag)}
                    className={`chip relative ${on ? "text-paper" : "text-paper/70 hover:text-paper"}`}
                  >
                    {on ? (
                      <motion.span layoutId="chip-on" className="absolute inset-0 -z-10 bg-red" transition={{ duration: 0.4, ease: EASE }} />
                    ) : null}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          ref={viewport}
          className={pinned ? "min-h-0 flex-1 pb-4" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 sm:scroll-px-10"}
        >
          <motion.ul
            ref={track}
            style={pinned ? { x } : undefined}
            className={`relative flex w-max gap-6 px-5 sm:px-10 lg:gap-10 ${pinned ? "h-full items-center" : "items-end"}`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((cut, i) => (
                <CutCard
                  key={cut.id}
                  cut={cut}
                  index={i}
                  pinned={pinned}
                  onOpen={() => open(i)}
                  onFocus={() => reveal(i)}
                  thumbRef={thumbRef(i)}
                  hidden={active === i}
                />
              ))}
              <motion.li
                layout
                key="fim"
                className={`flex shrink-0 flex-col justify-center gap-6 ${pinned ? "h-full w-[26rem]" : "w-[78vw] max-w-[24rem] snap-start self-center pr-5"}`}
              >
                <p className="display text-[clamp(2.4rem,4vw,3.6rem)] text-paper">
                  Seu corte é o <span className="text-red-hot">próximo.</span>
                </p>
                <div className="flex flex-col items-start gap-3">
                  <BooksyButton>Quero esse corte</BooksyButton>
                  <InstagramButton className="text-paper" />
                </div>
              </motion.li>
            </AnimatePresence>
          </motion.ul>
        </div>

        <div className={`mx-auto flex w-full max-w-[92rem] items-center gap-5 px-5 sm:px-10 ${pinned ? "pb-8" : "mt-8"}`}>
          <span className="label w-16 text-[0.8rem] text-paper tabular-nums" aria-live="polite">
            {pad(current)} / {pad(list.length)}
          </span>
          <span aria-hidden="true" className="relative h-[2px] flex-1 bg-rule">
            <motion.span className="absolute inset-0 origin-left bg-red" style={{ scaleX: progress }} />
          </span>
          {!pinned ? <span className="label text-[0.8rem] text-mist">Arraste</span> : null}
        </div>
      </div>
      {viewer}
    </section>
  );
}

/** Slow ribbon of cut thumbnails between two sections. Decorative. */
export function CutReel() {
  const reel = [...CUTS, ...CUTS];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-rule bg-ink py-6">
      <div className="cut-reel gap-4">
        {reel.map((c, i) => (
          <div key={`${c.id}-${i}`} className="cut-thumb relative shrink-0 overflow-hidden">
            <Image src={c.src} alt="" fill sizes="180px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
