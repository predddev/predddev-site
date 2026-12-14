"use client";

import { asset } from "@/lib/asset";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle, GithubLogo, TerminalWindow } from "@phosphor-icons/react";
import {
  HERO_PROOF_LINE,
  PRIMARY_CTA_LABEL,
  SITE_LINKS,
  TOOL_MODULES,
} from "@/data/landing";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bannerCardRef = useRef<HTMLDivElement>(null);
  const cmdTextRef = useRef<HTMLSpanElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Staggered GSAP hero entrance on mount
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const g = ensureGsap();
    const reduced = prefersReducedMotion();
    const targets = root.querySelectorAll("[data-hero-stagger]");
    const banner = bannerCardRef.current;

    if (reduced) {
      g.set(targets, { opacity: 1, y: 0 });
      if (banner) g.set(banner, { opacity: 1, scale: 1 });
      return;
    }

    const ctx = g.context(() => {
      g.fromTo(
        targets,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "predd",
          clearProps: "transform",
        }
      );

      if (banner) {
        g.fromTo(
          banner,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            delay: 0.16,
            ease: "predd",
            clearProps: "transform",
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Desktop pointer magnetic 3D tilt on the PREDDDEV_enhanced banner (transform only)
  useEffect(() => {
    const card = bannerCardRef.current;
    if (!card || prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const g = ensureGsap();
    const rotX = g.quickTo(card, "rotationX", { duration: 0.5, ease: "predd" });
    const rotY = g.quickTo(card, "rotationY", { duration: 0.5, ease: "predd" });

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotX(-py * 6);
      rotY(px * 6);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // GSAP subtle switch animation when changing active command preview
  useEffect(() => {
    const el = cmdTextRef.current;
    if (!el || prefersReducedMotion()) return;
    const g = ensureGsap();
    g.fromTo(
      el,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.32, ease: "predd", clearProps: "transform" }
    );
  }, [selectedIdx]);

  const activeTool = TOOL_MODULES[selectedIdx];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-[#000000] pt-24 pb-16 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Outcome Headline + Subheadline + Single Primary CTA + Proof */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2 rounded-full border border-[#272727] bg-[#181818] px-3 py-1"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D91F27]"
              />
              <span className="caption-3 text-[#D4D4D4]">
                Open source developer suite
              </span>
            </div>

            <h1
              data-hero-stagger
              className="heading-1 hero-heading-gradient max-w-[680px]"
            >
              Ship apps
              <br />
              skip setup
            </h1>

            <p
              data-hero-stagger
              className="title-2 max-w-[680px] text-[#A3A3A3]"
            >
              PREDDDEV builds focused Flutter packages, structured scrapers,
              and resumable downloaders for developers who prefer shipping real
              products over rebuilding plumbing.
            </p>

            <div data-hero-stagger className="flex flex-col items-start gap-4 pt-2">
              <a
                href={SITE_LINKS.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
              >
                <GithubLogo size={18} weight="bold" aria-hidden="true" />
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 text-[#9B9B9B]">
                <CheckCircle
                  size={16}
                  weight="fill"
                  className="shrink-0 text-[#D91F27]"
                  aria-hidden="true"
                />
                <span className="caption-2">{HERO_PROOF_LINE}</span>
              </div>
            </div>
          </div>

          {/* Right Column: PREDDDEV_enhanced.png Hero Banner */}
          <div className="lg:col-span-6" style={{ perspective: "1000px" }}>
            <div
              ref={bannerCardRef}
              className="rounded-3xl border border-[#272727] bg-[#181818] p-3"
            >
              <div className="overflow-hidden rounded-xl border border-[#272727] bg-[#000000]">
                <Image
                  src={asset("/PREDDDEV_enhanced.png")}
                  alt="PREDDDEV developer tools banner"
                  width={3200}
                  height={2400}
                  priority
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-col gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] p-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 pl-1">
                    <TerminalWindow
                      size={16}
                      weight="bold"
                      className="text-[#D91F27]"
                      aria-hidden="true"
                    />
                    <span className="caption-3 text-[#FFFFFF]">
                      Quick command
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Preview tool command"
                    className="flex flex-wrap items-center gap-1"
                  >
                    {TOOL_MODULES.map((tool, index) => {
                      const active = selectedIdx === index;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedIdx(index)}
                          className={`rounded-sm px-2 py-1 button-xsm predd-transition-color ${
                            active
                              ? "bg-[#313131] text-[#FFFFFF]"
                              : "bg-transparent text-[#9B9B9B] hover:bg-[#272727] hover:text-[#FFFFFF]"
                          }`}
                        >
                          {tool.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="overflow-x-auto rounded-sm border border-[#272727] bg-[#000000] px-3 py-2">
                  <code className="caption-4 font-mono whitespace-nowrap text-[#F03039]">
                    <span ref={cmdTextRef} className="inline-block">
                      $ {activeTool.installCmd}
                    </span>
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
