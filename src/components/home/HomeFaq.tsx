import { HelpCircle } from "lucide-react";
import { AccordionItem } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/home";
import { site } from "@/data/site";

export function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="container-page section-t">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="Good to know"
            title="Frequently asked questions"
            description="Ordering, prescriptions, payments and returns — the questions we hear most at the counter."
          />
          <p className="mt-5 hidden text-sm text-muted lg:block">
            We accept {site.paymentMethods.join(", ")}.
          </p>
        </div>
        <div className="space-y-2.5">
          {homeFaqs.map((f) => (
            <AccordionItem key={f.q} title={f.q} icon={HelpCircle}>
              <p className="text-[15px] leading-relaxed text-body">{f.a}</p>
            </AccordionItem>
          ))}
        </div>
      </div>
    </section>
  );
}
