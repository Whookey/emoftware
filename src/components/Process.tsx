import { processSteps } from "@/data/services";

import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Process() {
  return (
    <section className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nasıl çalışıyorum"
          title="Dört adım,"
          accent="sürpriz yok."
          description="Her adımda ne olduğunu görüyorsun. İşin sonunda ortaya ne çıkacağını merak ederek beklemek zorunda kalmıyorsun."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.07} className="h-full">
              <li className="bg-ink/90 group relative h-full list-none p-7 transition-colors duration-500 hover:bg-white/[0.025]">
                {/* Üstte beliren neon çizgi */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-violet-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                />

                <span className="text-fg-subtle font-mono text-xs tracking-[0.2em] transition-colors duration-500 group-hover:text-violet-300">
                  {step.step}
                </span>

                <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-white">
                  {step.title}
                </h3>

                <p className="text-fg-muted text-pretty-tr mt-3 text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
