import Link from "next/link";
import { FileUp, MessageCircle, Navigation, Phone, type LucideIcon } from "lucide-react";
import { site, telHref, whatsappHref } from "@/data/site";

interface Action {
  label: string;
  hint: string;
  href: string;
  icon: LucideIcon;
  tone: string;
  external?: boolean;
}

const actions: Action[] = [
  { label: "Upload prescription", hint: "We'll prepare it", href: "/medicines#request", icon: FileUp, tone: "bg-navy-900 text-white" },
  { label: "Order on WhatsApp", hint: "Send your list", href: whatsappHref(), icon: MessageCircle, tone: "bg-[#e7f8ee] text-[#0b7a3e]", external: true },
  { label: "Call pharmacist", hint: "Talk to us now", href: telHref, icon: Phone, tone: "bg-tint-200 text-navy-900" },
  { label: "Get directions", hint: "Hospital campus", href: site.directionsUrl, icon: Navigation, tone: "bg-mint-200 text-leaf-900", external: true },
];

/** 2×2 grid of the most common tasks, shown under the hero copy on phones and tablets. */
export function QuickActions({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-2.5 ${className}`} aria-label="Quick actions">
      {actions.map(({ label, hint, href, icon: Icon, tone, external }) => {
        const content = (
          <>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] leading-tight font-semibold text-navy-950">{label}</span>
              <span className="mt-0.5 block truncate text-xs text-muted">{hint}</span>
            </span>
          </>
        );
        const cls =
          "flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-card transition-colors active:bg-tint-50";
        return (
          <li key={label}>
            {href.startsWith("/") ? (
              <Link href={href} className={cls}>
                {content}
              </Link>
            ) : (
              <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {content}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
