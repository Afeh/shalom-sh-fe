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
