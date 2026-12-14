"use client";

import { useId, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { PackageSearch, Search, X } from "lucide-react";
import { categories, categoryById, medicines } from "@/data/medicines";
import { DEFAULT_QUERY, filterMedicines, parseQuery, toSearchString, type CatalogQuery, type SortKey, type TypeFilter } from "@/lib/catalog";
import { pluralize } from "@/lib/format";
import { buttonClasses } from "@/components/ui/Button";
import { MedicineCard } from "./MedicineCard";
import { MedicineRequestForm } from "./MedicineRequestForm";

const CATEGORY_IDS = categories.map((c) => c.id);
const categoryName = (id: string) => categoryById[id]?.name ?? "";

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "rx", label: "Prescription" },
  { value: "otc", label: "Over the counter" },
];

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Most relevant" },
  { value: "name", label: "Name (A–Z)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/**
 * Searchable, filterable medicine catalogue. Filter state lives in the URL
 * (?q=&category=&type=&stock=&sort=) so results are shareable and deep-links
 * such as /medicines?type=rx work from anywhere on the site.
 */
export function MedicineCatalog() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = useMemo(() => parseQuery(new URLSearchParams(searchParams.toString()), CATEGORY_IDS), [searchParams]);
  const [requestPrefill, setRequestPrefill] = useState("");
  const ids = { search: useId(), sort: useId(), stock: useId() };

  // Native history updates are synced with useSearchParams by Next.js and
  // avoid a server round-trip on every keystroke.
  const setQuery = (patch: Partial<CatalogQuery>) => {
    const next = { ...query, ...patch };
    window.history.replaceState(null, "", `${pathname}${toSearchString(next)}`);
  };

  const results = useMemo(() => filterMedicines(medicines, query, categoryName), [query]);

  // Category counts reflect the other active filters (search, type, stock).
  const counts = useMemo(() => {
    const pool = filterMedicines(medicines, { ...query, category: "all" }, categoryName);
    const map: Record<string, number> = { all: pool.length };
    for (const m of pool) map[m.categoryId] = (map[m.categoryId] ?? 0) + 1;
    return map;
  }, [query]);

  const hasFilters =
    query.q.trim() !== "" || query.category !== "all" || query.type !== "all" || query.inStockOnly;

  const requestMedicine = (name: string) => {
    setRequestPrefill(name);
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Search & sort span the full width above filters and results. */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mb-8">
        <div className="relative flex-1">
          <label htmlFor={ids.search} className="sr-only">
            Search medicines
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id={ids.search}
            type="search"
            value={query.q}
            onChange={(e) => setQuery({ q: e.target.value.slice(0, 80) })}
            placeholder="Search medicine or condition"
            autoComplete="off"
            enterKeyHint="search"
            className="h-12 w-full rounded-full border border-tint-300 bg-white pr-11 pl-12 text-base text-ink shadow-sm placeholder:text-slate-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query.q && (
            <button
              type="button"
              onClick={() => setQuery({ q: "" })}
              className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-tint-100 hover:text-navy-900"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor={ids.sort} className="shrink-0 text-sm text-muted">
            Sort
          </label>
          <select
            id={ids.sort}
            value={query.sort}
            onChange={(e) => setQuery({ sort: e.target.value as SortKey })}
            className="h-12 w-full rounded-full border border-tint-300 bg-white px-4 text-base font-medium text-ink sm:text-sm focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20 focus:outline-none sm:w-auto"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        {/* Filters */}
        <aside aria-label="Filter medicines" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <h2 className="sr-only">Filters</h2>
          <fieldset className="min-w-0">
            <legend className="mb-2.5 text-sm font-semibold text-navy-950 lg:mb-2 lg:flex lg:h-10 lg:items-center">Categories</legend>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] md:-mx-8 md:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
              {[{ id: "all", name: "All medicines" }, ...categories].map((c) => {
                const active = query.category === c.id;
                const count = counts[c.id] ?? 0;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setQuery({ category: c.id })}
                    aria-pressed={active}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-full border px-4 py-2 text-left text-sm whitespace-nowrap transition-colors lg:rounded-lg lg:border-transparent lg:px-3 ${
                      active
                        ? "border-navy-900 bg-navy-900 font-semibold text-white lg:bg-navy-900"
                        : "border-tint-300 bg-white text-ink hover:bg-tint-100 lg:bg-transparent"
                    }`}
                  >
                    <span>{c.name}</span>
                    <span
                      className={`rounded-full px-1.5 text-xs tabular-nums ${active ? "bg-white/20 text-white" : "bg-tint-100 text-muted"}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-6 hidden min-w-0 lg:block">
            <legend className="mb-2 text-sm font-semibold text-navy-950">Medicine type</legend>
            <TypeToggle value={query.type} onChange={(type) => setQuery({ type })} vertical />
          </fieldset>

          <div className="mt-6 hidden rounded-xl bg-tint-100 p-4 text-[13px] leading-relaxed text-body lg:block">
            <strong className="text-navy-950">Prescription (Rx)</strong> medicines are dispensed only against a valid
            prescription from a registered medical practitioner.
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0">
          <div className="flex min-h-10 flex-wrap items-center gap-x-5 gap-y-3">
            <div className="lg:hidden">
              <TypeToggle value={query.type} onChange={(type) => setQuery({ type })} />
            </div>
            <label htmlFor={ids.stock} className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink select-none">
              <input
                id={ids.stock}
                type="checkbox"
                checked={query.inStockOnly}
                onChange={(e) => setQuery({ inStockOnly: e.target.checked })}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative h-6 w-10 rounded-full bg-slate-300 transition-colors peer-checked:bg-leaf-600 peer-focus-visible:ring-2 peer-focus-visible:ring-navy-600/40 after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
              />
              Available only
            </label>
            <p className="text-sm text-muted sm:ml-auto" aria-live="polite">
              Showing <strong className="font-semibold text-navy-950">{pluralize(results.length, "product")}</strong>
              {query.category !== "all" && <> in {categoryName(query.category)}</>}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setQuery({ ...DEFAULT_QUERY, sort: query.sort })}
                className="text-sm font-semibold text-navy-700 hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {results.map((m) => (
                <li key={m.slug}>
                  <MedicineCard medicine={m} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-tint-300 bg-tint-50 px-6 py-14 text-center">
              <PackageSearch className="h-12 w-12 text-navy-700/60" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">No medicines match your search</h3>
              <p className="mt-1 max-w-md text-sm text-body">
                {query.q.trim()
                  ? `We couldn't find “${query.q.trim()}” in this list — but we may still have it in store or can order it for you.`
                  : "Try a different category or remove a filter."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setQuery(DEFAULT_QUERY)} className={buttonClasses("outline", "md")}>
                  Clear filters
                </button>
                <button
                  type="button"
                  onClick={() => requestMedicine(query.q.trim())}
                  className={buttonClasses("primary", "md")}
                >
                  Request this medicine
                </button>
              </div>
            </div>
          )}

          <p className="mt-8 text-xs leading-relaxed text-muted">
            Prices shown are indicative maximum retail prices (MRP) inclusive of taxes. Availability is updated
            periodically — please call to confirm before visiting. Product information is for reference only and is
            not a substitute for medical advice.
          </p>
        </div>
      </div>

      {/* Request form */}
      <section id="request" aria-labelledby="request-title" className="mt-12 scroll-mt-24 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8 lg:mt-16 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-leaf-700 uppercase">Can&apos;t find it?</p>
            <h2 id="request-title" className="mt-2 text-2xl font-bold sm:text-[28px]">
              Request a medicine
            </h2>
            <p className="mt-3 leading-relaxed text-body">
              Our catalogue shows popular items only. Tell us what you need and our pharmacist will check stock or
              arrange it from a licensed distributor, usually within 24 hours.
            </p>
          </div>
          <MedicineRequestForm key={requestPrefill} initialMedicine={requestPrefill} />
        </div>
      </section>
    </>
  );
}

function TypeToggle({
  value,
  onChange,
  vertical = false,
}: {
  value: TypeFilter;
  onChange: (v: TypeFilter) => void;
  vertical?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Medicine type"
      className={`inline-flex rounded-full bg-tint-100 p-1 ${vertical ? "w-full flex-col rounded-xl" : ""}`}
    >
      {TYPE_OPTIONS.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${vertical ? "rounded-lg text-left" : ""} ${
              active ? "bg-white text-navy-950 shadow-sm" : "text-muted hover:text-navy-900"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
