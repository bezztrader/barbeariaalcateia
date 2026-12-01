"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { BOOKSY_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { useFinePointerDesktop } from "./motion";

const MAGNET = { stiffness: 220, damping: 22, mass: 0.6 };

/** Light magnetic pull on desktop mice; the red fill cut is CSS (.btn-cut). */
function Magnetic({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const on = useFinePointerDesktop() && !reduce;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, MAGNET);
  const y = useSpring(my, MAGNET);
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!on) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width / 2)) * 0.18)));
    my.set(Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * 0.18)));
  };
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={move}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={on ? { x, y } : undefined}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export function BooksyButton({ children = "Agendar no Booksy", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <Magnetic href={BOOKSY_URL} className={`btn-cut btn-red inline-flex min-h-14 items-center gap-3 px-7 text-lg font-bold ${className}`}>
      <span className="label text-[0.95rem] tracking-[0.16em]">{children}</span>
      <ArrowIcon className="size-5" />
      <span className="sr-only">(abre o Booksy em nova aba)</span>
    </Magnetic>
  );
}

export function WhatsAppButton({ children = "Dúvidas? WhatsApp", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <Magnetic href={WHATSAPP_URL} className={`btn-cut btn-ghost inline-flex min-h-14 items-center gap-3 px-6 ${className}`}>
      <WhatsAppIcon className="size-5" />
      <span className="label text-[0.95rem] tracking-[0.16em]">{children}</span>
      <span className="sr-only">(abre o WhatsApp em nova aba)</span>
    </Magnetic>
  );
}

export function InstagramButton({ className = "" }: { className?: string }) {
  return (
    <Magnetic href={INSTAGRAM_URL} className={`btn-cut btn-ghost inline-flex min-h-12 items-center gap-3 px-5 ${className}`}>
      <InstagramIcon className="size-5" />
      <span className="font-semibold">{INSTAGRAM_HANDLE}</span>
      <span className="sr-only">no Instagram (abre em nova aba)</span>
    </Magnetic>
  );
}

/**
 * Contact dock. Phones: a bottom bar with "Agendar" (Booksy) + WhatsApp.
 * Desktop: the green WhatsApp button, bottom right.
 */
export function ContactDock() {
  const reduce = useReducedMotion();
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_auto] gap-2 border-t border-rule bg-ink/90 p-2 backdrop-blur md:hidden" style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}>
        <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer" className="btn-red label flex min-h-12 items-center justify-center gap-2 text-[0.95rem] tracking-[0.16em]">
          Agendar
          <ArrowIcon className="size-5" />
          <span className="sr-only">no Booksy (abre em nova aba)</span>
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (abre em nova aba)" className="fab flex size-12 items-center justify-center rounded-full">
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp (abre em nova aba)"
        className="fab fixed right-6 bottom-6 z-50 hidden size-15 items-center justify-center rounded-full md:flex"
        whileHover={reduce ? undefined : { y: -3 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <WhatsAppIcon className="size-8" />
      </motion.a>
    </>
  );
}
