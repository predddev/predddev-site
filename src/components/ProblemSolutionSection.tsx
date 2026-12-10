"use client";

import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { useScrollReveal } from "@/lib/gsap";

const FRICTION_POINTS = [
  "Rewriting DOM selectors every time a layout shifts",
  "Losing half downloaded media bundles on mobile drops",
  "Shipping heavy video clips or 3D engines for simple poses",
] as const;

const SOLUTION_POINTS = [
  "Schema driven scraping built for predictable repeat runs",
  "Queue ordered transfers with byte range recovery",
  "Pure Dart procedural poses driven by joint angles",
] as const;

export default function ProblemSolutionSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="problem"
      className="bg-[#181818] py-16 md:py-24"
    >
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 max-w-[680px]">
          <span className="caption-3 inline-block rounded-full border border-[#272727] bg-[#1F1F1F] px-3 py-1 text-[#9B9B9B]">
            Why PREDDDEV exists
          </span>
          <h2 className="heading-2 mt-4 text-[#FFFFFF]">
            Stop burning sprint hours on plumbing
          </h2>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Most teams spend days stitching together brittle parsers, retry
            loops, and heavy asset wrappers before writing product logic.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#272727] bg-[#000000] p-4 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#272727] bg-[#181818] text-[#9B9B9B]">
                <WarningCircle size={18} weight="bold" aria-hidden="true" />
              </div>
              <h3 className="title-1 text-[#FFFFFF]">The usual friction</h3>
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {FRICTION_POINTS.map((point) => (
                <li
                  key={point}
                  className="body-6 rounded-lg border border-[#272727] bg-[#181818] p-4 text-[#A3A3A3]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#272727] bg-[#1F1F1F] p-4 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D91F27] bg-[#181818] text-[#F03039]">
                <CheckCircle size={18} weight="bold" aria-hidden="true" />
              </div>
              <h3 className="title-1 text-[#FFFFFF]">The PREDDDEV way</h3>
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {SOLUTION_POINTS.map((point) => (
                <li
                  key={point}
                  className="body-5 rounded-lg border border-[#272727] bg-[#181818] p-4 text-[#FFFFFF]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
