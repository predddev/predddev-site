"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function ensureGsap() {
  if (typeof window === "undefined") return gsap;
  if (!registered) {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("predd", "0.22, 1, 0.36, 1");
    registered = true;
  }
  return gsap;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Triggers a single GSAP reveal (32px vertical rise + opacity fade) via IntersectionObserver.
 * Never replays when scrolling back up and collapses to opacity-only under reduced motion.
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const g = ensureGsap();
    const reduced = prefersReducedMotion();

    if (reduced) {
      g.set(el, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    g.set(el, { opacity: 0, y: 32 });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            g.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "predd",
              clearProps: "transform",
            });
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
