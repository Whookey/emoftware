"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

import { Logo } from "./ui/BrandIcons";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

/** Hangi bölümün görünür olduğunu izler — aktif bağlantıyı vurgulamak için. */
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const active = useActiveSection();

  /* Kaydırma: okuma çubuğu doğrudan DOM'a yazılır (state yok, render yok),
     ölçüm kare başına bir kez yapılır. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;

      progress.current?.style.setProperty("transform", `scaleX(${Math.min(ratio, 1)})`);
      setScrolled((value) => {
        const next = window.scrollY > 16;
        return next === value ? value : next;
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* Mobil menü açıkken arka planın kaymasını engelle */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Bölüm bağlantıları: yumuşak kaydır, adres çubuğunda #hash bırakma */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!anchor || !href || !href.startsWith("#")) return;

      const id = href.slice(1);
      const target = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !target) return;

      event.preventDefault();
      setOpen(false);
      (target ?? document.body).scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  /* Sayfa #hash ile açıldıysa adres çubuğunu temizle */
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  /* Escape ile kapat */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className={cn(
              "relative flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
              scrolled
                ? "glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.9)]"
                : "border border-transparent bg-transparent",
            )}
          >
            {/* Okuma ilerlemesi — menünün alt kenarında ince neon çizgi */}
            <span
              ref={progress}
              aria-hidden="true"
              className={cn(
                "absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 transition-opacity duration-500",
                scrolled ? "opacity-100" : "opacity-0",
              )}
            />

            <a
              href="#top"
              aria-label={`${site.name} — ana sayfa`}
              className="shrink-0 transition-opacity hover:opacity-80"
            >
              <Logo />
            </a>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = active === link.href.replace("#", "");

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative rounded-lg border px-3.5 py-2 text-sm transition-colors duration-300",
                        isActive
                          ? "border-white/10 bg-white/[0.06] text-white"
                          : "text-fg-muted border-transparent hover:text-white",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="group relative isolate hidden overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-violet-400/40 hover:bg-white/[0.08] sm:inline-flex sm:items-center sm:gap-1.5"
              >
                Çalışalım
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
                aria-expanded={open}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.09] md:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobil menü — kapalıyken `invisible`, böylece arka plan bulanıklığı
          hiç boyanmıyor; açılış/kapanış tamamen CSS geçişi. */}
      <div
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 transition-opacity duration-300 md:hidden",
          open ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <button
          type="button"
          aria-label="Menüyü kapat"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="bg-ink/85 absolute inset-0 backdrop-blur-xl"
        />

        <nav className="relative flex h-full flex-col justify-center px-8">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className={cn(
                  "transition-all duration-300",
                  open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
                )}
                style={{ transitionDelay: open ? `${0.06 + index * 0.05}s` : "0s" }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-white/[0.07] py-4 text-3xl font-semibold tracking-tight text-white/90 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-6 w-6 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet-400" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className={cn(
              "mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 px-6 py-4 text-base font-semibold text-white shadow-[0_0_40px_-8px_rgba(139,92,246,0.8)] transition-all duration-300",
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            )}
            style={{ transitionDelay: open ? "0.28s" : "0s" }}
          >
            Birlikte çalışalım
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </>
  );
}
