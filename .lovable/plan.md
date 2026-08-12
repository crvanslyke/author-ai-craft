# Connect aiassistedauthor.ai directly to Lovable

## Problem
`aiassistedauthor.ai` is currently reaching the site through a simple URL redirect/forward rather than being connected as a custom domain. That breaks deep links: `/empowered` gets dropped or mangled on the way to the Lovable URL. Every new page added will have the same issue.

## Goal
Connect `aiassistedauthor.ai` directly to the Lovable project as its primary custom domain, so paths, SEO, and social previews work correctly.

## Plan

1. **Add the domain in Lovable**
   - Project Settings → Project section → Domains
   - Click **Connect Domain**
   - Enter `aiassistedauthor.ai`
   - Also add `www.aiassistedauthor.ai` as a separate entry

2. **Update DNS at the domain registrar**
   - Remove or disable the existing redirect/forward for `aiassistedauthor.ai`
   - Add Lovable's required records:
     - A record @ → `185.158.133.1`
     - A record www → `185.158.133.1`
     - TXT record `_lovable` → value shown in Lovable's setup dialog
   - If the registrar is Squarespace, use its DNS panel; if the domain uses Cloudflare proxy, enable proxy mode in Lovable's Advanced setup

3. **Set the primary domain**
   - Once both `aiassistedauthor.ai` and `www.aiassistedauthor.ai` verify, choose one as primary in Lovable
   - The other will redirect to the primary automatically

4. **Verify routing**
   - Confirm `https://aiassistedauthor.ai/` loads the homepage
   - Confirm `https://aiassistedauthor.ai/empowered` loads the EPC page (not a redirect to `/`)
   - Confirm `https://aiassistedauthor.ai/course` works

5. **Update site references if needed**
   - Check `index.html` and any hardcoded absolute URLs (og:image, canonical links, email templates) to ensure they still resolve
   - If any reference the old `author-ai-craft.lovable.app` URL, update to `https://aiassistedauthor.ai`

6. **Republish if required**
   - Custom domains connect to the published build; publish/update if the latest changes are not live

## What I will do vs. what you need to do

- I can update any hardcoded URLs in the code once the domain is connected.
- You (or whoever controls the domain) will need to add the DNS records and remove the old redirect, because registrar/DNS access is outside Lovable.

## Expected outcome
`aiassistedauthor.ai` becomes the canonical address. Deep links like `/empowered` work directly, SEO authority consolidates on one domain, and future pages will not need redirect workarounds.
