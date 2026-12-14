import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { EyebrowTag } from "./Tag";

export interface Crumb {
  label: string;
  href?: string;
}

/** Header band for inner pages, sharing the home hero's light wash and leaf accents. */
export function PageHero({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  crumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  eyebrowIcon?: LucideIcon;
  title: ReactNode;
  description: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f2f9fe] via-tint-100 to-[#e6f3fa]">
      <Decor />
      <div className="container-page relative grid items-center gap-8 py-9 sm:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12 lg:py-14">
        <div className="animate-fade-up">
          <Breadcrumbs crumbs={crumbs} />
          <div className="mt-4">
            <EyebrowTag icon={eyebrowIcon}>{eyebrow}</EyebrowTag>
          </div>
          <h1 className="mt-4 text-page-title font-bold">{title}</h1>
          <p className="mt-3 max-w-xl text-lead text-body sm:mt-4">{description}</p>
          {actions && <div className="mt-6 grid gap-3 sm:mt-7 sm:flex sm:flex-wrap sm:items-center">{actions}</div>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:120ms]">{aside}</div>}
      </div>
    </section>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-1">
              {c.href && !last ? (
                <Link href={c.href} className="rounded hover:text-navy-700 hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-navy-900" : ""}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Decor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="leaf-shape absolute -top-10 -left-8 h-40 w-28 rotate-[25deg] bg-leaf-500/[0.07]" />
      <div className="absolute -right-24 -bottom-32 h-80 w-80 rounded-full border-[28px] border-white/60" />
      <div className="leaf-shape absolute right-[8%] bottom-6 h-24 w-16 -rotate-12 bg-leaf-500/[0.08]" />
    </div>
  );
}
