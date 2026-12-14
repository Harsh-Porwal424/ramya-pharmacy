import type { Offering } from "@/lib/types";

/** Filled navy pictograms matching the "What we offer" cards in the design. */
export function OfferIcon({ icon }: { icon: Offering["icon"] }) {
  const common = { viewBox: "0 0 40 40", className: "h-9 w-9", "aria-hidden": true, focusable: false } as const;
  switch (icon) {
    case "prescription":
      return (
        <svg {...common}>
          <g transform="rotate(-40 20 20)">
            <rect x="5" y="11" width="26" height="12" rx="6" fill="#0b4f8e" />
            <rect x="18" y="11" width="13" height="12" rx="6" fill="#5aa9e6" />
            <rect x="18" y="11" width="6" height="12" fill="#5aa9e6" />
          </g>
          <circle cx="28" cy="29" r="7" fill="#04365f" />
          <rect x="22.5" y="28" width="11" height="2" rx="1" fill="#fff" transform="rotate(-35 28 29)" />
        </svg>
      );
    case "essentials":
      return (
        <svg {...common}>
          <path d="M14 10a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2h-3v-2h-6v2h-3v-2z" fill="#04365f" />
          <rect x="5" y="12" width="30" height="21" rx="4" fill="#04365f" />
          <rect x="18" y="16.5" width="4" height="12" rx="1" fill="#fff" />
          <rect x="14" y="20.5" width="12" height="4" rx="1" fill="#fff" />
        </svg>
      );
    case "pharmacist":
      return (
        <svg {...common}>
          <circle cx="20" cy="12" r="6.5" fill="#04365f" />
          <path d="M7 34c0-7.2 5.8-12 13-12s13 4.8 13 12v1H7z" fill="#04365f" />
          <path d="M16.5 22.6 20 26l3.5-3.4L22 34h-4z" fill="#fff" />
          <path d="M19 26.5h2l.6 5-1.6 1.6-1.6-1.6z" fill="#5aa9e6" />
        </svg>
      );
  }
}
