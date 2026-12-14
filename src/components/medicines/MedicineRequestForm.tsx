"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { PrescriptionUpload } from "./PrescriptionUpload";
import { site } from "@/data/site";
import {
  EMPTY_REQUEST,
  submitMedicineRequest,
  validateRequest,
  type MedicineRequest,
  type RequestErrors,
  type RequestReceipt,
} from "@/lib/requests";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: (keyof MedicineRequest)[] = ["name", "phone", "medicine", "quantity", "hasPrescription", "notes"];

/**
 * "Can't find a medicine?" request form with client-side validation.
 * Submission goes through `submitMedicineRequest`, which is currently a local
 * simulation (see src/lib/requests.ts) — nothing leaves the browser.
 */
export function MedicineRequestForm({ initialMedicine = "" }: { initialMedicine?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<MedicineRequest>({ ...EMPTY_REQUEST, medicine: initialMedicine });
  const [errors, setErrors] = useState<RequestErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [receipt, setReceipt] = useState<RequestReceipt | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);

  const id = (field: keyof MedicineRequest) => `${uid}-${field}`;

  const update = <K extends keyof MedicineRequest>(field: K, value: MedicineRequest[K]) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Clear a field's error as soon as the user edits it.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateRequest(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }
    setStatus("submitting");
    setSubmitError("");
    try {
      const result = await submitMedicineRequest(values);
      setReceipt(result);
      setStatus("success");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY_REQUEST);
    setPrescriptionFile(null);
    setErrors({});
    setReceipt(null);
    setStatus("idle");
  };

  if (status === "success" && receipt) {
    return (
      <div role="status" className="rounded-2xl border border-leaf-700/20 bg-mint-50 p-6 sm:p-8">
        <CircleCheck className="h-10 w-10 text-leaf-600" aria-hidden="true" />
        <h3 className="mt-3 text-xl font-bold">Request noted — thank you, {values.name.trim().split(" ")[0]}!</h3>
        <p className="mt-2 text-body">
          Reference <span className="font-semibold text-navy-950 tabular-nums">{receipt.reference}</span>. Our
          pharmacist will check availability of <strong className="text-navy-950">{values.medicine.trim()}</strong>
          {prescriptionFile ? " against your prescription photo" : ""}.
          For a faster answer, call us on{" "}
          <a href={`tel:${site.phone.e164}`} className="font-semibold text-navy-700 underline">
            {site.phone.display}
          </a>
          .
        </p>
        <button type="button" onClick={reset} className={buttonClasses("outline", "md", "mt-5")}>
          Make another request
        </button>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-ink shadow-sm transition-colors placeholder:text-slate-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20 focus:outline-none";
  const cls = (field: keyof MedicineRequest) =>
    `${inputBase} ${errors[field] ? "border-red-400 bg-red-50/40" : "border-tint-300"}`;

  const errorText = (field: keyof MedicineRequest) =>
    errors[field] ? (
      <p id={`${id(field)}-error`} className="mt-1.5 flex items-center gap-1 text-[13px] text-red-700">
        <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  const a11y = (field: keyof MedicineRequest) => ({
    id: id(field),
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id(field)}-error` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Medicine request">
      <div>
        <label htmlFor={id("name")} className="text-sm font-semibold text-navy-950">
          Full name <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          {...a11y("name")}
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          className={cls("name")}
          placeholder="e.g. Sunita Sharma"
        />
        {errorText("name")}
      </div>

      <div>
        <label htmlFor={id("phone")} className="text-sm font-semibold text-navy-950">
          Mobile number <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          {...a11y("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={cls("phone")}
          placeholder="10-digit mobile number"
        />
        {errorText("phone")}
      </div>

      <div className="sm:col-span-2 sm:grid sm:grid-cols-[1fr_140px] sm:gap-5">
        <div>
          <label htmlFor={id("medicine")} className="text-sm font-semibold text-navy-950">
            Medicine name & strength <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            {...a11y("medicine")}
            required
            value={values.medicine}
            onChange={(e) => update("medicine", e.target.value)}
            className={cls("medicine")}
            placeholder="e.g. Telmisartan 40 mg"
          />
          {errorText("medicine")}
        </div>
        <div className="mt-5 sm:mt-0">
          <label htmlFor={id("quantity")} className="text-sm font-semibold text-navy-950">
            Quantity (strips/packs)
          </label>
          <input
            {...a11y("quantity")}
            type="number"
            min={1}
            max={99}
            inputMode="numeric"
            value={values.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            className={cls("quantity")}
          />
          {errorText("quantity")}
        </div>
      </div>

      <fieldset
        className="min-w-0 sm:col-span-2"
        aria-describedby={errors.hasPrescription ? `${id("hasPrescription")}-error` : undefined}
      >
        <legend className="text-sm font-semibold text-navy-950">
          Do you have a doctor&apos;s prescription? <span className="text-red-600" aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {(
            [
              ["yes", "Yes, I have a prescription"],
              ["no", "No / not required"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-2.5 text-[15px] transition-colors has-[:checked]:border-navy-600 has-[:checked]:bg-tint-100 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600/30 ${
                errors.hasPrescription ? "border-red-400" : "border-tint-300"
              }`}
            >
              <input
                type="radio"
                name="hasPrescription"
                value={value}
                checked={values.hasPrescription === value}
                onChange={() => update("hasPrescription", value)}
                className="h-4 w-4 accent-navy-700"
              />
              {label}
            </label>
          ))}
        </div>
        {errorText("hasPrescription")}
      </fieldset>

      {values.hasPrescription === "yes" && (
        <div className="sm:col-span-2">
          <PrescriptionUpload onChange={setPrescriptionFile} />
        </div>
      )}

      <div className="sm:col-span-2">
        <label htmlFor={id("notes")} className="text-sm font-semibold text-navy-950">
          Notes <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          {...a11y("notes")}
          rows={3}
          maxLength={300}
          value={values.notes}
          onChange={(e) => update("notes", e.target.value)}
          className={cls("notes")}
          placeholder="Brand preference, pickup time, or anything else we should know"
        />
        <div className="flex justify-between">
          {errorText("notes") ?? <span />}
          <span className="mt-1 text-xs text-muted tabular-nums">{values.notes.length}/300</span>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
          <TriangleAlert className="h-4 w-4" aria-hidden="true" />
          {submitError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted">
          Prescription medicines are handed over only on seeing a valid prescription at the counter.
        </p>
        <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "lg")}>
          {status === "submitting" ? (
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          {status === "submitting" ? "Sending…" : "Send request"}
        </button>
      </div>
    </form>
  );
}
