import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { NeonBackdrop } from "@/components/ui/NeonBackdrop";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6">
      <NeonBackdrop />

      <div className="relative text-center">
        <p className="text-gradient font-mono text-[7rem] leading-none font-semibold tracking-tighter sm:text-[10rem]">
          404
        </p>

        <h1 className="text-sheen mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Bu sayfa henüz yazılmadı.
        </h1>

        <p className="text-fg-muted mx-auto mt-4 max-w-md text-base leading-relaxed">
          Aradığınız adres taşınmış ya da hiç var olmamış olabilir. Ana sayfadan devam edebilirsiniz.
        </p>

        <Link
          href="/"
          className="group relative isolate mt-10 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.025]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-30 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
