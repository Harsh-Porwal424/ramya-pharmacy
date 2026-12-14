import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { AccordionItem } from "@/components/ui/Accordion";
import { licenceHolder, licences } from "@/data/licences";

const summaryIds = ["form-20", "form-21", "pharmacist-registration"];

/** Collapsible licence summary at the bottom of the home page. */
export function RegulatoryInfo() {
  const shown = licences.filter((l) => summaryIds.includes(l.id));
  return (
    <section aria-label="Pharmacy licence and regulatory information" className="container-page pt-6 pb-12 lg:pt-8 lg:pb-14">
      <AccordionItem id="regulatory" icon={FileText} title="Pharmacy licence & regulatory information">
        <dl className="grid gap-x-8 gap-y-4 border-t border-line pt-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-muted">Licensed premises</dt>
            <dd className="mt-0.5 font-semibold text-navy-950">{licenceHolder.firm}</dd>
          </div>
          {shown.map((l) => (
            <div key={l.id}>
              <dt className="text-muted">
                {l.title} <span className="whitespace-nowrap">({l.subtitle.split(" · ")[0]})</span>
              </dt>
              <dd className="mt-0.5 font-semibold tracking-wide text-navy-950 tabular-nums">{l.number}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/license"
          className="mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-navy-700 hover:underline"
        >
          View complete licence details <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </AccordionItem>
    </section>
  );
}
