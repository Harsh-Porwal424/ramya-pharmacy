import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { primaryNav } from "@/data/site";

export default function NotFound() {
  return (
    <section className="container-page flex flex-col items-center py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tint-200 text-navy-900">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </span>
      <p className="mt-6 text-sm font-semibold tracking-[0.08em] text-leaf-700 uppercase">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-3 max-w-md text-body">
        The link may be outdated or the page may have moved. Try one of these instead:
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {primaryNav.map((item, i) => (
          <ButtonLink key={item.href} href={item.href} variant={i === 0 ? "primary" : "outline"}>
            {item.label}
          </ButtonLink>
        ))}
        <CallButton variant="leaf" />
      </div>
    </section>
  );
}
