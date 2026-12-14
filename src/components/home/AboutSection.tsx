import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { aboutImage } from "@/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page section-t overflow-x-clip">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="max-w-xl">
          <h2 id="about-title" className="text-section-title font-bold">
            A pharmacy focused on everyday healthcare needs
          </h2>
          <p className="mt-3 text-lead text-ink/90 lg:mt-4">
            {site.name} provides prescribed medicines and essential healthcare products, ensuring quality, care
            and convenience for our community.
          </p>
          <ButtonLink href="/medicines" variant="leaf" className="mt-6">
            Learn More
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="relative">
          <LeafCluster />
          <div className="relative aspect-[12/5] overflow-hidden rounded-2xl shadow-lift ring-1 ring-black/5">
            <Image
              src={aboutImage}
              alt="Blister packs and a weekly pill organiser"
              fill
              sizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
              placeholder="blur"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Soft green leaves peeking out behind the photo's right edge, as in the design. */
function LeafCluster() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 200"
      className="pointer-events-none absolute top-1/2 -right-9 hidden h-[118%] -translate-y-1/2 lg:block"
    >
      <path d="M60 4C104 30 116 78 96 118 66 96 50 52 60 4z" fill="#21ba79" opacity="0.16" />
      <path d="M40 84c44 4 74 34 76 80-44-6-70-34-76-80z" fill="#21ba79" opacity="0.12" />
      <path d="M62 10c12 34 22 66 32 104M44 90c26 18 46 42 66 70" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" fill="none" />
    </svg>
  );
}
