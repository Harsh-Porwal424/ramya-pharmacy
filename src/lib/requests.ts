/**
 * Medicine-request "service".
 *
 * ⚠️ SIMULATED: there is no backend yet. `submitMedicineRequest` validates the
 * payload and resolves after a short delay without sending data anywhere.
 * To go live, replace the body of `submitMedicineRequest` with a real call
 * (e.g. a Next.js Route Handler or the store's order system) — the form
 * component does not need to change.
 */

export interface MedicineRequest {
  name: string;
  phone: string;
  medicine: string;
  quantity: string;
  hasPrescription: "yes" | "no" | "";
  notes: string;
}

export type RequestErrors = Partial<Record<keyof MedicineRequest, string>>;

export const EMPTY_REQUEST: MedicineRequest = {
  name: "",
  phone: "",
  medicine: "",
  quantity: "1",
  hasPrescription: "",
  notes: "",
};

/** Accepts 10-digit Indian mobile numbers, optionally prefixed with +91 / 0. */
export function normaliseIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-()]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function validateRequest(req: MedicineRequest): RequestErrors {
  const errors: RequestErrors = {};
  if (req.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!normaliseIndianMobile(req.phone)) errors.phone = "Enter a valid 10-digit mobile number.";
  if (req.medicine.trim().length < 2) errors.medicine = "Tell us which medicine you need.";
  const qty = Number(req.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 99) errors.quantity = "Quantity must be between 1 and 99.";
  if (!req.hasPrescription) errors.hasPrescription = "Please choose an option.";
  if (req.notes.length > 300) errors.notes = "Please keep notes under 300 characters.";
  return errors;
}

export interface RequestReceipt {
  reference: string;
  simulated: true;
}

export async function submitMedicineRequest(req: MedicineRequest): Promise<RequestReceipt> {
  const errors = validateRequest(req);
  if (Object.keys(errors).length) {
    throw new Error("Request is invalid. Please correct the highlighted fields.");
  }
  await new Promise((resolve) => setTimeout(resolve, 700));
  const reference = `RMS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return { reference, simulated: true };
}
