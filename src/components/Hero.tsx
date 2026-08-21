import { ArrowRight, ArrowUpRight } from "lucide-react";

import { getProjectStats } from "@/data/projects";
import { hero } from "@/data/site";

import { NeonBackdrop } from "./ui/NeonBackdrop";

/**
 * Giriş animasyonunu kademelendirir.
 * Animasyonun kendisi CSS'te (`animate-rise`); burada yalnızca sırası veriliyor.
 */
function rise(step: number) {
  return { animationDelay: `${0.08 + step * 0.09}s` };
}

export function Hero() {
  const stats = getProjectStats();

  const statItems = [
    { value: `${stats.live}`, label: "Yayında olan proje" },
    { value: `${stats.technologies}`, label: "Kullandığım teknoloji" },
    { value: "1", label: "Kişilik ekip" },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20 sm:pt-36"
    >
      <NeonBackdrop />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Etiket */}
          <div className="animate-rise" style={rise(0)}>
            <span className="glass text-fg-muted inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {hero.eyebrow}
            </span>
          </div>

          {/* Ana başlık */}
          {/* Telefonda 2.5rem: bu boyutta başlık, yedek yazı tipiyle de Inter ile de
              aynı sayıda satıra sığıyor. Daha büyüğünde Inter yüklenince başlık bir
              satır uzayıp altındaki her şeyi aşağı itiyordu (CLS). */}
          <h1 className="mt-8 max-w-5xl text-[2.5rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <span className="text-sheen animate-rise block" style={rise(1)}>
              {hero.titleLines[0]}
            </span>
            <span className="animate-rise relative mt-1 block" style={rise(2)}>
              <span className="text-gradient">{hero.titleLines[1]}</span>
              {/* Başlığın arkasından vuran neon yansıma */}
              <span
                aria-hidden="true"
                className="animate-pulse-glow pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-40 -translate-y-1/2"
                style={{
                  background:
                    "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(139,92,246,0.42), rgba(34,211,238,0.12) 55%, transparent 78%)",
                }}
              />
            </span>
          </h1>

          {/* Açıklama */}
          <p
            className="text-fg-muted text-pretty-tr animate-rise mt-8 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={rise(3)}
          >
            {hero.description}
          </p>

          {/* Eylem düğmeleri */}
          <div
            className="animate-rise mt-11 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
            style={rise(4)}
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
                className="absolute inset-0 -z-30 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100"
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
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-7 py-3.5 text-[15px] font-medium text-white/85 transition-colors duration-300 hover:border-cyan-400/35 hover:bg-white/[0.07] hover:text-white sm:w-auto"
            >
              {hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </a>
          </div>

          {/* Sayaçlar */}
          <dl
            className="animate-rise mt-20 grid w-full max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-3"
            style={rise(5)}
          >
            {statItems.map((stat) => (
              <div
                key={stat.label}
                className="bg-ink/85 group flex flex-col items-center gap-1.5 px-4 py-6 transition-colors duration-300 hover:bg-white/[0.03]"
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
          </dl>
        </div>
      </div>

      {/* Kaydırma göstergesi */}
      <div
        aria-hidden="true"
        className="animate-rise pointer-events-none absolute inset-x-0 bottom-7 hidden justify-center lg:flex"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-white/15 p-1.5">
          <span className="animate-scroll-hint h-1.5 w-1 rounded-full bg-white/60" />
        </span>
      </div>
    </section>
  );
}
