import Image from "next/image";
import { ArrowRight, MapPin, Pill } from "lucide-react";
import { heroImage } from "@/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { EyebrowTag } from "@/components/ui/Tag";
import { site } from "@/data/site";
import { QuickActions } from "./QuickActions";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col overflow-hidden bg-gradient-to-br from-[#f3f9fe] via-[#eef7fc] to-tint-100 lg:block"
    >
      {/* soft leaves, top-left (as in the design) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="leaf-shape absolute -top-8 left-[1%] h-32 w-20 rotate-[30deg] bg-leaf-500/[0.07]" />
        <div className="leaf-shape absolute top-14 -left-8 h-24 w-16 -rotate-[20deg] bg-leaf-500/[0.05]" />
      </div>

      <div className="container-page relative lg:flex lg:min-h-[400px] lg:items-center xl:min-h-[440px]">
        <div className="relative z-10 animate-fade-up pt-5 pb-8 sm:pt-8 lg:w-[54%] lg:py-12 lg:pr-6">
          <EyebrowTag icon={MapPin}>{site.heroTag}</EyebrowTag>
          <h1 id="hero-title" className="mt-4 text-display font-bold lg:mt-5 lg:text-display-lg">
            Medicines and healthcare essentials, close to care.
          </h1>
          <p className="mt-4 max-w-[26rem] text-lead text-body lg:mt-5">
            Conveniently located within {site.address.landmark} campus, {site.address.city}.
          </p>
          <QuickActions className="mt-6 lg:hidden" />
          <div className="mt-8 hidden flex-wrap items-center gap-3 lg:flex">
            <ButtonLink href="#about">
              <Pill className="h-[18px] w-[18px] -rotate-45" aria-hidden="true" />
              Explore Our Pharmacy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#visit" variant="outline">
              <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
              Find Our Location
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* One responsive image: framed below the copy on small screens; full-bleed
          on the right with the design's curved left edge from 1024px up. */}
      <div className="container-page order-first pt-4 sm:pt-6 lg:absolute lg:pt-0 lg:inset-y-0 lg:right-0 lg:mx-0 lg:w-[47%] lg:max-w-none lg:px-0 lg:pb-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-white/75 [clip-path:ellipse(100%_150%_at_100%_50%)] lg:block"
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card sm:aspect-[16/10] lg:absolute lg:inset-0 lg:left-3 lg:aspect-auto lg:rounded-none lg:shadow-none lg:[clip-path:ellipse(100%_142%_at_100%_50%)]">
          <Image
            src={heroImage}
            alt={`Inside ${site.name}: neatly stocked medicine shelves and the billing counter`}
            fill
            sizes="(min-width: 1024px) 47vw, (min-width: 768px) 88vw, 100vw"
            className="object-cover object-[50%_60%] lg:object-[40%_50%]"
            placeholder="blur"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#eef7fc]/60 to-transparent lg:block"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -bottom-12 left-0 hidden h-28 w-28 rounded-full bg-leaf-500/15 blur-lg lg:block"
        />
      </div>
    </section>
  );
}
