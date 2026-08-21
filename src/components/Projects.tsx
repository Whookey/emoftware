"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import {
  getProjectFilters,
  getProjectsByCategory,
  type ProjectCategoryId,
} from "@/data/projects";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type FilterId = ProjectCategoryId | "all";

export function Projects() {
  const filters = useMemo(() => getProjectFilters(), []);
  const [active, setActive] = useState<FilterId>("all");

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

  return (
    <section id="projects" className="relative scroll-mt-28 py-24 sm:py-32">
      {/* Bölüm arka planı */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 -left-56 h-[36rem] w-[36rem] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.22) 0%, transparent 68%)",
          }}
        />
        <div
          className="absolute -right-40 bottom-1/4 h-[34rem] w-[34rem] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(217,70,239,0.20) 0%, transparent 68%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ekosistem"
          title="Kurduğumuz"
          accent="ürünler."
          description="Her biri gerçek bir ihtiyaçtan doğmuş, uçtan uca kendi geliştirdiğimiz projeler. Ekosistem büyümeye devam ediyor."
        />

        {/* Filtreler */}
        <Reveal delay={0.2} className="mt-12">
          <LayoutGroup id="project-filters">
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
                      "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-300",
                      isActive ? "text-white" : "text-fg-muted hover:text-white",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-white/12 bg-gradient-to-b from-white/[0.14] to-white/[0.05] shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
                      />
                    )}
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
          </LayoutGroup>
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 [grid-auto-flow:dense] md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                className={cn(project.featured && "xl:col-span-2")}
              />
            ))}
          </AnimatePresence>

          {/* Büyümeye devam eden ekosistemi anlatan şerit — grid'in tamamını kaplar */}
          <motion.div layout className="md:col-span-2 xl:col-span-3">
            <div className="group flex flex-col items-center gap-5 rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.015] px-8 py-10 text-center transition-colors duration-500 hover:border-violet-400/30 hover:bg-white/[0.03] sm:flex-row sm:text-left">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-500 group-hover:border-violet-400/40 group-hover:shadow-[0_0_28px_-6px_rgba(139,92,246,0.9)]">
                <Plus className="h-5 w-5 text-white/40 transition-colors duration-500 group-hover:text-violet-300" />
              </span>
              <div>
                <p className="text-sm font-medium text-white/80">Sıradaki proje</p>
                <p className="text-fg-subtle mt-1.5 text-[13px] leading-relaxed">
                  Ekosistem sürekli büyüyor — yeni ürünler şu anda geliştirme aşamasında.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
