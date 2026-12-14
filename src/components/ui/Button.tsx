import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "outline-light" | "leaf" | "ghost" | "light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-white shadow-[0_10px_22px_-10px_rgb(4_54_95/0.7)] hover:bg-navy-800 hover:shadow-[0_12px_26px_-10px_rgb(4_54_95/0.8)]",
  outline: "border-[1.5px] border-navy-900 bg-white/80 text-navy-900 hover:bg-tint-100",
  "outline-light": "border-[1.5px] border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10",
  leaf: "border-[1.5px] border-leaf-700/60 bg-white text-leaf-900 hover:border-leaf-700 hover:bg-mint-50",
  ghost: "text-navy-700 hover:bg-tint-100",
  light: "bg-white text-navy-900 shadow-sm hover:bg-tint-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/**
 * Link styled as a button. Internal routes use next/link (client-side
 * navigation); tel:, mailto: and external URLs render a plain anchor.
 */
export function ButtonLink({ href, variant, size, className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
