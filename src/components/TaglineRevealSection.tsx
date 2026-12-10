"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const TAGLINE_LINES = [
  "Stop rebuilding the same plumbing",
  "across every codebase you ship",
  "and hunt real bottlenecks instead.",
] as const;

export default function TaglineRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const g = ensureGsap();
    const words = wordRefs.current.filter((w): w is HTMLSpanElement =>
      Boolean(w)
    );
    if (words.length === 0) return;

    if (prefersReducedMotion()) {
      g.set(words, { opacity: 1 });
      return;
    }

    g.set(words, { opacity: 0.28 });

    let activatedCount = 0;
    let rafId = 0;

    const evaluateProgress = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Trigger line sits at ~72% down the viewport as the user scrolls past
      const startY = vh * 0.85;
      const totalTravel = rect.height + vh * 0.35;
      const raw = (startY - rect.top) / Math.max(totalTravel, 1);
      const progress = Math.max(0, Math.min(1, raw));
      const targetCount = Math.round(progress * words.length);

      if (targetCount > activatedCount) {
        const newlyActive = words.slice(activatedCount, targetCount);
        g.to(newlyActive, {
          opacity: 1,
          duration: 0.55,
          stagger: 0.045,
          ease: "predd",
          overwrite: "auto",
        });
        activatedCount = targetCount;
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluateProgress);
    };

    // Initial check in case the page loads mid-scroll
    evaluateProgress();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  let runningIndex = 0;

  return (
    <section
      aria-label="Core product philosophy"
      className="bg-[#000000] py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div ref={containerRef} className="max-w-[680px]">
          <p className="caption-3 mb-4 text-[#D91F27]">Built to hunt</p>
          <h2 className="heading-2 text-[#FFFFFF]">
            {TAGLINE_LINES.map((line, lineIdx) => {
              const words = line.split(" ");
              return (
                <span key={line} className="block">
                  {words.map((word, wIdx) => {
                    const idx = runningIndex++;
                    const isLastInLine = wIdx === words.length - 1;
                    return (
                      <span key={`${lineIdx}-${wIdx}`}>
                        <span
                          ref={(el) => {
                            wordRefs.current[idx] = el;
                          }}
                          style={{ opacity: 0.28 }}
                          className="inline-block will-change-[opacity]"
                        >
                          {word}
                        </span>
                        {!isLastInLine ? " " : ""}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
