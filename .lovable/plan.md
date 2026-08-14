# Add the /enroll Page

## Goal

A new conversion page at `/enroll` that explains both offers and sends visitors to either a $100 Stripe deposit (self-paced) or a Google Form application (live cohort). Linked from the home page and the course page.

No accounts, no database, no seat counters, no countdown timers. The page explains the offer and hands off.

## The two offers

- **Self-paced — $500 list.** $100 deposit paid on this page. Balance in January 2027: $300 if the deposit lands on or before Dec 1, 2026, otherwise $400.
- **Live cohort + self-paced — $1,000 list.** 10 seats, application only, $900 early / $1,000 standard. Six 90-minute live sessions plus the full self-paced course. Starts January 2027.

## Page sections, in order

1. **Hero** — headline, one-line subhead, both CTAs above the fold with equal weight.
2. **The method (Steps 0–7)** — Step 0 mindset, Step 1 preparation and pre-processing, Step 2 thematic analysis. Steps 3–7 render as marked placeholders.
3. **The six live sessions** — Session 1 = Steps 0–2, Session 2 = Steps 3–5, Session 3 = Steps 6–7. Sessions 4–6 as working sessions, framing placeholdered. Notes that real work happens between sessions.
4. **Tier comparison** — two-column table: curriculum, live sessions, group discussion, direct access to Brad and Craig, cohort community, capacity, price.
5. **Who this is for — and who it isn't** — two lists; the archive-size minimum is a placeholder.
6. **Pricing and terms** — deposit mechanics in plain language; refund policy is a placeholder.
7. **Enrollment** — both CTAs repeated with expectation-setting copy for the form hand-off.
8. **FAQ** — the starters from the spec, with the guest-IP question included; session schedule answer is a placeholder.
9. **About Brad and Craig** — brief, linking to the fuller bios on `/course`.

## Placeholders

Everything marked TBD renders as a visibly marked block (muted styling, "Content coming soon" label) so it is obvious in the page and easy to find and replace. Nothing is invented.

## Links and CTAs

- **Deposit CTA** → a placeholder Stripe Payment Link constant you swap in later. Until it's real, the button is disabled with a short "opens soon" note rather than pointing at a dead URL.
- **Application CTA** → `https://forms.gle/st592WPXMoHmvhXi7`, new tab.
- **Home page** — the two existing CTAs to `/course` stay; a primary "Enroll" CTA is added to the hero and the closing CTA section.
- **Course page** — an enroll CTA added at the end of the page content.
- **Nav bar** — "Enroll" added as a third link.

## Editability

Content lives in typed constants at the top of the page file (steps, sessions, tier rows, FAQ, pricing figures, and a `SEATS_OPEN` / `EARLY_PRICING` pair of flags). Flipping the Dec 1 pricing or closing the cohort is a one-line edit, matching the manual-state approach in the spec.

## Technical notes

- New `src/pages/Enroll.tsx`, route registered in `src/App.tsx`, added to `scripts/generate-sitemap.ts`.
- `<Helmet>` block with title, description, canonical, Open Graph tags, and `Course`/`Offer` JSON-LD, following the pattern in `Course.tsx` and `Empowered.tsx`.
- Reuses `NavBar`, `Footer`, and existing design tokens — no new colors or fonts.
- Larger sections (method, sessions, tiers, FAQ) split into small components under `src/components/enroll/` to keep the page file readable.

## Out of scope

No Stripe integration beyond the outbound link, no embedded form, no email automation, no seat tracking.
