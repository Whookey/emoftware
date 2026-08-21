import type { CSSProperties } from "react";

import { getAllTech } from "@/data/projects";
import { techStack } from "@/data/services";

import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Kesintisiz akan teknoloji şeridi. */
function TechMarquee() {
  /* Projelerde fiilen kullanılan teknolojiler — veri dosyasından türetilir. */
  const items = getAllTech();
  /* Kesintisiz döngü için liste iki kez basılır. */
  const loop = [...items, ...items];

  return (
    <div className="mask-x relative flex overflow-hidden py-2">
      <div className="animate-marquee flex w-max shrink-0 items-center gap-3">
        {loop.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            aria-hidden={index >= items.length ? "true" : undefined}
            className="text-fg-muted flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.025] px-5 py-2.5 font-mono text-sm whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32">
      {/* Arka plan dokusu */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots mask-fade absolute inset-0 opacity-60" />
        <div
          className="bg-glow absolute top-1/2 left-1/2 h-[34rem] w-[56rem] -translate-x-1/2 -translate-y-1/2"
          style={{ "--glow": "rgba(139,92,246,0.16)" } as CSSProperties}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Teknoloji"
          title="Kullandığımız"
          accent="araçlar."
          description="Yeni çıktığı için değil; işi gördüğü ve yıllar sonra da bakımı yapılabildiği için seçilen araçlar."
          align="center"
        />

        {/* Akan şerit */}
        <Reveal delay={0.12} className="mt-14">
          <TechMarquee />
        </Reveal>

        {/* Katmanlara göre gruplanmış yığın */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.07} className="h-full">
              <div className="bg-ink/90 group h-full p-7 transition-colors duration-500 hover:bg-white/[0.02]">
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-shadow duration-500 group-hover:shadow-[0_0_12px_2px_rgba(139,92,246,0.9)]" />
                  <h3 className="text-fg-subtle font-mono text-[11px] tracking-[0.2em] uppercase">
                    {group.label}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-fg-muted text-[15px] transition-colors duration-300 group-hover:text-white/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
