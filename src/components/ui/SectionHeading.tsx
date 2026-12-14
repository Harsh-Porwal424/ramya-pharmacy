import type { ReactNode } from "react";

/** Centered heading flanked by hairlines — the "What we offer" treatment from Figma. */
export function RuledHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 sm:gap-5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-tint-300" aria-hidden="true" />
      <h2 id={id} className="shrink-0 text-center text-[24px] leading-tight font-bold sm:text-[26px] xl:text-[28px]">
        {children}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-tint-300" aria-hidden="true" />
    </div>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold tracking-[0.1em] text-leaf-700 uppercase">{eyebrow}</p>
      )}
      <h2 id={id} className="text-section-title font-bold">
        {title}
      </h2>
      {description && <p className="mt-3 text-lead text-body">{description}</p>}
    </div>
  );
}
