"use client";

import { Code, Quotes } from "@phosphor-icons/react";
import { TESTIMONIAL_PLACEHOLDERS, VERIFIED_SPECS } from "@/data/landing";
import { useScrollReveal } from "@/lib/gsap";

export default function ProofSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <section id="proof" className="bg-[#181818] py-16 md:py-24">
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="max-w-[680px]">
          <span className="caption-3 inline-block rounded-full border border-[#272727] bg-[#000000] px-3 py-1 text-[#9B9B9B]">
            Specs and proof
          </span>
          <h2 className="heading-2 mt-4 text-[#FFFFFF]">
            Verified builds and open placeholders
          </h2>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Real package details come straight from the workspace manifest.
            Community metrics and testimonials stay clearly marked until live
            figures are connected.
          </p>
        </div>

        {/* Verified Package Metrics + Marked Placeholders */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-[#272727] bg-[#000000] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="caption-3 text-[#9B9B9B]">{spec.label}</span>
                <Code
                  size={16}
                  weight="bold"
                  className="text-[#D91F27]"
                  aria-hidden="true"
                />
              </div>
              <p className="heading-5 mt-3 break-words font-mono text-[#FFFFFF]">
                {spec.value}
              </p>
              <p className="caption-4 mt-2 text-[#9B9B9B]">{spec.note}</p>
            </div>
          ))}
        </div>

        {/* Marked Testimonial Slots (B8 No Invented Facts) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
            <figure
              key={item.context}
              className="flex flex-col justify-between rounded-3xl border border-[#272727] bg-[#000000] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#272727] bg-[#181818] text-[#D91F27]">
                    <Quotes size={16} weight="bold" aria-hidden="true" />
                  </div>
                  <span className="caption-4 rounded-lg border border-[#272727] bg-[#181818] px-2 py-1 text-[#9B9B9B]">
                    {item.context}
                  </span>
                </div>

                <blockquote className="title-2 mt-4 font-mono text-[#D4D4D4]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-6 flex flex-col gap-1 rounded-lg border border-[#272727] bg-[#181818] p-3">
                <span className="body-4 font-mono text-[#FFFFFF]">
                  {item.author}
                </span>
                <span className="caption-4 font-mono text-[#9B9B9B]">
                  {item.role} · Slot {idx + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
