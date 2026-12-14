import Link from "next/link";
import { site } from "@/data/site";

/** Brand mark: blue medical cross with a green leaf, as in the Figma header. */
export function LogoMark({ className = "h-10 w-10", idSuffix = "a" }: { className?: string; idSuffix?: string }) {
  const cross = `logo-cross-${idSuffix}`;
  const leaf = `logo-leaf-${idSuffix}`;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={cross} x1="4" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3AA8EE" />
          <stop offset="1" stopColor="#0B4F8E" />
        </linearGradient>
        <linearGradient id={leaf} x1="22" y1="44" x2="46" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#14A56A" />
          <stop offset="1" stopColor="#7AD9A3" />
        </linearGradient>
      </defs>
      <rect x="15" y="3" width="15" height="40" rx="3.5" fill={`url(#${cross})`} />
      <rect x="2.5" y="15.5" width="40" height="15" rx="3.5" fill={`url(#${cross})`} />
      <path
        d="M21 45.5C21 31 31.5 19.5 46 19.5C46 34 35.5 45.5 21 45.5Z"
        fill={`url(#${leaf})`}
        stroke="#fff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24.5 42.5C29 35 35 28 42.5 23" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  );
}

const [nameFirst, ...nameRestWords] = site.name.split(" ");
const nameRest = nameRestWords.join(" ");

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isLight = variant === "light";
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label={`${site.name} — home`}
    >
      <LogoMark className={isLight ? "h-14 w-14" : "h-10 w-10"} idSuffix={variant} />
      <span
        className={
          isLight
            ? "text-2xl leading-[1.1] font-bold tracking-tight text-white"
            : "text-lg leading-tight font-bold tracking-tight text-navy-950 sm:text-xl"
        }
      >
        {isLight ? (
          <>
            {nameFirst}
            <br />
            {nameRest}
          </>
        ) : (
          site.name
        )}
      </span>
    </Link>
  );
}
