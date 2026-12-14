"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Clock, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CallButton } from "@/components/ui/CallButton";
import { primaryNav, site, telHref } from "@/data/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: lock page scroll, close on Escape, and
  // close automatically if the viewport grows to desktop width.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-[68px]">
          <Logo />

          <nav aria-label="Primary" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-1 xl:gap-3">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="relative flex h-full items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-md px-3 py-2 text-[15px] transition-colors ${
                        active ? "font-semibold text-navy-600" : "font-medium text-ink hover:text-navy-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-navy-600"
                      />
                    )}
                  </li>
                );
              })}
              <li className="ml-3">
                <CallButton size="sm" className="h-10 px-5" showNumber="wide" />
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white"
              aria-label={`Call us: ${site.phone.display}`}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-tint-300 text-navy-900 transition-colors hover:bg-tint-100"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — rendered outside <header> because its backdrop-filter
          would otherwise become the containing block for this fixed panel. */}
      <div
        id={panelId}
        hidden={!open}
        className="no-print fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-4">
          <ul className="divide-y divide-line">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-lg ${
                      active ? "font-semibold text-navy-600" : "font-medium text-navy-950"
                    }`}
                  >
                    {item.label}
                    {active && <span className="h-2 w-2 rounded-full bg-navy-600" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 space-y-4 rounded-xl bg-tint-100 p-4">
            <CallButton size="lg" className="w-full" showNumber />
            <p className="flex items-center justify-center gap-2 text-sm text-muted">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {site.hours.summary}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
