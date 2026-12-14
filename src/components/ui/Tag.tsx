import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Uppercase pill used above hero headings (e.g. "YOUR LOCAL PHARMACY IN DEORIA"). */
export function EyebrowTag({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-200/70 px-3 py-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-leaf-900 uppercase ring-1 ring-leaf-700/10">
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.5} />}
      {children}
    </span>
  );
}

type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

const tones: Record<StatusTone, string> = {
  success: "bg-mint-200/80 text-leaf-900 ring-leaf-700/15",
  warning: "bg-amber-100 text-amber-900 ring-amber-700/15",
  danger: "bg-red-50 text-red-800 ring-red-700/15",
  info: "bg-tint-200 text-navy-800 ring-navy-700/10",
  neutral: "bg-slate-100 text-slate-700 ring-slate-500/10",
};

export function StatusBadge({
  tone = "success",
  icon: Icon,
  children,
  className = "",
}: {
  tone?: StatusTone;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold ring-1 ${tones[tone]} ${className}`}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={2.25} />}
      {children}
    </span>
  );
}
