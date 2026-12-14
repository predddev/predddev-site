"use client";

import { useEffect, useRef } from "react";
import {
  getFirebaseAnalytics,
  trackCardClick,
  trackPageVisit,
} from "@/lib/firebase";

export default function FirebaseInit() {
  const trackedRef = useRef(false);

  useEffect(() => {
    void getFirebaseAnalytics();

    if (!trackedRef.current) {
      trackedRef.current = true;
      void trackPageVisit(window.location.pathname);
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("a, button, [data-track]") as
        | HTMLElement
        | null;
      if (!clickable) return;

      const label =
        clickable.getAttribute("data-track") ||
        clickable.getAttribute("aria-label") ||
        clickable.textContent?.trim() ||
        "unknown";
      const href =
        clickable instanceof HTMLAnchorElement ? clickable.href : undefined;
      const category = clickable.closest("section")?.id || "global";

      void trackCardClick(label, category, href);
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
