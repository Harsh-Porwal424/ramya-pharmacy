import Image from "next/image";
import type { Pharmacist } from "@/lib/types";

/** Round avatar: the pharmacist's photo when available, otherwise the design's monogram. */
export function PharmacistAvatar({ pharmacist, size = "lg" }: { pharmacist: Pharmacist; size?: "md" | "lg" }) {
  if (!pharmacist.photo) return <InitialsAvatar initials={pharmacist.initials} size={size} />;
  const dims = size === "md" ? "h-16 w-16 border-4" : "h-[72px] w-[72px] border-4 sm:h-24 sm:w-24 sm:border-[5px] lg:h-28 lg:w-28";
  return (
    <span
      className={`relative inline-block ${dims} shrink-0 overflow-hidden rounded-full border-white bg-tint-100 shadow-[0_0_0_1px_rgb(4_54_95/0.08),0_10px_24px_-10px_rgb(4_54_95/0.4)]`}
    >
      <Image
        src={pharmacist.photo}
        alt={`Photo of ${pharmacist.name}`}
        fill
        sizes="112px"
        className="object-cover object-[50%_25%]"
        placeholder={typeof pharmacist.photo === "string" ? "empty" : "blur"}
      />
    </span>
  );
}

/** Monogram avatar (as used in the design's "Meet our registered pharmacist" band). */
export function InitialsAvatar({ initials, size = "lg" }: { initials: string; size?: "md" | "lg" | "xl" }) {
  const dims = {
    md: "h-16 w-16 text-xl border-4",
    lg: "h-[72px] w-[72px] text-xl border-4 sm:h-24 sm:w-24 sm:text-[28px] sm:border-[5px] lg:h-28 lg:w-28 lg:text-[32px]",
    xl: "h-28 w-28 text-[32px] border-[5px]",
  }[size];
  return (
    <span
      className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full border-white bg-gradient-to-br from-[#f6f8fb] to-[#e2e9f2] font-bold tracking-wide text-navy-950 shadow-[0_0_0_1px_rgb(4_54_95/0.08),0_10px_24px_-10px_rgb(4_54_95/0.4)]`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

/**
 * Pharmacist portrait panel. Shows the supplied photograph when `photo` is
 * set; otherwise a clean monogram on the pharmacist's accent tint, matching
 * the design language (no generated faces).
 */
export function PharmacistPortrait({
  pharmacist,
  className = "",
  align = "center",
}: {
  pharmacist: Pharmacist;
  className?: string;
  /** "bottom" keeps the monogram clear of badges placed in the top corners. */
  align?: "center" | "bottom";
}) {
  if (pharmacist.photo) {
    return (
      <div className={`relative overflow-hidden bg-tint-100 ${className}`}>
        <Image
          src={pharmacist.photo}
          alt={`Portrait of ${pharmacist.name}`}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
          className="object-cover object-[50%_28%]"
          placeholder={typeof pharmacist.photo === "string" ? "empty" : "blur"}
        />
      </div>
    );
  }
  return (
    <div
      className={`relative flex justify-center overflow-hidden ${align === "bottom" ? "items-end pb-4" : "items-center"} ${className}`}
      style={{ backgroundColor: pharmacist.accent }}
    >
      <svg aria-hidden="true" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <circle cx="176" cy="18" r="58" fill="#fff" opacity="0.45" />
        <circle cx="18" cy="128" r="44" fill="#fff" opacity="0.3" />
        <path d="M0 104c40-22 78-18 112 4s70 22 88 8v24H0z" fill="#fff" opacity="0.35" />
      </svg>
      <InitialsAvatar initials={pharmacist.initials} size="xl" />
    </div>
  );
}
