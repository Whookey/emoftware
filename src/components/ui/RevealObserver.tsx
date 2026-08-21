"use client";

import { useEffect } from "react";

import { observeReveals } from "@/lib/reveal";

/**
 * Sayfadaki tüm "görünce belir" bloklarını bir kez izlemeye alır.
 * Ekrana hiçbir şey basmaz; tek işi ortak izleyiciyi başlatmak.
 */
export function RevealObserver() {
  useEffect(() => {
    observeReveals();
  }, []);

  return null;
}
