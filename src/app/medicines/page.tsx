import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Pill } from "lucide-react";
import { MedicineCatalog } from "@/components/medicines/MedicineCatalog";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { CallToActionBand } from "@/components/ui/CallToActionBand";
import { PageHero } from "@/components/ui/PageHero";
import { categories, medicines } from "@/data/medicines";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Medicines",
  description: `Browse prescription medicines, everyday healthcare essentials and health devices available at ${site.name}, ${site.address.city}.`,
};

export default async function MedicinesPage() {
  // Render per request so the server HTML already reflects ?q=/category= filters.
  await connection();
  const rxCount = medicines.filter((m) => m.type === "rx").length;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Medicines" }]}
        eyebrow="Genuine medicines"
        eyebrowIcon={Pill}
        title="Medicines & healthcare essentials"
        description="Search our range of prescription medicines, over-the-counter remedies, supplements and health devices. Call ahead and we'll keep your order ready."
        actions={
          <>
            <CallButton size="lg" label="Call to order" />
            <ButtonLink href="#request" variant="outline" size="lg">
              Request a medicine
            </ButtonLink>
          </>
        }
        aside={
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[
              { k: "Products", v: medicines.length },
              { k: "Categories", v: categories.length },
              { k: "Rx medicines", v: rxCount },
            ].map((s) => (
              <div
                key={s.k}
                className="flex flex-col-reverse rounded-2xl bg-white/85 px-2 py-4 shadow-card ring-1 ring-tint-300/60 sm:py-5"
              >
                <dt className="mt-1 text-xs font-medium whitespace-nowrap text-muted">{s.k}</dt>
                <dd className="text-3xl font-bold text-navy-950">{s.v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section aria-label="Medicine catalogue" className="container-page section-y">
        <Suspense fallback={<CatalogFallback />}>
          <MedicineCatalog />
        </Suspense>
      </section>

      <CallToActionBand
        title="Need a medicine urgently?"
        text="Call us before you visit — we'll confirm stock and keep your medicines packed and ready at the counter."
      />
    </>
  );
}

function CatalogFallback() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading medicines">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-80 animate-pulse rounded-2xl bg-tint-100" />
      ))}
    </div>
  );
}
