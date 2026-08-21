import { cn } from "@/lib/utils";

interface NeonBackdropProps {
  className?: string;
  /** Izgara dokusunu gizler. */
  grid?: boolean;
}

/**
 * Sayfaya derinlik veren arka plan: geniş neon ışıklar + ince ızgara.
 *
 * Işıklar tek bir katmanda, doğrudan radial-gradient olarak çiziliyor.
 * Eskiden bunlar üç ayrı `blur-[120px]` katmanıydı; telefonda her kaydırma
 * karesinde yeniden bulanıklaştırılıyorlardı. Görsel sonuç aynı, maliyet yok.
 * Yavaş süzülme yalnızca geniş ekranda ve hareket tercihi kapalı değilse çalışır.
 */
export function NeonBackdrop({ className, grid = true }: NeonBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {grid && <div className="bg-grid mask-fade absolute inset-0" />}

      <div className="bg-aurora absolute -inset-x-24 -top-24 bottom-0 lg:motion-safe:animate-drift" />

      {/* Alt kenarı zemine bağlayan yumuşak geçiş */}
      <div className="from-ink absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent" />
    </div>
  );
}
