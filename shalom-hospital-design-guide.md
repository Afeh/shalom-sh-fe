# Shalom Specialist Hospital and Neurosurgical Center
## Landing Page Design Guide for the Frontend Build Agent

**Stack:** React 18+ (Vite, TypeScript) · **Deliverable:** a single-page responsive marketing site (landing page) · **Primary device:** mid-range Android phone on a variable mobile connection · **Location of client:** Ibadan, Oyo State, Nigeria

---

## 0. How to use this document

1. Read the whole guide before writing code. Sections 3 (concept) and 15 (anti-patterns) matter as much as the specs.
2. Everything in this guide is a decision, not a suggestion. If something is ambiguous, pick the option that best serves a worried patient or family member on a phone, and note your choice in `DECISIONS.md`.
3. **`[CONFIRM]`** marks any claim, number, name, or opening time that the hospital has not verified. Render these as real content in the build, but collect every one in `CONFIRM.md` at the repo root so the client can review them before launch. Never invent doctor names, years of experience, statistics, awards, testimonials, or prices.
4. All copy lives in one file (`src/content/site.ts`). Components never hard-code text.
5. When the guide says "must", the QA checklist in section 17 will test it.
6. **Style direction from the client: "very neo, clean and nice."** Section 3.5 defines exactly what that means for this project. Where 3.5 conflicts with anything else, 3.5 wins.

---

## 1. Project brief

**Who the client is.** Shalom Specialist Hospital and Neurosurgical Center is a private hospital in Ibadan offering multidisciplinary clinical, surgical and emergency care, with a standout neurosurgical (brain and spine) service. It is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a CAC-registered non-governmental organization that delivers free medical services and the gospel of Christ to socio-economically challenged communities in Ibadan and its environs.

**Who the site is for.**
- A family member searching on a phone, often stressed, often at night, asking "where do I go and who do I call?"
- A patient or relative researching brain and spine surgery in Ibadan and wanting reassurance before calling.
- Referring doctors and partner institutions who want to confirm what the Center offers.
- Community and church partners interested in the SEHCO outreach.

**The page's primary job.** Get a person to call, message, or reach the hospital in under ten seconds, and give them enough credible information to feel safe doing it.

**Secondary jobs.** Explain the services. Establish neurosurgery as the distinguishing specialty. Show the values and the outreach identity honestly.

**Success measures** (instrument with simple event tracking, see section 14):
- Tap-to-call and WhatsApp taps per visit
- Appointment-request form completions
- Directions taps
- Scroll depth to Services and Contact

---

## 2. Source facts (from the printed brochure)

Use these exactly. They are the only verified facts.

**Name:** Shalom Specialist Hospital and Neurosurgical Center (abbreviation on logo: S S H; social handle: SSHNSC)

**Address:** No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan, Oyo State, Nigeria

**Phones:** +234 (0) 803 385 8033 · +234 (0) 803 489 1880

**Email:** shalomspecialisthospital@gmail.com

**Social:** @SSHNSC (the brochure icon looks like X/Twitter) `[CONFIRM platform and URL]` · Facebook page "shalomspecialisthospital&neurosurgical" `[CONFIRM URL]`

**About line:** A private healthcare service provider with a wide range of multidisciplinary coverage of clinical, surgical, and emergency services. A unique private medical outfit offering standard neurosurgical services in Ibadan and her environs.

**Tagline on brochure:** A reliable healthcare provider rendering extraordinary healthcare services, that combine the six features below.

**Six features:** Efficiency · Effectiveness · Expertise · Empathy · Patient's Satisfaction · Clinical Competence

**Vision:** "Our vision is to provide comprehensive and compassionate healthcare, setting the standard for innovation, patient-centered care, and medical excellence in the field."

**Mission:** "Our mission is to deliver exceptional and specialized healthcare services through a multidisciplinary approach, focusing on neurosurgery, general and pediatric surgery, obstetrics and gynecology, and laboratory diagnostics."

**Five principles (brochure headings):** Compassionate Patient-Centered Approach · Innovation and Research · Community Outreach and Education · Collaborative Partnerships · Ethical and Transparent Practices

**Closing statement:** "By steadfastly adhering to our mission, we aim to make a lasting impact on the health and well-being of individuals and communities we serve, setting a benchmark for excellence in specialized medical care."

**Services (nine):**
1. Neurosurgical (Brain & Spine)
2. General Medicine
3. General Surgery
4. Paediatric Surgery
5. Orthopaedic Surgery
6. Antenatal and Childcare
7. Laboratory Services
8. Minimally Invasive Surgery
9. 24-Hour Emergency Services

**Do not use from the brochure:**
- The handwritten naira figures on the front panel (they are someone's personal notes, not published prices). The site must not display any prices.
- The brochure's stock photographs (the elderly woman in a wheelchair, the masked surgeon, the microscope on red). Treat them as layout placeholders only. See section 4.8 for the photography plan.

---

## 3. Design concept

### 3.1 The idea in one sentence

**A calm, clinical page held together by a single spine.** The Center's distinguishing specialty is the brain and spine, so the page's one memorable element is a vertebral column that doubles as the page's navigation and scroll progress. Everything else stays quiet, white, and legible.

### 3.2 Why this fits

- It comes from the subject, not from a template: neurosurgery, brain and spine.
- It is functional, not decorative. The spine is the section navigator on desktop and a segmented progress bar on mobile.
- It lets the rest of the page be disciplined: no gradient washes, no identical card grids, no scroll-triggered fade-ins on every block.

### 3.3 Brand continuity with the print brochure

Keep these cues so the site feels like the same organization:
- Navy blue and crimson red from the logo and brochure bands.
- The thin teal stripe that runs through the brochure's blue bands (used as the spinal cord line and as hairline accents).
- **Confident, semi-condensed sans-serif headlines**, echoing the brochure's tall titles in a softer, more modern form.
- **Circular photo crops**, as in the brochure cover, and the **outlined medical cross** overlapping a photo edge.
- A yellow accent used only for emergency contact information.

### 3.4 Design principles

1. **Reassurance before persuasion.** Plain words, visible phone numbers, a real address. No hype.
2. **One bold thing.** The spine. Everything else is restrained.
3. **Phone first.** Design at 360 px wide, then expand. Thumb-reachable actions.
4. **Honest content.** Only verified facts. Faith-based identity stated plainly, without pressure.
5. **Hierarchy through type and space.** Use whitespace, scale and soft tonal surfaces. Avoid borders around everything.
6. **Fast on weak networks.** Every kilobyte is a cost to someone's data bundle.

### 3.5 Style direction: neo-clean

The client asked for a look that is **very neo, clean and nice**. Interpret this as **modern, airy, soft and precise**: the feel of a well-made contemporary health-tech product, but with the warmth of a real local hospital. If the client later says "neo" meant something more specific (for example neumorphism or neo-brutalism), update this section only.

**What neo-clean means here**

| Aspect | Decision |
|---|---|
| Space | Generous whitespace. Fewer elements per screen. Sections breathe (see spacing in 4.4). One idea per viewport on mobile |
| Shape | Soft geometry: large radii (24 to 32 px on panels), pill-shaped buttons, circles for photos. No sharp 90-degree boxes |
| Surface | Layered **tonal surfaces** (White, Mist, Sky, Navy-tint, Navy) instead of borders. One diffuse shadow token, used only on elements that float (sticky header, action bar, form panel, tooltips) |
| Type | Friendly modern grotesque headlines with tight tracking and large scale; clean geometric sans for text. Sentence case everywhere |
| Color | Bright and mostly white. Navy anchors, teal is fresh and light, crimson is rare and meaningful |
| Layout | A **bento-style** services grid with tiles of different sizes, large inset rounded containers for dark sections, plenty of asymmetry |
| Glass | `backdrop-filter` blur only on the sticky header and the mobile action bar. Nowhere else |
| Motion | Quiet, quick, spring-like micro-interactions in response to the user (160 to 200 ms). Nothing animates by itself except the one spine intro |
| Detail | Everything aligns to the 8 px grid. One icon style (lucide, stroke 1.75). Crisp, consistent corner radii per component type |

**What neo-clean is not**
- Not neumorphism (extruded or inset "soft plastic" shadows). It fails contrast requirements and makes controls hard to see for people who are stressed or have low vision.
- Not neo-brutalism (thick black borders, hard offset shadows, clashing colors). Wrong emotional tone for a hospital.
- Not "AI startup" gradients, glowing orbs or mesh backgrounds.
- Clean does not mean empty or cold. Real photos, real contact details and warm plain copy keep it human.

**Quality bar:** the page should feel at home next to a premium modern health app, while a first-time visitor in Ibadan still finds the phone number within seconds.

---

## 4. Brand foundations

### 4.1 Logo

- The logo is a circular roundel with a red caduceus and the letters S, S, H. Ask for the vector file (`src/assets/brand/logo.svg`). **Do not redraw the caduceus.** If no file is supplied, build a temporary text-only wordmark and flag it in `CONFIRM.md`.
- **Lockup:** roundel (44 px high in header, 72 px in footer) beside a two-line wordmark: "SHALOM SPECIALIST HOSPITAL" over "AND NEUROSURGICAL CENTER". The wordmark is the only place all-caps is allowed (it is a logo, not a label). Set in Bricolage Grotesque, width 80, weight 800.
- Clear space: the height of the roundel's "H" on all sides. Minimum roundel size 32 px.
- On navy backgrounds use a white-outlined version of the roundel `[CONFIRM supplied variants]`.

### 4.2 Color

All tokens are named by role. Do not introduce other hues.

| Token | Name | Hex | Use |
|---|---|---|---|
| `--navy` | Shalom Navy | `#1B3A8C` | Primary brand color, large dark sections, primary buttons, active spine vertebra |
| `--ink` | Ink Navy | `#1A2A57` | Body text and headings on light backgrounds |
| `--crimson` | Caduceus Crimson | `#C8102E` | Emergency actions, the single warm accent, focus of attention |
| `--teal` | Stripe Teal | `#29B6D6` | Decorative only: spinal cord line, hairlines, passed-section vertebrae. Never for text |
| `--teal-text` | Deep Teal | `#0B7A94` | Teal when it must carry text or icons on light backgrounds |
| `--signal` | Signal Yellow | `#FFD21F` | Emergency phone numbers on navy only |
| `--white` | Clinic White | `#FFFFFF` | Main page background |
| `--mist` | Mist | `#F2F6FB` | Alternate section background and tile fill (cool, slightly blue) |
| `--sky` | Sky | `#EAF5FB` | Very light teal-blue tint for the circle halo behind the hero photo and highlight tiles |
| `--navy-tint` | Navy Tint | `#E9EEFA` | Very light navy tint for secondary tiles and chips |
| `--field-border` | Field Border | `#7C8BAE` | Borders of inputs, selects and checkboxes (3.4:1 on White, required for visible form controls) |
| `--line` | Line | `#D5DEEC` | Hairlines inside lists, inactive vertebrae (not for input borders, use `--field-border`) |
| `--muted` | Muted Ink | `#4A5878` | Secondary text (contrast 7:1 on white) |
| `--ok` | Confirmation | `#1E7B4F` | Success states |
| `--error` | Error | `#B42318` | Form errors (always paired with an icon and text) |

**Contrast pairings that have been checked** (all must remain AA or better):
- Ink on White ≈ 14:1 · Muted on White ≈ 7:1 · White on Navy ≈ 10:1
- White on Crimson ≈ 5.9:1 · Crimson on White ≈ 5.9:1
- Signal on Navy ≈ 7:1 · Navy on Signal ≈ 7:1
- Deep Teal on White ≈ 5:1

**Color rules**
- Page is mostly white and Mist. Navy is used for at most two large sections (the neurosurgery feature and the emergency strip/footer).
- Crimson appears only on emergency/call actions and tiny marks. If crimson is everywhere, it stops meaning "urgent."
- No gradients, glows or mesh backgrounds. Depth comes from tonal surfaces (White, Mist, Sky, Navy Tint). The only shadow allowed is the single soft shadow token in 4.4.
- No dark mode (hospital information should always be bright and legible). Set `color-scheme: light`.

### 4.3 Typography

Two families, clearly distinct, both self-hosted from `@fontsource-variable` (no Google Fonts CDN call; saves a DNS lookup and works with strict networks).

| Role | Family | Settings |
|---|---|---|
| Headlines, large phone numbers | **Bricolage Grotesque Variable** (import the `wdth` axis build) | h1 and h2: `font-stretch: 80%`, weight 740–780, letter-spacing -0.015em. h3: `font-stretch: 90%`, weight 650 |
| Body text and interface (nav, buttons, forms, labels) | **Manrope Variable** | Body weight 400 to 450, line-height 1.6. UI weight 600 to 700 |

Why: Bricolage Grotesque's semi-condensed widths echo the brochure's tall titles while feeling current and friendly at large sizes. Manrope is a clean, open geometric sans that stays crisp on low-resolution phone screens and gives the interface its neo-clean look.

**Type scale** (fluid, use CSS `clamp`):

```css
:root {
  --step-body: 1.125rem;                                   /* 18px, line-height 1.6 */
  --step-small: clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem); /* captions, legal */
  --step-ui: 1rem;                                          /* buttons, nav, form labels */
  --step-h3: clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem);    /* line-height 1.15 */
  --step-h2: clamp(2rem, 1.4rem + 2.6vw, 3.5rem);          /* line-height 1.05 */
  --step-h1: clamp(2.75rem, 1.6rem + 5vw, 5.5rem);         /* line-height 0.98 */
}
```

**Typographic rules**
- Headlines are **sentence case**. No all-caps labels or tracked-out eyebrow text above headings.
- Do not emphasize a single word in a headline with a different color, weight or italic.
- Line length: paragraphs max `62ch`; headlines may run wider but break at natural phrases (`text-wrap: balance`).
- Body text is **18 px minimum**; never below 16 px except legal captions (14 px).
- Left-aligned everywhere. No justified text (the brochure justifies; on the web it creates rivers on narrow screens). Center alignment is allowed only for a one-line closing statement.
- Use true numerals with `font-variant-numeric: lining-nums tabular-nums` for phone numbers.
- Phone numbers are always displayed in the local format people dial (`0803 385 8033`) and linked with the international format (`tel:+2348033858033`).
- No middle-dot joined meta strings, no spaced em-dash labels, no arrow glyphs appended to links or buttons.

### 4.4 Spacing, radius and elevation

- **Spacing:** 4 px base unit. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section vertical padding: 72 px on mobile, 112 px tablet, 144 px desktop (airy on purpose).
- **Radius is tiered by component type, not one value for everything:**
  - Large containers (neurosurgery section, outreach section, footer top): 32 px
  - Panels and bento tiles: 24 px (small tiles 20 px)
  - Image rectangles: 28 px
  - Inputs and selects: 14 px
  - Buttons, chips, tooltips, the spine's vertebrae: fully rounded (`999px`)
  - Hero and outreach photos: circle (see 4.7)
- **Elevation:** surfaces are separated by tone, not shadow. A single shadow token exists, `--shadow-float: 0 1px 2px rgba(26, 42, 87, 0.04), 0 10px 30px rgba(26, 42, 87, 0.08);`, and only the sticky header (after scroll), mobile action bar, form panel and tooltips may use it. Tiles have no shadow and no border.

### 4.5 Iconography

- Use `lucide-react` icons sparingly, stroke 1.75, 24 px, colored `--ink` or `--teal-text`. Needed icons only: phone, message-circle (WhatsApp stand-in), map-pin, mail, clock, menu, x, chevron-down, check, alert-circle, ambulance.
- Social brand icons: use inline SVGs for X and Facebook (only if their URLs are confirmed).
- Each service tile gets one lucide icon (stroke 1.75) in a 44 px fully rounded chip filled with `--navy-tint`, icon color `--navy`. Suggested: brain (neurosurgical), stethoscope (general medicine), scissors (general surgery), baby (paediatric), bone (orthopaedic), heart-handshake (antenatal and childcare), flask-conical (laboratory), microscope (minimally invasive), ambulance (emergency). Use the closest available lucide icons.

### 4.6 The outlined cross (brand device)

A thin outlined medical cross (stroke 2 px, `--navy`, no fill) taken from the brochure cover. Use it **at most twice on the whole page**: once overlapping the hero circle's edge, once in the footer. It must never sit behind text.

### 4.7 Image shapes

- Hero and outreach photos use a **circular mask**, large (hero circle diameter ≈ 520 px desktop) and allowed to bleed off the right edge, as in the brochure cover. On mobile, the circle is 80 vw wide, centered under the headline.
- The neurosurgery section photo uses a rounded rectangle (radius 28 px, 3:2).
- No other shapes.

### 4.8 Photography plan

The best version of this site uses **real photographs of this hospital**: the building and entrance, reception, the operating theatre, the surgical microscope, ward rooms, and staff (with written consent). Stock photography can mislead patients about what the facility looks like.

- Build every `<Photo>` with a required `alt`, `width`, `height`, and `src`. If the client has not supplied an image, render a neutral Mist placeholder with the text "Photo needed: {description}" and add the slot to `CONFIRM.md`.
- Color grade: cool-neutral, natural skin tones, no filters or duotones.
- Faces: dignified, not posed. No close-ups of patients' distress.
- Exports: AVIF and WebP with JPEG fallback, widths 480/768/1200/1600, hero image under 120 KB at mobile width.
- Never put text on top of a photo. Text sits on flat color.

---

## 5. Layout system

- **Grid:** 4 columns at ≤ 639 px (16 px gutters, 16 px margins), 8 columns at 640–1023 px (24 px gutters, 32 px margins), 12 columns at ≥ 1024 px (32 px gutters, max container 1200 px).
- **Spine gutter:** at ≥ 1200 px reserve 96 px on the left for the spine rail; the 1200 px container sits to its right.
- **Breakpoints:** 360 (design base), 640, 1024, 1200, 1536.
- **Alignment:** left-aligned text and a ragged right edge. Section headings align to the container's left edge. Use asymmetry (text column plus a wider visual column) instead of centered stacks.
- **Rhythm:** alternate White and Mist backgrounds only where it helps separate sections. Prefer space and tone over hairline rules; use a `1px solid var(--line)` rule only inside lists where rows need separating.
- **Max widths:** reading text 62ch; hero headline up to 14 ch per line on mobile.


---

## 6. The signature element: the spine

### 6.1 Behavior

A column of **six vertebrae** (one per page section) connected by a thin teal "spinal cord" line. It is both a navigator and a progress indicator.

| Vertebra (top to bottom) | Section anchor | Tooltip label |
|---|---|---|
| 1 | `#top` | Home |
| 2 | `#services` | Services |
| 3 | `#neurosurgery` | Brain and spine |
| 4 | `#approach` | How we work |
| 5 | `#outreach` | Outreach |
| 6 | `#contact` | Contact |

**States**
- Upcoming: outlined, 1.5 px `--line` stroke, no fill
- Current: filled `--navy`
- Passed: filled `--teal` at 45% opacity
- Hover/focus: label appears to the right in a small pill chip (White, `--ink` text, `--shadow-float`)

**Shape.** Simple rounded vertebral bodies drawn as SVG (soft pill shapes with fully rounded ends, no anatomical detail). Widths grow from top to bottom (22, 24, 28, 32, 36, 40 px) like a real spine, 28 px tall each, 12 px gap, so the total height is roughly 400 px. A 2 px `--teal` vertical line runs behind them.

**Placement.**
- ≥ 1200 px: `position: fixed; left: 24px; top: 50%; transform: translateY(-50%)`.
- < 1200 px: replace it with a **segmented progress bar** (six 4 px-high segments with 2 px gaps, full width) attached to the bottom edge of the sticky header. Same states and same links (segments are tappable with a 24 px-high invisible hit area, plus the main nav menu remains for reliable navigation).

**Implementation notes**
- One `<SpineNav />` component, one `useActiveSection(ids)` hook using `IntersectionObserver` with `rootMargin: "-40% 0px -50% 0px"`.
- Markup: `<nav aria-label="Page sections"><ol>…<li><a href="#services" aria-current="location">Services</a></li>…</ol></nav>`. Vertebra SVGs are `aria-hidden`, the link text is visually hidden until hover/focus.
- Each link's hit target is at least 24×24 CSS px (WCAG 2.2 target size).
- Clicking scrolls smoothly (`scroll-behavior: smooth` guarded by `prefers-reduced-motion: no-preference`) and moves focus to the section heading (`tabIndex={-1}` then `.focus()`).
- Must not overlap content at 1200 px; the 96 px gutter prevents this.

### 6.2 Spend boldness only here

If a decision is between "add decoration" and "leave it plain," leave it plain. The spine is the memorable part. Nothing else on the page should animate by itself or compete with it.

---

## 7. Page architecture and section specs

Order of sections:

1. Header (sticky)
2. Hero
3. Emergency strip
4. Services
5. Brain and spine (neurosurgery feature)
6. What we hold ourselves to (six features)
7. How we work (principles, vision, mission)
8. Outreach (SEHCO)
9. Contact and appointment request
10. Footer
11. Mobile action bar (fixed, mobile only)

Copy below is the **draft final copy**. Keep it in `site.ts`. Voice rules are in section 10.

### 7.1 Header

- Height 72 px desktop, 60 px mobile. White background. After the page is scrolled 8 px it becomes White at 85% opacity with `backdrop-filter: blur(12px)` and `--shadow-float` (solid White fallback when unsupported or when data saver is on).
- Left: logo lockup. On mobile show the roundel plus the shortened name "Shalom Specialist Hospital" (one line).
- Desktop nav (Manrope, 600, 16 px, sentence case): Services · Brain and spine · How we work · Outreach · Contact (render as plain links separated by space, not middle dots).
- Right (desktop): a crimson button "Call emergency" with phone icon; below 1024 px collapse into the menu button.
- Mobile menu: full-screen sheet in White, links at 28 px condensed headline style, the two phone numbers at the bottom. Focus trapped, `Esc` closes, `aria-expanded` on the toggle.
- A **"Skip to content"** link is the first focusable element.

### 7.2 Hero

**Concept:** a confident left-aligned semi-condensed headline on White, the spine at far left, a large circular photo bleeding off the right edge with the outlined cross overlapping its rim and a very soft `--sky` circle halo behind it.

```
Desktop (≥1200)
┌────────────────────────────────────────────────────────────────┐
│ [logo]            Services  Brain and spine  ...  [Call emerg.]│
├──┬─────────────────────────────────────────────────────────────┤
│ ◯│                                                 ┌──────────┐ │
│ ▭│  Specialist hospital care in Ibadan,           │          │ │
│ ▭│  including brain and spine surgery             │  circle  │ │
│ ▭│                                                 │  photo   │ │
│ ▭│  Clinical, surgical and emergency care...      │     ┼    │ │
│ ▭│                                                 │  (cross) │ │
│ ▭│  [Call emergency 0803 385 8033] [Request appt]  └──────────┘ │
│  │  No 71, Tola-Adeniyi Bus Stop, ... Get directions            │
└──┴─────────────────────────────────────────────────────────────┘

Mobile (360)
┌──────────────────────┐
│ [roundel] Shalom...≡ │
│ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬ (bar) │
│ Specialist hospital  │
│ care in Ibadan,      │
│ including brain and  │
│ spine surgery        │
│ Sub copy…            │
│ [Call emergency    ] │
│ [Request appointment]│
│ Address, Directions  │
│    ( circle photo )  │
└──────────────────────┘
```

**Copy**
- H1: "Specialist hospital care in Ibadan, including brain and spine surgery"
- Sub (Manrope, 20 px, muted ink): "Shalom Specialist Hospital and Neurosurgical Center provides clinical, surgical and emergency care. Our emergency services are open 24 hours a day."
- Primary button (crimson, phone icon): "Call emergency 0803 385 8033" `[CONFIRM which number is the emergency line]`
- Secondary button (navy outline): "Request an appointment" (scrolls to the form)
- Under buttons (small text link): "No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan." followed by a link "Get directions"

**Status chip.** A small pill chip (White, `--shadow-float`) overlaps the lower-left of the hero circle: a green dot and the text "Emergency care open 24 hours". It is a tappable link to the emergency strip's phone numbers. This is the only floating decoration on the hero.

**Rules**
- No stat bars, no "trusted by 10,000 patients," no star ratings.
- The hero image is `fetchpriority="high"`, not lazy-loaded, with explicit width/height to prevent layout shift.
- The H1 is the LCP element on mobile if the image is slow; make sure it renders with the fallback font immediately (`font-display: swap`, preload the Bricolage Grotesque woff2).

### 7.3 Emergency strip

A **Navy** rounded bar (radius 24 px, same inset as the neurosurgery container) directly under the hero. Single row on desktop, stacked on mobile.

- Text (White, 20 px Manrope 600): "In an emergency, call us now. We are open 24 hours."
- Two phone numbers as large tappable links in **Signal Yellow** (28 px, Bricolage Grotesque 700, tabular nums): `0803 385 8033` and `0803 489 1880`.
- Small line (White, 14 px): "If someone cannot wait, go to the nearest emergency department or call your local emergency number." `[CONFIRM wording]`

### 7.4 Services

**Layout: a bento grid.** Nine tiles of deliberately different sizes in a 12-column grid at ≥ 1024 px (radius 24 px, 24 px gaps, no borders, no shadows):

```
┌───────────────────────┬──────────────┬──────────────┐
│ Neurosurgical         │ General      │ General      │
│ (Brain & Spine)       │ medicine     │ surgery      │
│ lg: 6 cols × 2 rows   ├──────────────┼──────────────┤
│ Navy Tint, link       │ Paediatric   │ Orthopaedic  │
│ "See brain and spine" │ surgery      │ surgery      │
├──────────────┬────────┴─────┬────────┴─────────────┤
│ Antenatal    │ Laboratory   │ Minimally invasive   │
│ and childcare│ services     │ surgery              │
├──────────────┴──────────────┴──────────────────────┤
│ 24-hour emergency services   [0803 385 8033] ...   │
└────────────────────────────────────────────────────┘
```

- **Neurosurgical tile:** the largest (6 columns × 2 rows), Navy Tint fill, bigger title (h3 scale) and a text link "See brain and spine care."
- **Six standard tiles:** 3 columns each, Mist fill.
- **Emergency tile:** full width (12 columns), White fill with a 1.5 px `--crimson` outline is the only bordered tile, with the phone numbers as links.
- Each tile contains: icon chip (see 4.5), service name (Bricolage Grotesque, 24 px), one-line description (Manrope, muted ink).
- **Tablet:** 2 columns (neurosurgical tile spans both). **Mobile:** single column, neurosurgical tile first, tiles become compact (icon chip left, text right).
- The sizes must stay deliberately uneven. If you make all tiles the same size you have created the generic card grid this guide forbids.

- H2: "Our services"
- Intro: "Eight specialties and 24-hour emergency care, all in one hospital in Ibadan."  *(Neurosurgery tile + 8 other tiles = 9 services.)* Adjust the sentence if you restructure.

| Service | One-line description `[CONFIRM all]` |
|---|---|
| Neurosurgical (Brain & Spine) | Surgery and specialist care for conditions of the brain, spine and nerves. |
| General Medicine | Diagnosis and treatment of adult illnesses, with follow-up care. |
| General Surgery | Planned and emergency operations by our surgical team. |
| Paediatric Surgery | Surgical care for babies and children. |
| Orthopaedic Surgery | Treatment for bone, joint and fracture problems. |
| Antenatal and Childcare | Care for mothers during pregnancy and for children after birth. |
| Laboratory Services | Tests and diagnostics that support your doctor's decisions. |
| Minimally Invasive Surgery | Operations through small cuts where suitable, which can mean a shorter recovery. |
| 24-Hour Emergency Services | Urgent care at any hour. Call ahead if you can. |

Tiles are not links unless a detail page exists. Static tiles have no hover lift or scale; hover may only shift the fill tone slightly (160 ms).

### 7.5 Brain and spine (Navy section)

The one large dark feature section. White text on `--navy`, rendered as a **large rounded container** (radius 32 px) inset 16 px from the screen edges on mobile and 32 px on desktop, rather than a full-bleed band.

```
┌─────────────────────────────────────────────────────┐
│ Brain and spine surgery in Ibadan                   │
│ Paragraph (white)                ┌───────────────┐  │
│                                  │ photo 3:2     │  │
│ Three short facts, each with     │ (OT/microscope│  │
│ a heading + sentence:            │  - real photo)│  │
│  - Surgical microscope           └───────────────┘  │
│  - Minimally invasive options                       │
│  - A team across specialties     What to expect      │
│                                  1 Call or request  │
│                                  2 Consultation     │
│                                  3 Treatment plan   │
└─────────────────────────────────────────────────────┘
```

- H2: "Brain and spine surgery in Ibadan"
- Body: "The Center is a private hospital offering standard neurosurgical services in Ibadan and the surrounding area. Neurosurgery works alongside our general, paediatric and orthopaedic surgeons and our laboratory, so your care is coordinated."
- Three facts (H3 + one sentence):
  - **Operating microscope.** "Our theatre uses a surgical microscope for delicate brain and spine work." `[CONFIRM equipment]`
  - **Minimally invasive options.** "Where your condition allows, surgeons can operate through smaller incisions." `[CONFIRM]`
  - **One coordinated team.** "Neurosurgery, general surgery, paediatrics, orthopaedics and laboratory diagnostics work together."
- "What to expect": this **is** a true sequence, so numbering is appropriate:
  1. "Call or send a request. We will ring you back to arrange a consultation." `[CONFIRM callback time]`
  2. "Meet the surgeon. You are examined, and tests are ordered if needed." `[CONFIRM]`
  3. "Agree a plan. We explain your options, the process and the next steps before anything is done."
- CTA (white outline button): "Request a neurosurgery consultation" (pre-selects "Neurosurgical" in the form).
- Do not list specific conditions or success rates until the clinical lead supplies and approves them. Add a placeholder block in `CONFIRM.md`: "Conditions treated (approved list)".

### 7.6 What we hold ourselves to (six features)

White background. Open text blocks (no boxes, no icons, no numbers, since the six features are not a sequence) in a 3 × 2 grid on desktop, 2 × 3 on tablet and one column on mobile, with generous whitespace. Each block: h3 title and one sentence.

- H2: "What we hold ourselves to"
- Intro: "We organize our work around six commitments."

| Feature | One sentence `[CONFIRM]` |
|---|---|
| Efficiency | We use your time and our resources well, from the front desk to the theatre. |
| Effectiveness | Treatment is chosen for results that matter to your health. |
| Expertise | Specialists lead care in their own field. |
| Empathy | We listen first and explain in plain language. |
| Patient's satisfaction | We ask how we did and act on the answers. |
| Clinical competence | Our clinicians keep their skills current and work to recognized standards. |

### 7.7 How we work

**Layout:** left column H2 and the five principles as a stacked list separated by space; right column a **Mist panel (radius 28 px, no border)** that holds the Vision and Mission, each with an H3 and the verbatim statements from section 2.

- H2: "How we work"
- Five principles (H3 + 1–2 sentences, plain-language rewrites of the brochure):
  - **Patient-centered care.** "Empathy, respect and personal attention are part of every service."
  - **Research and innovation.** "We take part in research and adopt better methods so treatment and outcomes keep improving."
  - **Community outreach and education.** "We run community health programs, prevention work and awareness campaigns."
  - **Partnerships.** "We work with other hospitals, professionals and organizations to make care better and easier to reach."
  - **Ethical and transparent practice.** "We act with integrity in everything we do, so you can trust the care you receive."
- Vision panel (H3 "Our vision") and Mission panel (H3 "Our mission"): verbatim from section 2.

### 7.8 Outreach (SEHCO)

White background. A text column and a circular photo (community outreach photo, `[CONFIRM supplied]`), mirroring the hero's circle at a smaller size (320 px) on the left.

- H2: "Part of Shalom Evangelical Healthcare Outreach"
- Body: "The hospital is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a CAC-registered non-governmental organization. SEHCO takes free medical services and the gospel of Christ to the doorsteps of socio-economically challenged people in Ibadan and its environs."
- Clarity line (small, muted): "Outreach services are provided by SEHCO. Services at the hospital are charged according to the hospital's fee schedule." `[CONFIRM wording]`
- Optional CTA only if the client confirms a contact route: "Ask about an outreach" `[CONFIRM]`
- Pull quote (the brochure's closing statement), set in Bricolage Grotesque at 28 px, weight 500, left aligned, with a 4 px fully rounded `--teal` bar on the left. Attribution: none needed.

Faith identity is stated openly and respectfully. Do not use religious iconography beyond the existing logo.

### 7.9 Contact and appointment request

Mist background. The form sits in a White panel (radius 28 px, `--shadow-float`). Two columns on desktop (details left, form right); stacked on mobile with **details first** (people who want to call should not scroll past a form).

**Left column: details**
- H2: "Contact us"
- Address (map-pin icon): "No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan, Oyo State, Nigeria" and a text link "Get directions" (opens Google Maps in a new tab using the address query; `rel="noopener"`).
- Phones (phone icon): both numbers as tappable links.
- WhatsApp (message-circle icon): "Message us on WhatsApp" linking to `https://wa.me/2348033858033?text=...` with a prefilled "Hello, I would like to ask about..." `[CONFIRM the number is on WhatsApp]`
- Email (mail icon): shalomspecialisthospital@gmail.com
- Hours (clock icon): "Emergency: open 24 hours. Clinics and appointments: `[CONFIRM hours]`"
- Social links as text links with icons, only when URLs are confirmed.
- Map: do **not** auto-load an iframe. Show a static image or a "Show map" button that loads an OpenStreetMap embed on click (saves data).

**Right column: appointment request form** (fields and rules in section 14)

- H3: "Request an appointment"
- Helper: "Send your details and we will call you back. For an emergency, call now instead."

### 7.10 Footer

Navy background with a rounded top edge (radius 32 px 32 px 0 0).
- Logo (white version), name, address, phones, email.
- Link groups: Services, Brain and spine, How we work, Outreach, Contact.
- Line: "A subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO)."
- Legal: "© {year} Shalom Specialist Hospital and Neurosurgical Center" and link "Privacy notice".
- Disclaimer (small): "Information on this website does not replace advice from a doctor." 
- Outlined cross appears once here (white stroke), partially cropped at the right edge.

### 7.11 Mobile action bar

Fixed at the bottom on screens < 768 px, 64 px high, inset 12 px from the screen edges as a floating rounded bar (radius 999px) in White at 90% opacity with blur and `--shadow-float`, safe-area padding for iOS.

Three equal pill buttons: **Call** (crimson fill, white text), **WhatsApp** (navy outline), **Directions** (navy outline). Add `padding-bottom` to the footer so the bar never covers content. Hide the bar while the keyboard is open or while the contact form is in view.

---

## 8. Component library

Build these as small, typed, accessible components in `src/components/`. Props in parentheses.

| Component | Notes |
|---|---|
| `Button` (variant: `emergency` \| `primary` \| `outline` \| `outlineOnDark`; `href` or `onClick`; `icon?`) | Min height 52 px, horizontal padding 28 px, fully rounded (pill), Manrope 700. Label is sentence case with no arrows. Focus ring below |
| `PhoneLink` (number, variant: `light` \| `onNavy`) | Renders `<a href="tel:+234…">` with local format text; tabular nums |
| `Section` (id, tone: `white` \| `mist` \| `navy`, children) | Handles padding, `aria-labelledby`, anchor offset (`scroll-margin-top: 88px`) |
| `SectionHeading` (level, children) | Always renders a real `<h2>`/`<h3>`; focusable with `tabIndex={-1}` for the spine navigation |
| `SpineNav` | Section 6 |
| `Photo` (src, alt, width, height, shape: `circle` \| `rect`, priority?) | `<picture>` with AVIF/WebP/JPEG, placeholder fallback |
| `OutlinedCross` (size, tone) | Decorative SVG, `aria-hidden` |
| `BentoGrid` and `Tile` (size: `lg` \| `md` \| `sm` \| `wide`, tone, icon, title, description) | Services grid. Radius 24 px, no border, no shadow |
| `PrincipleList` (items) | Principles: title plus one or two sentences, separated by space |
| `ServicePanel` (title, description, cta) | The single large neurosurgery panel in Services |
| `Steps` (items) | Ordered list for "What to expect" with real `<ol>` semantics |
| `PullQuote` (children) | Section 7.8 style |
| `AppointmentForm` | Section 14 |
| `Field`, `Select`, `Textarea`, `Checkbox` | Label always visible above the field; 14 px radius; 1.5 px `--field-border`; White fill; focus ring replaces the border color; error text below with icon |
| `MobileActionBar` | Section 7.11 |
| `MapEmbed` | Click-to-load |
| `SiteHeader`, `MobileMenu`, `SiteFooter` | As specced |

**Focus ring (global):** `outline: 3px solid var(--navy); outline-offset: 3px;` and on navy backgrounds `outline-color: var(--signal)`. Never remove outlines.

**Buttons — states**
- Default → hover: darken 8% (`color-mix(in srgb, var(--navy) 92%, black)`), 120 ms.
- Pressed: translateY(1px).
- Disabled: 45% opacity plus `aria-disabled` and a text reason where relevant.
- Loading (form submit): replace label with "Sending…" and disable.

---

## 9. Motion

The page is mostly still. Allowed motion:

1. **One orchestrated moment on first load:** the six vertebrae of the spine fade/slide into place from top to bottom, 60 ms stagger, 400 ms each, ease-out, total ≈ 0.8 s. Hero text is present immediately; do not delay it.
2. **Spine state changes** as the user scrolls: 200 ms color transition.
3. **User-triggered micro-interactions:** button and tile tone shifts (160 ms), a gentle 1 px press on buttons, mobile menu open/close (200 ms), form validation message reveal, map loading, accordion-like disclosures if used.
4. Smooth anchor scrolling.

Not allowed: fade-up-on-scroll for every section, parallax, hover lifts or scaling on tiles and buttons, auto-playing video, carousels, animated counters, looping animations.

Respect `prefers-reduced-motion: reduce`: disable stagger, transitions, and smooth scroll; the spine simply appears.

---

## 10. Voice and copywriting rules

- **Tone:** warm, steady, plain. A good nurse explaining things calmly. No hype ("world-class," "cutting-edge") and no fear-based language.
- **Reading level:** about grade 7. Short sentences. Prefer "operation" to "surgical intervention," "tests" to "diagnostics" in running text (keep "laboratory diagnostics" where quoting the mission).
- **Sentence case** everywhere (headings, buttons, nav).
- **Buttons say what happens:** "Call emergency," "Request an appointment," "Get directions," "Send request." The same action keeps the same name everywhere (the success message after "Send request" says "Request sent").
- **Spelling:** Nigerian English follows British conventions (paediatric, orthopaedic, programme). Keep the hospital's own proper nouns and verbatim brochure quotes exactly as printed ("Center", "patient-centered", "non-governmental organization", "program"). In all new copy you write, use British spelling consistently.
- **Errors:** say what went wrong and how to fix it, no apology. Example: "Enter a phone number with 11 digits, for example 0803 385 8033."
- **Empty or failed states:** "We could not send your request. Check your connection and try again, or call 0803 385 8033."
- **Faith language:** state the SEHCO mission factually; never imply that treatment depends on belief.
- **Optional Yoruba greeting:** a single "Káàbọ̀" near the footer or the outreach section is welcome only if a native speaker on the client's side approves the placement and diacritics `[CONFIRM]`.

---

## 11. Accessibility (WCAG 2.2 AA minimum)

- Semantic landmarks: `header`, `nav` (two navs get distinct `aria-label`s), `main`, `section` with `aria-labelledby`, `footer`.
- One `h1`; heading levels never skip.
- All interactive targets ≥ 44×44 px on touch (24×24 px minimum for the desktop spine).
- Visible keyboard focus on every control; logical tab order; no keyboard traps except the open mobile menu (which must trap and release correctly).
- Color is never the only signal (errors have icon plus text; the spine's current state also changes label via `aria-current`).
- Text resizes to 200% without loss; layout reflows at 320 px width without horizontal scroll.
- Images: meaningful `alt`; decorative images `alt=""`.
- Form: every input has a visible `<label>`, `autocomplete` attributes (`name`, `tel`, `email`), `inputmode="tel"` for phone, errors linked with `aria-describedby`, and an error summary at the top that receives focus on failed submit.
- Links that open new tabs say so in text ("opens in a new tab") or via visually hidden text.
- `lang="en-NG"` on `<html>`.
- Run axe and Lighthouse; target 100 on Accessibility.

---

## 12. Performance and low-bandwidth requirements

- Budget: **< 150 KB of JS (gzipped)**, **< 60 KB of CSS**, total first-load transfer **< 500 KB** on mobile excluding below-the-fold images.
- Core Web Vitals targets on a throttled "Slow 4G, mid-range Android" profile: LCP < 2.5 s, INP < 200 ms, CLS < 0.05.
- Single-page, no router needed. Code-split only if a heavy dependency is added; the map and the form's validation library are the only candidates.
- Fonts: self-host, subset to Latin plus Latin-extended (for Yoruba diacritics), preload the two woff2 files used above the fold, `font-display: swap`.
- Images: responsive `srcset`, AVIF/WebP, `loading="lazy"` except the hero, always specify dimensions.
- No third-party scripts on first load. Analytics (if any) should be a privacy-friendly, lightweight script loaded after interaction/idle (for example Plausible or a tiny first-party beacon).
- `backdrop-filter` is used only on the sticky header and mobile action bar, and is switched off for `saveData` or `prefers-reduced-transparency` users (solid White instead). Avoid it on any large area.
- No video. If the client later supplies one, use a click-to-play poster with no preload.
- Optional but recommended: make the site installable as a PWA with a cached offline "Contact us" fallback page (address and phone numbers), because connectivity can drop exactly when someone needs the number.
- Respect `prefers-reduced-data` and `navigator.connection.saveData`: skip decorative images and the spine's intro animation.

---

## 13. SEO and structured data

- `<title>`: "Shalom Specialist Hospital and Neurosurgical Center | Ibadan"
- Meta description (≤ 155 chars): "Specialist hospital in Ibadan offering brain and spine surgery, general and paediatric surgery, orthopaedics, antenatal care, laboratory services and 24-hour emergency care."
- Natural use of local terms in copy and headings: "neurosurgery in Ibadan," "brain and spine," "Bodija-Ashi Road," "Oke Agbara." Do not keyword-stuff.
- Open Graph and Twitter card images at 1200×630 (logo on Mist with the headline; no stock photos).
- Favicon set from the roundel (SVG plus 192/512 PNG, `apple-touch-icon`).
- `robots.txt`, `sitemap.xml`, canonical URL.
- JSON-LD in the document head:

```json
{
  "@context": "https://schema.org",
  "@type": "Hospital",
  "name": "Shalom Specialist Hospital and Neurosurgical Center",
  "url": "https://[CONFIRM-DOMAIN]",
  "telephone": ["+2348033858033", "+2348034891880"],
  "email": "shalomspecialisthospital@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road",
    "addressLocality": "Ibadan",
    "addressRegion": "Oyo State",
    "addressCountry": "NG"
  },
  "medicalSpecialty": ["Neurosurgery", "Surgery", "Pediatric", "Orthopedic", "Obstetric"],
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "00:00", "closes": "23:59" }
  ],
  "parentOrganization": { "@type": "NGO", "name": "Shalom Evangelical Healthcare Outreach" }
}
```

`[CONFIRM]` the opening-hours block applies only to the emergency department; if clinics have different hours, model the emergency service as a separate `EmergencyService` entry instead of claiming the whole hospital is 24/7.

---

## 14. Forms and integrations

### 14.1 Appointment request form

Fields (all labels visible, sentence case):

| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text, `autocomplete="name"` | Yes | |
| Phone number | tel, `inputmode="tel"`, `autocomplete="tel"` | Yes | Accept `0803…` and `+234…`; normalize to `+234` on submit |
| Email | email | No | |
| What do you need? | select | Yes | The nine services plus "Not sure"; pre-selected when the user arrives from a service CTA |
| Preferred day | date | No | |
| Message | textarea, 500 characters | No | Helper: "Please do not include detailed medical history here." |
| Consent | checkbox | Yes | "I agree that the hospital may contact me about this request. See the privacy notice." |

Behavior:
- Validate with `react-hook-form` plus `zod`, on blur and on submit.
- On a failed submit, show an error summary at the top and focus it.
- Spam protection: a hidden honeypot field plus a time-to-submit check. Avoid CAPTCHAs that load heavy third-party scripts.
- Submission: `POST` to `VITE_FORM_ENDPOINT` (a serverless function or form service the client chooses). If the request fails or the endpoint is not configured, show the fallback message with the phone number and offer a prefilled WhatsApp link containing the same details.
- Success state replaces the form: "Request sent. We will call you on {phone}. If this is urgent, call 0803 385 8033 now." `[CONFIRM callback promise]`

Privacy: the site collects personal data from Nigerian residents. Include a short privacy notice page or modal that complies with the **Nigeria Data Protection Act 2023** (what is collected, why, how long, who to contact). The client's legal contact must approve it `[CONFIRM]`.

### 14.2 Analytics events (minimal)

`call_click` (which number, which location on the page) · `whatsapp_click` · `directions_click` · `form_start` · `form_submit` · `form_error` · `section_view` (via the spine's observer).

---

## 15. Tech stack and project structure

**Stack**
- Vite + React 18 + TypeScript (strict)
- Tailwind CSS v4 with tokens mapped in `@theme`, **or** CSS Modules plus the custom properties below. Pick one and be consistent.
- `react-hook-form`, `zod`, `lucide-react`
- Optional: `motion` (Framer Motion) only for the spine intro; otherwise CSS transitions
- Fonts: `@fontsource-variable/bricolage-grotesque` (use the `wdth` axis build) and `@fontsource-variable/manrope`
- Testing: Vitest + Testing Library; Playwright for one smoke test per breakpoint; `@axe-core/playwright`
- Lint/format: ESLint + Prettier

**Structure**

```
src/
  assets/brand/        logo.svg, logo-white.svg, cross.svg
  assets/photos/       optimized exports
  components/          Button, PhoneLink, Section, SpineNav, Photo, ...
  content/site.ts      ALL copy, contact details, service data
  hooks/               useActiveSection, useReducedMotion, useDisclosure
  lib/                 analytics.ts, phone.ts (format/normalize), schema.ts (zod)
  styles/tokens.css    design tokens
  styles/global.css    reset, base type, focus ring
  App.tsx
  main.tsx
public/
  robots.txt, sitemap.xml, manifest.webmanifest, og-image.png
CONFIRM.md  DECISIONS.md
```

**`styles/tokens.css`**

```css
:root {
  color-scheme: light;

  --navy: #1B3A8C;
  --ink: #1A2A57;
  --crimson: #C8102E;
  --teal: #29B6D6;
  --teal-text: #0B7A94;
  --signal: #FFD21F;
  --white: #FFFFFF;
  --mist: #F2F6FB;
  --line: #D5DEEC;
  --field-border: #7C8BAE;
  --sky: #EAF5FB;
  --navy-tint: #E9EEFA;
  --muted: #4A5878;
  --ok: #1E7B4F;
  --error: #B42318;

  --font-display: "Bricolage Grotesque Variable", "Arial Narrow", Arial, sans-serif;
  --font-text: "Manrope Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  --radius-container: 32px;
  --radius-image: 28px;
  --radius-tile: 24px;
  --radius-field: 14px;
  --radius-pill: 999px;

  --shadow-float: 0 1px 2px rgba(26, 42, 87, 0.04), 0 10px 30px rgba(26, 42, 87, 0.08);

  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --space-24: 96px; --space-32: 128px;
}

h1, h2 { font-family: var(--font-display); font-stretch: 80%; font-weight: 760; letter-spacing: -0.015em; text-wrap: balance; color: var(--ink); }
h3     { font-family: var(--font-display); font-stretch: 88%; font-weight: 650; color: var(--ink); }
body   { font-family: var(--font-text); font-size: 1.125rem; line-height: 1.65; color: var(--ink); background: var(--white); }
```

**`content/site.ts` shape**

```ts
export type Service = { id: string; name: string; description: string; featured?: boolean };
export type Site = {
  name: string;
  phones: { display: string; tel: string }[];
  email: string;
  address: { lines: string[]; mapsQuery: string };
  whatsapp?: { number: string; prefill: string };
  social: { label: string; href: string }[];   // only confirmed ones
  hero: { h1: string; sub: string };
  services: Service[];
  principles: { title: string; body: string }[];
  features: { title: string; body: string }[];  // the six commitments
  vision: string;
  mission: string;
  outreach: { title: string; body: string; quote: string };
};
```

---

## 16. Anti-patterns (do not do these)

- Cream background with a serif display and terracotta accent; near-black with neon accent; newspaper-style hairline grids.
- Nine identical cards (the bento grid must vary in size); gradient washes, glows and mesh backgrounds; glass effects beyond the header and action bar.
- Neumorphism (extruded or inset soft shadows) and neo-brutalism (thick black borders, hard offset shadows).
- Tracked-out all-caps eyebrow labels above headings; numbered "01 / 02 / 03" markers on content that is not a sequence; arrows appended to buttons; labels like "WORD — fragment."
- Emphasizing one word of a headline with color or italic.
- Scroll-triggered fade-up on every section; carousels; auto-playing anything; parallax.
- Stock images of smiling doctors in place of real facility photos; fake testimonials; invented statistics, awards or doctor names.
- Pricing of any kind.
- Hiding the phone number behind a form or menu.
- Pop-ups, cookie-wall style modals, chat widgets that load heavy third-party scripts.
- Justified text; text smaller than 16 px; low-contrast gray text.
- Auto-loading Google Maps iframes.
- Using a different typeface or hex value because "it looked nice." Add it to the tokens first, with a reason.

---

## 17. QA checklist (acceptance criteria)

**Content**
- [ ] Every fact matches section 2 or is tagged `[CONFIRM]` and listed in `CONFIRM.md`
- [ ] No prices, no invented names or numbers
- [ ] Phone numbers dial correctly on a real phone; WhatsApp link opens a chat

**Design**
- [ ] Colors and type come only from tokens
- [ ] The spine works at ≥ 1200 px (fixed rail) and < 1200 px (segmented bar), states update with scroll, keyboard operable
- [ ] Hero shows the headline, both buttons and the address without scrolling at 360×640
- [ ] Only one dark feature section (plus emergency strip and footer); crimson used only for emergency actions
- [ ] Radii, surfaces and the single shadow token match section 4.4; services grid tiles are visibly different sizes
- [ ] Input borders measure at least 3:1 against their background
- [ ] No anti-pattern from section 16 appears

**Responsive**
- [ ] Verified at 320, 360, 390, 768, 1024, 1280, 1536 px; no horizontal scroll
- [ ] Mobile action bar does not cover content or the form fields

**Accessibility**
- [ ] axe: 0 serious/critical issues; Lighthouse Accessibility ≥ 98
- [ ] Full keyboard walkthrough passes, including the mobile menu focus trap
- [ ] Reduced-motion mode shows no animation

**Performance**
- [ ] Budgets in section 12 met on the throttled profile; Lighthouse Performance ≥ 90 on mobile
- [ ] No layout shift from fonts or images

**Technical**
- [ ] Form validates, fails gracefully, and falls back to phone/WhatsApp
- [ ] Structured data validates in Google's Rich Results Test
- [ ] `CONFIRM.md` and `DECISIONS.md` are present and complete

---

## 18. Open questions for the client (collect answers before launch)

1. Which phone number is the emergency line, and is either number on WhatsApp?
2. Clinic and appointment hours (is only emergency 24/7?).
3. Supplied logo files (vector, white version) and brand fonts, if any.
4. Real photographs: building exterior and reception, operating theatre and microscope, wards, outreach events, consenting staff portraits.
5. Names and credentials of consultants to feature (optional, with consent).
6. Approved list of neurosurgical conditions and procedures, and any claims about equipment.
7. Social media URLs (X/Twitter handle @SSHNSC and Facebook).
8. Domain name, hosting, and where form submissions should go (email or a database).
9. Privacy notice wording approved by the client's legal contact.
10. Whether the client wants an optional outreach page or a way to support SEHCO.
11. Whether insurance or HMO acceptance should be listed (do not publish without confirmation).
