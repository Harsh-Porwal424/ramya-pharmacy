import { Clock, CreditCard, MapPin, MessageCircle, Navigation, PackageCheck, Phone, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site, telHref, whatsappHref } from "@/data/site";
import { OpenStatus } from "./OpenStatus";
import { StoreMap } from "./StoreMap";

export function VisitSection() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="container-page section-t">
      <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div>
          <h2 id="visit-title" className="text-section-title font-bold">
            Visit {site.name}
          </h2>
          <ul className="mt-4 space-y-3.5 text-base leading-[1.55] text-ink lg:mt-5">
            <li className="grid grid-cols-[1.25rem_1fr] gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-navy-900" strokeWidth={2.2} aria-hidden="true" />
              <address className="not-italic">{site.address.full}</address>
            </li>
            <li className="grid grid-cols-[1.25rem_1fr] gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-navy-900" strokeWidth={2.2} aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-medium">{site.hours.summary}</span>
                <OpenStatus variant="pill" />
              </div>
            </li>
            <li className="grid grid-cols-[1.25rem_1fr] gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-navy-900" strokeWidth={2.2} aria-hidden="true" />
              <a href={telHref} className="w-fit font-semibold text-navy-700 tabular-nums hover:underline">
                {site.phone.display}
              </a>
            </li>
          </ul>

          <ul className="mt-5 grid gap-2 text-[13.5px] text-ink sm:grid-cols-3 lg:mt-6">
            <li className="flex items-center gap-2 rounded-xl bg-tint-100 px-3 py-2.5">
              <PackageCheck className="h-4 w-4 shrink-0 text-leaf-700" aria-hidden="true" />
              Ready in ~15 min
            </li>
            <li className="flex items-center gap-2 rounded-xl bg-tint-100 px-3 py-2.5">
              <Truck className="h-4 w-4 shrink-0 text-leaf-700" aria-hidden="true" />
              Ward &amp; campus delivery
            </li>
            <li className="flex items-center gap-2 rounded-xl bg-tint-100 px-3 py-2.5">
              <CreditCard className="h-4 w-4 shrink-0 text-leaf-700" aria-hidden="true" />
              {site.paymentMethods.slice(0, 3).join(" · ")}
            </li>
          </ul>

          <div className="mt-6 hidden flex-wrap gap-3 lg:flex">
            <ButtonLink href={site.directionsUrl}>
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get directions
            </ButtonLink>
            <ButtonLink href={whatsappHref()} variant="outline">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </ButtonLink>
          </div>
        </div>
        <StoreMap />
      </div>
    </section>
  );
}
