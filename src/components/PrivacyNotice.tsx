"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "@phosphor-icons/react";
import { updateAnalyticsConsent } from "@/lib/firebase";

const STORAGE_KEY = "predddev_privacy_ack";
const CHANGE_EVENT = "predddev-privacy-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export default function PrivacyNotice() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function acknowledge(choice: "essential" | "declined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors in restricted environments
    }
    void updateAnalyticsConsent(choice === "essential");
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy preference notice"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-md rounded-3xl border border-[#272727] bg-[#181818]/95 p-4 backdrop-blur-md md:left-auto"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#272727] bg-[#000000] text-[#D91F27]">
          <Cookie size={16} weight="bold" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-3">
          <p className="caption-2 text-[#D4D4D4]">
            PREDDDEV uses Firebase Analytics for traffic insights and Firestore
            for contact inquiries.{" "}
            <Link
              href="/privacy"
              className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#F03039]"
            >
              Read policy
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => acknowledge("essential")}
              className="rounded-lg bg-[#FFFFFF] px-3 py-2 button-xsm text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => acknowledge("declined")}
              className="rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 button-xsm text-[#A3A3A3] predd-transition-color hover:bg-[#272727] hover:text-[#FFFFFF] active:scale-[0.98]"
            >
              Disable analytics
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
