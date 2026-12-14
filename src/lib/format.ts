import type { Licence, LicenceStatus } from "./types";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inr.format(amount);
}

const longDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2027-06-20" → "20 Jun 2027" (timezone-safe for date-only strings). */
export function formatDate(isoDate: string): string {
  return longDate.format(new Date(`${isoDate}T00:00:00Z`));
}

const EXPIRING_WINDOW_DAYS = 60;

export function licenceStatus(licence: Licence, today: Date = new Date()): LicenceStatus {
  if (!licence.validUntil) return "valid";
  const expiry = new Date(`${licence.validUntil}T23:59:59Z`).getTime();
  const daysLeft = (expiry - today.getTime()) / 86_400_000;
  if (daysLeft < 0) return "expired";
  if (daysLeft <= EXPIRING_WINDOW_DAYS) return "expiring";
  return "valid";
}

export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
