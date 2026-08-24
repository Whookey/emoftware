"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import {
  getProjectFilters,
  getProjectsByCategory,
  type ProjectCategoryId,
} from "@/data/projects";
import { observeReveals } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type FilterId = ProjectCategoryId | "all";

/* Liste değişmediği için filtreler bir kez hesaplanır. */
const filters = getProjectFilters();

export function Projects() {
  const [active, setActive] = useState<FilterId>("all");
  const grid = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    const list = getProjectsByCategory(active);
    /* Öne çıkanlar başa gelsin, ardından yeniden eskiye */
    return [...list].sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      return b.year - a.year;
    });
  }, [active]);

  /* Filtre değişince listeye yeni giren kartları da belirme sırasına al. */
  useEffect(() => {
    observeReveals(grid.current);
  }, [active]);

  return (
    <section id="projects" className="relative scroll-mt-28 py-24 sm:py-32">
      {/* Bölüm arka planı — bulanıklık filtresi yok, düz gradyan */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bg-glow absolute top-1/4 -left-72 h-[40rem] w-[40rem]"
          style={{ "--glow": "rgba(34,211,238,0.14)" } as CSSProperties}
        />
        <div
          className="bg-glow absolute -right-56 bottom-1/4 h-[38rem] w-[38rem]"
          style={{ "--glow": "rgba(217,70,239,0.13)" } as CSSProperties}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projeler"
          title="Yayında olan"
          accent="işler."
          description="Her biri gerçek bir ihtiyaçtan doğdu ve baştan sona kendi bünyemizde geliştirildi. Yenileri geldikçe buraya eklenecek."
        />

        {/* Filtreler */}
        <Reveal delay={0.15} className="mt-12">
          <div
            role="tablist"
            aria-label="Proje kategorileri"
            className="glass inline-flex flex-wrap items-center gap-1 rounded-2xl p-1.5"
          >
            {filters.map((filter) => {
              const isActive = active === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(filter.id as FilterId)}
                  className={cn(
                    "relative cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "border border-white/12 bg-gradient-to-b from-white/[0.14] to-white/[0.05] text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
                      : "text-fg-muted border border-transparent hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {filter.label}
                    <span
                      className={cn(
                        "font-mono text-[10px] transition-colors duration-300",
                        isActive ? "text-cyan-300" : "text-fg-subtle",
                      )}
                    >
                      {filter.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div
          ref={grid}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* İlk sıradaki proje vitrin: tam satır kaplar, kapağı solda durur.
              Kalanlar ikişerli gider — böylece ızgarada boş göz kalmıyor. */}
          {visible.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              hero={index === 0}
              className={cn(index === 0 && "md:col-span-2")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
