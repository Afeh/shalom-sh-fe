# Confirm before launch

Everything below is either unverified, a placeholder, or needs a decision from the hospital.
Items marked **Blocking** must be answered before the site goes live.

## Blocking

| # | Item | Where it appears | Current state |
|---|---|---|---|
| 1 | Which phone number is the emergency line | Hero button, header button, emergency strip, form success | The primary number **0803 385 8033** is used for every emergency action. The second number is shown beside it. |
| 2 | Clinic and appointment hours (is only emergency 24/7?) | Contact details | Rendered as "Emergency: open 24 hours. Clinics and appointments: hours to be confirmed." |
| 3 | Logo files: vector roundel, white version for navy backgrounds | Header, footer, favicon | A temporary text-only wordmark and monogram are used. No caduceus has been drawn. |
| 4 | Domain name and hosting | Canonical URL, Open Graph, sitemap, robots, JSON-LD | `https://shalomspecialisthospital.vercel.app` is used everywhere as the live URL (D3). Switch to `https://shalomhospitals.com` once it points to the Vercel project. |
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
| 30 | Social share image, 1200×630, under 300 KB | `public/assets/og-image.jpg` (hospital photo + name) and `public/assets/og-founder.jpg` (typographic Founder card, because no portrait is supplied yet) are generated from the real photo and brand colours. |
| 31 | Favicon PNGs 192 and 512, plus `apple-touch-icon` (180×180) | Only an SVG favicon exists. Generate these from the real roundel. |
| 32 | White version of the roundel for navy backgrounds | Footer and future dark panels. |

## Technical configuration

| # | Item | Current state |
|---|---|---|
| 33 | Analytics collector | No third-party script. Events go to `window.dataLayer`, and are beaconed only if `VITE_ANALYTICS_ENDPOINT` is set. Choose a privacy-friendly provider or a first-party collector. |
| 34 | PWA offline fallback page | Manifest only. The optional service worker with an offline contact page is not built. |
| 35 | Privacy notice as a page vs a modal | Built as a modal dialog on the single page. If a separate URL is needed for legal reasons, it must become its own page. |

## Revisions brief: founder, About, Services and FAQs

Added when the `shalom-site-revisions-brief.md` changes were built. Nothing below renders a visible `[CONFIRM]` tag on the page.

| # | Item | Where it appears | Current state |
|---|---|---|---|
| 36 | Exact registered name: "Neurosurgical **Center**" or "Neurosurgical **Clinic**" (D1) | Title, header, footer, schema, copy | "Center" kept (the live name), in one constant `site.name`. |
| 37 | Which of the 13 services are on site, visiting or by referral (D2) | Home bento, Services page, form select | All 13 are published with `availability: "confirm"`. No availability wording is shown; each service has `published` to hide it in one line. |
| 38 | High-resolution professional portrait of Prof. Odebode (D5) | Home Founder preview, Founder page, Founder share image | The embedded 218×238 portrait (`public/assets/profile-image1.png`) is used, capped at 200px so it is not upscaled. Request the original high-resolution portrait (at least 1600 px on the long side); then replace `founder.portrait.src` and the typographic Founder share card. |
| 39 | Original photographs of the traction device (D5) | Founder page, Innovation section | The two embedded photos (`profile-image2.png`, 264×184 and `profile-image3.png`, 274×183) are used at native size, with alt text written after viewing them. Request the originals. |
| 40 | Patent number and registry for the traction device (D7) | Founder page, Innovation text and caption | "Patented" is kept in the device name and the at-a-glance line only; no patent number is shown. |
| 41 | Exact titles and years: MD (NPMCN), FNaMeD, Certificate in Advanced Neurosurgery (Japan), specialist training years, Jericho General Hospital years (D9) | Founder page: timeline, training, qualifications | Shown as supplied in the profile; confirm official designations and years. |
| 42 | "More than 90 publications" and a public list URL (D10) | Home at-a-glance, Founder page research text | Shown without a link. Add a Google Scholar, ORCID or PubMed URL when supplied (`founder.research.publicationsUrl`). |
| 43 | Regulatory review of the Founder and Services pages (D11) | Founder page, Services page, Home | Tone is factual. Legal/regulatory contact should review before launch. |
| 44 | Registration numbers: CAC (RC), Oyo State health ministry facility registration, MDCN facility registration (D12) | Footer "Registrations" group | Group is hidden while `site.registrations` values are empty. |
| 45 | Clinic and appointment opening hours separate from 24-hour emergency (D12) | Contact details, FAQ, JSON-LD | Contact still reads "Clinics and appointments: hours to be confirmed." JSON-LD models 24 hours on an `EmergencyService` only, not the whole hospital. |
| 46 | "Care never depends on belief" (D14) | About philosophy, FAQ answer | FAQ answer keeps the approved wording ("Your care does not depend on it."). The optional About line is not shown. |
| 47 | Founder page clinical claim: "specialists from the University College Hospital, Ibadan" | Services page closing line | Included as written in the brief; needs named, consenting clinicians or must be softened. |
| 48 | "For referring doctors" block: how to refer, what to send, what they hear back | Services page, How to be seen | Draft written from the brief (phone, email, summary, scans, results, contact number). Clinical lead to confirm. |
| 49 | Emergency line wording and callback times | Services page emergency group, FAQ | Uses both published numbers: 0803 385 8033 and 0803 489 1880. Confirm which is the emergency line. |
| 50 | "How to be seen" steps, "What to bring" list | Services page | Draft from the brief. Confirm the list, including whether a referral letter is needed. |
| 51 | All eight FAQ answers, including referral, HMO/insurance and outreach charging | Home FAQ, Services FAQ | Written from the brief. Every answer needs hospital approval before launch. |
| 52 | Founder page personal details: family, hometown, optional scholarship line, optional personal line | Founder page | Omitted by default (D6 and brief section 3.3). Add only with written approval. |
| 53 | Whether visitors may "book directly with Prof. Odebode" | Founder page CTA | Not stated. CTA invites a request for an appointment at Shalom. |
| 54 | 404 HTTP status | Unknown routes | Prerendering writes `/`, `/about`, `/founder`, `/services` and `404.html`. `vercel.json` uses `cleanUrls` with no catch-all rewrite, so Vercel serves `404.html` for unknown paths (real 404 status). Confirm the host behaves this way after the first deploy. |
| 55 | New service ids in the appointment form | Appointment select, `/?service=` links | The select lists all 13 published services plus "Not sure". Confirm the hospital is happy for requests to name any of them before availability is confirmed. |
| 56 | New originals for the two Share cards | `public/assets/og-image.jpg`, `public/assets/og-founder.jpg` | Both are 1200×630 JPEG under 300 KB. Replace the Founder card with a portrait card once the high-resolution portrait arrives. |
