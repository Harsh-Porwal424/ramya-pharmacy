import { FileText } from "lucide-react";
import { AVAILABILITY_LABEL } from "@/lib/catalog";
import type { Availability, MedicineType } from "@/lib/types";

export function TypeBadge({ type }: { type: MedicineType }) {
  return type === "rx" ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-2.5 py-1 text-[11.5px] font-semibold text-white">
      <FileText className="h-3 w-3" aria-hidden="true" />
      Prescription (Rx)
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-leaf-900 ring-1 ring-leaf-700/20">
      Over the counter
    </span>
  );
}

const AVAILABILITY_STYLE: Record<Availability, { dot: string; text: string }> = {
  "in-stock": { dot: "bg-leaf-500", text: "text-leaf-700" },
  "low-stock": { dot: "bg-amber-500", text: "text-amber-700" },
  "out-of-stock": { dot: "bg-slate-400", text: "text-muted" },
};

export function AvailabilityLabel({ availability }: { availability: Availability }) {
  const s = AVAILABILITY_STYLE[availability];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[13px] font-medium ${s.text}`}>
      <span className={`h-2 w-2 rounded-full ${s.dot}`} aria-hidden="true" />
      {AVAILABILITY_LABEL[availability]}
    </span>
  );
}
