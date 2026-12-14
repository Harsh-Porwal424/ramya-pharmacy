/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — single source of truth for business identity.
 *  Replace the placeholder values below with the real business details; every
 *  page, the header, footer, call buttons and structured data read from here.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Address, NavItem, OpeningHours, PhoneNumber } from "@/lib/types";

export const site = {
  /**
   * While true, search engines are asked not to index the site (dummy data).
   * Set to false once real business data has been filled in.
   */
  isDemoContent: true,

  name: "Ramya Medical Store",
  shortName: "Ramya Medical",
  tagline: "Your trusted pharmacy for better health and a healthier tomorrow.",
  footerNote: "Quality medicines. Professional care.",
  description:
    "Ramya Medical Store is a licensed retail pharmacy within the Geeta Multispeciality Hospital campus, Deoria, offering prescription medicines, everyday healthcare essentials and pharmacist-supervised service.",
  url: "http://localhost:3000",

  // DUMMY — replace with the store's real number.
  phone: { display: "+91 98765 43210", e164: "+919876543210" } satisfies PhoneNumber,
  // DUMMY — WhatsApp Business number used for click-to-chat ordering.
  whatsapp: { display: "+91 98765 43210", e164: "919876543210" },
  whatsappGreeting: "Hello Ramya Medical Store, I would like to order / check availability of:",
  // DUMMY — .example is a reserved, non-routable domain.
  email: "care@ramyamedical.example",

  address: {
    short: "Geeta Hospital campus, Deoria",
    medium: "U.G.F. in campus of Geeta Multispeciality Hospital, Deoria",
    full: "U.G.F. in campus of Geeta Multispeciality Hospital, in front of Late Mithila Prasad Shahi Gate Deoria, (Khasra No-66M1 Parsia Miskari), Sonja, Deoria, Tehsil-Deoria Sadar, Deoria, Uttar Pradesh-274001",
    locality: "Sonja, Deoria Sadar",
    city: "Deoria",
    state: "Uttar Pradesh",
    postalCode: "274001",
    country: "IN",
    landmark: "Geeta Multispeciality Hospital",
  } satisfies Address,

  /** Opens the visitor's own maps app/site in a new tab when they click "Get directions". */
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Geeta+Multispeciality+Hospital+Deoria+Uttar+Pradesh",

  hours: {
    timeZone: "Asia/Kolkata",
    summary: "Mon–Sat: 8:00 AM – 10:00 PM",
    schedule: {
      1: { open: "08:00", close: "22:00" },
      2: { open: "08:00", close: "22:00" },
      3: { open: "08:00", close: "22:00" },
      4: { open: "08:00", close: "22:00" },
      5: { open: "08:00", close: "22:00" },
      6: { open: "08:00", close: "22:00" },
    },
  } satisfies OpeningHours,

  heroTag: "Your local pharmacy in Deoria",
  /** Shown in the trust row and footer. */
  paymentMethods: ["UPI", "Cards", "Cash", "Net banking"],
  // DUMMY rating summary (replace with your real Google Business rating).
  rating: { value: 4.8, count: 320, source: "Google reviews" },
  foundedYear: 2021,
} as const;

/** Primary navigation, in the required order. "Call Us" is rendered as a tel: button. */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "License Details", href: "/license" },
  { label: "Our Pharmacists", href: "/pharmacists" },
  { label: "Medicines", href: "/medicines" },
];

export const footerLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Pharmacy Services", href: "/#services" },
  { label: "License Details", href: "/license" },
  { label: "Our Pharmacists", href: "/pharmacists" },
  { label: "Medicines", href: "/medicines" },
];

export const telHref = `tel:${site.phone.e164}`;

/** WhatsApp click-to-chat link (opens the visitor's WhatsApp; nothing is sent by the site). */
export function whatsappHref(message: string = site.whatsappGreeting) {
  return `https://wa.me/${site.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}
