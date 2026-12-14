import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Disclosure built on native <details>/<summary>: keyboard and screen-reader
 * accessible, and works even before JavaScript loads.
 */
export function AccordionItem({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
  variant = "bar",
  id,
}: {
  title: ReactNode;
  icon?: LucideIcon;
  children: ReactNode;
  defaultOpen?: boolean;
  variant?: "bar" | "plain";
  id?: string;
}) {
  const shell =
    variant === "bar"
      ? "rounded-lg border border-tint-300 bg-tint-50 open:bg-white open:shadow-card"
      : "border-b border-line";
  return (
    <details id={id} className={`group transition-colors ${shell}`} open={defaultOpen}>
      <summary
        className={`flex items-center gap-3 font-semibold text-navy-950 ${
          variant === "bar" ? "px-4 py-3.5 sm:px-5" : "py-4"
        }`}
      >
        {Icon && <Icon className="h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />}
        <span className="flex-1 text-[15px] sm:text-base">{title}</span>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-navy-800 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className={variant === "bar" ? "px-4 pb-5 sm:px-5" : "pb-5"}>{children}</div>
    </details>
  );
}
