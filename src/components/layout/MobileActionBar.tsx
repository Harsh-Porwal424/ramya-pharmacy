import { MessageCircle, Navigation, Phone } from "lucide-react";
import { site, telHref, whatsappHref } from "@/data/site";

/**
 * Sticky bottom action bar for phones and tablets — the three things local
 * pharmacy visitors do most: call, WhatsApp an order, and get directions.
 * Kept within the thumb zone; hidden on desktop where the header carries
 * the Call button.
 */
export function MobileActionBar() {
  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[12px] font-semibold transition-colors active:scale-[0.98]";
  return (
    <nav
      aria-label="Quick actions"
      className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(4_54_95/0.25)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex max-w-md gap-2">
        <a href={telHref} className={`${item} bg-navy-900 text-white`} aria-label={`Call ${site.name}`}>
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-[#e7f8ee] text-[#0b7a3e]`}
          aria-label="Order on WhatsApp (opens WhatsApp)"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={site.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-tint-100 text-navy-900`}
          aria-label="Get directions (opens maps)"
        >
          <Navigation className="h-5 w-5" aria-hidden="true" />
          Directions
        </a>
      </div>
    </nav>
  );
}
