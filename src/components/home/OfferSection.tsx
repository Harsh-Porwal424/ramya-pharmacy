import Link from "next/link";
import { RuledHeading } from "@/components/ui/SectionHeading";
import { offerings } from "@/data/offerings";
import { OfferIcon } from "./OfferIcon";

export function OfferSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="container-page section-t">
      <RuledHeading id="services-title">What we offer</RuledHeading>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-6 lg:gap-5">
        {offerings.map((o) => (
          <li key={o.id}>
            <Link
              href={o.href}
              className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white px-4 py-4 shadow-card transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-tint-300 hover:shadow-lift sm:flex-col sm:items-start sm:gap-3 sm:px-5 lg:flex-row lg:items-center lg:gap-4 lg:py-[18px] xl:px-6"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-tint-200 transition-colors group-hover:bg-tint-300/70 lg:h-16 lg:w-16">
                <OfferIcon icon={o.icon} />
              </span>
              <span className="min-w-0 text-base leading-snug font-semibold xl:text-[17px]">
                <span className="block text-navy-950">{o.titleLead}</span>
                <span className="block text-navy-700 group-hover:underline">{o.titleAccent}</span>
                <span className="sr-only">. {o.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
