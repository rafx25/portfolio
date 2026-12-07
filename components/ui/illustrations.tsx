import { cn } from "@/lib/utils";

// ds-allow-hardcode: SVG geometry and animation offsets, not design values.
// Decorative drawings of a developer at work. Colors come from the theme
// tokens, motion from the dev-* classes in globals.css.

/** The large scene in the About section. */
export function DeskScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={cn("block h-auto w-full", className)} aria-hidden>
      <rect x="30" y="226" width="340" height="10" rx="3" className="fill-border-strong" />
      <rect x="60" y="236" width="8" height="56" className="fill-border-strong" />
      <rect x="332" y="236" width="8" height="56" className="fill-border-strong" />

      <rect x="196" y="96" width="150" height="100" rx="8" strokeWidth="2" className="fill-background stroke-accent" />
      <rect x="262" y="196" width="18" height="30" className="fill-border-strong" />
      <rect x="212" y="114" width="70" height="6" rx="3" className="dev-part dev-line fill-accent" />
      <rect x="224" y="130" width="96" height="6" rx="3" className="dev-part dev-line fill-muted-foreground" style={{ animationDelay: "0.5s" }} />
      <rect x="224" y="146" width="58" height="6" rx="3" className="dev-part dev-line fill-foreground" style={{ animationDelay: "1s" }} />
      <rect x="212" y="162" width="84" height="6" rx="3" className="dev-part dev-line fill-accent" style={{ animationDelay: "1.5s" }} />

      <rect x="74" y="140" width="14" height="96" rx="6" className="fill-surface-muted" />
      <path d="M92 140 Q88 196 102 228 L152 228 Q158 184 148 140 Z" className="fill-accent" />
      <g className="dev-part dev-head">
        <circle cx="122" cy="112" r="24" className="fill-skin" />
        <path d="M98 110 Q100 82 126 84 Q148 86 146 106 Q132 98 112 104 Z" className="fill-hair" />
      </g>
      <path d="M142 168 L208 202" strokeWidth="12" strokeLinecap="round" className="dev-part dev-tap stroke-accent opacity-80" />
      <path d="M134 180 L202 214" strokeWidth="12" strokeLinecap="round" className="dev-part dev-tap dev-tap-late stroke-accent" />
      <rect x="180" y="214" width="70" height="8" rx="3" className="fill-muted-foreground" />

      <rect x="44" y="200" width="22" height="26" rx="3" className="fill-foreground" />
      <path d="M50 194 q-3 -7 0 -12" strokeWidth="2" fill="none" className="dev-steam stroke-muted-foreground" />
      <path d="M58 194 q3 -7 0 -12" strokeWidth="2" fill="none" className="dev-steam stroke-muted-foreground" style={{ animationDelay: "1.1s" }} />
    </svg>
  );
}

/** The small figure on the hero's "currently building" card. */
export function TypingFigure({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" className={cn("h-14 w-20 shrink-0", className)} aria-hidden>
      <rect x="34" y="8" width="40" height="28" rx="3" className="fill-background stroke-accent" />
      <rect x="39" y="14" width="22" height="3" className="dev-part dev-line fill-accent" />
      <rect x="42" y="21" width="26" height="3" className="dev-part dev-line fill-muted-foreground" style={{ animationDelay: "0.5s" }} />
      <rect x="39" y="28" width="16" height="3" className="dev-part dev-line fill-foreground" style={{ animationDelay: "1s" }} />
      <rect x="28" y="36" width="52" height="4" rx="2" className="fill-border-strong" />
      <g className="dev-part dev-head">
        <circle cx="14" cy="18" r="7" className="fill-foreground" />
      </g>
      <path d="M6 54 V34 Q6 27 14 27 Q22 27 22 34 V40" className="fill-accent" />
      <path d="M20 34 L36 37" strokeWidth="4" strokeLinecap="round" className="dev-part dev-tap stroke-accent" />
    </svg>
  );
}

/** Stands in for a screenshot on the mobile app, which has none yet. */
export function PhoneScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 140" className={cn("h-40", className)} aria-hidden>
      <rect x="4" y="4" width="72" height="132" rx="12" strokeWidth="2" className="fill-background stroke-accent" />
      <rect x="14" y="20" width="52" height="16" rx="3" className="fill-accent" />
      <rect x="14" y="44" width="52" height="10" rx="3" className="dev-part dev-line fill-border-strong" />
      <rect x="14" y="60" width="52" height="10" rx="3" className="dev-part dev-line fill-border-strong" style={{ animationDelay: "0.4s" }} />
      <rect x="14" y="76" width="52" height="10" rx="3" className="dev-part dev-line fill-border-strong" style={{ animationDelay: "0.8s" }} />
      <rect x="14" y="110" width="52" height="12" rx="6" className="fill-foreground" />
    </svg>
  );
}
