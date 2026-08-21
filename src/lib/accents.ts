import type { AccentKey } from "@/data/projects";

/**
 * Neon vurgu paleti.
 *
 * Sınıf isimleri BİLEREK tam metin olarak yazılmıştır — Tailwind kaynak
 * dosyalarını tarayarak sınıf üretir, dolayısıyla `text-${renk}-400` gibi
 * dinamik birleştirmeler derlemede kaybolur. Parlama (glow) efektleri ise
 * satır içi stil ile verildiği için `hex` değeri de burada tutulur.
 */
export interface AccentStyle {
  /** Ana neon rengin HEX karşılığı — gölge ve gradyanlarda kullanılır. */
  hex: string;
  /** Metin rengi. */
  text: string;
  /** Dolu nokta / küçük gösterge. */
  dot: string;
  /** Yumuşak arka plan dolgusu. */
  softBg: string;
  /** Kenarlık rengi. */
  border: string;
  /** Hover durumundaki kenarlık — `hover:` öneki dahil, literal yazılmalı. */
  hoverBorder: string;
  /** Üstteki ince gradyan çizgi. */
  line: string;
}

export const accents: Record<AccentKey, AccentStyle> = {
  cyan: {
    hex: "#22d3ee",
    text: "text-cyan-300",
    dot: "bg-cyan-400",
    softBg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
    hoverBorder: "hover:border-cyan-400/35",
    line: "from-transparent via-cyan-400 to-transparent",
  },
  violet: {
    hex: "#8b5cf6",
    text: "text-violet-300",
    dot: "bg-violet-400",
    softBg: "bg-violet-400/10",
    border: "border-violet-400/30",
    hoverBorder: "hover:border-violet-400/35",
    line: "from-transparent via-violet-400 to-transparent",
  },
  fuchsia: {
    hex: "#d946ef",
    text: "text-fuchsia-300",
    dot: "bg-fuchsia-400",
    softBg: "bg-fuchsia-400/10",
    border: "border-fuchsia-400/30",
    hoverBorder: "hover:border-fuchsia-400/35",
    line: "from-transparent via-fuchsia-400 to-transparent",
  },
  emerald: {
    hex: "#34d399",
    text: "text-emerald-300",
    dot: "bg-emerald-400",
    softBg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
    hoverBorder: "hover:border-emerald-400/35",
    line: "from-transparent via-emerald-400 to-transparent",
  },
  amber: {
    hex: "#fbbf24",
    text: "text-amber-300",
    dot: "bg-amber-400",
    softBg: "bg-amber-400/10",
    border: "border-amber-400/30",
    hoverBorder: "hover:border-amber-400/35",
    line: "from-transparent via-amber-400 to-transparent",
  },
};

/** Bilinmeyen bir anahtar gelirse mor'a düşer. */
export function getAccent(key: AccentKey | undefined): AccentStyle {
  return accents[key ?? "violet"] ?? accents.violet;
}
