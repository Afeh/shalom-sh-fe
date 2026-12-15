# Decisions

Choices made while building, in the order the guide raises them.

## Styling

**CSS Modules plus custom properties, not Tailwind.** Section 15 allows either. CSS Modules keeps the token file as the single source of colour, radius and spacing, and avoids a build-time utility layer on a page this small. Every component owns a `*.module.css`; shared layout primitives (`.container`, `.section`, `.anchor`, `.sr-only`, `.skip-link`) live in `src/styles/global.css`.

## Fonts

**Self-hosted woff2 copies in `public/fonts`, not the Fontsource CSS imports.** The Bricolage `wdth` build is required for `font-stretch: 80%`, and the guide also asks for preloaded fonts. Copying the Latin and Latin-extended files into `public/` gives stable URLs, so `index.html` can preload the two above-the-fold files and both families get `font-display: swap`. Only Latin and Latin-extended subsets ship.

## The spine

**CSS animation, no motion library.** The intro is a 60 ms stagger of 400 ms ease-out animations driven by a `--i` custom property; section states are a 200 ms colour transition. `prefers-reduced-motion: reduce` collapses every animation and transition through one global rule, and `navigator.connection.saveData` (set as `data-save-data` on `<html>`) turns the intro off. Reduced motion is therefore handled entirely in CSS, with no JS hook that could fall out of sync.

**One observer in `App`, passed down.** `useActiveSection` runs once and both the rail and the mobile bar read the same `activeId`, so they can never disagree. Both variants are in the DOM; `display: none` removes the inactive one from the accessibility tree.

**The mobile bar is in the header's flow.** Reserving 4 px below the 68 px/56 px header keeps the total at the specified 72 px/60 px and prevents the 24 px-tall invisible hit areas from sitting on top of the desktop emergency button. Without that, the bar would swallow clicks at 1024–1199 px.

## Layout

**Container is shifted right at ≥1200 px.** `--rail: 96px` is added to the container's left padding, so the fixed spine never overlaps content. The content column is 1200 px wide only once the viewport is at least 1360 px; below that it narrows slightly rather than colliding with the rail.

**Hero spacing is tuned for 360×640.** Mobile top padding is 16 px, the sub-headline is 18 px/1.55, and the address line is the 14 px "small text link" that section 7.2 itself specifies. The headline keeps the token's 2.75 rem minimum. This is what makes the headline, both buttons and the address fit in the first screen; re-check on a real 360×640 device if any copy changes.

**Dark surfaces are inset containers, not full-bleed bands.** The neurosurgery section and the emergency strip use 24 px/32 px radii inside the container, as specified. The footer is the only full-bleed navy block, with a 32 px rounded top edge.

## Content and components

**Temporary logo.** No brand files were supplied, so `Brand` renders a type-only lockup (circular monogram plus a two-line wordmark in Bricolage at width 80, weight 800). The favicon uses the outlined cross on navy. Both are flagged in `CONFIRM.md`.

**Photos are placeholders until supplied.** `Photo` renders a Mist frame with "Photo needed: {description}" and the slot is listed in `CONFIRM.md`. No stock photography is used.

**Privacy notice is a modal, not a page.** The site is a single page and section 14 allows either. It uses a native `<dialog>` with `showModal()`, so focus trapping, `Esc` and the backdrop are browser-native. Its state lives in `App` because both the form and the footer open it.

**Social links are not rendered.** The `social` array is empty because neither URL is confirmed. Adding entries there plus a small icon map in the footer is all that is needed once they are.

**Service tiles are static except the neurosurgery tile.** The featured tile links to the brain and spine section; the other eight have no destination, so they are not links and have no hover lift.

**Phone formatting.** `lib/phone.ts` normalises `0803…`, `803…`, `+234…` and `234…` to E.164 and formats stored numbers back to the local `0803 385 8033` form. The form normalises on submit; the success message shows the local format.

## Behaviour

**Form validation and spam protection.** `react-hook-form` with `zod`, validated on blur and on submit. A failed submit fills an error summary above the form and moves focus to it. Spam protection is a hidden honeypot plus a 2.5 s minimum time-to-submit; there is no CAPTCHA script.

**Form fallback.** With no `VITE_FORM_ENDPOINT`, or on a failed request, the form is replaced by the phone number and a WhatsApp link pre-filled with the details the visitor just entered. Nothing is silently lost.

**Map loads on click.** An OpenStreetMap iframe is created only after "Show map", which keeps third-party requests off first load. Google Maps is used for directions because it opens the installed maps app on a phone.

**Mobile action bar hiding.** It hides when the appointment panel is at least 25% in view (IntersectionObserver) or while a form field has focus (keyboard open). It is `visibility: hidden` in those states so its buttons also leave the tab order.

**Analytics is first-party only.** `track()` pushes to `window.dataLayer` and beacons to `VITE_ANALYTICS_ENDPOINT` if one is configured. Events: `call_click`, `whatsapp_click`, `directions_click`, `form_start`, `form_submit`, `form_error`, `section_view`.

## Verification and tooling

**Tests are Vitest only.** Phone normalisation and formatting have unit tests. A render smoke test covers the page mounting with the hero, phone numbers and both spine navigations. Playwright and `@axe-core/playwright` are not installed: this machine has no browser available, so the per-breakpoint smoke tests and axe run in section 17 still need to be run on a machine with Chrome. Lighthouse also needs a real browser.

**No PWA service worker.** Section 12 marks the offline contact fallback as optional. The manifest is in place; a service worker is a follow-up decision (it needs a cache versioning plan).

## Revisions brief (routing, founder, About, Services, SEO)

**Four routes with `react-router-dom` v6.** `BrowserRouter` on the client, `StaticRouter` in a small `src/entry-server.tsx` used only for prerendering. `/`, `/about`, `/founder`, `/services` and a catch-all 404 page. The header/footer navigation is now route based (About, Services, Our founder, Contact → `/#contact`). In-page section links keep the existing `scrollToSection` handler.

**Domain default (D3).** `site.url` is `https://shalomspecialisthospital.vercel.app` until `shalomhospitals.com` points at the Vercel project. Canonical, `og:url`, `og:image`, `twitter:image`, `robots.txt`, `sitemap.xml` and JSON-LD all read from that one constant (the static files were updated to match and must be re-generated if the domain changes). The hospital name stays "Center" in the single `site.name` constant (D1).

**Thirteen services in `src/content/services.ts`.** Grouped, with `availability: "confirm"`, `published` and `home` placement per the brief's data shape. No availability wording is rendered. The Home bento shows nine tiles (featured Neurosurgery, four standard specialties, two group tiles, an "All 13 services" link tile counted from the data, and the outlined emergency tile); the Services page lists all thirteen with per-service `/?service=<id>#contact` links.

**Prerendering is a post-build script, not a framework migration.** `npm run build` runs `tsc`, the client build, `vite build --ssr src/entry-server.tsx --outDir .ssr`, then `scripts/prerender.mjs`. The script renders each route with `StaticRouter` + `renderToString`, replaces the `<!-- route-meta:start/end -->` head block from the shared `src/lib/meta.ts` helper, and writes `dist/index.html`, `dist/about/index.html`, `dist/founder/index.html`, `dist/services/index.html`. `main.tsx` hydrates when the root has markup and falls back to `createRoot` otherwise. This was the least invasive option and keeps the existing Vite setup. Each route is written as both `about/index.html` and `about.html`, plus `404.html`. `vercel.json` sets `cleanUrls: true` and has no catch-all rewrite: Vercel serves the matching prerendered file and serves `404.html` with a real 404 status for unknown paths. A catch-all rewrite to `/index.html` would have made the 404 client route hydrate against the Home HTML, so it was left out (Vite preview only matches `/about/` or `/about.html`, which is how the routes were verified locally).

**Routes are bundled together, not code-split.** The whole app is 358 KB / 110.7 KB gzipped, inside the guide's 150 KB gzip JS budget, and keeping one bundle avoids Suspense/hydration mismatches in the prerendered HTML. Revisit with `React.lazy` only if the bundle grows past the budget.

**Metadata and JSON-LD live in one module (`src/lib/meta.ts`).** `resolveMeta(pathname)` drives both the client hook (`usePageMeta`) and the build-time `renderMetaHtml`, so runtime navigation and prerendered "view source" cannot drift apart. Home emits a `Hospital` graph with an `EmergencyService` node for the 24-hour claim; the Founder page emits a `Person`. 404 pages set `robots: noindex`. `robots.txt`, `sitemap.xml`, `manifest.webmanifest` description and the two new 1200×630 share images (`og-image.jpg` from the real exterior photo, `og-founder.jpg` as a typographic card until a portrait is supplied) were generated with headless Edge.

**Spine takes its sections from props and the rail is now mounted.** `SpineNav` accepts `sections`; each page passes its six vertebrae from `src/content/pages.ts`, and `useActiveSection` resets to the first section when the list changes. The fixed desktop rail existed in the code but was never rendered, so the app shell now renders it alongside the header's segmented bar (CSS shows one per breakpoint).

**Home spine uses `#values` for "Outreach and values".** The old "How we work" section (principles + vision/mission panels) was removed because the brief replaces it with the six pillars and moves vision/mission to About; its old `#approach` anchor is gone. The pillars section now carries `id="values"`, followed by Outreach and Contact. The five brochure principles are not shown anywhere; they remain in `shalom-hospital-design-guide.md` if the hospital asks for them back.

**Founder and device photographs come from the profile file.** The three base64 images were extracted from `MY UPDATED PROFILE.docx.md` (the script in brief section 11.3) into `public/assets/profile-image1.png` (portrait, 218×238) and `profile-image2.png` / `profile-image3.png` (traction device, 264×184 and 274×183). Per D5 the portrait is capped at 200px so it is never upscaled, and the device photos render at or below native size. The Founder share card stays typographic rather than enlarging the small portrait. Originals are still requested in CONFIRM.md. No stock photos or generated likenesses were used.

**Share cards were generated, not hand-edited.** Temporary HTML cards rendered at 1200×630 with the site's fonts and colours via headless Edge; both JPEGs are under 300 KB.

**FAQ is a native `<details>` accordion.** `FaqList` keeps keyboard and screen-reader behaviour without extra script; the same `faqItems` render on Home (below Contact) and on Services. Answers are placeholders for hospital approval, listed in CONFIRM.md.

**Appointment form service list and pre-selection.** The select now lists the thirteen published services plus "Not sure" instead of the old eight tiles. `/?service=<id>` is read once on load through `useSearchParams` and only applied when it matches an option; the existing in-page callbacks still pre-select Neurosurgery (`neurosurgery`).

**Trust additions built now:** "What to bring", "For referring doctors", the emergency line on Services, the group closing line, the footer tagline and a conditional Registrations group (hidden until values are filled). Not built: `/learn` articles, testimonials, team/outreach galleries, print stylesheet, offline service worker and the optional family/hometown lines — the brief makes these dependent on supplied, approved content.

## Motion follow-up (scroll reveals and mobile fit)

**Reveals replay and run slower.** `Reveal` defaults to `once = false`: elements reset only after they leave the viewport completely (hysteresis) and animate again on the way back. Duration is 1000ms on `cubic-bezier(0.19, 1, 0.22, 1)` with a new `rise` variant (44px rise + 0.96→1 scale) for the service tiles, and stagger is applied only on entry. The Services tiles previously lost their reveal because `.tile`'s hover `transition` overrode it in the built CSS; the reveal class now sits on a wrapper cell and hover transitions stay on the inner tile.

**Mobile horizontal overflow fixed at the source.** Headless Edge at 360–430px showed the layout viewport widening from 390 to 414 because hidden `variant="right"` reveals translated 40px past the right edge, a default `figure` margin of 40px pushed the Outreach photo out, and the long email did not wrap. Side variants now rise vertically below 900px, `figure` is in the global margin reset, `.detailValue` has `overflow-wrap: anywhere`, and `html { overflow-x: clip }` is the final guard. Measured `innerWidth === clientWidth === scrollWidth` at 320, 360, 390 and 1280.
