# Shalom Specialist Hospital website: revisions, founder profile and improvements

**Audience:** the AI agent (or developer) maintaining the existing React site at `https://shalomspecialisthospital.vercel.app/`
**Companion document:** `shalom-hospital-design-guide.md` (the original design guide). This brief **extends and overrides** it wherever they differ. Section 2 lists exactly what is overridden.
**Source of new content:** `MY_UPDATED_PROFILE_docx.md` (the Founder's profile, sent by the hospital's Medical Director)

---

## 0. How to use this brief

1. The site is already live. **Do not rebuild it or re-theme it.** Read the existing codebase first and reuse its tokens (colors, type, radii, spacing), components and spine navigation. New pages and sections must look like they were always part of the site. Add new tokens only where this brief says so.
2. All new copy in this brief is written to be pasted into `src/content/` files. Do not paste the Founder's raw document onto the site. It is long, partly promotional, and contains notes that must never be published (section 3.3).
3. Anything marked **`[CONFIRM]`** has not been verified. Show it in the build as normal content, but add it to `CONFIRM.md` so the hospital can review it before launch. Never invent names, dates, numbers, registrations or prices.
4. Work in the order in section 14. Section 1 and section 4 contain the highest-value fixes.
5. Keep every rule from the original guide that this brief does not override: mobile-first, accessibility (WCAG 2.2 AA), performance budgets, sentence case, no stock photos, no prices, no invented claims.

### Audit status (what has and has not been checked)

When this brief was written, only the deployed page's **head metadata** could be read (the page body is rendered by JavaScript, so its visible content could not be inspected). So:
- Section 1 lists real problems confirmed from the metadata.
- Section 1.2 lists checks you must run yourself on the live site, because they could not be verified from outside.
- Do not assume the live site matches the original guide. Compare it against the guide and report differences in `DECISIONS.md`.

---

## 1. Fixes and checks on the current site

### 1.1 Confirmed problems (fix first)

| # | Problem found in the live page's metadata | Why it matters | Fix |
|---|---|---|---|
| 1 | `canonical` is `https://example.com/` | Search engines are told the real page lives on someone else's domain, so the site may not be indexed properly | Set canonical to the real production URL on every page (see decision D3 for which domain) |
| 2 | `og:url` is `https://example.com/` and `og:image` is `https://example.com/assets/hospital-outside.jpg` | Links shared on WhatsApp, Facebook and X will show a broken or missing preview image. WhatsApp sharing is the main way many Nigerians share hospital details | Use absolute URLs on the real domain. Make sure the image exists at that URL, is 1200×630, under 300 KB, and is a real photo of the hospital or the logo card |
| 3 | `twitter:image` also points to `example.com` | Same as above | Same fix |
| 4 | Page content is rendered in the browser only | Crawlers and link-preview bots may see an empty page. This hurts search ranking and previews | Prerender every route to static HTML at build time (section 12.2) |

### 1.2 Checks to run on the live site and fix if they fail

- [ ] Every item in section 17 of the original guide (QA checklist), run on the deployed URL, not on localhost
- [ ] Phone links (`tel:`) dial the right numbers on a real phone; the WhatsApp link opens a chat
- [ ] The appointment form submits to a real endpoint and shows the fallback message when it fails
- [ ] No placeholder text ("Photo needed", "Lorem", `[CONFIRM]` tags rendered in the UI) is visible to visitors. Tags belong in `CONFIRM.md`, not on the page
- [ ] No console errors, no 404 requests, no mixed content
- [ ] Favicon, `manifest.webmanifest`, `robots.txt`, `sitemap.xml` exist and use the real domain
- [ ] Lighthouse on mobile (Slow 4G throttling): Performance ≥ 90, Accessibility ≥ 98, SEO ≥ 95
- [ ] The spine navigation works with keyboard and screen reader, and does not overlap content at 1200 px
- [ ] Direct links to a section (for example `/#contact`) land in the right place and the heading receives focus
- [ ] Hard refresh on any non-home route works (after routes are added in section 5)

---

## 2. Summary of changes to the original guide

| Original guide | Change in this brief |
|---|---|
| Single-page site | **Four pages:** Home, About the hospital, Our founder, Services. Contact stays on Home and in the footer. See section 5 |
| Nine services (from the old brochure) | **Thirteen services** from the Founder's updated profile, grouped, each with an availability status. See section 9 |
| Six features: Efficiency, Effectiveness, Expertise, Empathy, Patient's Satisfaction, Clinical Competence | Six pillars in the new order and wording: **Effectiveness, Efficiency, Expertise, Empathy, Patient Satisfaction, Clinical Competence**, each with a new one-line meaning (section 8) |
| Vision and mission copied from the brochure | **Replace with the updated vision and mission** (section 8). The brochure wording is now out of date |
| "How we work" principles | Replaced by **Our philosophy of care** and the pillars (section 8). Keep the five brochure principles only if the hospital wants them |
| No founder content | **New Founder section on Home and a full Founder page** (sections 6 and 7) |
| Spine maps to six sections of one page | The spine appears on every page and maps to **that page's six sections** (section 5.3) |
| Hospital name: "Neurosurgical Center" | The profile says "Neurosurgical **Clinic** Ltd". The name must be settled before launch (decision D1) |
| Nav: Services · Brain and spine · How we work · Outreach · Contact | Nav: **About · Services · Our founder · Contact**, plus the "Call emergency" button (section 5.2) |
| No FAQ, referral or visit content | New content blocks in section 10 |

---

## 3. Decisions to resolve, and what to do until they are resolved

The profile document conflicts with the brochure and with the live site in several places. Build with the **default** shown, record each in `DECISIONS.md`, and put the question in `CONFIRM.md`.

### 3.1 Decision table

| ID | Issue | Default until confirmed |
|---|---|---|
| D1 | **Name.** Profile: "Shalom Specialist Hospital and Neurosurgical **Clinic** Ltd (SSHNC)". Brochure and live site: "…Neurosurgical **Center**". Social handle is @SSHNSC | Keep **"Center"** (the live name) everywhere. Put the name in one constant (`site.name`) so a single edit changes it everywhere, including the title tag, schema and footer. Ask for the exact name on the CAC certificate |
| D2 | **Services.** Brochure lists 9. Profile lists 13 (adds Neurology, Neuropsychiatry, Urological Surgery, Paediatrics and Child Health, and splits Obstetrics and Gynaecology). The Founder's own note asks which are on site, visiting or by referral | Publish all 13 with `availability: "confirm"`, and show **no** availability wording on the page until confirmed. Add a boolean `published` to each service so any can be hidden in one line |
| D3 | **Domain.** Profile gives `shalomhospitals.com`. Live site is on `vercel.app`. The profile link also carries a tracking suffix (`?utm_source=chatgpt.com`) | Use `https://shalomhospitals.com` as the canonical domain **only after** it points to the Vercel project. Until then use the vercel.app URL consistently. **Strip the `utm_source` parameter from any link.** Keep the domain in one constant (`site.url`) |
| D4 | **Vision and mission.** Profile's wording differs from the brochure | Use the **profile's** wording (newer). Mark the brochure text as superseded |
| D5 | **Portrait.** The embedded portrait is only 218×238 px, and the profile says the image shown is illustrative | Do not use it at full size (it will look blurry). Use it only as a temporary placeholder at ≤ 200 px, and request the original high-resolution photo (≥ 1600 px on the long side) |
| D6 | **Family and personal life section** (spouse's name and roles, children and grandchildren) | **Omit.** It names a third party, adds nothing for patients, and weakens the clinical focus. Keep only the Founder's faith and service statement (section 7). Ask the Medical Director to approve any family detail |
| D7 | **Patent.** "Patented" device with no patent number or registry | Say "patented" only with a `[CONFIRM patent number and registry]` tag, and add the number to the page once supplied |
| D8 | **Second invention.** "Another product" won a NURESDEF award in 2010 at FUT Minna, but is not named | **Omit** until it is named and described |
| D9 | **Qualifications.** MD (NPMCN), FNaMeD and "Certificate in Advanced Neurosurgery, Japan" need exact official designations (the profile itself says to verify) | Show the verified core (MB, ChB; FMCS; FWACS; FICS; FACS) in the short credential line. Show the others only in the full list on the Founder page, tagged `[CONFIRM]` |
| D10 | **"Over 90 publications."** | Publish as "More than 90 publications" with `[CONFIRM]`. Add a link to a public list (Google Scholar, ORCID or PubMed) when supplied |
| D11 | **Regulatory review.** Medical ethics rules in Nigeria limit how doctors and hospitals promote themselves | Keep the tone factual (no "leading", "extraordinary", "best"). Ask the hospital's legal or regulatory contact to review the Founder page and the services page before launch |
| D12 | **Registrations.** Profile says the hospital is CAC registered. No numbers given | Do not show numbers. Add a "Registrations" block to the footer with placeholders in `CONFIRM.md`: CAC (RC number), state health ministry facility registration, MDCN facility registration |
| D13 | **Spelling.** Profile uses British forms (centre, organisation, paediatric, gynaecology) | Use British spelling in all new copy. Keep the hospital's proper noun "Center" if D1 stays as is |
| D14 | **Spiritual care wording.** Profile says spiritual support is for "patients who desire it" | Keep that wording. Add the line "Care never depends on belief" only if the hospital confirms it (`[CONFIRM]`) |

### 3.2 Why D6 and D11 matter

A hospital site is read by anxious patients and by regulators. Personal family details and promotional superlatives add risk and no value. The Founder page earns trust through **verifiable facts**: dates, institutions, qualifications, an invention with a competition result. Keep it that way.

### 3.3 Never publish any of the following from the profile file

- The section titled **"My recommendations before publishing this profile"** and everything after it. It is advice addressed to the Founder, not website content. It includes sentences like "Your profile should not read merely as…"
- The stray duplicate lines at the end of the file (a repeated brochure fragment: "A reliable healthcare provider rendering extraordinary healthcare services…", "Neurosurgery (Brain & Spine) General Medicine…", "WELCOME TO SHALOM…")
- The Family and personal life section (D6)
- The tracking parameter in the website link (D3)
- The word "illustrative" or any note about the photo
- The Founder's village and hometown details are **optional**. Default: omit. Include only if the Founder wants them

---

## 4. Positioning of the Founder content

The Medical Director's own advice, which this brief adopts: the profile must **not** read as the biography of a retired professor. It should show an experienced neurosurgeon, academic pioneer, medical innovator and healthcare entrepreneur whose retirement led to a hospital that extends specialist care to underserved Nigerians.

So the content is organized around **the patient's questions**, in this order:

1. Who is the surgeon behind this hospital? (name, title, one clear paragraph)
2. Can I trust his training and track record? (timeline, fellowships, international training)
3. What has he built or invented? (neurosurgical services in Kwara State, the traction device)
4. Why did he start this hospital? (retirement, faith, access for underserved patients)
5. How do I reach him or the hospital? (consultation request)

The page leads with the mission (why Shalom exists) and puts the long career detail below it, so it never feels like a CV dump.

---

## 5. Information architecture and routing

### 5.1 Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Existing landing page with a new Founder section and the updated services tiles |
| `/about` | About the hospital | Story, vision, mission, philosophy, pillars, SEHCO |
| `/founder` | Our founder | Full profile of Prof. Odebode |
| `/services` | Services | All 13 services, grouped, with a detail line for each |
| `*` | Not found | Friendly 404 with the emergency phone numbers and a link home |

Use `react-router-dom` with `BrowserRouter`. Scroll to top on route change, move focus to the page `h1`, and announce the page title to screen readers (`document.title` update and a visually hidden live region).

Each route needs its own `<title>`, meta description, canonical URL, Open Graph tags and JSON-LD (section 12).

### 5.2 Header and footer navigation

- Header (desktop): **About · Services · Our founder · Contact**, then the crimson "Call emergency" button. "Contact" goes to `/#contact` on Home (and scrolls there from other pages).
- Header (mobile): same links in the full-screen menu, with both phone numbers at the bottom.
- Footer link groups: **Hospital** (About, Services, Our founder), **Contact** (address, phones, email), **Registrations** (placeholders from D12), plus the existing privacy link.
- The mobile action bar (Call, WhatsApp, Directions) stays on every page.

### 5.3 The spine on each page

The spine stays the signature element. It always has **six vertebrae**, mapped to the page's own sections.

| Page | Vertebra 1 to 6 |
|---|---|
| Home | Home, Services, Brain and spine, Our founder, Outreach and values, Contact |
| About | Story, Vision and mission, Philosophy, Pillars, SEHCO, Commitment |
| Founder | Introduction, Why Shalom, Career, Training, Innovation, Qualifications |
| Services | Brain, spine and nerves; Surgery; Women and children; Medicine and diagnostics; Emergency; How to be seen |

Rules: unchanged from the original guide (fixed rail at ≥ 1200 px, segmented progress bar below that, real `<nav aria-label="Page sections">`, 24×24 px targets, reduced-motion respected). Build `SpineNav` to take its sections from props so every page reuses it.

### 5.4 Hosting config

If prerendering is not yet in place, add `vercel.json` so direct visits to routes do not return a 404:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

Prerendering (section 12.2) is the better solution, and then the rewrite is only a fallback.


---

## 6. Founder section on the Home page

**Position:** after the "Brain and spine" section and before the Outreach section. It is the human face of the hospital, right after the specialty is explained.

**Layout (desktop ≥ 1024 px):** two columns on a White or Mist surface using the site's existing tonal surfaces. Left (5 columns): portrait in a rounded rectangle (3:4, radius from the existing image token). Right (7 columns): text. On mobile, portrait first (max 280 px wide, left-aligned), then text.

```
┌────────────────────────────────────────────────────────────┐
│ ┌───────────┐   Meet our founder and medical director      │
│ │           │                                              │
│ │ portrait  │   Prof. Timothy Olugbenga Odebode            │
│ │   3:4     │   Founder and Medical Director               │
│ │           │   Professor of Neurosurgery and Consultant   │
│ └───────────┘   Neurosurgeon                               │
│                 MB, ChB · FMCS · FWACS · FICS · FACS       │
│                                                            │
│                 [short paragraph]                          │
│                                                            │
│                 At a glance (five short lines)             │
│                                                            │
│                 [Read his full profile] [Request a visit]  │
└────────────────────────────────────────────────────────────┘
```

(The dots between credentials in the diagram are for illustration only. Render the credentials as plain text separated by commas, with no middle-dot strings.)

### Copy

- **H2:** Meet our founder and medical director
- **Name (h3):** Prof. Timothy Olugbenga Odebode
- **Title lines:** Founder and Medical Director. Professor of Neurosurgery and Consultant Neurosurgeon.
- **Credentials (one line, muted):** MB, ChB, FMCS, FWACS, FICS, FACS. `[CONFIRM D9]`
- **Paragraph:** "Prof. Odebode is a neurosurgeon, teacher and medical inventor. He spent many years as Professor of Neurosurgery at the University of Ilorin and Consultant Neurosurgeon at its Teaching Hospital. After he retired in November 2023, he founded Shalom Specialist Hospital, which opened in January 2024, to bring specialist care closer to people who find it hard to reach."
- **At a glance** (a short plain list, not a stat bar, no big numbers):
  - Professor of Neurosurgery since 2009
  - Pioneered neurosurgical services in Kwara State and the North-Central region `[CONFIRM]`
  - Clinical fellowships in Japan and the United States
  - Inventor of a patented cervical traction device, First Prize at NURESDEF 2008 `[CONFIRM D7]`
  - More than 90 publications `[CONFIRM D10]`
- **Primary link button:** Read his full profile → `/founder`
- **Secondary button (outline):** Request an appointment → scrolls to the form (it pre-selects "Neurosurgical" if that option exists)

Do not add the family details, the hometown line, or the long list of fellowships here.

---

## 7. The Founder page (`/founder`)

A calm, editorial page that supports the hospital's credibility. It reuses the site's existing type and tonal surfaces. Six sections, one per spine vertebra.

### 7.1 Page structure

| # | Section (anchor) | Content type |
|---|---|---|
| 1 | Introduction (`#intro`) | Hero with portrait, name, titles, one-sentence positioning |
| 2 | Why Shalom (`#why-shalom`) | Short story and quote |
| 3 | Career (`#career`) | Vertical timeline |
| 4 | Training (`#training`) | Three-country list plus fellowships |
| 5 | Innovation and research (`#innovation`) | Feature with two photos, then research list |
| 6 | Qualifications and values (`#qualifications`) | Credentials list, faith and service statement, consultation call to action |

Page `h1` is the Founder's name. Each section heading is an `h2`. Put a small in-page "On this page" list at the top on mobile (the six anchors as text links) in addition to the spine bar, so long content is easy to skip around in.

### 7.2 Section 1: Introduction

```
┌────────────────────────────────────────────────────────────┐
│ Prof. Timothy Olugbenga Odebode            ┌─────────────┐ │
│ Founder and Medical Director               │  portrait   │ │
│ Professor of Neurosurgery and Consultant   │  3:4 or     │ │
│ Neurosurgeon                               │  circle     │ │
│                                            └─────────────┘ │
│ MB, ChB, FMCS, FWACS, FICS, FACS                           │
│                                                            │
│ Neurosurgeon, academic pioneer, medical innovator and      │
│ founder of a hospital for the people of Ibadan.            │
│                                                            │
│ [Request an appointment] [Call 0803 385 8033]              │
└────────────────────────────────────────────────────────────┘
```

- Use the same portrait shape as the Home section (rounded rectangle), not the hero's circle, so the two are consistent.
- Use a professional photograph in a suit or academic regalia. If only the small portrait exists, show it no larger than its native size and flag it in `CONFIRM.md` (D5).
- Positioning sentence (verbatim above): the identity recommended in the Founder's own advice.

### 7.3 Section 2: Why Shalom

**H2:** Why he started Shalom

**Body:** "After retiring from the University of Ilorin and the University of Ilorin Teaching Hospital in November 2023, Prof. Odebode founded Shalom Specialist Hospital. It began seeing patients in early January 2024 at Oke-Agbara, Ibadan.

The hospital is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a registered non-profit Christian organisation that supports free medical services for poor and economically disadvantaged communities in Ibadan and its environs. His aim is to make specialist care more accessible, affordable and compassionate."

**Pull quote:** "Doctors make efforts to cure, but God heals." (Use the site's existing pull-quote style. This is the hospital's guiding conviction. No attribution line needed, or "Our guiding conviction" in small text.)

### 7.4 Section 3: Career (timeline)

A real chronological sequence, so use an ordered list (`<ol>`), a thin vertical line on the left (teal, rounded) with a small filled marker per entry. Year or date label in the site's display font, title as `h3`, one or two sentences.

| Date label | Title | Text |
|---|---|---|
| 1979 | Graduated from the University of Ife | Bachelor of Science (Honours) in Health Sciences, Second Class Upper, and MB, ChB, at the University of Ife (now Obafemi Awolowo University), Ile-Ife. He earned distinctions in Neurological Sciences and in Orthopaedics and Traumatology |
| 1980 to 1981 | National Youth Service, Enugu State | Served at the General Hospital, Agbani, and received the Anambra State Government Merit Award for his service to the community |
| 1988 | Advanced Leadership Training | Certificate from the Haggai Institute, Singapore |
| Specialist training `[CONFIRM years]` | General surgery and neurosurgery | Residency in General Surgery, then specialist training in Neurosurgery at the University College Hospital (UCH), Ibadan. He obtained the Fellowship of the Medical College of Surgeons (FMCS) of the National Postgraduate Medical College of Nigeria in General Surgery, and the Fellowship of the West African College of Surgeons (FWACS) in Neurosurgery |
| Before 2000 `[CONFIRM years]` | Jericho General Hospital, Ibadan | Briefly served as Chief Consultant and Head of the hospital |
| September 2000 | Joined the University of Ilorin and its Teaching Hospital | Pioneered the establishment and development of neurosurgical services in Kwara State and neighbouring states in the North-Central region. Later became Head of the Division of Neurosurgery |
| 2007 to 2009 | Head, Department of Surgery | University of Ilorin |
| March 2008 | First Prize for a medical invention | Won First Prize in the Medicine/Medical category at the Nigerian Universities Research and Development Fair (NURESDEF), University of Lagos |
| 2009 | Professor of Neurosurgery | Appointed Professor of Neurosurgery at the University of Ilorin |
| November 2023 | Retired from the University of Ilorin and UITH | After a career in clinical practice, teaching and research |
| January 2024 | Shalom Specialist Hospital opens | The hospital begins operations in Ibadan |

Rules:
- Where the year is unknown, show the descriptive label in the date column (for example "Specialist training") and keep it in the right position. **Never guess a year.**
- Add a short intro above the timeline: "A career in clinical practice, teaching and research across Nigeria, with training in the United Kingdom, Japan and the United States."
- Additional roles to show as a plain list **after** the timeline under the heading "Other responsibilities": Chairman and member of institutional committees, including the Health Education Committee and the Biomedical Engineering, Research and Development Group; clinical educator, postgraduate supervisor and examiner in neurosurgery.
- Optional personal line, only if the Founder agrees: "Prof. Odebode is from Balogun, in the Modakeke area of Osun State, next to Ile-Ife."

### 7.5 Section 4: Training

**H2:** Training in Nigeria and abroad

**Intro:** "Prof. Odebode trained and worked in the United Kingdom, Japan and the United States, and brought those standards back to Nigerian practice and teaching."

Present as a three-column list on desktop (one column on mobile), country name as `h3` in text (no flags, no icons), each with the item(s):

- **United Kingdom:** Clinical attachment in Geriatric Medicine at Rotherham District General Hospital. A clinical attachment at the same hospital convinced him that neurosurgery was his calling.
- **Japan:** Clinical Fellowship in Neurosurgery at Fujita Health University, Toyoake, Aichi. Certificate in Advanced Neurosurgery, Japan `[CONFIRM D9]`.
- **United States:** Clinical Fellowship in Neurosurgery at Ochsner Medical Center, New Orleans, Louisiana.

Below the three columns, one line: "Advanced Leadership Training, Haggai Institute, Singapore (1988)."

Closing sentence (small): "These experiences strengthened his commitment to advancing neurosurgical practice and training in Nigeria."

### 7.6 Section 5: Innovation and research

**H2:** Building affordable technology for hospitals with limited resources

**Feature block (the page's visual highlight):**
- Left: the two device photographs side by side (rounded rectangles, 3:2 each, small gap). Caption below, verbatim device name: "The patented and published Odebode–Agaja Adult Cervical Traction Device for Third World Countries."
- Right text: "Prof. Odebode has a long-standing interest in low-cost technology that works in hospitals with limited resources. His Odebode–Agaja Adult Cervical Traction Device was developed for the conservative (non-surgical) management of selected patients with spinal cord injuries. It won First Prize in the Medicine/Medical category at the Nigerian Universities Research and Development Fair (NURESDEF), held at the University of Lagos in March 2008." `[CONFIRM D7: patent number and registry]`
- Image note: the two photos embedded in the profile file are only about 264×184 px. Use them only at their native size or smaller, as temporary images, and request the originals. Add alt text: "Curved stainless-steel arch of the traction device on a table" (and a similar one for the second photo after viewing it).
- The official device name contains the phrase "Third World Countries". Keep it verbatim in the caption because it is the patented title. In running text, use "hospitals with limited resources".

**Research (below the feature, plain text):** "Prof. Odebode has written or co-written more than 90 papers in national and international medical journals `[CONFIRM D10]`. His research interests include traumatic brain injury, spinal cord injury, brain and spinal tumours, hydrocephalus, neuroendoscopy, paediatric neurosurgery and cerebrovascular disorders."

Plus a line: "He takes part in national and international professional organisations and has contributed to postgraduate neurosurgical training and examinations in Nigeria and West Africa." Add a "See publications" link only when a public list URL is supplied.

### 7.7 Section 6: Qualifications and values

**H2:** Qualifications

A two-column plain list (one column on mobile):

- Bachelor of Science (Honours), Health Sciences
- Bachelor of Medicine and Bachelor of Surgery (MB, ChB)
- Fellow, National Postgraduate Medical College of Nigeria (FMCS)
- Fellow, West African College of Surgeons (FWACS)
- Fellow, International College of Surgeons (FICS)
- Fellow, American College of Surgeons (FACS)
- Fellow, National Academy of Medicine, Nigeria (FNaMeD) `[CONFIRM D9]`
- Doctor of Medicine, National Postgraduate Medical College of Nigeria (MD) `[CONFIRM D9]`
- Certificate in Advanced Neurosurgery, Japan `[CONFIRM D9]`

Optional line under the list for academic honours (include if the Founder agrees): "National Scholarship Award as the best first-year Health Sciences student in the 1972/1973 session."

**H2:** Faith and service

**Body:** "Prof. Odebode is a committed Christian who believes that professional excellence, compassion, faith and service belong together. This shapes the hospital's commitment to affordable care for underserved communities."

**Closing call to action band** (tonal surface, existing style): "Want to see a specialist at Shalom?" with two buttons: "Request an appointment" and "Call 0803 385 8033". Do not state that the Professor personally sees every patient, and do not use "book directly with Prof. Odebode" unless confirmed (`[CONFIRM]`).

---

## 8. The About page (`/about`)

All copy below is from the Founder's updated profile, lightly edited for the web. The vision and mission are kept word for word.

### 8.1 Sections (six, one per spine vertebra)

| # | Section (anchor) | Content |
|---|---|---|
| 1 | Story (`#story`) | Who we are and when we began |
| 2 | Vision and mission (`#vision-mission`) | Two panels |
| 3 | Philosophy of care (`#philosophy`) | Paragraphs and the guiding quote |
| 4 | Six pillars (`#pillars`) | Open text blocks |
| 5 | SEHCO (`#sehco`) | Parent organisation and outreach |
| 6 | Commitment (`#commitment`) | Closing statement and tagline |

### 8.2 Copy

**H1:** About Shalom Specialist Hospital

**Story (`#story`)**
"Shalom Specialist Hospital and Neurosurgical Center is a specialist hospital founded by Prof. Timothy Olugbenga Odebode after his retirement from public service in November 2023. It began operations in early January 2024 at No. 71, Tola-Adeniyi Bus Stop, Oke-Agbara, Bodija-Ashi Road, Ibadan, Oyo State.

The hospital is registered with the Corporate Affairs Commission (CAC). It is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a registered non-governmental, non-profit Christian organisation.

We believe healthcare should be accessible, compassionate, professional and holistic." Link: "Meet our founder" → `/founder`.

**Vision (`#vision-mission`, panel 1)**
"To be recognised as a leading centre of medical excellence, distinguished by outstanding patient care, advanced medical technology, innovation and a compassionate healing environment, while promoting the overall well-being of every patient."

**Mission (panel 2)**
"To provide comprehensive, high-quality and compassionate healthcare through specialised medical expertise, multidisciplinary collaboration, advanced technology and continuous innovation.

We are committed to improving the health and well-being of individuals and communities by delivering accessible, affordable and patient-centred healthcare, with particular emphasis on neurosurgery, general and paediatric surgery, obstetrics and gynaecology, and other essential medical services."

(Panels: same Mist rounded panels as on the live site. The words "leading" and "outstanding" are the hospital's own aspirational vision statement, shown as its vision, not as a claim of fact. D11 applies.)

**Philosophy of care (`#philosophy`)**
"At Shalom, we believe healthcare goes beyond diagnosing and treating disease. We recognise the physical, psychological, emotional and spiritual sides of healing. So we combine evidence-based medicine with compassionate counselling, encouragement and spiritual support for patients who want it."

Pull quote: "Doctors make efforts to cure, but God heals."

Small line after the quote: "We acknowledge God as the ultimate source of healing, and we hold ourselves to the highest standards of professional competence, ethical practice and compassionate service." Optional: "Care never depends on belief." `[CONFIRM D14]`

**Six pillars (`#pillars`)** (use the site's existing text-block grid, no icons, no numbers)

| Pillar | Meaning (verbatim from the profile) |
|---|---|
| Effectiveness | Providing appropriate treatment and achieving meaningful clinical outcomes. |
| Efficiency | Delivering timely, coordinated and cost-conscious healthcare. |
| Expertise | Applying specialist knowledge and professional experience. |
| Empathy | Treating every patient with dignity, kindness and compassion. |
| Patient satisfaction | Making the patient's experience and well-being a priority. |
| Clinical competence | Maintaining safe, ethical and evidence-based medical practice. |

Intro line: "Our care rests on six principles."

**SEHCO (`#sehco`)**
H2: "Part of Shalom Evangelical Healthcare Outreach". Body: "Through SEHCO, the hospital supports free medical services for poor and economically disadvantaged communities in Ibadan and its environs, alongside sharing the Gospel of Jesus Christ." Keep the clarity line from the original guide: outreach services are provided by SEHCO, and services at the hospital are charged according to the hospital's fee schedule `[CONFIRM]`. If the SEHCO outreach photos exist, use one circular photo as before.

**Commitment (`#commitment`)**
"At Shalom Specialist Hospital and Neurosurgical Center, we are committed to making specialist healthcare more accessible, affordable and compassionate. Whether you need a neurosurgical consultation, neurological assessment, medical treatment, surgery, maternal care, paediatric care or diagnostic tests, our goal is professional care in a place where every patient is valued."

Large closing line: "At Shalom, your health matters, your dignity is respected and your well-being is our priority."

Tagline (also used in the footer): *Excellence in Care. Compassion in Service. Faith in God.*

---

## 9. Services

### 9.1 Data (`src/content/services.ts`)

Thirteen services in five groups. Descriptions come from the profile. Keep `availability` as `"confirm"` until the hospital answers D2, and **render no availability text** until then.

| Group | Service | Description (from the profile) |
|---|---|---|
| Brain, spine and nerves | Neurosurgery | Diagnosis and surgical management of brain, spinal cord and peripheral nerve disorders |
| Brain, spine and nerves | Neurology | Management of stroke, epilepsy, Parkinson's disease and other neurological conditions |
| Brain, spine and nerves | Neuropsychiatry | Assessment and management of neurological and psychiatric disorders |
| Surgery | General surgery | Surgical assessment and treatment of general surgical conditions |
| Surgery | Paediatric surgery | Specialist surgical care for infants and children |
| Surgery | Urological surgery | Management of prostate disorders, urinary tract conditions and other urological diseases |
| Surgery | Orthopaedics and trauma surgery | Management of musculoskeletal disorders, injuries and trauma |
| Surgery | Minimally invasive surgery | Appropriate surgical procedures using minimally invasive techniques |
| Women and children | Obstetrics and gynaecology | Women's healthcare, antenatal services and reproductive health |
| Women and children | Paediatrics and child health | Preventive, diagnostic and therapeutic healthcare for children |
| Medicine and diagnostics | Internal medicine | Comprehensive adult medical consultations and management of medical conditions |
| Medicine and diagnostics | Laboratory services | Diagnostic laboratory investigations supporting clinical decision-making |
| Emergency | 24-hour emergency services | Emergency assessment and initial management of patients requiring urgent medical attention |

Add one closing line on the page: "Our departments are supported by experienced medical professionals, including specialists with extensive clinical and academic experience from the University College Hospital, Ibadan, and other reputable institutions." `[CONFIRM]` (this claim needs named, consenting clinicians or must be softened).

Wording changes against the old brochure: "General Medicine" becomes **Internal medicine**; "Orthopaedic Surgery" becomes **Orthopaedics and trauma surgery**; "Antenatal and Childcare" is replaced by **Obstetrics and gynaecology** plus **Paediatrics and child health**.

### 9.2 Home page services grid (update the existing bento)

Do not put thirteen tiles on the Home page. Keep the bento, with deliberately uneven sizes:

```
┌───────────────────────┬──────────────┬──────────────┐
│ Neurosurgery (large)  │ Neurology    │ Orthopaedics │
│ 6 cols × 2 rows       │              │ and trauma   │
│                       ├──────────────┼──────────────┤
│                       │ Obstetrics & │ Paediatrics  │
│                       │ gynaecology  │ and child    │
├──────────────┬────────┴─────┬────────┴─────────────┤
│ Surgery      │ Medicine and │ All 13 services      │
│ (general,    │ laboratory   │ → /services          │
│ paediatric,  │              │                      │
│ urological,  │              │                      │
│ minimally    │              │                      │
│ invasive)    │              │                      │
├──────────────┴──────────────┴──────────────────────┤
│ 24-hour emergency services   [phone numbers]       │
└────────────────────────────────────────────────────┘
```

Keep the existing tile styling, icon chips and the single outlined emergency tile. The "All 13 services" tile is a link (use the number from the data array so it stays correct).

### 9.3 Services page (`/services`)

- **H1:** Our services. **Intro:** "Specialist and general care, with emergency services open 24 hours a day."
- One section per group (the six spine vertebrae map to the five groups plus a "How to be seen" section, see 5.3).
- Within a group, show each service as a row: service name (`h3`), description, and a quiet line link "Request an appointment" that pre-selects the service in the form (query string such as `/?service=neurology#contact`; the form reads it on load).
- "How to be seen" section: the three steps from the original guide (call or send a request, meet the doctor, agree a plan) plus a line for emergencies: "In an emergency, call 0803 385 8033 or 0803 489 1880." `[CONFIRM callback times and which number]`
- Do not show prices, wait times or promises of outcomes.

---

## 10. Other improvements to make the site better overall

Ordered by value. Do the first group before launch of the new pages. Anything that needs hospital input goes into `CONFIRM.md`.

### 10.1 Trust and clarity (high value)

1. **Registrations block in the footer** (D12): CAC registration, state health ministry registration and MDCN facility registration, each as "Label: number" once supplied. Hide any line that has no value yet.
2. **Opening hours** for clinics and appointments, separate from the 24-hour emergency line. Show on Home (Contact) and in the schema.
3. **A "What to bring" and "What to expect" block** on the Services page (ID, referral letter if any, previous scans and test results, medicines list). Draft: "If you have scans, test results or a referral letter, please bring them." Add insurance or HMO acceptance only when confirmed.
4. **Visit us block** with the address, a landmark line (Tola-Adeniyi Bus Stop), parking `[CONFIRM]`, and Directions. Keep the click-to-load map.
5. **Real photographs** of the building, reception, theatre and wards (original guide section 4.8). If they are still missing, list exactly which images are needed in `CONFIRM.md`.

### 10.2 Frequently asked questions (add to Home, below Contact details, and reuse the same data on Services)

Use the site's existing disclosure/accordion style. Each answer is two sentences or fewer. Mark every answer `[CONFIRM]` until approved.

1. How do I book an appointment? (Call, WhatsApp or the form on this page. We will call you back to arrange a time.)
2. Is the hospital open at night? (Emergency services are open 24 hours. Clinics and appointments follow the hours listed on this page.)
3. Do I need a referral to see a neurosurgeon? `[CONFIRM]`
4. What should I bring to my first visit?
5. Do you accept health insurance or HMOs? `[CONFIRM]`
6. Where are you, and how do I find you? (Address, landmark, Directions link.)
7. Is Shalom a faith-based hospital? Do I have to take part in spiritual care? (We are a Christian hospital and offer spiritual support to patients who want it. Your care does not depend on it.) `[CONFIRM D14]`
8. Is the outreach free, and is the hospital free? (SEHCO outreach services are free. Hospital services are charged according to the hospital's fee schedule.) `[CONFIRM]`

Add `FAQPage` structured data only if the answers are on the page and approved.

### 10.3 For referring doctors (new short section on Services)

A short, plain block for other clinicians who refer patients: how to refer (phone and email), what information to send, and what they will hear back. Heading: "For referring doctors". Content `[CONFIRM]` by the clinical lead. This matters for neurosurgery, where most patients arrive by referral.

### 10.4 Health education (medium value, supports the mission)

The mission includes community education. Add a simple `/learn` area **only when the clinical lead supplies reviewed articles**. Starter topics (to be written and signed off by a clinician, not generated): recognising signs of stroke, head injury first aid, back and neck pain: when to see a specialist, caring for a child after surgery, antenatal care basics. Each article: title, reviewed-by line with the clinician's name and review date, short and plain language, an "In an emergency" call box. Without clinical review, do not publish health advice.

### 10.5 Team and outreach (medium value)

- **Our team** page or section, only with the consent of each person: photo, name, role, qualifications. Do not use placeholders that look like real people.
- **Outreach gallery** (SEHCO): up to six photos with short captions, only with consent from the people shown. Never show identifiable patients without written consent.
- **Testimonials:** do not add unless the hospital collects written consent. If used, no medical claims and no outcome promises.

### 10.6 Convenience (lower value, nice to have)

- **Print stylesheet** for the Founder and Services pages (A4, hides navigation) so referral partners can print them. Optionally a "Download profile (PDF)" link to a static PDF supplied by the hospital.
- **Offline fallback** (small service worker) that caches a "Contact us" page, as in the original guide.
- **Language:** English only for now. If a Yoruba greeting is added, it needs approval from a native speaker.

---

## 11. Components and data

### 11.1 New components (reuse existing primitives wherever possible)

| Component | Purpose |
|---|---|
| `FounderPreview` | Home page section (section 6) |
| `ProfileHero` | Top of the Founder page |
| `Timeline` and `TimelineItem` (date label, title, body) | Career; real `<ol>` with a decorative line |
| `CountryList` | The three-country training block |
| `InnovationFeature` | Two device photos plus text and caption |
| `CredentialList` | Qualifications list with optional `confirm` flag |
| `PillarGrid` | The six pillars (text blocks) |
| `ServiceGroup` and `ServiceRow` | Services page |
| `FaqList` | Accordion built on `<details>` / `<summary>` or an accessible disclosure |
| `OnThisPage` | In-page anchor list for long pages |
| `RouteAnnouncer` | Focus and live-region handling on route change |

### 11.2 Data shapes (`src/content/`)

```ts
export type Availability = "on-site" | "visiting" | "referral" | "confirm";

export type Service = {
  id: string;
  name: string;
  group: "brain-spine-nerves" | "surgery" | "women-children" | "medicine-diagnostics" | "emergency";
  description: string;
  availability: Availability;     // render nothing for "confirm"
  published: boolean;
  home: "large" | "standard" | "grouped" | "hidden";
};

export type TimelineEntry = {
  id: string;
  dateLabel: string;               // "1979", "September 2000" or a descriptive label if the year is unknown
  title: string;
  body: string;
  confirm?: boolean;
};

export type Founder = {
  name: string;                    // "Prof. Timothy Olugbenga Odebode"
  titles: string[];
  credentialsShort: string;        // "MB, ChB, FMCS, FWACS, FICS, FACS"
  credentialsFull: { label: string; confirm?: boolean }[];
  portrait: { src: string; alt: string; width: number; height: number };
  summary: string;
  atAGlance: { text: string; confirm?: boolean }[];
  timeline: TimelineEntry[];
  training: { country: string; items: string[] }[];
  innovation: { title: string; body: string; photos: { src: string; alt: string }[]; caption: string };
  research: { interests: string[]; note: string; publicationsUrl?: string };
};

export type SiteConfig = {
  name: string;                    // decision D1
  url: string;                     // decision D3
  tagline: string;                 // "Excellence in Care. Compassion in Service. Faith in God."
  registrations: { label: string; value?: string }[];
};
```

### 11.3 Extracting the images from the profile file

The profile's three images are embedded in the markdown as base64 references at the bottom of the file. `[image1]` is the portrait, and `[image2]` and `[image3]` are the two photos of the traction device. Extract with:

```python
import re, base64
t = open("MY_UPDATED_PROFILE_docx.md", encoding="utf-8").read()
for n, b in re.findall(r'^\[image(\d+)\]: <data:image/png;base64,([^>]+)>', t, flags=re.M):
    open(f"image{n}.png", "wb").write(base64.b64decode(b))
```

All three are small (about 218×238 and 264×184 px). Treat them as placeholders and request the originals. Export final images as AVIF/WebP with JPEG fallback, with `width`, `height` and meaningful `alt` text.

---

## 12. SEO, prerendering and structured data

### 12.1 Per-page metadata

| Route | Title | Meta description (≤ 155 characters) |
|---|---|---|
| `/` | Shalom Specialist Hospital and Neurosurgical Center \| Ibadan | Specialist hospital in Ibadan for brain and spine surgery, general and paediatric surgery, orthopaedics, women's health and 24-hour emergency care. |
| `/about` | About the hospital \| Shalom Specialist Hospital, Ibadan | Our story, vision, mission and philosophy of care. A specialist hospital in Ibadan and part of Shalom Evangelical Healthcare Outreach. |
| `/founder` | Prof. Timothy Olugbenga Odebode \| Founder and Medical Director | Professor of Neurosurgery and Consultant Neurosurgeon. His career, training, inventions and why he founded Shalom Specialist Hospital in Ibadan. |
| `/services` | Services \| Shalom Specialist Hospital, Ibadan | Neurosurgery, neurology, surgery, orthopaedics, obstetrics and gynaecology, paediatrics, laboratory services and 24-hour emergency care. |

Every page: absolute `canonical`, `og:title`, `og:description`, `og:url`, `og:image` (1200×630, on the real domain), `og:locale` `en_NG`, `twitter:card` `summary_large_image`. The Founder page's share image should be the portrait on a plain tonal background with the name, not a stock image.

### 12.2 Prerender

Prerender all routes at build time so crawlers, WhatsApp and Facebook previews receive real HTML. Options: `vite-react-ssg` (keeps the Vite setup) or a migration to a framework with static export. Pick the least invasive option, and record it in `DECISIONS.md`. After deploy, check each route with "view source" and confirm the headings and copy appear in the HTML.

### 12.3 JSON-LD

Home (replace and extend the existing Hospital block; use real values from `site`):

```json
{
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": "https://[DOMAIN]/#hospital",
  "name": "[site.name]",
  "url": "https://[DOMAIN]/",
  "foundingDate": "2024-01",
  "founder": { "@id": "https://[DOMAIN]/founder#person" },
  "parentOrganization": { "@type": "NGO", "name": "Shalom Evangelical Healthcare Outreach" },
  "telephone": ["+2348033858033", "+2348034891880"],
  "email": "shalomspecialisthospital@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "No 71, Tola-Adeniyi Bus Stop, Oke-Agbara, Bodija-Ashi Road",
    "addressLocality": "Ibadan",
    "addressRegion": "Oyo State",
    "addressCountry": "NG"
  }
}
```

Founder page:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://[DOMAIN]/founder#person",
  "name": "Timothy Olugbenga Odebode",
  "honorificPrefix": "Prof.",
  "jobTitle": "Founder and Medical Director",
  "worksFor": { "@id": "https://[DOMAIN]/#hospital" },
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "Obafemi Awolowo University" },
  "url": "https://[DOMAIN]/founder"
}
```

Keep the earlier rule: model the 24-hour claim as an emergency service only, unless the hospital confirms the whole hospital is open 24/7. Add `FAQPage` only for approved answers.

Also add `sitemap.xml` with all four routes, `robots.txt` pointing to it, and make the 404 page return a real 404 status where the host allows it.

---

## 13. Accessibility, performance and copy rules for the new content

### 13.1 Accessibility

- Founder and About pages are long. Use a clear heading outline: one `h1` per page, `h2` per section, `h3` per timeline entry or service. Add the "On this page" list at the top.
- The timeline is an `<ol>`. The vertical line and markers are decorative (`aria-hidden`). Date labels are inside each list item as text, not only visual.
- Photos have meaningful `alt`. The portrait's `alt` is the person's name and title, not "photo".
- Accordions (FAQ) use real buttons or `<details>`; keyboard operable; `aria-expanded` correct.
- On route change, move focus to the page `h1` and update the page title (section 5.1).
- Keep body text at 18 px, line length ≤ 62 characters, and do not set long text in uppercase.

### 13.2 Performance

- The Founder page's images are the heaviest item. Lazy-load everything below the first screen, give explicit `width` and `height`, and keep each image under 120 KB at mobile width.
- Code-split routes (`React.lazy`) so the Home page does not carry the Founder page's code.
- Keep the whole route JS within the existing budget (original guide section 12). Do not add a carousel, animation library or video for the Founder page.

### 13.3 Turning the Founder's text into website copy

The profile is written as a formal biography. For the website:

- Cut sentences that praise ("distinguished", "extraordinary", "notable"). Let facts do the work.
- Prefer verbs and dates: "Became Professor of Neurosurgery in 2009" rather than "His academic career culminated in…".
- One idea per paragraph, three to four sentences at most. Reading level about grade 8 to 9.
- Use "Prof. Odebode" after the first full mention.
- Keep official names verbatim: device name, fellowship names, institutions.
- British spelling for new copy; do not "correct" verbatim quotes or the hospital's proper nouns.
- No exclamation marks, no emojis, no superlatives ("best", "leading", "number one") in statements of fact.
- Do not add any fact that is not in the profile, the brochure, or the original guide.

---

## 14. Suggested build order

1. **Fix the live metadata** (section 1.1): canonical, `og:url`, `og:image`, `twitter:image`, real domain constant. Deploy.
2. **Set up routing and prerender**: four routes, `RouteAnnouncer`, 404, `vercel.json`, per-page metadata, sitemap. Make the spine accept section props.
3. **Content layer**: add `site.ts`, `services.ts`, `founder.ts`, `faq.ts`, `confirm.md` tooling, using the data shapes in 11.2.
4. **Update Home**: services bento (9.2), new Founder preview (section 6), updated pillars wording, FAQ block, footer registrations.
5. **Build the Founder page** (section 7), then the **About page** (section 8) and **Services page** (section 9.3).
6. **Trust additions** (10.1) and the referring-doctors block (10.3).
7. **Structured data** (12.3), accessibility and performance pass.
8. **Optional extras** (10.4 to 10.6), only when the hospital supplies the content.
9. Fill in `CONFIRM.md` and `DECISIONS.md` and hand them to the hospital.

---

## 15. QA checklist for this release

**Content**
- [ ] None of the content listed in section 3.3 appears anywhere on the site
- [ ] Every `[CONFIRM]` item is in `CONFIRM.md` and none renders as visible `[CONFIRM]` text on the page
- [ ] No family details, no invented dates, no invented patent number, no unnamed second invention
- [ ] The vision and mission match section 8 word for word
- [ ] Thirteen services appear, each with description, no availability text until confirmed
- [ ] The hospital name is consistent in the title, header, footer, schema and copy (D1)

**Design**
- [ ] New pages use the existing tokens and components. No new colors, fonts or radii
- [ ] The Home services bento still has deliberately uneven tile sizes
- [ ] The spine shows six vertebrae on every page and the active state follows scroll
- [ ] The Founder portrait is not stretched or upscaled; the device photos are shown at or below native size

**Technical**
- [ ] Each route loads on a hard refresh and from a shared link
- [ ] "View source" on each route shows real content and the right canonical and Open Graph tags
- [ ] WhatsApp and Facebook link previews show the right title, description and image
- [ ] Lighthouse (mobile, throttled): Performance ≥ 90, Accessibility ≥ 98, SEO ≥ 95 on all four routes
- [ ] Keyboard and screen reader pass: skip link, route focus, accordions, timeline, spine
- [ ] Form pre-selects the service from `?service=` and still works without it

---

## 16. Questions for the Medical Director (send as one short list)

1. What is the exact registered name: "Neurosurgical **Clinic**" or "Neurosurgical **Center**"? (D1)
2. Which of the 13 services are available on site, which come through visiting specialists and which are by referral? (D2)
3. Which domain should the site use, and who controls it? (D3)
4. Please send a high-resolution professional portrait, and original photos of the traction device. (D5)
5. Please confirm the exact titles of the MD (NPMCN), FNaMeD and the Japan certificate, and the years of the specialist training and the Jericho General Hospital post. (D9)
6. What is the patent number and registry for the traction device? What was the second invention that won in 2010? (D7, D8)
7. Is there a public list of publications (Google Scholar, ORCID or PubMed)? (D10)
8. Are you happy to leave out the family and personal life section? (D6)
9. Please send the CAC, state health ministry and MDCN registration numbers, and clinic opening hours. (D12)
10. Which phone number is the emergency line, and is a number on WhatsApp?
11. Does the hospital have named consultants who agree to be listed, and photos of the building, theatre and wards?
12. Can someone with regulatory knowledge review the Founder and Services pages before launch? (D11)
