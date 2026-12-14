import { BadgeCheck, ShieldCheck, Snowflake, Stethoscope, type LucideIcon } from "lucide-react";
import { trustPoints, type TrustPoint } from "@/data/home";

const ICONS: Record<TrustPoint["icon"], LucideIcon> = {
  genuine: ShieldCheck,
  pharmacist: Stethoscope,
  licensed: BadgeCheck,
  coldchain: Snowflake,
};

/** Row of trust signals — 2×2 on phones, 4 across on desktop. */
export function TrustStrip() {
  return (
    <section aria-label="Why customers trust us" className="container-page section-t">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {trustPoints.map((t) => {
          const Icon = ICONS[t.icon];
          return (
            <li
              key={t.title}
              className="flex flex-col gap-2.5 rounded-2xl bg-mint-50 p-4 ring-1 ring-leaf-700/[0.07] sm:flex-row sm:items-center sm:gap-3.5 lg:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-leaf-700 shadow-sm lg:h-11 lg:w-11">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[14px] leading-snug font-semibold text-navy-950 lg:text-[15px]">{t.title}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-muted lg:text-[13px]">{t.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
