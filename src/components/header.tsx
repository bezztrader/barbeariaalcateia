"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { BOOKSY_URL } from "@/lib/site";
import { Lockup } from "./brand";
import { EASE } from "./motion";

const NAV = [
  { href: "#casa", label: "A casa" },
  { href: "#servicos", label: "Serviços" },
  { href: "#resultados", label: "Resultados" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#onde", label: "Como chegar" },
];

/** Transparent at the top; compacts with a blurred black bar on scroll. */
export function Header() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 40));
  const t = { duration: 0.4, ease: EASE };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 origin-top border-b border-paper/10 bg-ink/75 backdrop-blur-md"
        initial={false}
        animate={{ opacity: compact ? 1 : 0, scaleY: compact ? 0.8 : 1 }}
        transition={t}
      />
      <motion.div
        className="relative mx-auto flex h-20 max-w-[92rem] items-center justify-between gap-6 px-5 sm:px-10"
        initial={false}
        animate={{ y: compact ? -8 : 0 }}
        transition={t}
      >
        <a href="#topo" className="flex min-h-12 items-center text-paper">
          <motion.span className="block origin-left" initial={false} animate={{ scale: compact ? 0.88 : 1 }} transition={t}>
            <Lockup className="text-[1.35rem]" />
            <span className="sr-only">, início</span>
          </motion.span>
        </a>
        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="label flex gap-1 text-[0.82rem]">
            {NAV.map((n) => (
              <li key={n.href}>
                <a className="inline-flex min-h-12 items-center px-3 text-paper/80 transition-colors hover:text-red-hot" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={BOOKSY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cut btn-red label hidden min-h-12 items-center px-5 text-[0.85rem] tracking-[0.16em] md:inline-flex"
        >
          Agendar
          <span className="sr-only">no Booksy (abre em nova aba)</span>
        </a>
      </motion.div>
    </header>
  );
}
