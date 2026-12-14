import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/home";
import { site } from "@/data/site";

function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.round(value) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

/** Customer reviews. Swipeable row on phones, 3-column grid on desktop. */
export function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="section-t">
      <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading id="reviews-title" eyebrow="Customer reviews" title="Trusted by families in Deoria" />
        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card ring-1 ring-line sm:shrink-0">
          <span className="text-3xl font-bold text-navy-950">{site.rating.value.toFixed(1)}</span>
          <span>
            <Stars value={site.rating.value} />
            <span className="block text-xs text-muted">
              {site.rating.count}+ {site.rating.source}
            </span>
          </span>
        </div>
      </div>

      <ul className="container-page mt-6 flex scroll-px-5 snap-x snap-mandatory gap-4 md:scroll-px-8 overflow-x-auto pb-2 [scrollbar-width:none] lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {testimonials.map((t) => (
          <li
            key={t.name}
            className="relative flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:w-[46%] lg:w-auto lg:p-6"
          >
            <Quote className="absolute top-5 right-5 h-7 w-7 text-tint-300" aria-hidden="true" />
            <Stars value={t.rating} />
            <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">“{t.text}”</blockquote>
            <p className="mt-4 text-sm font-semibold text-navy-950">
              {t.name} <span className="font-normal text-muted">· {t.place}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
