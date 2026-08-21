"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Saniye cinsinden gecikme — sıralı (stagger) girişler için. */
  delay?: number;
  /** Başlangıçtaki dikey ötelenme (px). */
  y?: number;
  /** Yatay ötelenme (px) — soldan/sağdan giriş için. */
  x?: number;
  className?: string;
}

/**
 * Görüş alanına girince bir kez çalışan yumuşak giriş animasyonu.
 * Kullanıcı "hareketi azalt" tercihini açtıysa animasyon tamamen atlanır.
 */
export function Reveal({ children, delay = 0, y = 24, x = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
