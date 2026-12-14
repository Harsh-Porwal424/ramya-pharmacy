"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Back-to-top button that appears after scrolling. On phones it sits above
 * the sticky MobileActionBar (which carries Call / WhatsApp / Directions).
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Back to top"
      tabIndex={showTop ? 0 : -1}
      aria-hidden={!showTop}
      className={`no-print fixed right-4 bottom-[88px] z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-tint-300 bg-white/95 text-navy-900 shadow-lift transition-all duration-300 hover:bg-tint-100 sm:right-6 lg:bottom-6 ${
        showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
