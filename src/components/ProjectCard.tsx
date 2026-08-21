"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";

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
}

const statusStyles: Record<Project["status"], string> = {
  live: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  beta: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
  development: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  concept: "border-white/15 bg-white/[0.06] text-white/60",
};

export function ProjectCard({ project, index, className }: ProjectCardProps) {
  const accent = getAccent(project.accent);
  const isLive = Boolean(project.url);

  const categoryLabel =
    projectCategories.find((category) => category.id === project.category)?.label ??
    project.category;

  /* İmleci takip eden neon spotlight */
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, ${accent.hex}1f, transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  }

  function handleMouseLeave() {
    mouseX.set(-400);
    mouseY.set(-400);
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.07, 0.35),
        ease: [0.16, 1, 0.3, 1],
        layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group bg-surface/40 relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] backdrop-blur-sm",
        "transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1",
        /* Geniş (öne çıkan) kartlar xl'de yatay yerleşime geçer —
           yoksa 16:10 kapak kartı aşırı uzatır ve grid dengesizleşir. */
        project.featured && "xl:flex-row",
        accent.hoverBorder,
        className,
      )}
      style={
        {
          "--glow": accent.hex,
        } as React.CSSProperties
      }
    >
      {/* İmleç spotlight'ı */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* Üst kenardaki neon çizgi */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-6 top-0 h-px bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          accent.line,
        )}
      />

      {/* Dışa taşan yumuşak parlama */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px -z-20 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: accent.hex }}
      />

      {/* ---------------- Kapak ---------------- */}
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]",
          project.featured &&
            "xl:aspect-auto xl:w-[56%] xl:shrink-0 xl:border-r xl:border-b-0",
        )}
      >
        <Image
          src={project.cover}
          alt={`${project.name} kapak görseli`}
          fill
          sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />

        {/* Alt karartma — rozetlerin okunurluğu için */}
        <div className="from-ink/90 via-ink/10 absolute inset-0 bg-gradient-to-t to-transparent" />

        {/* Durum ve kategori rozetleri */}
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase backdrop-blur-md",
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

          <span className="inline-flex items-center rounded-full border border-white/12 bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white/70 uppercase backdrop-blur-md">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* ---------------- İçerik ---------------- */}
      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          project.featured && "xl:justify-center xl:p-9",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-[1.4rem]">
              {project.name}
            </h3>
            <p className={cn("mt-1.5 text-sm leading-snug", accent.text)}>{project.tagline}</p>
          </div>

          <span
            className={cn(
              "mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300",
              isLive && "group-hover:border-white/25 group-hover:bg-white/[0.1]",
            )}
          >
            <ArrowUpRight
              className={cn(
                "h-4 w-4 text-white/45 transition-all duration-300",
                isLive && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                isLive && "group-hover:text-white",
              )}
            />
          </span>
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

          {isLive ? (
            <span className="text-fg-muted flex items-center gap-1.5 font-mono text-xs transition-colors duration-300 group-hover:text-white">
              {project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
          ) : (
            <span className="text-fg-subtle font-mono text-xs">Yakında</span>
          )}
        </div>
      </div>

      {/* Kartın tamamını tıklanabilir yapan erişilebilir bağlantı */}
      {isLive && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 rounded-2xl"
        >
          <span className="sr-only">{project.name} projesini yeni sekmede aç</span>
        </a>
      )}
    </motion.article>
  );
}
