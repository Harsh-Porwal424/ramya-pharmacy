import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { footerLinks, site, telHref } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print relative overflow-hidden bg-gradient-to-b from-footer to-footer-deep text-white">
      <FooterLeaves />
      <div className="container-page relative grid gap-x-8 gap-y-9 pt-10 pb-28 sm:grid-cols-2 lg:pb-12 lg:grid-cols-[1.1fr_0.8fr_1.4fr_0.95fr] lg:gap-0 lg:py-12">
        <div className="sm:col-span-2 lg:col-span-1 lg:pr-8 xl:pr-12">
          <Logo variant="light" />
          <p className="mt-4 max-w-[17rem] text-[15px] leading-relaxed text-white/80">{site.tagline}</p>
        </div>

        <nav aria-labelledby="footer-links" className="lg:border-l lg:border-white/15 lg:px-7 xl:px-10">
          <h2 id="footer-links" className="text-[15px] font-semibold text-white">
            Quick Links
          </h2>
          <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2 text-[14.5px] text-white/80 sm:grid-cols-1">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded whitespace-nowrap transition-colors hover:text-white hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={telHref} className="rounded whitespace-nowrap transition-colors hover:text-white hover:underline">
                Call Us
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:border-l lg:border-white/15 lg:px-7 xl:px-10">
          <h2 className="text-[15px] font-semibold text-white">Our Location</h2>
          <ul className="mt-3.5 space-y-3 text-sm leading-snug text-white/80">
            <li className="grid grid-cols-[1rem_1fr] gap-3">
              <MapPin className="mt-px h-4 w-4 text-white" aria-hidden="true" />
              <span>{site.address.medium}</span>
            </li>
            <li className="grid grid-cols-[1rem_1fr] gap-3">
              <Clock className="mt-px h-4 w-4 text-white" aria-hidden="true" />
              <span className="lg:whitespace-nowrap">{site.hours.summary}</span>
            </li>
            <li className="grid grid-cols-[1rem_1fr] gap-3">
              <Phone className="mt-px h-4 w-4 text-white" aria-hidden="true" />
              <a href={telHref} className="w-fit tabular-nums hover:text-white hover:underline">
                {site.phone.display}
              </a>
            </li>
            <li className="grid grid-cols-[1rem_1fr] gap-3">
              <Mail className="mt-px h-4 w-4 text-white" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="w-fit [overflow-wrap:anywhere] hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2 border-t border-white/15 pt-6 text-[13px] leading-snug text-white/80 sm:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pt-[2.1rem] lg:pl-7 xl:pl-10">
          <p className="font-medium text-white">{site.footerNote}</p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLeaves() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 300"
    >
      <g fill="#ffffff" opacity="0.045">
        <path d="M1080 -10c70 10 120 60 130 140-80-6-128-58-130-140z" />
        <path d="M1150 120c40 30 55 80 40 130-48-24-62-78-40-130z" />
        <path d="M1010 60c30 40 30 95 0 135-28-42-28-95 0-135z" />
        <path d="M-20 250c60-30 130-20 170 30-62 26-128 18-170-30z" />
        <path d="M40 180c30 10 50 40 50 80-32-12-50-42-50-80z" />
      </g>
    </svg>
  );
}
