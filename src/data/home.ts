/**
 * Home-page content blocks (trust points, services, reviews, FAQs).
 * DUMMY — replace reviews with real, consented customer feedback before launch.
 */

export interface TrustPoint {
  icon: "genuine" | "pharmacist" | "licensed" | "coldchain";
  title: string;
  text: string;
}

export const trustPoints: TrustPoint[] = [
  { icon: "genuine", title: "100% genuine medicines", text: "Sourced only from licensed distributors" },
  { icon: "pharmacist", title: "Pharmacist on every shift", text: "Every prescription checked before dispensing" },
  { icon: "licensed", title: "Licensed & regulated", text: "Valid State drug licences, displayed in store" },
  { icon: "coldchain", title: "Cold-chain storage", text: "Insulin & vaccines kept at 2 °C – 8 °C" },
];

export interface Service {
  icon: "bp" | "sugar" | "refill" | "delivery" | "counselling" | "reserve";
  title: string;
  text: string;
  note?: string;
}

export const services: Service[] = [
  { icon: "bp", title: "Free BP check", text: "Quick blood pressure reading at the counter, with your log on request.", note: "Walk in" },
  { icon: "sugar", title: "Blood sugar test", text: "Fasting or random glucose test with a pharmacist explaining the result.", note: "₹30" },
  { icon: "reserve", title: "Reserve & collect", text: "Call or WhatsApp your list — we keep it packed and ready at the counter.", note: "Same day" },
  { icon: "refill", title: "Monthly refill reminders", text: "For long-term medicines we remind you before your stock runs out.", note: "Free" },
  { icon: "delivery", title: "Ward & campus delivery", text: "Medicines delivered to wards and OPD within the hospital campus.", note: "In campus" },
  { icon: "counselling", title: "Medicine counselling", text: "Ask about dosage, side effects or interactions — no appointment needed.", note: "Free" },
];

export interface Testimonial {
  name: string;
  place: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sunita M.",
    place: "Deoria",
    rating: 5,
    text: "The pharmacist explained my mother's new BP tablets very patiently and even wrote the timings on the strip. Very trustworthy store.",
  },
  {
    name: "Rakesh Y.",
    place: "Salempur",
    rating: 5,
    text: "Insulin is always available and properly refrigerated. I WhatsApp my list and it is ready when I reach the hospital.",
  },
  {
    name: "Pooja S.",
    place: "Deoria",
    rating: 4,
    text: "Convenient right inside Geeta Hospital. Got all discharge medicines in one place and the staff checked everything twice.",
  },
];

export const homeFaqs = [
  {
    q: "Do I need a prescription to buy medicines?",
    a: "Prescription (Rx) medicines are dispensed only against a valid prescription from a registered medical practitioner. Over-the-counter items such as pain relief, vitamins and first-aid supplies can be bought directly.",
  },
  {
    q: "Can I order on WhatsApp or by phone and collect later?",
    a: "Yes. Send your medicine list or a photo of the prescription on WhatsApp, or call us. We confirm availability and keep the order packed at the counter. Rx medicines are handed over after the pharmacist sees the original prescription.",
  },
  {
    q: "What payment methods do you accept?",
    a: "UPI (GPay, PhonePe, Paytm), debit and credit cards, net banking and cash.",
  },
  {
    q: "Do you deliver medicines?",
    a: "We deliver to wards and OPDs within the Geeta Multispeciality Hospital campus. For nearby addresses, please call to check availability.",
  },
  {
    q: "Can I return or exchange medicines?",
    a: "Unopened, undamaged strips with a valid bill can be returned within 7 days, except refrigerated items and Schedule H1 medicines, as per safety rules.",
  },
];
