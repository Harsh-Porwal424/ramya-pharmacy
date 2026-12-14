"use client";

import { site } from "@/data/site";
import { isOnShift } from "@/lib/hours";
import type { Pharmacist } from "@/lib/types";
import { useNow } from "@/lib/useNow";

/** "On duty now" / "Off duty" pill, evaluated live in the store's time zone. */
export function DutyStatus({ shift }: { shift: Pharmacist["shift"] }) {
  const now = useNow();
  if (!now) return null;
  const onDuty = isOnShift(shift, site.hours.timeZone, now);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
        onDuty ? "bg-mint-200/90 text-leaf-900 ring-leaf-700/15" : "bg-white/90 text-muted ring-slate-400/20"
      }`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${onDuty ? "bg-leaf-500" : "bg-slate-400"}`} />
      {onDuty ? "On duty now" : "Off duty"}
    </span>
  );
}
