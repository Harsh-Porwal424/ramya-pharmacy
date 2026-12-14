import { FileUp, PackageCheck, PhoneCall, type LucideIcon } from "lucide-react";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileUp,
    title: "Send your prescription",
    text: "Upload a photo, WhatsApp it, or simply call with your medicine list.",
  },
  {
    icon: PhoneCall,
    title: "Pharmacist confirms",
    text: "We check availability, dosage and substitutes, then call you back.",
  },
  {
    icon: PackageCheck,
    title: "Collect or get it delivered",
    text: "Ready at the counter in about 15 minutes, or delivered within the campus.",
  },
];

/** Three-step ordering explainer. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="container-page section-t">
      <div className="rounded-3xl bg-navy-900 px-5 py-8 text-white sm:px-8 lg:px-12 lg:py-11">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.1em] text-leaf-500 uppercase">How ordering works</p>
          <h2 id="how-title" className="mt-2 text-section-title font-bold text-white">
            Your medicines, ready when you are
          </h2>
        </div>
        <ol className="mt-7 grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative flex gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 md:flex-col md:p-5">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-navy-900">
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-leaf-500 text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-white">{title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-white/75">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
