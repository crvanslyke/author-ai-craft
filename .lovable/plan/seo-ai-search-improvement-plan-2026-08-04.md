# SEO & AI Search Improvement Plan

## Current state

- `index.html` still contains the Lovable template defaults: title is "Lovable App", description is "Lovable Generated Project", and og/twitter tags point to Lovable assets.
- No `public/sitemap.xml` exists, so crawlers must discover pages by link-following alone.
- `robots.txt` allows all crawlers but does not advertise a sitemap.
- No Google Search Console connection is linked, so there is no project-level indexing or crawl-error data.
- The app is a static Vite SPA, so per-route metadata is only visible to crawlers that execute JavaScript.
- An SEO scan has been started but was not yet complete when this plan was written.

## Goals

1. Fix the obvious on-page SEO hygiene issues that hurt rankings and social previews.
2. Make every public page discoverable via a sitemap.
3. Improve AI-search visibility with structured data and clearer content semantics.
4. Connect live Search Console data so indexing performance can be monitored.

## Proposed work

### 1. Replace template metadata in `index.html`

Update the static `<head>` with the site's real identity:

- `<title>`: "AI-Assisted Author — Turn Your Content into a Book"
- `<meta name="description">`: a concise, benefit-led description
- Open Graph and Twitter title/description using the same copy
- Remove the Lovable `og:image` placeholder (hosting will inject a project preview)
- Add a canonical `<link rel="canonical" href="https://author-ai-craft.lovable.app/" />`
- Add JSON-LD `Organization` and `WebSite` schemas

### 2. Create a sitemap and wire it into `robots.txt`

- Add `scripts/generate-sitemap.ts` that writes `public/sitemap.xml` before dev and build.
- Include `/` and `/course` with sensible `changefreq` and `priority` values.
- Add `predev` and `prebuild` npm scripts so the sitemap stays in sync.
- Add `Sitemap: https://author-ai-craft.lovable.app/sitemap.xml` to `public/robots.txt`.

### 3. Add per-route metadata with `react-helmet-async`

Because the app is an SPA, install `react-helmet-async` and wrap the router in `HelmetProvider`.

- Home page (`/`): title, description, canonical self-reference, `WebSite` JSON-LD.
- Course page (`/course`): title, description, canonical self-reference, `Course` JSON-LD.
- Remove the static canonical from `index.html` once Helmet owns it.

Note: social crawlers that do not execute JavaScript will still see only the static `index.html` metadata. Accurate per-page social previews would require an SSR upgrade; this plan does not include that unless requested.

### 4. Add structured data for AI search

- `Organization` schema with name, URL, and description.
- `WebSite` schema with `url` and `potentialAction` search (optional).
- `Course` schema on `/course` describing the offering, provider, and key modules.
- Consider an `FAQPage` schema if a short FAQ section is added to the course page.

### 5. Semantic HTML and content cleanup

- Ensure each route has exactly one `<h1>`.
- Confirm heading hierarchy is logical (`h1` → `h2` → `h3`).
- Add descriptive alt text to any images that lack it.

### 6. Connect Google Search Console

- Link a Search Console connection so live indexing, click, impression, and crawl data is available.
- After metadata and sitemap are live, submit the sitemap through Search Console.

### 7. Address SEO scan findings

- Wait for the running SEO scan to finish.
- Fix any additional findings it surfaces (e.g., missing alt text, heading issues, link problems).

## Out of scope unless requested

- Migrating to TanStack Start for true SSR / per-page social previews.
- Keyword research or competitive content strategy.
- Blog or long-form content creation.

## Verification

- Build succeeds and `public/sitemap.xml` is generated.
- `index.html` no longer contains "Lovable App" or "Lovable Generated Project".
- Each route renders the expected `<title>` and canonical in the browser.
- SEO scan returns no failing metadata or sitemap findings.
