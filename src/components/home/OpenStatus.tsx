"use client";

import { site } from "@/data/site";
import { getOpenStatus } from "@/lib/hours";
import { useNow } from "@/lib/useNow";

/**
 * Live "Open now / Closed" indicator computed in the store's time zone.
 * Client-only (renders an empty placeholder during SSR to avoid hydration
 * mismatches). `pill` is the compact badge used next to headings.
 */
export function OpenStatus({ variant = "line", className = "" }: { variant?: "line" | "pill"; className?: string }) {
  const now = useNow();
  if (!now) return <span className={`inline-block ${variant === "pill" ? "h-5 w-16" : "h-5"} ${className}`} aria-hidden="true" />;
  const { isOpen, detail } = getOpenStatus(site.hours, now);
  const dot = (
    <span
      aria-hidden="true"
      className={`h-1.5 w-1.5 shrink-0 rounded-full ${isOpen ? "bg-leaf-500" : "bg-slate-400"}`}
    />
  );

  if (variant === "pill") {
    return (
      <span
        role="status"
        title={detail}
        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] leading-4 font-semibold ${
          isOpen ? "bg-mint-200/80 text-leaf-900" : "bg-slate-200/70 text-slate-600"
        } ${className}`}
      >
        {dot}
        {isOpen ? "Open now" : "Closed"}
      </span>
    );
  }

  return (
    <span role="status" className={`inline-flex items-center gap-1.5 text-sm ${className}`}>
      {dot}
      <span className={`font-semibold ${isOpen ? "text-leaf-700" : "text-muted"}`}>{isOpen ? "Open now" : "Closed"}</span>
      <span className="text-muted">· {detail}</span>
    </span>
  );
}
