import type { Offering } from "@/lib/types";

/** "What we offer" cards on the home page. */
export const offerings: Offering[] = [
  {
    id: "prescription",
    titleLead: "Prescription",
    titleAccent: "Medicines",
    description: "Genuine prescribed medicines, dispensed against a valid prescription.",
    href: "/medicines?type=rx",
    icon: "prescription",
  },
  {
    id: "essentials",
    titleLead: "Everyday Healthcare",
    titleAccent: "Essentials",
    description: "Pain relief, vitamins, baby care, first aid and health devices.",
    href: "/medicines?type=otc",
    icon: "essentials",
  },
  {
    id: "pharmacist",
    titleLead: "Pharmacist-supervised",
    titleAccent: "Service",
    description: "Every order checked and explained by a registered pharmacist.",
    href: "/pharmacists",
    icon: "pharmacist",
  },
];

