import { Clock, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "./Button";
import { CallButton } from "./CallButton";

/** Closing call-to-action used at the bottom of inner pages. */
export function CallToActionBand({
  title = "Need help with a prescription?",
  text = "Call the store to check availability, reserve your medicines or speak to a registered pharmacist.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="container-page pb-12 lg:pb-16">
      <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-6 py-8 text-white sm:px-10 sm:py-10 xl:px-12">
        <div aria-hidden="true" className="leaf-shape absolute -top-8 right-10 h-36 w-24 rotate-12 bg-leaf-500/15" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/5" />
        <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
          <div className="max-w-xl">
            <h2 id="cta-title" className="text-[24px] leading-tight font-bold text-white sm:text-[28px]">
              {title}
            </h2>
            <p className="mt-2 text-white/80">{text}</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-leaf-500" aria-hidden="true" />
                {site.hours.summary}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-leaf-500" aria-hidden="true" />
                {site.address.short}
              </li>
            </ul>
          </div>
          <div className="grid shrink-0 gap-3 sm:flex sm:flex-wrap">
            <CallButton variant="light" size="lg" showNumber />
            <ButtonLink
              href="/#visit"
              variant="outline-light"
              size="lg"
            >
              Visit the store
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
