/**
 * Image registry — every photo used by the site, imported statically so Next.js
 * can size, optimise and blur-load them. To use your own photos, replace the
 * files in src/assets/images/ (keep the names) or point an entry at a new file.
 * Sources & licences: src/assets/images/CREDITS.md
 */
import type { StaticImageData } from "next/image";

import heroImage from "@/assets/images/hero/store-interior.jpg";
import aboutImage from "@/assets/images/about/medicines-flatlay.jpg";
import counsellingImage from "@/assets/images/team/counselling.jpg";
import priyanshu from "@/assets/images/team/priyanshu.jpg";
import anjali from "@/assets/images/team/anjali.jpg";
import harpreet from "@/assets/images/team/harpreet.jpg";
import neha from "@/assets/images/team/neha.jpg";
import cat_antiInfectives from "@/assets/images/categories/anti-infectives.jpg";
import cat_babyMother from "@/assets/images/categories/baby-mother.jpg";
import cat_coldAllergy from "@/assets/images/categories/cold-allergy.jpg";
import cat_devices from "@/assets/images/categories/devices.jpg";
import cat_diabetes from "@/assets/images/categories/diabetes.jpg";
import cat_digestive from "@/assets/images/categories/digestive.jpg";
import cat_firstAid from "@/assets/images/categories/first-aid.jpg";
import cat_heartBp from "@/assets/images/categories/heart-bp.jpg";
import cat_painFever from "@/assets/images/categories/pain-fever.jpg";
import cat_skin from "@/assets/images/categories/skin.jpg";
import cat_vitamins from "@/assets/images/categories/vitamins.jpg";
import prod_antiseptic from "@/assets/images/products/antiseptic.jpg";
import prod_bandage from "@/assets/images/products/bandage.jpg";
import prod_bp from "@/assets/images/products/bp.jpg";
import prod_capsule from "@/assets/images/products/capsule.jpg";
import prod_capsuleB from "@/assets/images/products/capsule-b.jpg";
import prod_cream from "@/assets/images/products/cream.jpg";
import prod_creamB from "@/assets/images/products/cream-b.jpg";
import prod_drops from "@/assets/images/products/drops.jpg";
import prod_gluco from "@/assets/images/products/gluco.jpg";
import prod_inhaler from "@/assets/images/products/inhaler.jpg";
import prod_insulin from "@/assets/images/products/insulin.jpg";
import prod_lotion from "@/assets/images/products/lotion.jpg";
import prod_sachet from "@/assets/images/products/sachet.jpg";
import prod_softgel from "@/assets/images/products/softgel.jpg";
import prod_supplement from "@/assets/images/products/supplement.jpg";
import prod_syrup from "@/assets/images/products/syrup.jpg";
import prod_tabA from "@/assets/images/products/tab-a.jpg";
import prod_tabB from "@/assets/images/products/tab-b.jpg";
import prod_tabC from "@/assets/images/products/tab-c.jpg";
import prod_tabD from "@/assets/images/products/tab-d.jpg";
import prod_tabE from "@/assets/images/products/tab-e.jpg";
import prod_tabF from "@/assets/images/products/tab-f.jpg";
import prod_tabG from "@/assets/images/products/tab-g.jpg";
import prod_tabH from "@/assets/images/products/tab-h.jpg";
import prod_tabI from "@/assets/images/products/tab-i.jpg";
import prod_tabJ from "@/assets/images/products/tab-j.jpg";
import prod_tabK from "@/assets/images/products/tab-k.jpg";
import prod_thermo from "@/assets/images/products/thermo.jpg";

export { heroImage, aboutImage, counsellingImage };

export const teamPhotos = { priyanshu, anjali, harpreet, neha } satisfies Record<string, StaticImageData>;

/** One photo per medicine category (keys match category ids). */
export const categoryImages: Record<string, StaticImageData> = {
  "anti-infectives": cat_antiInfectives,
  "baby-mother": cat_babyMother,
  "cold-allergy": cat_coldAllergy,
  "devices": cat_devices,
  "diabetes": cat_diabetes,
  "digestive": cat_digestive,
  "first-aid": cat_firstAid,
  "heart-bp": cat_heartBp,
  "pain-fever": cat_painFever,
  "skin": cat_skin,
  "vitamins": cat_vitamins,
};

/** Product photos, referenced from medicines.ts via `image`. */
export const productImages = {
  "antiseptic": prod_antiseptic,
  "bandage": prod_bandage,
  "bp": prod_bp,
  "capsule": prod_capsule,
  "capsule-b": prod_capsuleB,
  "cream": prod_cream,
  "cream-b": prod_creamB,
  "drops": prod_drops,
  "gluco": prod_gluco,
  "inhaler": prod_inhaler,
  "insulin": prod_insulin,
  "lotion": prod_lotion,
  "sachet": prod_sachet,
  "softgel": prod_softgel,
  "supplement": prod_supplement,
  "syrup": prod_syrup,
  "tab-a": prod_tabA,
  "tab-b": prod_tabB,
  "tab-c": prod_tabC,
  "tab-d": prod_tabD,
  "tab-e": prod_tabE,
  "tab-f": prod_tabF,
  "tab-g": prod_tabG,
  "tab-h": prod_tabH,
  "tab-i": prod_tabI,
  "tab-j": prod_tabJ,
  "tab-k": prod_tabK,
  "thermo": prod_thermo,
} satisfies Record<string, StaticImageData>;

export type ProductImageKey = keyof typeof productImages;
