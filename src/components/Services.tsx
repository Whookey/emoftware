import { Check } from "lucide-react";

import { services } from "@/data/services";
import { getAccent } from "@/lib/accents";
import { cn } from "@/lib/utils";

import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-28 py-24 sm:py-32">
      {/* Bölümü ayıran ince ışık çizgisi */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Yetkinlikler"
          title="Uçtan uca"
          accent="ürün geliştirme."
          description="Fikrin ilk taslağından canlı ortamdaki ilk kullanıcısına kadar tüm süreci tek ekiple yürütüyoruz."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const accent = getAccent(service.accent);
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.06} className="h-full">
                <article
                  className={cn(
                    "group bg-surface/30 relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] p-7 backdrop-blur-sm",
                    "transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.03]",
                    accent.hoverBorder,
                  )}
                >
                  {/* Köşeden sızan neon */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-50"
                    style={{ background: accent.hex }}
                  />

                  {/* İkon */}
                  <span
                    className={cn(
                      "relative grid h-12 w-12 place-items-center rounded-xl border transition-all duration-500",
                      accent.softBg,
                      accent.border,
                    )}
                  >
                    <Icon className={cn("h-5.5 w-5.5", accent.text)} strokeWidth={1.75} />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-60"
                      style={{ background: accent.hex }}
                    />
                  </span>

                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.015em] text-white">
                    {service.title}
                  </h3>

                  <p className="text-fg-muted text-pretty-tr mt-3 text-[15px] leading-relaxed">
                    {service.description}
                  </p>

                  {/* mt-auto: açıklama uzunlukları farklı olsa da
                      tüm kartlarda liste aynı hizada başlar. */}
                  <ul className="mt-auto flex flex-col gap-2.5 border-t border-white/[0.06] pt-5">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="text-fg-subtle flex items-center gap-2.5 text-[13px]"
                      >
                        <Check
                          className={cn("h-3.5 w-3.5 shrink-0", accent.text)}
                          strokeWidth={2.5}
                        />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
