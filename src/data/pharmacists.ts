/**
 * DUMMY pharmacist profiles — replace names, qualifications, registration
 * numbers and rosters with real staff details. Add `photo: "/team/name.jpg"`
 * (file in /public/team) or a registry photo to replace the placeholder.
 * Current photos are free-licence stock images used as placeholders only.
 */
import type { Pharmacist } from "@/lib/types";
import { teamPhotos } from "./images";

export const pharmacists: Pharmacist[] = [
  {
    id: "priyanshu-kumar-gautam",
    photo: teamPhotos.priyanshu,
    name: "Mr Priyanshu Kumar Gautam",
    initials: "PKG",
    role: "Registered Pharmacist · In charge",
    qualification: "D.Pharma",
    qualifications: [
      "Diploma in Pharmacy (D.Pharma)",
      "Registered with Uttar Pradesh Pharmacy Council",
    ],
    experienceYears: 6,
    registrationNumber: "REG/210622/0021016",
    registrationAuthority: "Uttar Pradesh Pharmacy Council",
    languages: ["Hindi", "English", "Bhojpuri"],
    expertise: ["Prescription verification", "Dosage counselling", "Chronic care refills"],
    bio: "Priyanshu leads dispensing at Ramya Medical Store and personally verifies every prescription before it is filled. He works closely with doctors at Geeta Multispeciality Hospital to make sure patients leave with the right medicine, the right dose and clear instructions.",
    shift: { days: [1, 2, 3, 4, 5, 6], window: { open: "08:00", close: "16:00" }, label: "Mon–Sat · 8:00 AM – 4:00 PM" },
    isCurrentlyAppointed: true,
    featured: true,
    accent: "#DDEEFB",
  },
  {
    id: "anjali-srivastava",
    photo: teamPhotos.anjali,
    name: "Ms Anjali Srivastava",
    initials: "AS",
    role: "Pharmacist · Evening shift",
    qualification: "B.Pharm",
    qualifications: [
      "Bachelor of Pharmacy (B.Pharm)",
      "Certificate in Diabetes Educator Programme",
    ],
    experienceYears: 8,
    registrationNumber: "UPPC/2016/0418827",
    registrationAuthority: "Uttar Pradesh Pharmacy Council",
    languages: ["Hindi", "English"],
    expertise: ["Diabetes care", "Women's health", "Medicine interaction checks"],
    bio: "Anjali has eight years of community pharmacy experience and a special interest in diabetes and women's health. Patients value her patient, step-by-step explanations of insulin use, glucometer readings and lifestyle advice.",
    shift: { days: [1, 2, 3, 4, 5, 6], window: { open: "14:00", close: "22:00" }, label: "Mon–Sat · 2:00 PM – 10:00 PM" },
    isCurrentlyAppointed: true,
    accent: "#E7F5F1",
  },
  {
    id: "harpreet-singh",
    photo: teamPhotos.harpreet,
    name: "Mr Harpreet Singh",
    initials: "HS",
    role: "Consultant Pharmacist",
    qualification: "M.Pharm (Pharmacology)",
    qualifications: [
      "Master of Pharmacy – Pharmacology (M.Pharm)",
      "Bachelor of Pharmacy (B.Pharm)",
    ],
    experienceYears: 11,
    registrationNumber: "UPPC/2013/0307714",
    registrationAuthority: "Uttar Pradesh Pharmacy Council",
    languages: ["Hindi", "English"],
    expertise: ["Cardiac & BP medication", "Polypharmacy reviews", "Elderly care"],
    bio: "Harpreet reviews complex prescriptions for elderly patients and those on multiple long-term medicines. He helps families organise weekly pill schedules and flags duplicate or interacting medicines to the treating doctor.",
    shift: { days: [1, 3, 5], window: { open: "10:00", close: "18:00" }, label: "Mon, Wed, Fri · 10:00 AM – 6:00 PM" },
    isCurrentlyAppointed: true,
    accent: "#E9F1FB",
  },
  {
    id: "neha-yadav",
    photo: teamPhotos.neha,
    name: "Ms Neha Yadav",
    initials: "NY",
    role: "Pharmacist · Weekend & relief",
    qualification: "D.Pharma",
    qualifications: [
      "Diploma in Pharmacy (D.Pharma)",
      "First Aid & CPR certified",
    ],
    experienceYears: 4,
    registrationNumber: "UPPC/2020/0589102",
    registrationAuthority: "Uttar Pradesh Pharmacy Council",
    languages: ["Hindi", "English", "Bhojpuri"],
    expertise: ["Paediatric dosing", "First aid supplies", "Vaccination reminders"],
    bio: "Neha supports the team across shifts and looks after mothers and young families. She is known for clear guidance on children's syrups, ORS and fever management, and keeps the first-aid range well stocked.",
    shift: { days: [0, 4, 6], window: { open: "09:00", close: "17:00" }, label: "Thu, Sat & Sun · 9:00 AM – 5:00 PM" },
    isCurrentlyAppointed: true,
    accent: "#FBF1E4",
  },
];

export const featuredPharmacist = pharmacists.find((p) => p.featured) ?? pharmacists[0];

/** How the pharmacist-supervised service works — shown on the pharmacists page. */
export const careSteps = [
  {
    title: "Prescription check",
    text: "A registered pharmacist reads every prescription, confirms the doctor's details and checks the dose is right for you.",
  },
  {
    title: "Safety screening",
    text: "We look for allergies, duplicate medicines and interactions with what you already take before anything is dispensed.",
  },
  {
    title: "Clear counselling",
    text: "You are told how and when to take each medicine, what to avoid and which side effects need a doctor's attention.",
  },
  {
    title: "Follow-up & refills",
    text: "For long-term treatment we help you plan refills on time so you never run out of essential medicines.",
  },
];
