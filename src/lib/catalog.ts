import type { Availability, Medicine, MedicineType } from "./types";

export type SortKey = "relevance" | "name" | "price-asc" | "price-desc";
export type TypeFilter = "all" | MedicineType;

export interface CatalogQuery {
  q: string;
  category: string; // "all" or a category id
  type: TypeFilter;
  inStockOnly: boolean;
  sort: SortKey;
}

export const DEFAULT_QUERY: CatalogQuery = {
  q: "",
  category: "all",
  type: "all",
  inStockOnly: false,
  sort: "relevance",
};

const SORT_KEYS: SortKey[] = ["relevance", "name", "price-asc", "price-desc"];
const TYPE_KEYS: TypeFilter[] = ["all", "rx", "otc"];

/** Parses URL search params into a validated query (unknown values fall back to defaults). */
export function parseQuery(params: URLSearchParams, validCategories: string[]): CatalogQuery {
  const category = params.get("category") ?? "all";
  const type = params.get("type") as TypeFilter | null;
  const sort = params.get("sort") as SortKey | null;
  return {
    q: (params.get("q") ?? "").slice(0, 80),
    category: validCategories.includes(category) ? category : "all",
    type: type && TYPE_KEYS.includes(type) ? type : "all",
    inStockOnly: params.get("stock") === "1",
    sort: sort && SORT_KEYS.includes(sort) ? sort : "relevance",
  };
}

/** Serialises a query back to a compact search string (defaults omitted). */
export function toSearchString(query: CatalogQuery): string {
  const params = new URLSearchParams();
  // Keep the raw text (incl. trailing spaces) so typing in the search box is not disrupted.
  if (query.q.trim()) params.set("q", query.q);
  if (query.category !== "all") params.set("category", query.category);
  if (query.type !== "all") params.set("type", query.type);
  if (query.inStockOnly) params.set("stock", "1");
  if (query.sort !== "relevance") params.set("sort", query.sort);
  const s = params.toString();
  return s ? `?${s}` : "";
}

function normalise(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");
}

function scoreMatch(medicine: Medicine, terms: string[], categoryName: string): number {
  const name = normalise(medicine.name);
  // Strong signals: what the product is for and its active ingredients.
  const primary = normalise([medicine.composition, ...medicine.uses, ...(medicine.tags ?? [])].join(" "));
  // Weak signals: descriptive text, category and manufacturer.
  const secondary = normalise([medicine.summary, categoryName, medicine.manufacturer].join(" "));
  // Very short terms (e.g. "bp") must start a word, so they don't match inside other words.
  const has = (text: string, term: string) =>
    term.length <= 2 ? ` ${text}`.includes(` ${term}`) : text.includes(term);
  let score = 0;
  for (const term of terms) {
    if (name.startsWith(term)) score += 8;
    else if (has(name, term)) score += 6;
    else if (has(primary, term)) score += 3;
    else if (has(secondary, term)) score += 1;
    else return 0; // every term must match somewhere
  }
  return score;
}

const AVAILABILITY_RANK: Record<Availability, number> = { "in-stock": 0, "low-stock": 1, "out-of-stock": 2 };

export function filterMedicines(
  medicines: Medicine[],
  query: CatalogQuery,
  categoryName: (id: string) => string,
): Medicine[] {
  const terms = normalise(query.q).split(/\s+/).filter(Boolean);

  const scored = medicines
    .filter((m) => query.category === "all" || m.categoryId === query.category)
    .filter((m) => query.type === "all" || m.type === query.type)
    .filter((m) => !query.inStockOnly || m.availability !== "out-of-stock")
    .map((m) => ({ m, score: terms.length ? scoreMatch(m, terms, categoryName(m.categoryId)) : 1 }))
    .filter(({ score }) => score > 0);

  const byName = (a: Medicine, b: Medicine) => a.name.localeCompare(b.name);
  scored.sort((a, b) => {
    switch (query.sort) {
      case "name":
        return byName(a.m, b.m);
      case "price-asc":
        return a.m.mrp - b.m.mrp || byName(a.m, b.m);
      case "price-desc":
        return b.m.mrp - a.m.mrp || byName(a.m, b.m);
      default:
        // No search terms: keep the curated catalogue order (Array#sort is stable).
        if (!terms.length) return 0;
        return (
          b.score - a.score ||
          AVAILABILITY_RANK[a.m.availability] - AVAILABILITY_RANK[b.m.availability] ||
          byName(a.m, b.m)
        );
    }
  });
  return scored.map(({ m }) => m);
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  "in-stock": "In stock",
  "low-stock": "Limited stock",
  "out-of-stock": "Out of stock",
};
