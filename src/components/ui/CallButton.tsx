import { Phone } from "lucide-react";
import { site, telHref } from "@/data/site";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./Button";

interface CallButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label?: string;
  /** Show the phone number next to the label ("wide" = only on extra-wide screens). */
  showNumber?: boolean | "wide";
  className?: string;
}

/**
 * Click-to-call button. Uses a standard `tel:` link, which dials on phones
 * and hands off to the default calling app (FaceTime, Teams, Skype, Phone
 * Link…) on desktops. The number is always visible or announced, so desktop
 * visitors without a calling app still get it.
 */
export function CallButton({
  variant = "primary",
  size = "md",
  label = "Call Us",
  showNumber = false,
  className = "",
}: CallButtonProps) {
  return (
    <a
      href={telHref}
      className={buttonClasses(variant, size, className)}
      aria-label={`${label}: ${site.phone.display}`}
      title={`Call ${site.phone.display}`}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={2.25} />
      <span>{label}</span>
      {showNumber && (
        <span
          className={`font-medium opacity-80 tabular-nums ${showNumber === "wide" ? "hidden xl:inline" : ""}`}
        >
          · {site.phone.display}
        </span>
      )}
    </a>
  );
}
