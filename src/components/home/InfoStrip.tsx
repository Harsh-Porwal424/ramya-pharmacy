import Link from "next/link";
import { Clock, MapPin, Users, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { OpenStatus } from "./OpenStatus";

interface InfoItem {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
  badge?: React.ReactNode;
}

const items: InfoItem[] = [
  { icon: MapPin, title: "Our Location", text: site.address.short, href: "/#visit" },
  { icon: Clock, title: "Opening Hours", text: site.hours.summary, href: "/#visit", badge: <OpenStatus variant="pill" /> },
  { icon: Users, title: "Our Pharmacist", text: "Registered pharmacist appointed", href: "/pharmacists" },
];

/** Quick-facts strip directly under the hero. Every item is exactly two lines so the columns align. */
export function InfoStrip() {
  return (
    <section aria-label="Store at a glance" className="container-page relative z-10 mt-4 lg:mt-5">
      <ul className="grid overflow-hidden rounded-xl border border-tint-200 bg-tint-100 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, text, href, badge }, i) => (
          <li
            key={title}
            className={`relative ${i > 0 ? "border-t border-tint-300/70 lg:border-t-0" : ""} ${
              i === 1 ? "sm:border-t-0 sm:border-l lg:border-l-0" : ""
            } ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""} ${
              i > 0 ? "lg:before:absolute lg:before:inset-y-3.5 lg:before:left-0 lg:before:w-px lg:before:bg-tint-300" : ""
            }`}
          >
            <Link
              href={href}
              className="flex h-full items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-tint-200/50 md:px-5 lg:gap-3.5 lg:px-6 xl:px-10"
            >
              <Icon className="h-6 w-6 shrink-0 text-navy-900" strokeWidth={2.1} aria-hidden="true" />
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[15px] leading-6 font-semibold text-navy-950">
                  {title}
                  {badge}
                </span>
                <span className="block text-sm leading-5 text-body">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
