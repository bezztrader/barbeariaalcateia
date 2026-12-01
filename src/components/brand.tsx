import { type SVGProps, useId } from "react";
import { SYMBOL_PATH, SYMBOL_SPLIT_X, SYMBOL_VIEWBOX } from "@/lib/symbol-path";

/** The Alcateia symbol (half man, half wolf), traced from the brand PNG. */
export function AlcateiaSymbol({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg viewBox={SYMBOL_VIEWBOX} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...props}>
      {title ? <title>{title}</title> : null}
      <path d={SYMBOL_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/**
 * One half of the symbol: "man" (left of the split line) or "wolf" (right).
 * Used by the intro, where each half is drawn and slides into the other.
 */
export function SymbolHalf({
  side,
  className = "",
  draw = false,
}: {
  side: "man" | "wolf";
  className?: string;
  /** render a stroke pass that CSS can draw (pathLength 1) */
  draw?: boolean;
}) {
  const id = `half-${side}-${useId().replace(/:/g, "")}`;
  const x = side === "man" ? 0 : SYMBOL_SPLIT_X;
  const w = side === "man" ? SYMBOL_SPLIT_X : 1116 - SYMBOL_SPLIT_X;
  return (
    <svg viewBox={SYMBOL_VIEWBOX} aria-hidden="true" className={className} overflow="visible">
      <defs>
        <clipPath id={id}>
          <rect x={x} y="-20" width={w} height="1500" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {draw ? <path className="half-stroke" d={SYMBOL_PATH} pathLength={1} fill="none" stroke="currentColor" strokeWidth="5" /> : null}
        <path className="half-fill" d={SYMBOL_PATH} fill="currentColor" fillRule="evenodd" />
      </g>
    </svg>
  );
}

/** Wordmark lockup for header and footer: symbol + BARBEARIA / ALCATEIA. */
export function Lockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <AlcateiaSymbol className="h-[1.6em] w-auto" />
      <span className="flex flex-col leading-none">
        <span className="display text-[1em] tracking-[0.04em]">Barbearia</span>
        <span className="label mt-[0.15em] text-[0.5em] tracking-[0.42em] text-red">Alcateia</span>
      </span>
    </span>
  );
}
