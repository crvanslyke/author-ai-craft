# Connect aiassistedauthor.ai directly to Lovable

## Why this matters
`aiassistedauthor.ai` is currently forwarding visitors to `author-ai-craft.lovable.app`. That forwarding drops deep paths like `/empowered`, so every new page will keep breaking. Connecting the domain directly fixes this permanently.

## Costs
- Requires a paid Lovable plan (Pro or higher) to use custom domains.
- Your existing yearly domain registration fee for `aiassistedauthor.ai` stays the same.
- No separate Lovable charge for connecting the domain.

## Risks and how we mitigate them
- **Brief downtime while DNS propagates.** We do this at a low-traffic time and keep the old redirect until the new setup is verified.
- **Email disruption.** If `aiassistedauthor.ai` handles email, its MX records must stay in place. Your notification emails currently send from `notify.aigoestocollege.com`, so this likely does not apply, but we will verify before changing anything.
- **DNS typos.** We use the exact values Lovable provides and test each step.

## Step-by-step plan

### Step 1: Confirm the current setup
- Identify where `aiassistedauthor.ai` is registered/managed (Squarespace, Namecheap, GoDaddy, Cloudflare, etc.).
- Check whether the domain is currently set to "forward/redirect" or has DNS records.
- Confirm whether any email addresses use `@aiassistedauthor.ai`.

### Step 2: Start the connection in Lovable
- Go to **Project Settings → Project section → Domains**.
- Click **Connect Domain**.
- Enter `aiassistedauthor.ai`.
- Add `www.aiassistedauthor.ai` as a separate domain entry.
- Copy the DNS records Lovable shows (A records and TXT verification record).

### Step 3: Update DNS at the domain provider
- Remove or disable the existing redirect/forward for `aiassistedauthor.ai`.
- Add the DNS records from Lovable:
  - **A record** for `@` (root) pointing to `185.158.133.1`
  - **A record** for `www` pointing to `185.158.133.1`
  - **TXT record** for `_lovable` with the verification value Lovable provides
- If the domain uses Cloudflare proxy, enable proxy mode in Lovable's Advanced setup.
- Keep any existing MX records if email is used on this domain.

### Step 4: Wait for verification
- Lovable will verify the DNS records automatically.
- This can take a few minutes to 72 hours, but usually completes within an hour.

### Step 5: Set the primary domain
- Once both `aiassistedauthor.ai` and `www.aiassistedauthor.ai` show as verified, choose one as the primary domain.
- The non-primary one will redirect to the primary automatically.

### Step 6: Test routing
- Visit `https://aiassistedauthor.ai/` and confirm the homepage loads.
- Visit `https://aiassistedauthor.ai/empowered` and confirm the EPC page loads (not a redirect to `/`).
- Visit `https://aiassistedauthor.ai/course` and confirm it works.
- Test the `www` version as well.

### Step 7: Update hardcoded URLs in the project
- Search the codebase for `author-ai-craft.lovable.app` and replace with `https://aiassistedauthor.ai` where appropriate.
- Likely places: `index.html` (og:image, canonical), email templates, footer/CTA links.
- I will handle this code update once the domain is connected.

### Step 8: Republish
- Publish/update the site so the latest build is live on the custom domain.

## What you need to do vs. what I will do
- **You:** Provide access or make changes at your domain registrar/DNS provider. Lovable cannot do this for you.
- **I:** Update any hardcoded URLs in the code and verify the site after DNS is connected.

## Expected outcome
`aiassistedauthor.ai` becomes the canonical address. Deep links, SEO, social previews, and future pages all work correctly without redirect workarounds.
