# Confirm before launch

Everything below is either unverified, a placeholder, or needs a decision from the hospital.
Items marked **Blocking** must be answered before the site goes live.

## Blocking

| # | Item | Where it appears | Current state |
|---|---|---|---|
| 1 | Which phone number is the emergency line | Hero button, header button, emergency strip, form success | The primary number **0803 385 8033** is used for every emergency action. The second number is shown beside it. |
| 2 | Clinic and appointment hours (is only emergency 24/7?) | Contact details | Rendered as "Emergency: open 24 hours. Clinics and appointments: hours to be confirmed." |
| 3 | Logo files: vector roundel, white version for navy backgrounds | Header, footer, favicon | A temporary text-only wordmark and monogram are used. No caduceus has been drawn. |
| 4 | Domain name and hosting | Canonical URL, Open Graph, sitemap, robots, JSON-LD | `https://example.com` is used everywhere as a placeholder. |
| 5 | Where appointment requests should go | Form submission | `VITE_FORM_ENDPOINT` is empty, so the form shows the phone/WhatsApp fallback. Set the endpoint at build time. |
| 6 | Privacy notice wording | Privacy dialog, linked from the form and footer | Draft written to follow the Nigeria Data Protection Act 2023. The client's legal contact must approve it. |
| 7 | Real photographs (see assets below) | Hero, neurosurgery, outreach | Neutral "Photo needed" placeholders are rendered. |
| 8 | Whether the primary number is on WhatsApp | Contact details, mobile action bar, form fallback | Assumed yes, using `wa.me/2348033858033`. |

## Content claims to confirm

| # | Claim | Where |
|---|---|---|
| 9 | All nine service descriptions | Services grid |
| 10 | "Our theatre uses a surgical microscope for delicate brain and spine work." | Brain and spine section |
| 11 | "Where your condition allows, surgeons can operate through smaller incisions." | Brain and spine section |
| 12 | "We will ring you back to arrange a consultation." and the callback promise in the success message | Brain and spine steps, form success |
| 13 | "You are examined, and tests are ordered if needed." | Brain and spine steps |
| 14 | All six commitment sentences | What we hold ourselves to |
| 15 | Outreach clarity line: "Outreach services are provided by SEHCO. Services at the hospital are charged according to the hospital's fee schedule." | Outreach |
| 16 | Emergency strip note: "If someone cannot wait, go to the nearest emergency department or call your local emergency number." | Emergency strip |
| 17 | Approved list of neurosurgical conditions and procedures | **Not published.** Add only when the clinical lead supplies and approves a list. |
| 18 | Equipment and capability claims beyond the microscope | **Not published.** |
| 19 | Opening hours in structured data claim 24/7 for the whole hospital | `index.html` JSON-LD. If clinics keep other hours, split the emergency department into its own `EmergencyService` entry. |
| 20 | Map coordinates | Contact map. Approximate Bodija-Ashi Road coordinates (7.4145, 3.902) are used; the exact pin needs confirming. |
| 21 | "Get directions" address query | Google Maps search built from the printed address. Check it lands on the right building. |
| 22 | Optional Yoruba greeting ("Káàbọ̀") | **Not included.** Needs a native speaker on the client side to approve placement and diacritics. |
| 23 | Insurance / HMO acceptance | **Not published.** Do not add without written confirmation. |
| 24 | Outreach contact route ("Ask about an outreach") | **Not included** because no contact route was confirmed. |

## Assets needed

| # | Asset | Slot |
|---|---|---|
| 25 | Building exterior and entrance, with the sign visible | Hero circle (520×520 desktop, 80vw mobile) |
| 26 | Operating theatre with the surgical microscope | Brain and spine, 3:2 |
| 27 | A SEHCO community outreach clinic | Outreach circle (320×320) |
| 28 | Reception, ward rooms, consenting staff portraits | Available for future sections; not currently placed |
| 29 | Social media URLs (X/Twitter @SSHNSC and the Facebook page) | **Not rendered.** The `social` array in `src/content/site.ts` is empty; add confirmed URLs only. |
| 30 | Social share image as PNG, 1200×630 | `public/og-image.svg` exists as a vector; export a PNG and update the `og:image` meta tags. |
| 31 | Favicon PNGs 192 and 512, plus `apple-touch-icon` (180×180) | Only an SVG favicon exists. Generate these from the real roundel. |
| 32 | White version of the roundel for navy backgrounds | Footer and future dark panels. |

## Technical configuration

| # | Item | Current state |
|---|---|---|
| 33 | Analytics collector | No third-party script. Events go to `window.dataLayer`, and are beaconed only if `VITE_ANALYTICS_ENDPOINT` is set. Choose a privacy-friendly provider or a first-party collector. |
| 34 | PWA offline fallback page | Manifest only. The optional service worker with an offline contact page is not built. |
| 35 | Privacy notice as a page vs a modal | Built as a modal dialog on the single page. If a separate URL is needed for legal reasons, it must become its own page. |
