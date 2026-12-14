import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { PharmacistAvatar } from "@/components/pharmacists/PharmacistAvatar";
import { StatusBadge } from "@/components/ui/Tag";
import { featuredPharmacist as p } from "@/data/pharmacists";

/** "Meet our registered pharmacist" band from the design. */
export function PharmacistHighlight() {
  return (
    <section id="pharmacist" aria-labelledby="pharmacist-title" className="container-page section-t">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-4 rounded-2xl bg-mint-100 px-4 py-5 ring-1 ring-leaf-700/[0.06] sm:gap-x-7 sm:gap-y-5 sm:px-7 sm:py-6 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] lg:gap-0 lg:px-0 lg:py-6">
        <div className="flex justify-start sm:row-span-2 sm:justify-center lg:row-span-1 lg:px-8 xl:px-12">
          <PharmacistAvatar pharmacist={p} />
        </div>

        <div className="text-left lg:border-l lg:border-navy-900/15 lg:px-8 xl:px-12">
          <h2 id="pharmacist-title" className="text-[14px] leading-5 font-semibold text-navy-950 sm:text-[17px] sm:leading-6">
            Meet our registered pharmacist
          </h2>
          <p className="mt-0.5 text-[19px] leading-6 font-bold text-navy-950 sm:mt-1 sm:text-[22px] sm:leading-7">
            <Link href="/pharmacists" className="rounded hover:text-navy-700 hover:underline">
              {p.name}
            </Link>
          </p>
          <p className="mt-0.5 text-[15px] leading-6 font-medium text-navy-700">{p.qualification}</p>
          {p.isCurrentlyAppointed && (
            <StatusBadge icon={CircleCheck} className="mt-2.5 bg-mint-200 sm:mt-3">
              Currently Appointed
            </StatusBadge>
          )}
        </div>

        <dl className="col-span-2 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 border-t border-navy-900/10 pt-4 text-left sm:col-span-1 sm:pt-5 lg:grid-cols-1 lg:gap-4 lg:border-t-0 lg:border-l lg:border-navy-900/15 lg:px-8 lg:pt-0 xl:px-12">
          <div>
            <dt className="text-[13px] text-muted sm:text-sm">Registration No.</dt>
            <dd className="mt-0.5 text-[15px] font-bold sm:text-[17px] tracking-wide text-navy-950 tabular-nums">{p.registrationNumber}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-muted sm:text-sm">Registration Authority</dt>
            <dd className="mt-0.5 text-[15px] font-bold sm:text-[17px] text-navy-950">{p.registrationAuthority}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
