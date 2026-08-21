"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { getProjectStats } from "@/data/projects";
import { hero } from "@/data/site";

import { NeonBackdrop } from "./ui/NeonBackdrop";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const stats = getProjectStats();

  const statItems = [
    { value: `${stats.total}`, label: "Aktif proje" },
    { value: `${stats.live}`, label: "Yayında" },
    { value: `${stats.inProgress}`, label: "Geliştirmede" },
    { value: `${stats.technologies}`, label: "Teknoloji" },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20 sm:pt-36"
    >
      <NeonBackdrop />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Etiket */}
          <motion.div variants={item}>
            <span className="glass text-fg-muted inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Ana başlık */}
          <h1 className="mt-8 max-w-5xl text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <motion.span variants={item} className="text-sheen block">
              {hero.titleLines[0]}
            </motion.span>
            <motion.span variants={item} className="relative mt-1 block">
              <span className="text-gradient">{hero.titleLines[1]}</span>
              {/* Başlığın arkasından vuran neon yansıma */}
              <span
                aria-hidden="true"
                className="animate-pulse-glow pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-24 -translate-y-1/2 blur-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(139,92,246,0.55), rgba(34,211,238,0.18) 55%, transparent 75%)",
                }}
              />
            </motion.span>
          </h1>

          {/* Açıklama */}
          <motion.p
            variants={item}
            className="text-fg-muted text-pretty-tr mt-8 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* Eylem düğmeleri */}
          <motion.div
            variants={item}
            className="mt-11 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          >
            <a
              href={hero.primaryCta.href}
              className="group relative isolate inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.025] active:scale-[0.99] sm:w-auto"
            >
              {/* Gradyan yüzey */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500"
              />
              {/* Hover'da güçlenen neon hale */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-30 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-60 blur-xl transition-all duration-500 group-hover:opacity-100 group-hover:blur-2xl"
              />
              {/* Üstten geçen parlama */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-b from-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-7 py-3.5 text-[15px] font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 hover:bg-white/[0.07] hover:text-white sm:w-auto"
            >
              {hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </a>
          </motion.div>

          {/* Sayaçlar */}
          <motion.dl
            variants={item}
            className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-4"
          >
            {statItems.map((stat) => (
              <div
                key={stat.label}
                className="bg-ink/80 group flex flex-col items-center gap-1.5 px-4 py-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.03]"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-3xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-300">
                  {stat.value}
                </dd>
                <span className="text-fg-subtle text-[11px] tracking-[0.14em] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Kaydırma göstergesi */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-7 hidden justify-center lg:flex"
      >
        <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            animate={reduceMotion ? {} : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-white/60"
          />
        </span>
      </motion.div>
    </section>
  );
}
