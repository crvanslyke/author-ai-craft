# Squarespace fix for the /empowered 404

## What's wrong

I tested the live URL:

- `https://aiassistedauthor.ai/empowered` → redirects to
  `https://author-ai-craft.lovable.app//empowered` (two slashes)
- That double slash doesn't match any page, so you get the 404.

The forwarding rule in Squarespace has a trailing `/` at the end of the destination, and your path gets tacked on after it.

## What to change in Squarespace

1. Log in to Squarespace and open the account that manages `aiassistedauthor.ai`.
2. Go to **Settings → Domains** and click `aiassistedauthor.ai`.
3. Find the **Domain forwarding** (sometimes "Forwarding" or "Redirect") setting.
4. Change the destination from:
   `https://author-ai-craft.lovable.app/`
   to:
   `https://author-ai-craft.lovable.app`
   (delete the trailing slash only)
5. Make sure the forward type is set to forward **with path** (options are usually "forward path" vs "forward to root"). If it's set to root-only, `/empowered` will be dropped entirely.
6. Save, then wait a few minutes and test `https://aiassistedauthor.ai/empowered`.

## Better long-term option

Forwarding always leaves visitors on the `author-ai-craft.lovable.app` address in their browser bar. Instead you can connect `aiassistedauthor.ai` directly in Lovable (Project Settings → Domains), so the real domain serves the site and every path works with no forwarding rule. I can walk you through that whenever you want.

## Verify

After the change, these should all load:
- `aiassistedauthor.ai/`
- `aiassistedauthor.ai/course`
- `aiassistedauthor.ai/empowered`
