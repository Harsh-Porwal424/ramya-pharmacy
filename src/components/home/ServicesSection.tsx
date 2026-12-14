import { Activity, CalendarClock, Droplet, MessagesSquare, PackageCheck, Truck, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/data/home";

const ICONS: Record<Service["icon"], LucideIcon> = {
  bp: Activity,
  sugar: Droplet,
  reserve: PackageCheck,
  refill: CalendarClock,
  delivery: Truck,
  counselling: MessagesSquare,
};

/** In-store health services. Compact rows on phones, a 3-column grid on desktop. */
export function ServicesSection() {
  return (
    <section id="health-services" aria-labelledby="hs-title" className="section-t">
      <div className="container-page">
        <SectionHeading
          id="hs-title"
          eyebrow="In-store services"
          title="More than a medicine counter"
          description="Simple health checks and conveniences, run by our registered pharmacists."
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
          {services.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li
                key={s.title}
                className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint-200 text-navy-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="text-[16px] leading-snug font-bold">{s.title}</h3>
                    {s.note && (
                      <span className="rounded-full bg-mint-100 px-2 py-0.5 text-[11px] font-semibold text-leaf-900">
                        {s.note}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-body">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
