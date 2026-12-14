/**
 * DUMMY licence & registration records — replace with the details printed on
 * the store's official certificates. Dates are ISO (YYYY-MM-DD); status
 * (valid / expiring / expired) is computed automatically from `validUntil`.
 */
import type { Licence } from "@/lib/types";

export const licenceHolder = {
  firm: "Ramya Medical Store",
  proprietor: "Smt. Ramya Devi (Proprietor)",
  premises:
    "U.G.F., Geeta Multispeciality Hospital campus, Sonja, Deoria, Uttar Pradesh – 274001",
  pharmacistInCharge: "Mr Priyanshu Kumar Gautam, D.Pharma",
};

export const licences: Licence[] = [
  {
    id: "form-20",
    title: "Retail Drug Licence",
    subtitle: "Form 20 · Drugs & Cosmetics Rules, 1945",
    number: "UP5220B000123",
    issuedBy: "Licensing Authority (Drugs), Food Safety & Drug Administration, Uttar Pradesh",
    issuedOn: "2022-06-21",
    validUntil: "2027-06-20",
    holder: "Ramya Medical Store",
    scope: "Sale by retail of drugs other than those specified in Schedules C, C(1) and X.",
    icon: "drug",
  },
  {
    id: "form-21",
    title: "Retail Drug Licence",
    subtitle: "Form 21 · Drugs & Cosmetics Rules, 1945",
    number: "UP5221B000124",
    issuedBy: "Licensing Authority (Drugs), Food Safety & Drug Administration, Uttar Pradesh",
    issuedOn: "2022-06-21",
    validUntil: "2027-06-20",
    holder: "Ramya Medical Store",
    scope: "Sale by retail of drugs specified in Schedules C and C(1), excluding Schedule X.",
    icon: "drug",
  },
  {
    id: "pharmacist-registration",
    title: "Registered Pharmacist",
    subtitle: "Pharmacist in charge of dispensing",
    number: "REG/210622/0021016",
    issuedBy: "Uttar Pradesh Pharmacy Council, Lucknow",
    issuedOn: "2021-06-22",
    validUntil: "2027-12-31",
    holder: "Mr Priyanshu Kumar Gautam",
    scope: "Registered under the Pharmacy Act, 1948 to dispense and supervise the sale of medicines.",
    icon: "pharmacist",
  },
  {
    id: "gst",
    title: "GST Registration",
    subtitle: "Goods and Services Tax Identification Number",
    number: "09ABCDE1234F1Z5",
    issuedBy: "Goods and Services Tax Network, Government of India",
    issuedOn: "2022-05-10",
    holder: "Ramya Medical Store",
    scope: "Registered taxpayer for retail trade in pharmaceutical products, Uttar Pradesh.",
    icon: "tax",
  },
  {
    id: "establishment",
    title: "Shop & Establishment Registration",
    subtitle: "U.P. Dookan Aur Vanijya Adhishthan Adhiniyam, 1962",
    number: "UPSA/DEO/2022/004517",
    issuedBy: "Labour Department, Deoria, Uttar Pradesh",
    issuedOn: "2022-05-02",
    validUntil: "2032-05-01",
    holder: "Ramya Medical Store",
    scope: "Registered commercial establishment for retail pharmacy operations.",
    icon: "establishment",
  },
  {
    id: "fssai",
    title: "FSSAI Registration",
    subtitle: "Food Safety and Standards Act, 2006",
    number: "22722176000123",
    issuedBy: "Food Safety and Standards Authority of India",
    issuedOn: "2023-01-16",
    validUntil: "2028-01-15",
    holder: "Ramya Medical Store",
    scope: "Retail sale of nutraceuticals, health supplements and infant nutrition products.",
    icon: "food",
  },
];

/** Compliance practices shown on the licence page. */
export const compliancePractices = [
  "Prescription (Rx) medicines dispensed only against a valid prescription from a registered medical practitioner.",
  "Every dispensing is carried out or supervised by a registered pharmacist.",
  "Schedule H, H1 and narcotic registers maintained as required by law.",
  "Temperature-sensitive products stored in monitored refrigeration (2 °C – 8 °C).",
  "Medicines sourced only from licensed wholesalers with batch-wise purchase records.",
  "Original licences displayed prominently at the store premises.",
];

export const licenceFaqs = [
  {
    q: "Where are the original licences displayed?",
    a: "Original certificates are framed and displayed at the billing counter of the store, as required by the Drugs and Cosmetics Rules. You are welcome to view them during opening hours.",
  },
  {
    q: "How can I independently verify a drug licence?",
    a: "Drug licences in Uttar Pradesh are issued by the Food Safety & Drug Administration. You can contact the office of the Licensing Authority (Drugs) for your district with the licence number shown above.",
  },
  {
    q: "Why do you ask for a prescription for some medicines?",
    a: "Medicines listed under Schedule H, H1 and similar categories can legally be sold only against a valid prescription. This protects you from incorrect dosing, interactions and misuse.",
  },
  {
    q: "Who do I contact about a regulatory or quality concern?",
    a: "Please speak to the pharmacist in charge at the counter or call the store. Concerns about any medicine's quality can also be reported to the State Drugs Controller.",
  },
];
