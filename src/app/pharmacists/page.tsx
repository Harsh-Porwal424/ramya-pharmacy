import type { Metadata } from "next";
import { CircleCheck, ShieldCheck, Stethoscope } from "lucide-react";
import Image from "next/image";
import { PharmacistAvatar } from "@/components/pharmacists/PharmacistAvatar";
import { counsellingImage } from "@/data/images";
import { PharmacistDirectory } from "@/components/pharmacists/PharmacistDirectory";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { CallToActionBand } from "@/components/ui/CallToActionBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/Tag";
import { careSteps, featuredPharmacist, pharmacists } from "@/data/pharmacists";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Pharmacists",
  description: `Meet the registered pharmacists at ${site.name}, ${site.address.city} — qualifications, experience and duty hours.`,
};

export default function PharmacistsPage() {
  const totalYears = pharmacists.reduce((sum, p) => sum + p.experienceYears, 0);
  const openDays = Object.keys(site.hours.schedule).length;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Pharmacists" }]}
        eyebrow="Registered & qualified"
        eyebrowIcon={Stethoscope}
        title="Pharmacists you can talk to"
        description={`Every prescription at ${site.name} is checked and dispensed by a pharmacist registered with the ${featuredPharmacist.registrationAuthority}. Ask us anything about your medicines.`}
        actions={
          <>
            <CallButton size="lg" label="Ask a pharmacist" />
            <ButtonLink href="#team" variant="outline" size="lg">
              Meet the team
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative pb-10 sm:pb-12">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift ring-1 ring-black/5">
              <Image
                src={counsellingImage}
                alt="A pharmacist explaining a medicine to a customer at the counter"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
                placeholder="blur"
              />
            </div>
            <div className="absolute inset-x-4 bottom-0 rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-line backdrop-blur sm:inset-x-auto sm:right-6 sm:w-[340px]">
              <div className="flex items-center gap-3">
                <PharmacistAvatar pharmacist={featuredPharmacist} size="md" />
                <div className="min-w-0">
                  <p className="text-xs text-muted">Pharmacist in charge</p>
                  <p className="truncate text-[15px] font-bold text-navy-950">{featuredPharmacist.name}</p>
                  <StatusBadge icon={CircleCheck} className="mt-1 px-2 py-0.5 text-[12px]">
                    On every shift
                  </StatusBadge>
                </div>
              </div>
              <dl className="mt-3 grid grid-cols-3 divide-x divide-line rounded-xl bg-tint-100 py-2 text-center">
                <div className="flex flex-col-reverse">
                  <dt className="text-[11px] text-muted">Pharmacists</dt>
                  <dd className="text-lg font-bold text-navy-950">{pharmacists.length}</dd>
                </div>
                <div className="flex flex-col-reverse">
                  <dt className="text-[11px] text-muted">Experience</dt>
                  <dd className="text-lg font-bold text-navy-950">{totalYears}+ yrs</dd>
                </div>
                <div className="flex flex-col-reverse">
                  <dt className="text-[11px] text-muted">Open</dt>
                  <dd className="text-lg font-bold text-navy-950">{openDays} days</dd>
                </div>
              </dl>
            </div>
          </div>
        }
      />

      <section id="team" aria-labelledby="team-title" className="container-page section-y">
        <SectionHeading
          id="team-title"
          eyebrow="Our team"
          title="Meet our pharmacists"
          description="Experienced, registered professionals who know our community. Tap a profile for qualifications, registration details and duty hours."
        />
        <div className="mt-8">
          <PharmacistDirectory pharmacists={pharmacists} />
        </div>
      </section>

      <section aria-labelledby="care-title" className="section-y bg-tint-50">
        <div className="container-page">
          <SectionHeading
            id="care-title"
            eyebrow="Pharmacist-supervised service"
            title="How we look after every prescription"
            description="A simple, consistent process so you always leave with the right medicine and know exactly how to take it."
          />
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {careSteps.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-line bg-white p-5 shadow-card xl:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[17px] font-bold">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-start gap-2 text-sm text-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf-700" aria-hidden="true" />
            Your prescription and health information are kept confidential and used only to dispense your
            medicines safely.
          </p>
        </div>
      </section>

      <div className="section-t">
        <CallToActionBand
          title="Have a question about your medicines?"
          text="Speak to a registered pharmacist about dosage, side effects, interactions or refills — no appointment needed."
        />
      </div>
    </>
  );
}
