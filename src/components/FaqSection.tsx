"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { FAQ_ITEMS } from "@/data/landing";
import { ensureGsap, prefersReducedMotion, useScrollReveal } from "@/lib/gsap";

export default function FaqSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (openIndex === null) return;
    const panel = answerRefs.current[openIndex];
    if (!panel || prefersReducedMotion()) return;

    const g = ensureGsap();
    g.fromTo(
      panel,
      { opacity: 0, y: -8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "predd",
        clearProps: "transform",
      }
    );
  }, [openIndex]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="bg-[#000000] py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="caption-3 inline-block rounded-full border border-[#272727] bg-[#181818] px-3 py-1 text-[#9B9B9B]">
              FAQ
            </span>
            <h2 className="heading-2 mt-4 max-w-[680px] text-[#FFFFFF]">
              Common developer questions
            </h2>
            <p className="body-3 mt-4 text-[#A3A3A3]">
              Everything you need to know before dropping PREDDDEV packages or
              automation modules into production.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-3xl border border-[#272727] bg-[#181818] p-4"
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((cur) => (cur === idx ? null : idx))
                    }
                    className="flex w-full items-center justify-between gap-4 rounded-lg text-left predd-transition-color hover:text-[#FFFFFF] active:scale-[0.99]"
                  >
                    <span className="title-3 text-[#FFFFFF]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-[#FFFFFF] predd-transition-pos ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <CaretDown size={16} weight="bold" />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      ref={(el) => {
                        answerRefs.current[idx] = el;
                      }}
                      className="pt-3"
                    >
                      <p className="body-6 text-[#A3A3A3]">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
