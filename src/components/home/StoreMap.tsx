import { ExternalLink } from "lucide-react";
import { site } from "@/data/site";

/**
 * Stylised, fully local map illustration (no map SDK or tiles are loaded).
 * Roads/blocks are an SVG that scales to fill; labels are real HTML text so
 * they stay legible at every screen size. Clicking opens directions in the
 * visitor's own maps app in a new tab.
 */
export function StoreMap() {
  return (
    <a
      href={site.directionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-[#f3f1ea] shadow-card transition-shadow hover:shadow-lift sm:aspect-[2.3/1] lg:aspect-[2.45/1]"
      aria-label={`Open directions to ${site.name}, ${site.address.landmark} (opens in a new tab)`}
    >
      <svg
        viewBox="0 0 480 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="480" height="200" fill="#f3f1ea" />
        <rect x="-10" y="-10" width="120" height="74" rx="6" fill="#e3eedd" />
        <rect x="150" y="-10" width="92" height="54" rx="6" fill="#f6e3d8" />
        <rect x="300" y="8" width="62" height="40" rx="6" fill="#e1ebf6" />
        <rect x="392" y="-10" width="100" height="80" rx="8" fill="#d5ebd0" />
        <rect x="14" y="150" width="112" height="60" rx="8" fill="#d5ebd0" />
        <rect x="318" y="146" width="84" height="64" rx="6" fill="#f6e3d8" />
        <rect x="420" y="120" width="70" height="90" rx="6" fill="#e3eedd" />
        <rect x="150" y="104" width="132" height="58" rx="8" fill="#e6e1f1" opacity="0.8" />
        <path d="M-10 92 C 120 84, 300 100, 490 76" stroke="#fff" strokeWidth="15" fill="none" />
        <path d="M-10 92 C 120 84, 300 100, 490 76" stroke="#f3d27e" strokeWidth="9" fill="none" />
        <path d="M128 -10 C 140 60, 128 140, 150 210" stroke="#fff" strokeWidth="13" fill="none" />
        <path d="M128 -10 C 140 60, 128 140, 150 210" stroke="#f6e0a0" strokeWidth="7" fill="none" />
        <path d="M300 -10 L 290 210" stroke="#fff" strokeWidth="9" fill="none" />
        <path d="M-10 140 L 490 160" stroke="#fff" strokeWidth="7" fill="none" />
        <path d="M380 -10 C 400 60, 450 120, 490 130" stroke="#fff" strokeWidth="7" fill="none" />
        <path d="M200 0 L 230 60" stroke="#fff" strokeWidth="5" fill="none" />
      </svg>

      {/* Hospital label */}
      <span className="absolute top-[66%] left-[28%] -translate-x-1/2 -translate-y-1/2 rounded-md bg-white/80 px-2 py-1 text-center text-[11px] leading-tight font-medium text-slate-600 sm:text-xs">
        Geeta Multispeciality
        <br />
        Hospital
      </span>

      {/* Store pin + label */}
      <span className="absolute top-[40%] left-[42%] flex -translate-x-1/2 -translate-y-full items-center sm:left-[58%]">
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/85 shadow-sm">
          <svg viewBox="0 0 24 32" className="h-8 w-6" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 32 12 32s12-11.6 12-20.3C24 5.2 18.6 0 12 0z" fill="#0b6ad1" />
            <circle cx="12" cy="11.5" r="4.6" fill="#fff" />
          </svg>
        </span>
      </span>
      <span className="absolute top-[40%] left-[42%] ml-8 -translate-y-[155%] sm:left-[58%] rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-navy-950 shadow-card sm:text-[13px]">
        {site.name}
      </span>

      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-semibold text-navy-900 shadow-card transition-colors group-hover:bg-navy-900 group-hover:text-white">
        Get directions <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </a>
  );
}
