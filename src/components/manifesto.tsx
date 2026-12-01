"use client";

import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "./motion";

const TEXT =
  "Em *2017* a gente abriu a porta na *Freguesia* com uma ideia: corte bem feito, papo bom e cliente que vira da casa. *Nove* anos depois, o espaço evoluiu, a técnica evoluiu e o cuidado continua o mesmo. Metade *tradição*, metade *atitude*. Isso é a *Alcateia.*";

function Word({ word, key_, p, range }: { word: string; key_: boolean; p: MotionValue<number>; range: [number, number] }) {
  const lit = useTransform(p, range, [0, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <span className="text-paper/15">{word}</span>
      <motion.span aria-hidden="true" className={`absolute inset-0 ${key_ ? "text-red-hot" : "text-paper"}`} style={{ opacity: lit }}>
        {word}
      </motion.span>
    </span>
  );
}

/** 01 · Manifesto: words go from grey to white, keywords to red, as you scroll. */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const words = TEXT.split(" ");
  const plain = TEXT.replace(/\*/g, "");

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="relative bg-ink">
      <div className="mx-auto grid max-w-[92rem] gap-10 px-5 py-32 sm:px-10 lg:grid-cols-12 lg:py-44">
        <div className="lg:col-span-3">
          <p className="label flex items-center gap-3 text-mist">
            <span className="text-red-label">01</span>
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            <span id="manifesto-title">Tradição que evolui</span>
          </p>
        </div>
        <div ref={ref} className="lg:col-span-9">
          <p className="sr-only">{plain}</p>
          <p aria-hidden="true" className="display text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[1.02]">
            {reduce
              ? words.map((w, i) => (
                  <span key={i} className={`mr-[0.26em] inline-block ${w.startsWith("*") ? "text-red-hot" : "text-paper"}`}>
                    {w.replace(/\*/g, "")}
                  </span>
                ))
              : words.map((w, i) => (
                  <Word
                    key={i}
                    word={w.replace(/\*/g, "")}
                    key_={w.startsWith("*")}
                    p={scrollYProgress}
                    range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
                  />
                ))}
          </p>
        </div>
      </div>
    </section>
  );
}
