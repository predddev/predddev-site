"use client";

import { asset } from "@/lib/asset";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GithubLogo, Moon, Sun } from "@phosphor-icons/react";
import { PRIMARY_CTA_LABEL, SITE_LINKS } from "@/data/landing";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const NAV_ITEMS = [
  { id: "tools", label: "Tools", href: "#tools" },
  { id: "predd3d", label: "predd3d", href: "/predd3d" },
  { id: "workflow", label: "Workflow", href: "#workflow" },
  { id: "proof", label: "Proof", href: "#proof" },
  { id: "faq", label: "FAQ", href: "#faq" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("predddev_theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("predddev_theme", next);
    } catch {
      // Ignore storage errors
    }
  };
  const [activeId, setActiveId] = useState<string>("top");
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  // Track current section in view so nav indicates current position (B9)
  useEffect(() => {
    const ids = ["top", ...NAV_ITEMS.map((item) => item.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and animate mobile menu items sequentially (B7: 24px rise, 60ms step, <=400ms total)
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;

    const g = ensureGsap();
    const reduced = prefersReducedMotion();
    const items = linksRef.current.filter((el): el is HTMLAnchorElement =>
      Boolean(el)
    );

    if (reduced) {
      g.set(items, { opacity: 1, y: 0 });
      return () => {
        document.body.style.overflow = "";
      };
    }

    g.fromTo(
      items,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        stagger: 0.06,
        ease: "predd",
        clearProps: "transform",
      }
    );

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FFFFFF] focus:px-3 focus:py-2 button-sm focus:text-[#000000]"
      >
        Skip to content
      </a>

      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex w-fit max-w-full items-center gap-4 md:gap-6 rounded-full border border-[#272727] bg-[#181818]/85 px-3 py-2 backdrop-blur-md"
        >
          <Link
            href="#top"
            onClick={() => setMenuOpen(false)}
            aria-label="PREDDDEV home"
            className="flex items-center gap-2 rounded-full pr-2 predd-transition-color hover:opacity-90 active:scale-[0.98]"
          >
            <Image
              src={asset("/PREDDDEV_circle.png")}
              alt="PREDDDEV circular emblem"
              width={32}
              height={32}
              priority
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="title-4 tracking-tight text-[#FFFFFF]">
              PREDDDEV
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`title-4 rounded-full px-3 py-2 predd-transition-color ${
                    isActive
                      ? "bg-[#272727] text-[#FFFFFF]"
                      : "text-[#9B9B9B] hover:bg-[#1F1F1F] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#272727] bg-[#1F1F1F] text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
            >
              {theme === "dark" ? (
                <Sun size={16} weight="bold" aria-hidden="true" />
              ) : (
                <Moon size={16} weight="bold" aria-hidden="true" />
              )}
            </button>

          <a
            href={SITE_LINKS.githubOrg}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-3 py-2 button-sm text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden relative flex h-8 w-8 items-center justify-center rounded-full border border-[#272727] bg-[#1F1F1F] text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
          >
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
            <span
              aria-hidden="true"
              className={`absolute h-[2px] w-4 rounded-full bg-[#FFFFFF] predd-transition-pos ${
                menuOpen
                  ? "translate-y-0 rotate-45"
                  : "-translate-y-1 rotate-0"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-[2px] w-4 rounded-full bg-[#FFFFFF] predd-transition-pos ${
                menuOpen
                  ? "translate-y-0 -rotate-45"
                  : "translate-y-1 rotate-0"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Full-Height Drawer Panel (B7) */}
      <div
        id="mobile-nav-panel"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 h-dvh w-full bg-[#000000]/95 backdrop-blur-xl md:hidden predd-transition-pos ${
          menuOpen
            ? "pointer-events-auto opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 -translate-y-4"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-8">
          <div className="flex flex-col gap-4">
            <span className="caption-3 uppercase tracking-widest text-[#9B9B9B]">
              Navigation
            </span>
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  ref={(el) => {
                    linksRef.current[idx] = el;
                  }}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`heading-4 rounded-2xl border px-4 py-4 predd-transition-color ${
                    activeId === item.id
                      ? "border-[#D91F27] bg-[#181818] text-[#FFFFFF]"
                      : "border-[#272727] bg-[#181818] text-[#D4D4D4] hover:bg-[#1F1F1F] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={SITE_LINKS.githubOrg}
                target="_blank"
                rel="noreferrer"
                ref={(el) => {
                  linksRef.current[NAV_ITEMS.length] = el;
                }}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="mt-4 inline-flex items-center justify-between rounded-xl bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
              >
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#272727] bg-[#181818] p-4">
            <Image
              src={asset("/PREDDDEV_circle.png")}
              alt="PREDDDEV mark"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="title-4 text-[#FFFFFF]">PREDDDEV</span>
              <span className="caption-4 text-[#9B9B9B]">
                Developer tools. Built to hunt.
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
