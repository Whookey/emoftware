"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import { useRef, type CSSProperties, type PointerEvent } from "react";

import {
  type Project,
  projectCategories,
  projectStatusLabels,
} from "@/data/projects";
import { getAccent } from "@/lib/accents";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Grid içindeki sırası — giriş animasyonunu kademelendirir. */
  index: number;
  /** Grid yerleşimi için dışarıdan verilen sınıflar (örn. sütun genişliği). */
  className?: string;
  /** Listenin başındaki kart: tam genişlikte, kapak solda, yazı sağda. */
  hero?: boolean;
}

const statusStyles: Record<Project["status"], string> = {
  live: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  beta: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
};

export function ProjectCard({ project, index, className, hero }: ProjectCardProps) {
  const accent = getAccent(project.accent);
  const hasLink = Boolean(project.url);

  const categoryLabel =
    projectCategories.find((category) => category.id === project.category)?.label ??
    project.category;

  /* İmleci takip eden neon spotlight.
     Konum React state'i yerine doğrudan CSS değişkenine yazılıyor:
     fare her kıpırdadığında bileşen yeniden render edilmiyor. Ölçüm de
     kare başına bir kez (rAF içinde) yapılıyor, dokunmatikte hiç çalışmıyor. */
  const frame = useRef(0);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || frame.current) return;

    const card = event.currentTarget;
    const { clientX, clientY } = event;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${clientX - bounds.left}px`);
      card.style.setProperty("--my", `${clientY - bounds.top}px`);
    });
  }

  return (
    <article
      data-reveal="hidden"
      onPointerMove={handlePointerMove}
      className={cn(
        "group bg-surface/40 relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08]",
        "transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1",
        /* Kahraman kart md'den itibaren yatay yerleşime geçer —
           yoksa 16:10 kapak kartı aşırı uzatır ve grid dengesizleşir. */
        hero && "md:flex-row",
        accent.hoverBorder,
        className,
      )}
      style={
        {
          "--glow": accent.hex,
          "--reveal-delay": `${Math.min(index * 0.07, 0.28)}s`,
        } as CSSProperties
      }
    >
      {/* İmleç spotlight'ı */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0px), color-mix(in srgb, var(--glow) 14%, transparent), transparent 72%)",
        }}
      />

      {/* Üst kenardaki neon çizgi */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-6 top-0 h-px bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          accent.line,
        )}
      />

      {/* ---------------- Kapak ---------------- */}
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]",
          hero && "md:aspect-auto md:w-[54%] md:shrink-0 md:border-r md:border-b-0",
        )}
      >
        {/* Kapaklar hafif birer SVG. Statik dışa aktarımda Next'in görüntü
            bileşeni zaten optimizasyon yapmıyor; düz <img> hem daha az kod
            hem de tarayıcının kendi lazy-load'u demek. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />

        {/* Alt karartma — rozetlerin okunurluğu için */}
        <div className="from-ink/90 via-ink/10 absolute inset-0 bg-gradient-to-t to-transparent" />

        {/* Durum ve kategori rozetleri */}
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase",
              statusStyles[project.status],
            )}
          >
            {project.status === "live" ? (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
            ) : (
              <Clock className="h-2.5 w-2.5" />
            )}
            {projectStatusLabels[project.status]}
          </span>

          <span className="inline-flex items-center rounded-full border border-white/12 bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white/70 uppercase">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* ---------------- İçerik ---------------- */}
      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          hero && "md:justify-center md:p-8 lg:p-10",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3
              className={cn(
                "font-semibold tracking-[-0.02em] text-white",
                hero ? "text-2xl sm:text-3xl" : "text-xl sm:text-[1.4rem]",
              )}
            >
              {project.name}
            </h3>
            <p className={cn("mt-1.5 text-sm leading-snug", accent.text)}>{project.tagline}</p>
          </div>

          {/* Ok yalnızca gidilecek bir adres varsa: yoksa tıklanır sanılıyor. */}
          {hasLink && (
            <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/[0.1]">
              <ArrowUpRight className="h-4 w-4 text-white/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </span>
          )}
        </div>

        <p className="text-fg-muted text-pretty-tr mt-4 text-[15px] leading-relaxed">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 flex flex-col gap-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="text-fg-subtle flex items-start gap-2.5 text-[13px]">
                <span
                  className={cn("mt-[7px] h-1 w-1 shrink-0 rounded-full", accent.dot)}
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {/* Teknolojiler */}
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="text-fg-muted rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] transition-colors duration-300 group-hover:border-white/12"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Alt bilgi */}
        <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <span className="text-fg-subtle font-mono text-xs">{project.year}</span>

          {hasLink ? (
            <span className="text-fg-muted flex items-center gap-1.5 font-mono text-xs transition-colors duration-300 group-hover:text-white">
              {project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
          ) : (
            <span className="text-fg-subtle font-mono text-xs">Adresi yakında</span>
          )}
        </div>
      </div>

      {/* Kartın tamamını tıklanabilir yapan erişilebilir bağlantı */}
      {hasLink && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 rounded-2xl"
        >
          <span className="sr-only">{project.name} projesini yeni sekmede aç</span>
        </a>
      )}
    </article>
  );
}
