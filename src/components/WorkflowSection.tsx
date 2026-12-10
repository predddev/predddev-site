"use client";

import { useEffect, useRef } from "react";
import { WORKFLOW_STEPS } from "@/data/landing";
import { ensureGsap, prefersReducedMotion, useScrollReveal } from "@/lib/gsap";

export default function WorkflowSection() {
  const headerRef = useScrollReveal<HTMLDivElement>(0.12);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const g = ensureGsap();
    const cards = grid.querySelectorAll("[data-step-card]");
    if (cards.length === 0) return;

    if (prefersReducedMotion()) {
      g.set(cards, { opacity: 1, y: 0 });
      return;
    }

    g.set(cards, { opacity: 0, y: 32 });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            g.to(cards, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "predd",
              clearProps: "transform",
            });
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="workflow" className="bg-[#000000] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div ref={headerRef} className="max-w-[680px]">
          <span className="caption-3 inline-block rounded-full border border-[#272727] bg-[#181818] px-3 py-1 text-[#9B9B9B]">
            How it works
          </span>
          <h2 className="heading-2 mt-4 text-[#FFFFFF]">
            Three steps from repo to release
          </h2>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Skip multi week infrastructure wiring. Pull the exact module you
            need and ship directly into your existing codebase.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              data-step-card
              className="flex flex-col justify-between rounded-3xl border border-[#272727] bg-[#181818] p-4"
            >
              <div>
                <span className="caption-3 inline-block rounded-lg border border-[#272727] bg-[#000000] px-2 py-1 font-mono text-[#F03039]">
                  Step {step.stepNumber}
                </span>
                <h3 className="heading-5 mt-4 text-[#FFFFFF]">{step.title}</h3>
                <p className="body-6 mt-2 text-[#A3A3A3]">{step.description}</p>
              </div>

              <div className="mt-6 overflow-x-auto rounded-lg border border-[#272727] bg-[#000000] px-3 py-2">
                <code className="caption-4 break-all font-mono text-[#D4D4D4]">
                  $ {step.command}
                </code>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
