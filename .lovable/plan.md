# Fix custom domain routing for /empowered

## Goal
Make `https://aiassistedauthor.ai/empowered` serve the Empowered Podcasting Conference landing page instead of redirecting to the homepage.

## Current situation
- `https://author-ai-craft.lovable.app/empowered` works correctly and shows EPC content.
- The custom domain `aiassistedauthor.ai` is currently forwarding all traffic to the homepage, stripping any path (e.g., `/empowered`).

## Plan

1. Inspect current domain configuration
   - Check the custom domain status and DNS setup in the project.
   - Confirm whether the domain is connected inside Lovable or only forwarded at the registrar.

2. Remove the registrar-level redirect/forward
   - The domain is likely set to "URL redirect" or "domain forwarding" at the registrar (GoDaddy, Namecheap, etc.).
   - That must be removed so the domain can point directly at Lovable’s servers.

3. Connect the domain directly in Lovable
   - Add `aiassistedauthor.ai` in Project Settings → Domains.
   - Add the required A records (`@` and `www`) and TXT verification record at the registrar.
   - Wait for DNS propagation and SSL provisioning.

4. Verify the fix
   - Confirm `https://aiassistedauthor.ai/empowered` loads the EPC page.
   - Confirm the homepage and `/course` still work on the custom domain.

## What I need from you
- Which registrar or DNS provider manages `aiassistedauthor.ai`? (e.g., GoDaddy, Namecheap, Cloudflare, Squarespace)
- Do you have login access to that account, or should I write step-by-step instructions for you to pass to whoever manages it?
