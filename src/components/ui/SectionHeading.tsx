import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Başlığın üstündeki küçük etiket. */
  eyebrow: string;
  title: string;
  /** Başlığın vurgulu (gradyanlı) son kelimesi. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered && "items-center text-center",
        className,
      )}
    >
      <Reveal>
        <span className="border-white/10 bg-white/[0.03] text-fg-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase backdrop-blur-sm">
          <span className="bg-neon-cyan relative flex h-1.5 w-1.5 rounded-full">
            <span className="bg-neon-cyan absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
          </span>
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={cn(
            "text-sheen max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl",
            centered && "mx-auto",
          )}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-gradient">{accent}</span>
            </>
          )}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "text-fg-muted text-pretty-tr max-w-2xl text-base leading-relaxed sm:text-lg",
              centered && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
