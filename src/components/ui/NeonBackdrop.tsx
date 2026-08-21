import { cn } from "@/lib/utils";

interface NeonBackdropProps {
  className?: string;
  /** Izgara dokusunu gizler. */
  grid?: boolean;
}

/**
 * Sayfaya derinlik veren arka plan katmanı: geniş çaplı radial neon
 * yansımalar + ince teknik ızgara. Tamamen CSS — JavaScript maliyeti yok.
 */
export function NeonBackdrop({ className, grid = true }: NeonBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {grid && <div className="bg-grid mask-fade absolute inset-0" />}

      {/* Mor ana ışık — başlığın arkasından vurur */}
      <div
        className="animate-drift absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.42) 0%, rgba(139,92,246,0.10) 45%, transparent 70%)",
        }}
      />

      {/* Siyan yan ışık */}
      <div
        className="animate-drift-slow absolute top-24 -left-32 h-[32rem] w-[32rem] rounded-full opacity-50 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.35) 0%, rgba(34,211,238,0.08) 50%, transparent 70%)",
        }}
      />

      {/* Fuşya karşı ışık */}
      <div
        className="animate-drift absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full opacity-45 blur-[120px]"
        style={{
          animationDelay: "-8s",
          background:
            "radial-gradient(circle, rgba(217,70,239,0.32) 0%, rgba(217,70,239,0.08) 50%, transparent 70%)",
        }}
      />

      {/* Alt kenarı zemine bağlayan yumuşak geçiş */}
      <div className="from-ink absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent" />
    </div>
  );
}
