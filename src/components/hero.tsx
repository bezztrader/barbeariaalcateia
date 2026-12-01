"use client";

import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { HERO_CUTS } from "@/lib/cuts";
import { formatScore, RATINGS } from "@/lib/ratings";
import { SINCE } from "@/lib/site";
import { SymbolHalf } from "./brand";
import { BooksyButton, WhatsAppButton } from "./cta";
import { CutText } from "./cut-text";
import { StarIcon } from "./icons";
import { useFinePointerDesktop, usePrefersReducedMotion } from "./motion";

const at = (s: number) => ({ "--at": s }) as CSSProperties;

/**
 * Hero, "metade homem, metade lobo". Intro, title cut and photo reveal are CSS
 * (hero.css) so they run at first paint. Motion adds the background symbol's
 * mouse tilt (desktop) and the scroll-linked exit: the halves part, the title
 * rises faster than the photo.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const desktop = useFinePointerDesktop();
  const live = !reduce;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const manX = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const wolfX = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  // phones: the symbol turns a little with the scroll instead of the mouse
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [0, 6]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 110, damping: 20, mass: 0.6 };
  const tilt = useSpring(useTransform(mx, [-1, 1], [-4, 4]), spring);
  const shiftX = useSpring(useTransform(mx, [-1, 1], [-10, 10]), spring);
  const shiftY = useSpring(useTransform(my, [-1, 1], [-8, 8]), spring);

  useEffect(() => {
    if (!desktop || reduce) return;
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [desktop, reduce, mx, my]);

  return (
    <section ref={ref} id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      {/* first visit: the halves are drawn apart, meet, the split line lights red and opens the curtain */}
      <div aria-hidden="true" className="pack-intro">
        <span className="pack-curtain l" />
        <span className="pack-curtain r" />
        <div className="pack-mark">
          <SymbolHalf side="man" draw className="man" />
          <SymbolHalf side="wolf" draw className="wolf" />
        </div>
        <span className="pack-line" />
      </div>

      {/* giant background symbol, very faint, in two halves */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[38%] -z-10 w-[min(88vw,980px)] -translate-x-1/2 -translate-y-1/2 text-paper opacity-[0.045] lg:left-[42%]"
        style={live ? (desktop ? { rotate: tilt, x: shiftX, y: shiftY } : { rotate: scrollTilt }) : undefined}
      >
        <div className="relative aspect-[1116/1448]">
          <motion.div className="absolute inset-0" style={live ? { x: manX } : undefined}>
            <SymbolHalf side="man" className="h-full w-full" />
          </motion.div>
          <motion.div className="absolute inset-0" style={live ? { x: wolfX } : undefined}>
            <SymbolHalf side="wolf" className="h-full w-full" />
          </motion.div>
        </div>
      </motion.div>

      <div className="hero-body relative mx-auto grid min-h-svh max-w-[92rem] content-start gap-8 px-5 pt-24 pb-28 sm:content-normal sm:gap-10 sm:pt-28 sm:px-10 lg:grid-cols-12 lg:gap-0 lg:pb-20">
        <motion.div className="relative z-10 flex flex-col justify-end lg:col-span-7 lg:pr-12" style={live ? { y: titleY } : undefined}>
          <h1 id="hero-title" aria-label="Seu corte. Sua Alcateia." className="display text-[clamp(3.6rem,10.5vw,8.6rem)] text-paper">
            <span className="block">
              <CutText text="Seu corte." start={1.3} wordStagger={0.09} charStagger={0.012} />
            </span>
            <span className="block">
              <CutText text="Sua *Alcateia.*" start={1.48} wordStagger={0.09} charStagger={0.012} />
            </span>
          </h1>
          <p className="hx-up mt-7 max-w-[38ch] text-lg leading-relaxed text-paper/80 sm:text-xl" style={at(1.6)}>
            Desde {SINCE} na Freguesia, Jacarepaguá. Corte, barba e resenha boa com os irmãos Tom e Érika.
          </p>
          <div className="hx-up mt-9 flex flex-wrap items-center gap-3" style={at(1.68)}>
            <BooksyButton />
            <WhatsAppButton className="text-paper" />
          </div>
          <p className="hx-up label mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-mist" style={at(1.76)}>
            <a href={RATINGS.booksy.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-1.5 hover:text-paper">
              <StarIcon className="size-4 text-red-hot" /> {formatScore(RATINGS.booksy.score)} Booksy
            </a>
            <span aria-hidden="true">·</span>
            <a href={RATINGS.google.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-1.5 hover:text-paper">
              <StarIcon className="size-4 text-red-hot" /> {formatScore(RATINGS.google.score)} Google
            </a>
            <span aria-hidden="true">·</span>
            <span>Ter–Sáb</span>
          </p>
        </motion.div>

        {/* the split line: the hero's divider */}
        <span aria-hidden="true" className="cut-line hx-divider absolute top-0 bottom-0 left-[58.4%] hidden w-[3px] origin-top lg:block" />

        {/* phones: the cut comes first, so it is on screen with the headline */}
        <motion.div className="relative order-first lg:order-none lg:col-span-5 lg:pl-12" style={live ? { y: photoY } : undefined}>
          <HeroCuts />
        </motion.div>
      </div>
    </section>
  );
}

const CYCLE_MS = 5200;

/**
 * The hero frame: a slow vertical stack of cut results, strongest first.
 * Crossfade + a subtle zoom-out (hero.css). Pauses on hover, on focus and
 * off-screen; with reduced motion it stays on the first photo, thumbnails
 * still switch it.
 */
function HeroCuts() {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box, { margin: "0px 0px -20% 0px" });
  const reduce = usePrefersReducedMotion();
  const n = HERO_CUTS.length;

  useEffect(() => {
    if (reduce || hold || !visible) return;
    const id = window.setTimeout(() => setOn((i) => (i + 1) % n), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [on, reduce, hold, visible, n]);

  const cut = HERO_CUTS[on];
  return (
    <div
      ref={box}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <figure className="hx-frame grain relative aspect-[5/4] overflow-hidden bg-ink-3 sm:aspect-[4/5] lg:mt-10 lg:aspect-[3/4]">
        <a href="#cortes" data-cursor="Ver" className="hx-zoom absolute inset-0 block" aria-label="Ver os cortes">
          {HERO_CUTS.map((c, i) => (
            <Image
              key={c.id}
              src={c.src}
              alt={i === on ? c.alt : ""}
              aria-hidden={i === on ? undefined : true}
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "low"}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className={`hero-cut object-cover object-[50%_30%] ${i === on ? "is-on" : ""}`}
            />
          ))}
        </a>
        {/* the vertical stack: every cut in the cycle, the current one with its timer */}
        <div className="absolute top-1/2 right-3 flex -translate-y-1/2 flex-col gap-1.5 sm:right-4 sm:gap-2" role="group" aria-label="Escolher corte">
          {HERO_CUTS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setOn(i)}
              aria-label={`Mostrar: ${c.caption}`}
              aria-current={i === on ? "true" : undefined}
              className={`hero-pick relative h-11 w-9 overflow-hidden sm:h-[4.5rem] sm:w-14 ${i === on ? "is-on" : ""}`}
            >
              <Image src={c.src} alt="" fill sizes="56px" className="object-cover" />
              {i === on && !reduce ? (
                <span
                  key={`${on}-${hold}-${visible}`}
                  aria-hidden="true"
                  className="hero-pick-timer"
                  style={{ animationDuration: `${CYCLE_MS}ms`, animationPlayState: hold || !visible ? "paused" : "running" }}
                />
              ) : null}
            </button>
          ))}
        </div>
      </figure>
      <figcaption className="label mt-4 flex items-center justify-between text-mist">
        <span className="flex items-center gap-3">
          <span className="text-red-label tabular-nums">
            {String(on + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
          </span>
          <span key={cut.id} className="hero-caption text-paper">
            {cut.caption}
          </span>
        </span>
        <span>Desde {SINCE}</span>
      </figcaption>
    </div>
  );
}
