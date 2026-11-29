# AIC-IIMV FIELD: single-page site

A one-page site for **AIC-IIMV FIELD**, a new incubator set up by IIM Visakhapatnam and funded by NITI Aayog, focused on high-growth startups. Built as a job-application assignment.

- **Live:** https://bhavana1111.github.io/aic-iimv-field/
- **Repo:** https://github.com/bhavana1111/aic-iimv-field

> Concept site. Every fact comes from `source/JD.pdf` (the AIC-IIMV FIELD job description, 29 Oct 2026) or https://iimvfield.com/. Each fact is logged with its source in [`research/facts.md`](research/facts.md) and tagged with a `facts.md` row number in [`src/content/site.ts`](src/content/site.ts).

## Local setup

```bash
npm install
npm run dev        # http://localhost:5173/aic-iimv-field/
npm run build      # type-check + production build to dist/
npm run preview    # serve dist/ on http://localhost:4173/aic-iimv-field/
node scripts/qa.mjs [url]   # Playwright QA (needs: npx playwright install chromium)
```

## Design decisions

- **Palette from the parent brand, made accessible.** Taken from the IIMV FIELD theme palette on iimvfield.com (`#231a1c` warm near-black, `#da3d01` red-orange, `#f39110` orange). The accent is darkened to `#b83200` so body-size text and white-on-accent buttons pass WCAG AA (≈5.6:1 and 6.0:1). Brand orange appears only on the dark background (≈7.3:1). Backgrounds are warm off-white `#faf8f4`.
- **Typography.** Fraunces (variable serif) for headings and Inter for body text, self-hosted through `@fontsource` with `font-display: swap`. Fluid `clamp()` type scale: the hero h1 goes from 2.5rem to 4.5rem with an 18ch measure, and body copy is capped at about 65ch.
- **Institutional, editorial layout.** Numbered eyebrows (`01 / About`), thin rules, an 8px spacing scale and a 1200px container. Each section uses a different form so the page isn't a stack of card grids: a key-facts strip and numbered principles, a card grid with a 6-step journey, a two-column split with sector chips, a relationship diagram, and contact blocks.
- **Original visuals only.** A text wordmark, an SVG favicon monogram, an abstract "rising bars + growth arc" SVG and a faint grid pattern in the hero. No logos or photos copied from iimvfield.com. There is exactly one subtle gradient, a radial glow in the hero.
- **Strict attribution.** IIMV FIELD figures and services appear only in the dark Ecosystem section, in a box labelled "IIMV FIELD" with the note "Figures for IIMV FIELD, the parent hub, not for AIC-IIMV FIELD". AIC's offer is described as what it "is building" or "has set out to deliver", because the JD presents it as plans.
- **Content separated from components.** All copy lives in `src/content/site.ts` with a source comment on every fact. Components contain no hard-coded copy. Missing info is a typed `{ placeholder }` value rendered by a single `<Placeholder>` component (dashed accent border).
- **Motion.** A 400ms fade-up on reveal (IntersectionObserver), 2–4px hover lifts on cards, buttons and chips, and smooth anchor scrolling. All of it is disabled under `prefers-reduced-motion`. The hero is not animated, which protects LCP.
- **SPA behaviour.** One page with anchor navigation, a sticky header, `scroll-margin-top` offsets and IntersectionObserver scroll-spy (`aria-current`). The mobile menu has `aria-expanded`, closes on link click or Esc, and locks body scroll. No router. GitHub Pages serves `404.html` (a copy of `index.html`) as the fallback.

## Information included

| Content | Where | Source |
|---|---|---|
| New incubator set up by IIM Visakhapatnam, funded by NITI Aayog | Hero, About, Footer, JSON-LD | JD p1; AIC career posts on iimvfield.com |
| High-growth focus; helps ventures reach markets, funds and collaborations faster | Hero, About | JD p1 |
| IIMV's second incubator; a new Section 8 company | About key facts, Ecosystem | JD p1 |
| Track 1: pan-India Startup Fast Track for selected MVP+ startups | Offer, Who | JD p1 |
| Track 2: student and regional ventures from Visakhapatnam and Andhra Pradesh using campus seats and the AI lab | Offer, Who | JD p1 |
| Applied AI lab; ecosystem activation (events, demo days, trainings, mentoring) | Offer | JD p1–2 |
| Connections to pilots, funding, government schemes and markets | Offer | JD p2 |
| Program journey: application → screening → onboarding → mentoring → reviews → graduation | Offer | JD p2 |
| Sector-agnostic with planned depth in MedTech, FinTech, Logistics-Tech, export-oriented, DeepTech and hardware | Who | JD p1 |
| What startups, investors, corporates and partners each get | Ecosystem | JD p1 |
| "How we operate" principles (headings only) | About | JD p2 |
| Location: IIMV Permanent Campus, Gambheeram, Visakhapatnam | Contact, JSON-LD | JD p1 |
| hr@iimvfield.com and a link to open roles | Contact | JD p3; iimvfield.com/career-at-iimv-field/ |
| *IIMV FIELD (labelled):* operating since 2018; 210+ startups, 55+ cities, 20+ states, 40+ sectors | Ecosystem only | iimvfield.com/about-iimv-field/; JD p1 |
| *IIMV FIELD (labelled):* incubation services, paraphrased | Ecosystem only | iimvfield.com/services-offered/ |
| *IIMV FIELD (labelled):* address, phones and email under "Reach us via IIMV FIELD" | Contact | iimvfield.com/contact-us/ |
| *IIMV FIELD (labelled):* social links, copied exactly from the site footer | Footer | iimvfield.com footer |
| IIM Visakhapatnam started operations in 2015 | Ecosystem diagram | iimvfield.com/about-iimv-field/ |

## Information excluded

- **Testimonials and founder names** from iimvfield.com: these are IIMV FIELD's success stories, not AIC's.
- **IIMV FIELD's programs, timeline and recognitions** (TIDE 2.0, NIDHI Accelerator, SISFS, Women Startup Program, CSR funders, MeitY/DST): IIMV FIELD's achievements. Showing them could read as AIC's track record.
- **iimvfield.com homepage counters** (200+ startups, 135+ women entrepreneurs, 50+ cities, 100+ network institutions): older than the JD figures (Oct 2026) and in conflict with them.
- **IIMV FIELD's regional sector focus** (Logistics, Marine, Health & Wellness, Tourism): AIC's sectors come from the JD instead.
- **Job specifics** (pay, contract, eligibility, deadlines): about hiring, not about the incubator. Deadlines would also go stale.
- **The CEO's name and the team:** not named in the sources.
- **Logos, photos, the WhatsApp widget, the Instagram feed:** no reuse permission.
- **Google Forms links:** these are job applications, not a startup application, so there's no "Apply Now" button.
- **An expansion of "AIC":** neither source spells it out.

## Placeholders

| Placeholder | Section |
|---|---|
| `[Program Timelines to be Confirmed]` | What We Offer (under the program journey) |
| `[Startup Eligibility Criteria to be Confirmed]` | Who We Support |
| `[Startup Application Link to be Confirmed]` | Contact |
| `[AIC-IIMV FIELD Contact to be Confirmed]` | Contact |
| `[AIC-IIMV FIELD Website to be Confirmed]` | Footer |
| `[AIC-IIMV FIELD Social Channels to be Confirmed]` | Footer |

## QA

All checks run with `scripts/qa.mjs` (Playwright, Chromium), first against `npm run preview` and then against production:

- **Viewports 375, 768, 1280 and 1440px:** full-page screenshots reviewed (`qa/screenshots/`, git-ignored). `scrollWidth <= innerWidth` passes at every width.
- **Navigation:** every nav link (desktop, and mobile through the hamburger) and both hero CTAs scroll their target section into view. Scroll-spy sets `aria-current` correctly.
- **Mobile menu:** opens with `aria-expanded="true"` and locks body scroll; closes on link click and on Esc.
- **Console:** zero errors, page errors or failed requests at every width.
- **Links:** every `#anchor` resolves to an existing id. Every external link has `target="_blank" rel="noopener noreferrer"`. `curl` returns 200 for all external URLs except Facebook, which returns 400 to non-browser clients. That URL is copied exactly from the iimvfield.com footer.
- **Structure:** exactly one `h1`, landmarks (`header`, `nav`, `main`, `section[aria-labelledby]`, `footer`), a skip link and visible focus styles.
- **Lighthouse 12.2, production:** Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100. Desktop: 100 / 100 / 100 / 100. (Local preview: mobile 99 / 100 / 100 / 100.)
- **Production:** `curl -I` on the live URL returns 200 without signing in. All 114 Playwright checks pass against the live site.
- **Fact audit:** every string in `site.ts` maps to a row in `research/facts.md`. IIMV FIELD facts appear only with an explicit IIMV FIELD label.

## Structure

```
source/JD.pdf            job description (source)
research/facts.md        fact table, exclusions, placeholders
src/content/site.ts      all copy, with source comments
src/components/          Navbar, Section, Button, Card, Placeholder, Reveal
src/sections/            Hero, About, Offer, Who, Ecosystem, Contact, Footer
src/styles/              tokens.css, global.css, sections.css
scripts/qa.mjs           Playwright QA
.github/workflows/       GitHub Pages deploy
```
