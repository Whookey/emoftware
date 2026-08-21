import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import { contact } from "@/data/site";

import { Reveal } from "./ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-28 pt-10 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-white/[0.09] px-6 py-20 text-center sm:px-16">
            {/* Neon zemin */}
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="bg-ink absolute inset-0" />
              <div className="bg-grid absolute inset-0 opacity-70" />
              <div
                className="animate-pulse-glow absolute -top-24 left-1/2 h-[34rem] w-[48rem] -translate-x-1/2 blur-[110px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(139,92,246,0.55) 0%, rgba(34,211,238,0.20) 45%, transparent 72%)",
                }}
              />
              <div
                className="absolute -bottom-32 left-1/2 h-[24rem] w-[38rem] -translate-x-1/2 blur-[110px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(217,70,239,0.30) 0%, transparent 70%)",
                }}
              />
            </div>

            {/* Üst kenardaki neon çizgi */}
            <span
              aria-hidden="true"
              className="absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/80 to-transparent"
            />

            <span className="glass text-fg-muted inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {contact.availability}
            </span>

            <h2 className="text-sheen mx-auto mt-8 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl md:text-6xl">
              <span className="block">Bir fikriniz mi var?</span>
              <span className="text-gradient mt-1 block">Konuşalım.</span>
            </h2>

            <p className="text-fg-muted text-pretty-tr mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
              Yeni bir ürün, mevcut bir sistemin yeniden inşası ya da sadece bir fikir —
              nereden başlarsanız başlayın, birlikte netleştirelim.
            </p>

            <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* `isolate` şart: üst karttaki stacking context yüzünden
                  negatif z-index'li gradyan katmanları aksi halde gizleniyor. */}
              <a
                href={`mailto:${contact.email}`}
                className="group relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl px-7 py-4 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.025] active:scale-[0.99] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-30 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-70 blur-xl transition-all duration-500 group-hover:opacity-100 group-hover:blur-2xl"
                />
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-7 py-4 text-[15px] font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 hover:bg-white/[0.07] hover:text-white sm:w-auto"
              >
                Önce projelere bak
                <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
              </a>
            </div>

            <p className="text-fg-subtle mt-10 inline-flex items-center gap-2 font-mono text-xs">
              <MapPin className="h-3.5 w-3.5" />
              {contact.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
