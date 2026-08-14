# Enroll page: cohort pricing and session structure

## 1. Live cohort price is flat $1,000

No early-bird discount on the cohort. Every place the cohort shows $900 becomes $1,000:

- Hero cohort card
- Tier comparison row ("Price" → live column reads "$1,000")
- Pricing and Terms section (drop the "on or before December 1" sentence for the cohort)
- Course/Offer structured data (price "1000")

Self-paced pricing is unchanged: $100 deposit, $300 balance before Dec 1 / $400 after. The early-pricing switch now only affects the self-paced tier.

## 2. Remove the step-by-step method section

The method already lives on the home page and `/course`. The Enroll page drops it entirely so the page focuses on the offer, not the curriculum.

## 3. Replace with the cohort session structure

The sessions section becomes the cohort's six sessions, with real titles and no placeholders:

1. Course overview and mindset
2. Content organization
3. Finding your book's theme, angle, and structure
4. Drafting and refining with AI
5. Polishing your chapters
6. Wrap up and next steps

Each session shows only its number and title — no invented descriptions. Intro copy keeps the existing framing: six 90-minute live sessions with Dr. Brad and Dr. Craig, with the real work happening between sessions.

## 4. Make it clear this is the cohort option

The section is labeled explicitly as cohort-only — heading "The Live Cohort: Six Sessions" with a small "Live cohort only" badge above it, so a self-paced visitor doesn't mistake it for what they're buying.

## Technical notes

- Delete `src/components/enroll/MethodSection.tsx` and its import/render in `src/pages/Enroll.tsx`.
- Rewrite the session list and headings in `src/components/enroll/SessionsSection.tsx`; no more `TbdBlock` usage there.
- Update `LIVE_PRICE`, the offers array in `enrollSchema`, and the Pricing/Terms cohort card in `src/pages/Enroll.tsx`, plus the price row in `TierComparison.tsx`.
- No route, sitemap, or metadata changes.
