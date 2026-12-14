"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CloudArrowDown,
  Copy,
  Crosshair,
  Cube,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import Link from "next/link";
import { SITE_LINKS, BENEFITS_LIST, TOOL_MODULES, type ToolModule } from "@/data/landing";
import { ensureGsap, prefersReducedMotion, useScrollReveal } from "@/lib/gsap";

type CategoryFilter = "All" | ToolModule["category"];
const CATEGORIES: CategoryFilter[] = ["All", "Flutter", "Scraping", "Downloads"];

function ToolIcon({ id }: { id: ToolModule["id"] }) {
  if (id === "predd3d") {
    return <Cube size={20} weight="bold" aria-hidden="true" />;
  }
  if (id === "scrapers") {
    return <Crosshair size={20} weight="bold" aria-hidden="true" />;
  }
  return <CloudArrowDown size={20} weight="bold" aria-hidden="true" />;
}

export default function ToolsSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.1);
  const gridRef = useRef<HTMLDivElement>(null);

  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const filteredModules = TOOL_MODULES.filter((tool) => {
    const matchesCat = category === "All" || tool.category === category;
    const matchesQuery =
      normalized.length === 0 ||
      tool.name.toLowerCase().includes(normalized) ||
      tool.summary.toLowerCase().includes(normalized) ||
      tool.category.toLowerCase().includes(normalized);
    return matchesCat && matchesQuery;
  });

  function handleCategoryChange(next: CategoryFilter) {
    if (next === category) return;
    setCategory(next);
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 200);
  }

  // Animate cards softly when filter completes
  useEffect(() => {
    if (isLoading || !gridRef.current || prefersReducedMotion()) return;
    const cards = gridRef.current.querySelectorAll("[data-tool-card]");
    if (cards.length === 0) return;
    const g = ensureGsap();
    g.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "predd",
        clearProps: "transform",
      }
    );
  }, [category, normalized, isLoading]);

  async function handleCopy(tool: ToolModule) {
    setCopyErrorId(null);
    try {
      await navigator.clipboard.writeText(tool.installCmd);
      setCopiedId(tool.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === tool.id ? null : cur));
      }, 2000);
    } catch {
      setCopyErrorId(tool.id);
    }
  }

  return (
    <section id="tools" className="bg-[#000000] py-16 md:py-24">
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <span className="caption-3 inline-block rounded-full border border-[#272727] bg-[#181818] px-3 py-1 text-[#9B9B9B]">
              Core toolkit
            </span>
            <h2 className="heading-2 mt-4 text-[#FFFFFF]">
              Sharp modules built for real shipping speed
            </h2>
            <p className="body-3 mt-4 text-[#A3A3A3]">
              Every package solves one engineering bottleneck cleanly. Drop in
              what you need and keep full control of the source.
            </p>
          </div>
        </div>

        {/* Outcome Driven Benefits Grid (A5) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {BENEFITS_LIST.map((item) => (
            <div
              key={item.lead}
              className="rounded-2xl border border-[#272727] bg-[#181818] p-4"
            >
              <h3 className="body-4 text-[#FFFFFF]">{item.lead}</h3>
              <p className="body-6 mt-2 text-[#9B9B9B]">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Filter & Search Bar (B9 interactive states) */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-3 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter tools by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-lg px-3 py-2 button-sm predd-transition-color active:scale-[0.98] ${
                    active
                      ? "bg-[#FFFFFF] text-[#000000]"
                      : "bg-[#1F1F1F] text-[#A3A3A3] hover:bg-[#272727] hover:text-[#FFFFFF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <label htmlFor="tool-filter-input" className="sr-only">
              Filter modules by keyword
            </label>
            <MagnifyingGlass
              size={16}
              weight="bold"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9B9B9B]"
              aria-hidden="true"
            />
            <input
              id="tool-filter-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter modules"
              className="body-6 w-full rounded-lg border border-[#272727] bg-[#000000] py-2 pr-8 pl-8 text-[#FFFFFF] placeholder:text-[#737373]"
            />
            {query.length > 0 && (
              <button
                type="button"
                aria-label="Clear filter"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-sm p-1 text-[#9B9B9B] predd-transition-color hover:bg-[#272727] hover:text-[#FFFFFF]"
              >
                <X size={14} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Loading Skeleton State (B9) */}
        {isLoading ? (
          <div
            aria-label="Loading tool modules"
            className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="flex flex-col gap-4 rounded-3xl border border-[#272727] bg-[#181818] p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="skeleton-pulse h-8 w-8 rounded-lg" />
                  <div className="skeleton-pulse h-6 w-24 rounded-lg" />
                </div>
                <div className="skeleton-pulse h-6 w-40 rounded-lg" />
                <div className="skeleton-pulse h-16 w-full rounded-lg" />
                <div className="skeleton-pulse h-24 w-full rounded-lg" />
              </div>
            ))}
          </div>
        ) : filteredModules.length === 0 ? (
          /* Composed Empty State (B9) */
          <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-[#272727] bg-[#181818] px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#272727] bg-[#1F1F1F] text-[#9B9B9B]">
              <MagnifyingGlass size={24} weight="bold" aria-hidden="true" />
            </div>
            <h3 className="heading-6 mt-4 text-[#FFFFFF]">
              No matching modules found
            </h3>
            <p className="body-6 mt-2 max-w-[440px] text-[#9B9B9B]">
              Reset your filter or browse all PREDDDEV packages, scrapers, and
              queue downloaders.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-6 rounded-lg bg-[#FFFFFF] px-3 py-2 button-sm text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
            >
              Show all tools
            </button>
          </div>
        ) : (
          /* Tool Cards Grid */
          <div
            ref={gridRef}
            className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {filteredModules.map((tool) => {
              const isCopied = copiedId === tool.id;
              const hasCopyErr = copyErrorId === tool.id;

              return (
                <article
                  key={tool.id}
                  data-tool-card
                  className="flex flex-col justify-between rounded-3xl border border-[#272727] bg-[#181818] p-4 predd-transition-color hover:border-[#313131] hover:bg-[#1F1F1F]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-[#F03039]">
                        <ToolIcon id={tool.id} />
                      </div>
                      <span className="caption-3 rounded-lg border border-[#272727] bg-[#000000] px-2 py-1 text-[#D4D4D4]">
                        {tool.status}
                      </span>
                    </div>

                    <h3 className="heading-5 mt-6 text-[#FFFFFF]">
                      {tool.name}
                    </h3>
                    <p className="body-6 mt-2 text-[#A3A3A3]">{tool.summary}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {tool.specs.map((spec) => (
                        <span
                          key={spec}
                          className="caption-4 rounded-lg border border-[#272727] bg-[#000000] px-2 py-1 text-[#9B9B9B]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <div className="rounded-lg border border-[#272727] bg-[#000000] p-3">
                      <div className="flex items-center justify-between gap-2 pb-2">
                        <span className="caption-4 text-[#9B9B9B]">
                          Command
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(tool)}
                          aria-label={`Copy ${tool.name} install command`}
                          className="inline-flex items-center gap-1 rounded-none border border-[#272727] bg-[#181818] px-2 py-1 button-xsm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                size={12}
                                weight="bold"
                                className="text-[#4CFF80]"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} weight="bold" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words text-xs leading-4 text-[#F03039]">
                        <code>{tool.snippet}</code>
                      </pre>
                    </div>

                    {hasCopyErr && (
                      <p role="alert" className="caption-4 text-[#F03039]">
                        Clipboard access failed. Copy the command directly from
                        the block above.
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {tool.id === "predd3d" && (
                        <>
                          <Link
                            href={SITE_LINKS.predd3dPage}
                            className="inline-flex flex-1 items-center justify-between rounded-lg bg-[#FFFFFF] px-3 py-2 button-sm text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
                          >
                            <span>What is predd3d</span>
                            <ArrowUpRight
                              size={16}
                              weight="bold"
                              aria-hidden="true"
                            />
                          </Link>
                          <a
                            href={SITE_LINKS.predd3dPub}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:border-[#313131] hover:bg-[#272727] active:scale-[0.98]"
                          >
                            <span>pub.dev</span>
                            <ArrowUpRight
                              size={16}
                              weight="bold"
                              aria-hidden="true"
                            />
                          </a>
                        </>
                      )}
                      <a
                        href={tool.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-between rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:border-[#313131] hover:bg-[#272727] active:scale-[0.98] ${
                          tool.id === "predd3d" ? "" : "w-full"
                        }`}
                      >
                        <span>
                          {tool.id === "predd3d" ? "GitHub" : "View repository"}
                        </span>
                        <ArrowUpRight
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
