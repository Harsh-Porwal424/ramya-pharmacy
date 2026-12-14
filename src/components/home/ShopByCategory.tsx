import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryImages } from "@/data/images";
import { categories, medicines } from "@/data/medicines";

/** Categories featured on the home page, in display order. */
const FEATURED = ["pain-fever", "cold-allergy", "diabetes", "heart-bp", "vitamins", "digestive", "skin", "baby-mother", "devices"];

/** Photo tiles linking straight into the filtered catalogue (3×3 on phones, one row on desktop). */
export function ShopByCategory() {
  const tiles = FEATURED.map((id) => categories.find((c) => c.id === id)).filter((c) => c !== undefined);
  const count = (id: string) => medicines.filter((m) => m.categoryId === id).length;

  return (
    <section aria-labelledby="shop-title" className="container-page section-t">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading id="shop-title" eyebrow="Shop by category" title="Find what you need, faster" />
        <Link
          href="/medicines"
          className="hidden shrink-0 items-center gap-1.5 rounded text-sm font-semibold text-navy-700 hover:underline sm:inline-flex"
        >
          View all medicines <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 lg:mt-8 lg:grid-cols-9 lg:gap-4">
        {tiles.map((c) => (
          <li key={c.id}>
            <Link href={`/medicines?category=${c.id}`} className="group block text-center">
              <span className="relative block aspect-square overflow-hidden rounded-2xl bg-tint-100 ring-1 ring-line transition-shadow group-hover:shadow-lift">
                <Image
                  src={categoryImages[c.id]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 120px, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  placeholder="blur"
                />
              </span>
              <span className="mt-2 block text-[13px] leading-tight font-semibold text-navy-950 group-hover:text-navy-700 sm:text-sm">
                {c.name}
              </span>
              <span className="block text-[11.5px] text-muted">{count(c.id)} items</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/medicines"
        className="mt-5 flex h-11 items-center justify-center gap-1.5 rounded-full border border-tint-300 text-sm font-semibold text-navy-900 sm:hidden"
      >
        View all medicines <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
