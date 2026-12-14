import {
  Building2,
  CircleCheck,
  Clock3,
  FileCheck2,
  Landmark,
  ShieldCheck,
  TriangleAlert,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/Tag";
import { formatDate, licenceStatus } from "@/lib/format";
import type { Licence, LicenceStatus } from "@/lib/types";

const ICONS: Record<Licence["icon"], LucideIcon> = {
  drug: FileCheck2,
  pharmacist: UserCheck,
  tax: Landmark,
  establishment: Building2,
  food: ShieldCheck,
};

const STATUS: Record<LicenceStatus, { label: string; tone: "success" | "warning" | "danger"; icon: LucideIcon }> = {
  valid: { label: "Valid", tone: "success", icon: CircleCheck },
  expiring: { label: "Renewal due", tone: "warning", icon: Clock3 },
  expired: { label: "Expired", tone: "danger", icon: TriangleAlert },
};

/**
 * Licence card. Its four parts (header, number, key dates, details) are rows
 * of a CSS subgrid, so cards placed side by side line up row-for-row even when
 * one title wraps and its neighbour's doesn't. The parent list must be a grid
 * whose items span four rows (see LicenceGrid).
 */
export function LicenceCard({ licence, today }: { licence: Licence; today: Date }) {
  const Icon = ICONS[licence.icon];
  const status = STATUS[licenceStatus(licence, today)];
  return (
    <article className="print-plain row-span-4 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-y-4 rounded-2xl border border-line bg-white p-5 shadow-card break-inside-avoid sm:p-6">
      <header className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint-200 text-navy-900">
          <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[17px] leading-snug font-bold">{licence.title}</h3>
          <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{licence.subtitle}</p>
        </div>
      </header>

      <div className="self-start rounded-xl bg-tint-100 px-4 py-3">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">Licence / Reg. No.</p>
        <p className="truncate text-[17px] font-bold tracking-wide text-navy-950 tabular-nums">{licence.number}</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 self-start border-b border-line pb-4 text-sm sm:grid-cols-3">
        <div className="col-span-2 flex items-center gap-2 sm:col-span-1 sm:block">
          <dt className="text-[13px] text-muted">Status</dt>
          <dd className="sm:mt-1">
            <StatusBadge tone={status.tone} icon={status.icon} className="px-2 py-0.5 text-[12.5px]">
              {status.label}
            </StatusBadge>
          </dd>
        </div>
        <div>
          <dt className="text-[13px] text-muted">Issued on</dt>
          <dd className="mt-1 font-semibold text-ink">{formatDate(licence.issuedOn)}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-muted">Valid until</dt>
          <dd className="mt-1 font-semibold text-ink">
            {licence.validUntil ? formatDate(licence.validUntil) : "No expiry"}
          </dd>
        </div>
      </dl>

      <dl className="space-y-3 self-start text-sm">
        <div>
          <dt className="text-[13px] text-muted">Issuing authority</dt>
          <dd className="mt-0.5 font-medium text-ink">{licence.issuedBy}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-muted">Registered to</dt>
          <dd className="mt-0.5 font-medium text-ink">{licence.holder}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-muted">Scope</dt>
          <dd className="mt-0.5 leading-relaxed text-body">{licence.scope}</dd>
        </div>
      </dl>
    </article>
  );
}

/** Grid wrapper that gives each card four subgrid rows. */
export function LicenceGrid({ children }: { children: React.ReactNode }) {
  return <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-6 lg:mt-8 lg:grid-cols-2">{children}</ul>;
}

export function LicenceGridItem({ children }: { children: React.ReactNode }) {
  return <li className="row-span-4 grid min-w-0 grid-cols-1 grid-rows-subgrid">{children}</li>;
}
