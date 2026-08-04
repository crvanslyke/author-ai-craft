# Add an In-App Social Preview Page

## Why this matters

The "social preview" is the image, title, and description that Facebook, LinkedIn, X, iMessage, Slack, etc. display when someone shares the site URL. It is not a page visitors browse on the site; it is metadata that external platforms read from the HTML.

Currently in place:
- `public/og-image.jpg` (1200×630) generated as the share image
- `index.html` has Open Graph and Twitter Card meta tags
- Home (`/`) and Course (`/course`) pages override the image/title via `react-helmet-async`

The user does not yet see the value because there is no way to preview the result without pasting a URL into an external platform.

## Proposed work

### 1. Add a `/social-preview` route

Create a new page component that renders mock share cards for the major platforms:
- LinkedIn large share card
- Facebook / generic Open Graph card
- X (Twitter) summary-large-image card

Each mock card uses the live `og:title`, `og:description`, and `og:image` values for the selected route (`/` or `/course`).

### 2. Expose the page via navigation

Add a subtle footer or nav link (e.g., “Preview share card”) so the user can find it. Keep it unobtrusive for public visitors.

### 3. Optionally regenerate the `og-image.jpg`

After the user sees the preview, decide whether the current image matches the brand. If not, generate a new 1200×630 image and replace `public/og-image.jpg`.

### 4. Document how to refresh cached previews

Add a short note on the `/social-preview` page explaining that platforms cache the image and linking to the official debuggers:
- Facebook Sharing Debugger
- LinkedIn Post Inspector
- X Card Validator

## Out of scope unless requested

- Changing the actual Open Graph copy/title (unless the preview reveals a problem)
- Adding server-side rendering for social crawlers
- Creating separate images for every route

## Verification

- `/social-preview` loads and shows the same title/description/image that the meta tags declare
- The mock cards visually resemble real platform share cards
- Build passes and no new SEO findings are introduced
