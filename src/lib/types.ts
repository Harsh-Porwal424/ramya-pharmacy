import type { StaticImageData } from "next/image";
import type { ProductImageKey } from "@/data/images";

/**
 * Shared domain types. Every piece of business content in `src/data` conforms
 * to one of these shapes, so swapping dummy data for real data is a data-only
 * change.
 */

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday (matches Date#getDay)

/** A same-day opening window in 24h "HH:MM" local (store time zone) time. */
export interface TimeWindow {
  open: string;
  close: string;
}

export interface OpeningHours {
  /** IANA time zone the hours are expressed in, e.g. "Asia/Kolkata". */
  timeZone: string;
  /** Human-readable summary used in compact places (header strip, footer). */
  summary: string;
  /** Detailed schedule; a weekday with no entry is treated as closed. */
  schedule: Partial<Record<Weekday, TimeWindow>>;
}

export interface PhoneNumber {
  /** As shown to people, e.g. "+91 98765 43210". */
  display: string;
  /** E.164 form used for tel: links, e.g. "+919876543210". */
  e164: string;
}

export interface Address {
  /** Short one-liner, e.g. "Geeta Hospital campus, Deoria". */
  short: string;
  /** Medium form used in the footer. */
  medium: string;
  /** Full postal address as printed on licences. */
  full: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  /** Landmark used on the map illustration. */
  landmark: string;
}

export type LicenceStatus = "valid" | "expiring" | "expired";

export interface Licence {
  id: string;
  title: string;
  subtitle: string;
  number: string;
  issuedBy: string;
  /** ISO date (YYYY-MM-DD). */
  issuedOn: string;
  /** ISO date (YYYY-MM-DD). Omit for registrations that do not expire. */
  validUntil?: string;
  holder: string;
  scope: string;
  icon: "drug" | "pharmacist" | "tax" | "establishment" | "food";
}

export interface Pharmacist {
  id: string;
  name: string;
  /** Shown in the avatar when no photo is supplied. */
  initials: string;
  role: string;
  qualification: string;
  qualifications: string[];
  experienceYears: number;
  registrationNumber: string;
  registrationAuthority: string;
  languages: string[];
  expertise: string[];
  bio: string;
  /** Duty roster used for the live "On duty now" badge. */
  shift: { days: Weekday[]; window: TimeWindow; label: string };
  isCurrentlyAppointed: boolean;
  /** Show on the home page "Meet our registered pharmacist" band. */
  featured?: boolean;
  /**
   * Photograph (static import from the image registry, or a path under
   * /public). When absent, a monogram portrait is rendered on `accent`.
   */
  photo?: StaticImageData | string;
  /** Background tint for the monogram portrait. */
  accent: string;
}

export type MedicineType = "rx" | "otc";
export type Availability = "in-stock" | "low-stock" | "out-of-stock";
export type MedicineForm =
  | "tablet"
  | "capsule"
  | "syrup"
  | "ointment"
  | "drops"
  | "inhaler"
  | "sachet"
  | "device"
  | "bandage"
  | "softgel"
  | "injection";

export interface MedicineCategory {
  id: string;
  name: string;
  description: string;
}

export interface Medicine {
  slug: string;
  name: string;
  composition: string;
  categoryId: string;
  type: MedicineType;
  form: MedicineForm;
  packSize: string;
  /** Maximum retail price in INR. */
  mrp: number;
  manufacturer: string;
  summary: string;
  uses: string[];
  directions: string;
  storage: string;
  precautions: string[];
  availability: Availability;
  /** Accent colour (used by the generated pack illustration fallback). */
  tone: string;
  /** Product photo key from src/data/images.ts; falls back to an illustration. */
  image?: ProductImageKey;
  tags?: string[];
}

export interface Offering {
  id: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  href: string;
  icon: "prescription" | "essentials" | "pharmacist";
}

export interface NavItem {
  label: string;
  href: string;
}
