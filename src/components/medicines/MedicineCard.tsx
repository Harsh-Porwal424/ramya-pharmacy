import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { productImages } from "@/data/images";
import { categoryById } from "@/data/medicines";
import { site, telHref, whatsappHref } from "@/data/site";
import { formatPrice } from "@/lib/format";
import type { Medicine } from "@/lib/types";
import { AvailabilityLabel, TypeBadge } from "./MedicineBadges";
import { MedicineArt } from "./MedicineArt";

/**
 * Catalogue card: compact horizontal row on phones, vertical card from the
 * small breakpoint up. The title link is stretched over the whole card so
 * the card is clickable, while the call button stays independently focusable.
 */
export function MedicineCard({ medicine: m }: { medicine: Medicine }) {
  const category = categoryById[m.categoryId];
  return (
    <article className="group relative grid h-full grid-cols-[120px_1fr] overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-[border-color,box-shadow,transform] duration-200 focus-within:shadow-lift hover:border-tint-300 hover:shadow-lift sm:flex sm:flex-col sm:hover:-translate-y-0.5">
      <div
        className="relative overflow-hidden border-r border-line sm:aspect-[24/17] sm:border-r-0 sm:border-b"
        style={{ backgroundColor: `${m.tone}12` }}
      >
        {m.image ? (
          <Image
            src={productImages[m.image]}
            alt={`${m.name} — ${m.packSize}`}
            fill
            sizes="(min-width: 1280px) 290px, (min-width: 640px) 45vw, 120px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            placeholder="blur"
          />
        ) : (
          <MedicineArt
            medicine={m}
            className="absolute inset-0 scale-[1.32] transition-transform duration-300 sm:scale-100 sm:group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute top-3 left-3 hidden sm:block">
          <TypeBadge type={m.type} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-leaf-700 uppercase">{category?.name}</p>
        <h3 className="mt-1 text-[15px] leading-snug font-bold text-navy-950 sm:text-base">
          <Link
            href={`/medicines/${m.slug}`}
            className="rounded after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline"
          >
            {m.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-1 text-[13px] leading-snug text-muted sm:line-clamp-2">{m.composition}</p>
        <p className="mt-1.5 text-[13px] text-body">
          {m.packSize}
          <span className="sm:hidden"> · {m.type === "rx" ? "Rx" : "OTC"}</span>
        </p>
        <div className="mt-1 sm:hidden">
          <AvailabilityLabel availability={m.availability} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3 sm:items-end sm:pt-4">
          <div>
            <p className="hidden text-[11px] text-muted sm:block">MRP</p>
            <p className="text-[17px] leading-none font-bold text-navy-950 sm:text-lg">{formatPrice(m.mrp)}</p>
            <div className="mt-1.5 hidden sm:block">
              <AvailabilityLabel availability={m.availability} />
            </div>
          </div>
          <div className="relative z-10 flex shrink-0 items-center gap-1.5">
            <a
              href={telHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-tint-300 text-navy-900 transition-colors hover:bg-tint-100"
              aria-label={`Call to order ${m.name}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappHref(`Hello ${site.name}, please reserve: ${m.name} (${m.packSize}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-navy-900 px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 sm:px-4 sm:text-sm"
              aria-label={`Order ${m.name} on WhatsApp`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
