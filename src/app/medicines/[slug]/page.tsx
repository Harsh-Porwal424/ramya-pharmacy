import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ClipboardList, FileText, Info, Package, ShieldAlert, Thermometer } from "lucide-react";
import { AvailabilityLabel, TypeBadge } from "@/components/medicines/MedicineBadges";
import { MedicineArt } from "@/components/medicines/MedicineArt";
import { MedicineCard } from "@/components/medicines/MedicineCard";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { productImages } from "@/data/images";
import { categoryById, getMedicine, medicines } from "@/data/medicines";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return medicines.map((m) => ({ slug: m.slug }));
}

// Only the slugs above exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const medicine = getMedicine(slug);
  if (!medicine) return { title: "Medicine not found" };
  return {
    title: medicine.name,
    description: `${medicine.name} (${medicine.composition}) — ${medicine.summary} Available at ${site.name}, ${site.address.city}.`,
  };
}

export default async function MedicineDetailPage({ params }: Props) {
  const { slug } = await params;
  const m = getMedicine(slug);
  if (!m) notFound();

  const category = categoryById[m.categoryId];
  const related = medicines.filter((x) => x.categoryId === m.categoryId && x.slug !== m.slug).slice(0, 3);
  const fallbackRelated =
    related.length > 0 ? related : medicines.filter((x) => x.type === m.type && x.slug !== m.slug).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-br from-[#f3f9fe] via-tint-50 to-tint-100">
        <div className="container-page py-7 sm:py-10">
          <Breadcrumbs
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Medicines", href: "/medicines" },
              { label: category.name, href: `/medicines?category=${category.id}` },
              { label: m.name },
            ]}
          />
          <div className="mt-5 grid items-start gap-7 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
            <div className="relative aspect-[24/17] overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line">
              {m.image ? (
                <Image
                  src={productImages[m.image]}
                  alt={`${m.name} — ${m.packSize}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                  placeholder="blur"
                />
              ) : (
                <MedicineArt medicine={m} />
              )}
              <div className="absolute top-4 left-4">
                <TypeBadge type={m.type} />
              </div>
            </div>

            <div className="animate-fade-up">
              <Link
                href={`/medicines?category=${category.id}`}
                className="text-[13px] font-semibold tracking-[0.07em] text-leaf-700 uppercase hover:underline"
              >
                {category.name}
              </Link>
              <h1 className="mt-2 text-page-title font-bold">{m.name}</h1>
              <p className="mt-2 text-[15px] text-muted">{m.composition}</p>
              <p className="mt-3 text-lead text-body">{m.summary}</p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl bg-white p-5 shadow-card ring-1 ring-line sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-muted">MRP (incl. taxes)</dt>
                  <dd className="mt-0.5 text-2xl leading-tight font-bold text-navy-950">{formatPrice(m.mrp)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Availability</dt>
                  <dd className="mt-1.5">
                    <AvailabilityLabel availability={m.availability} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Pack size</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">{m.packSize}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Manufacturer</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">{m.manufacturer}</dd>
                </div>
              </dl>

              {m.type === "rx" && (
                <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-navy-700/15 bg-tint-100 px-4 py-3 text-sm text-navy-900">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Prescription medicine — dispensed only against a valid prescription from a registered medical
                  practitioner.
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <CallButton size="lg" label={m.availability === "out-of-stock" ? "Call to order" : "Call to reserve"} />
                <ButtonLink href="/medicines#request" variant="outline" size="lg">
                  Request this medicine
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Product information" className="container-page section-y">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <InfoBlock icon={ClipboardList} title="Uses">
            <ul className="space-y-1.5">
              {m.uses.map((u) => (
                <li key={u} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
          </InfoBlock>
          <InfoBlock icon={Info} title="How to use">
            <p>{m.directions}</p>
          </InfoBlock>
          <InfoBlock icon={ShieldAlert} title="Precautions">
            <ul className="space-y-1.5">
              {m.precautions.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </InfoBlock>
          <InfoBlock icon={Thermometer} title="Storage">
            <p>{m.storage}</p>
          </InfoBlock>
        </div>
        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Package className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          This information is for general reference and does not replace advice from your doctor or pharmacist.
          Always read the label and follow your prescription.
        </p>

        {fallbackRelated.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-section-title font-bold">Related products</h2>
              <Link href="/medicines" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:underline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all medicines
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackRelated.map((r) => (
                <li key={r.slug}>
                  <MedicineCard medicine={r} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
      <h2 className="flex items-center gap-2.5 text-[17px] font-bold">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-tint-200 text-navy-900">
          <Icon className="h-[18px] w-[18px]" aria-hidden={true} />
        </span>
        {title}
      </h2>
      <div className="mt-3.5 text-[15px] leading-relaxed text-body">{children}</div>
    </div>
  );
}
