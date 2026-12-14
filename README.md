# Ramya Medical Store — pharmacy website

A local-only Next.js website for Ramya Medical Store, built from the Figma home-page mockup. It has five primary sections: **Home**, **License Details**, **Our Pharmacists**, **Medicines** and **Call Us** (a click-to-call `tel:` button).

No cloud services, CDNs, analytics, map SDKs or external APIs are used. Fonts, images and data are all bundled in this folder, and Next.js telemetry is disabled in the npm scripts.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install          # first time only (installs exact versions from package-lock.json)
npm run dev          # http://localhost:3000 (bound to localhost only)
```

Production check:

```bash
npm run build && npm start   # http://localhost:3000
npm run lint                 # ESLint
npm run typecheck            # TypeScript
```

Stack: Next.js 16.3.5, React 19.2, Tailwind CSS 4, TypeScript, lucide-react.

## Pages

| Route | What's there |
|---|---|
| `/` | Figma layout (hero, info strip, about, "What we offer", pharmacist band, visit, licence accordion) plus best-practice additions: mobile quick actions (upload prescription / WhatsApp / call / directions), trust badges, shop-by-category photo tiles, "how ordering works", in-store health services, customer reviews and an FAQ. |
| `/license` | Licensee summary, six licence cards with a computed validity status and copy-number buttons, print / save-as-PDF, compliance checklist, FAQ. |
| `/pharmacists` | Team cards with a live "On duty now" badge, profile dialog, the pharmacist-supervised care process. |
| `/medicines` | Search, category / Rx-OTC / in-stock filters, sorting. State is kept in the URL, e.g. `/medicines?type=rx`. Product photos, WhatsApp "Order" (pre-filled with the product) and call buttons on every card. "Request a medicine" form with optional prescription photo upload (previewed locally only). |
| `/medicines/[slug]` | Product detail: uses, directions, precautions, storage, related products. Pre-rendered for every product. |
| Call Us | Header button, mobile header icon, floating mobile button, footer, CTA bands. All use `tel:+919876543210`. |

## Replacing the dummy content

All business content lives in `src/data/`. No component hard-codes business details.

| File | Contains |
|---|---|
| `src/data/site.ts` | Name, phone, WhatsApp number, email, address, opening hours, directions link, payment methods, rating summary, nav. **Set `isDemoContent: false`** when real data is in. That removes the `noindex` tag (no sample notices are shown on the pages). |
| `src/data/licences.ts` | Licence numbers, authorities, issue/expiry dates, compliance practices, FAQs. |
| `src/data/pharmacists.ts` | Pharmacist profiles and duty rosters. Add `photo: "/team/name.jpg"` and put the file in `public/team/` to show a real photo instead of the monogram portrait. |
| `src/data/medicines.ts` | Categories and products. `image` picks a photo from the image registry; without one, a labelled pack illustration is generated automatically. |
| `src/data/home.ts` | Trust badges, in-store services, customer reviews (sample) and home FAQs. |
| `src/data/images.ts` + `src/assets/images/` | Every photo, imported statically so Next.js optimises and blur-loads them. Replace files with the store's own photos at the same names. |

### About the photos

The photos are free-licence stock images (Unsplash / Pexels licences, no attribution required), downloaded once and cropped locally. Sources are listed in `src/assets/images/CREDITS.md`. They're placeholders: the **pharmacist portraits show stock models, not the named (sample) pharmacists**, so replace them with real staff photos before launch.

## Simulated functionality

- **Medicine request form:** `src/lib/requests.ts` validates the form and returns a fake reference number, but sends nothing anywhere. To make it real, replace the body of `submitMedicineRequest`; the form component doesn't need to change.
- **"Get directions" and "WhatsApp":** these are plain links that open the visitor's own maps app or WhatsApp with a pre-filled message. The site itself sends nothing. The map on the page is a local SVG illustration.
- **Prescription upload:** the chosen file is only previewed in the browser and is never uploaded.
- **Reviews and rating:** these are sample content in `src/data/home.ts` and `src/data/site.ts`. No on-page notice marks them, so replace them before launch.
- **Request form:** after "Send request" it shows a confirmation, but nothing is actually sent until `submitMedicineRequest` is connected to a real service.

## Layout system

- **Content width:** one container width (`.container-page`, max 1240px; 20 / 32 / 40px side padding on phone / tablet / desktop) is used for every section, so all left and right edges line up.
- **Type scale:** fluid utilities in `globals.css` (`text-display`, `text-page-title`, `text-section-title`, `text-lead`) follow the Figma proportions: a 3-line hero title and 26–32px section titles.
- **Vertical rhythm:** sections are spaced with `section-y` / `section-t`, 40px on phones up to 64px on wide screens.
- **Aligned cards:** licence and pharmacist cards use CSS subgrid, so matching rows line up across cards.

## Structure

```
src/
  app/            routes (page.tsx per section), layout, error / 404, icon
  components/     brand/, layout/ (header, footer, floating actions), ui/ (buttons, accordion,
                  page hero…), home/, license/, pharmacists/, medicines/
  data/           all business content (edit here)
  lib/            types, opening-hours / duty logic, catalogue search, formatting, mock request service
  assets/images/  local photos
```
