# Fix the double-slash 404 from the domain forward

## What's actually happening

I checked the live requests:

- `https://aiassistedauthor.ai/empowered` returns a 302 redirect from **Squarespace** to
  `https://author-ai-craft.lovable.app//empowered` (note the two slashes).
- That double-slash URL loads the app, but the router has no route named `//empowered`, so it shows the 404 page.

Cause: the forwarding rule in Squarespace has a trailing `/` on the destination URL, and the visitor's path (`/empowered`) gets appended to it.

## Fix (two parts)

### 1. App-side safety net (I can do this now)
Add a small redirect inside the app that collapses repeated slashes in the URL path. So `//empowered` becomes `/empowered` automatically and the EPC page loads — even while the Squarespace forward stays as is.

### 2. Registrar fix (you or whoever manages Squarespace)
In Squarespace's domain forwarding settings, change the destination from
`https://author-ai-craft.lovable.app/` to `https://author-ai-craft.lovable.app`
(remove the trailing slash).

Better long term: stop forwarding entirely and connect `aiassistedauthor.ai` directly in Lovable's domain settings, so the real domain serves the site instead of bouncing to the lovable.app URL.

## Technical detail
- Add a `PathNormalizer` component mounted inside `BrowserRouter` in `src/App.tsx`.
- On location change, if `pathname` contains `//`, `navigate(collapsedPath + search + hash, { replace: true })`.
- No other files or routes change.
