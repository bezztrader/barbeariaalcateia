"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";
import { formatScore, RATINGS } from "@/lib/ratings";
import { SINCE } from "@/lib/site";
import { SymbolHalf } from "./brand";
import { BooksyButton, WhatsAppButton } from "./cta";
import { CutText } from "./cut-text";
import { StarIcon } from "./icons";
import { useFinePointerDesktop } from "./motion";

const at = (s: number) => ({ "--at": s }) as CSSProperties;

/**
 * Hero, "metade homem, metade lobo". Intro, title cut and photo reveal are CSS
 * (hero.css) so they run at first paint. Motion adds the background symbol's
 * mouse tilt (desktop) and the scroll-linked exit: the halves part, the title
 * rises faster than the photo.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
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

      <div className="hero-body relative mx-auto grid min-h-svh max-w-[92rem] gap-10 px-5 pt-28 pb-28 sm:px-10 lg:grid-cols-12 lg:gap-0 lg:pb-20">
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

        <motion.div className="relative lg:col-span-5 lg:pl-12" style={live ? { y: photoY } : undefined}>
          <figure className="hx-frame grain relative aspect-[4/5] overflow-hidden lg:mt-10 lg:aspect-[3/4]" data-cursor="Ver">
            <Image
              src="/images/alcateia-site-equipe-tom-erika.webp"
              alt="Tom e Érika, os irmãos que comandam a Barbearia Alcateia, na loja da Freguesia"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="photo object-cover object-[50%_35%]"
            />
          </figure>
          <figcaption className="label mt-4 flex items-center justify-between text-mist">
            <span>Tom e Érika</span>
            <span>Desde {SINCE}</span>
          </figcaption>
        </motion.div>
      </div>
    </section>
  );
}
