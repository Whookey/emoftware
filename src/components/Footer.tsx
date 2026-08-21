import { ArrowUpRight, Mail } from "lucide-react";
import type { CSSProperties } from "react";

import { projects } from "@/data/projects";
import { contact, navLinks, site, socials } from "@/data/site";

import { Logo, socialIcons } from "./ui/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();

  /* Yayında olan projeler footer'da listelenir; adresi olmayanlar düz metin. */
  const liveProjects = projects.filter((project) => project.status === "live");

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      {/* Zeminden yükselen ışık */}
      <div
        aria-hidden="true"
        className="bg-glow pointer-events-none absolute -bottom-64 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2"
        style={{ "--glow": "rgba(139,92,246,0.18)" } as CSSProperties}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tablette tek sütuna düşüp sağ yarıyı boş bırakmasın diye sm'de iki sütun. */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12">
          {/* Marka */}
          <div className="sm:col-span-2 lg:col-span-5">
            <a href="#top" className="inline-block transition-opacity hover:opacity-80">
              <Logo />
            </a>

            <p className="text-fg-muted text-pretty-tr mt-5 max-w-sm text-[15px] leading-relaxed">
              Bağımsız bir yazılım atölyesi. Kendi ürünlerimizi geliştiriyor, aynı işi
              isteyen markalar için de baştan sona kuruyoruz.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="group text-fg-muted mt-6 inline-flex items-center gap-2.5 py-1 text-sm transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 transition-colors group-hover:text-cyan-300" />
              {contact.email}
            </a>

            {/* Sosyal ikonlar — liste boşsa satır hiç render edilmez */}
            {socials.length > 0 && (
              <ul className="mt-7 flex items-center gap-2.5">
                {socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  if (!Icon) return null;

                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="group relative grid h-10 w-10 place-items-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-white/55 transition-all duration-300 hover:border-violet-400/40 hover:text-white"
                      >
                        <Icon className="relative h-4 w-4" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Projeler */}
          <nav className="lg:col-span-3" aria-label="Projeler">
            <h2 className="text-fg-subtle font-mono text-[11px] tracking-[0.2em] uppercase">
              Projeler
            </h2>
            <ul className="mt-5 flex flex-col gap-3.5">
              {liveProjects.map((project) => (
                <li key={project.slug}>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-fg-muted inline-flex items-center gap-1.5 py-1 text-[15px] transition-colors hover:text-white"
                    >
                      {project.name}
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
                    </a>
                  ) : (
                    <span className="text-fg-muted inline-block py-1 text-[15px]">{project.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Site haritası */}
          <nav className="lg:col-span-2" aria-label="Site">
            <h2 className="text-fg-subtle font-mono text-[11px] tracking-[0.2em] uppercase">
              Site
            </h2>
            <ul className="mt-5 flex flex-col gap-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-fg-muted inline-block py-1 text-[15px] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Durum */}
          <div className="lg:col-span-2">
            <h2 className="text-fg-subtle font-mono text-[11px] tracking-[0.2em] uppercase">
              Durum
            </h2>
            <div className="mt-5 flex flex-col gap-3.5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Müsaitiz
              </span>
              <p className="text-fg-subtle text-[13px] leading-relaxed">{contact.location}</p>
            </div>
          </div>
        </div>

        {/* Alt bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] py-7 sm:flex-row">
          <p className="text-fg-subtle text-[13px]">
            © {year} {site.name}. Tüm hakları saklıdır.
          </p>

          <div className="flex items-center gap-6">
            <p className="text-fg-subtle font-mono text-[11px] tracking-[0.14em] uppercase">
              Türkiye&apos;de tasarlandı ve kodlandı
            </p>
            <a
              href="#top"
              className="text-fg-subtle group inline-flex items-center gap-1.5 py-1 text-[13px] transition-colors hover:text-white"
            >
              Yukarı
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
