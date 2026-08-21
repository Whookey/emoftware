import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Saniye cinsinden gecikme — sıralı (stagger) girişler için. */
  delay?: number;
  className?: string;
}

/**
 * Görüş alanına girince bir kez beliren blok.
 *
 * Sunucuda render edilir: tarayıcıya fazladan bileşen kodu gitmez.
 * Animasyon CSS'te tanımlı; sayfadaki tek IntersectionObserver
 * (bkz. RevealObserver) blok göründüğünde `data-reveal` değerini çevirir.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div
      data-reveal="hidden"
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
