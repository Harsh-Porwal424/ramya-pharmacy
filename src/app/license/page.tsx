import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck, HelpCircle, ShieldCheck } from "lucide-react";
import { LicenceCard, LicenceGrid, LicenceGridItem } from "@/components/license/LicenceCard";
import { AccordionItem } from "@/components/ui/Accordion";
import { CallButton } from "@/components/ui/CallButton";
import { CallToActionBand } from "@/components/ui/CallToActionBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { compliancePractices, licenceFaqs, licenceHolder, licences } from "@/data/licences";
import { site } from "@/data/site";
import { licenceStatus } from "@/lib/format";

export const metadata: Metadata = {
  title: "License Details",
  description: `Drug licences, pharmacist registration and other statutory registrations of ${site.name}, ${site.address.city}.`,
};

// Re-render daily so validity badges stay current without a rebuild.
export const revalidate = 86400;

export default function LicensePage() {
  const today = new Date();
  const allValid = licences.every((l) => licenceStatus(l, today) === "valid");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "License Details" }]}
        eyebrow="Licensed & regulated"
        eyebrowIcon={ShieldCheck}
        title="Licence & registration details"
        description={`${site.name} operates under valid retail drug licences issued by the State Licensing Authority, with a registered pharmacist in charge of all dispensing.`}
        actions={
          <>
            <CallButton size="lg" label="Questions? Call us" />
          </>
        }
        aside={
          <div className="print-plain rounded-2xl bg-white/90 p-6 shadow-card ring-1 ring-tint-300/60 backdrop-blur">
            <p className="text-xs font-semibold tracking-[0.1em] text-leaf-700 uppercase">Licensee</p>
            <p className="mt-1 text-xl font-bold text-navy-950">{licenceHolder.firm}</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-muted">Proprietor</dt>
                <dd className="font-medium text-ink">{licenceHolder.proprietor}</dd>
              </div>
              <div>
                <dt className="text-muted">Licensed premises</dt>
                <dd className="font-medium text-ink">{licenceHolder.premises}</dd>
              </div>
              <div>
                <dt className="text-muted">Pharmacist in charge</dt>
                <dd className="font-medium text-ink">{licenceHolder.pharmacistInCharge}</dd>
              </div>
            </dl>
            {allValid && (
              <p className="mt-5 flex items-center gap-2 rounded-lg bg-mint-100 px-3 py-2 text-sm font-semibold text-leaf-900">
                <CircleCheck className="h-4 w-4" aria-hidden="true" />
                All {licences.length} licences & registrations are current
              </p>
            )}
          </div>
        }
      />

      <section aria-labelledby="licences-title" className="container-page section-y">
        <SectionHeading
          id="licences-title"
          eyebrow="Statutory records"
          title="Licences & registrations"
          description="The details below match the certificates displayed at our store counter."
        />
        <LicenceGrid>
          {licences.map((l) => (
            <LicenceGridItem key={l.id}>
              <LicenceCard licence={l} today={today} />
            </LicenceGridItem>
          ))}
        </LicenceGrid>
      </section>

      <section aria-labelledby="compliance-title" className="no-print section-y bg-tint-50">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading
              id="compliance-title"
              eyebrow="Good pharmacy practice"
              title="How we stay compliant"
            />
            <ul className="mt-6 space-y-2.5">
              {compliancePractices.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl bg-white px-4 py-3.5 text-[15px] leading-snug text-ink shadow-card">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/pharmacists"
              className="mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-navy-700 hover:underline"
            >
              Meet our registered pharmacists <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Frequently asked" />
            <div className="mt-6 space-y-2.5">
              {licenceFaqs.map((f, i) => (
                <AccordionItem key={f.q} title={f.q} icon={HelpCircle} defaultOpen={i === 0}>
                  <p className="text-[15px] leading-relaxed text-body">{f.a}</p>
                </AccordionItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="no-print section-t">
        <CallToActionBand />
      </div>
    </>
  );
}
