# Moving off Lovable: setup checklist

This branch (`migrate-off-lovable`) runs the site on Cloudflare Pages with your own Supabase project and Resend for email. It starts with empty data.

## What changed
- Email now goes straight to Resend from `send-transactional-email`. Lovable's queue, cron job, and webhook functions were removed.
- Site URLs now point to `https://aiassistedauthor.ai` (pages, sitemap, robots.txt).
- The build no longer needs Bun, and `package-lock.json` is back in sync.
- `netlify.toml` is included in case you ever move to Netlify. Cloudflare ignores it.

## 1. Resend (email)
1. Sign up at resend.com.
2. Add the domain `aiassistedauthor.ai`. Add the DNS records Resend shows you wherever the domain's DNS lives (Cloudflare, after step 4).
3. Create an API key and keep it for step 2.

## 2. Supabase (database + functions)
1. Create a new project at supabase.com.
2. In **SQL Editor**, run the two files in `supabase/migrations/` in order (oldest first).
3. Install the Supabase CLI, then from this folder run:
   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   supabase secrets set RESEND_API_KEY=re_xxx EMAIL_FROM="AI-Assisted Author <noreply@aiassistedauthor.ai>"
   supabase functions deploy send-transactional-email
   supabase functions deploy handle-email-unsubscribe --no-verify-jwt
   ```
4. From **Project Settings > API**, copy the Project URL, the publishable (anon) key, and the project ref.

## 3. Cloudflare Pages
1. At dash.cloudflare.com, go to **Workers & Pages > Create > Pages > Import an existing Git repository**, connect GitHub, and pick this repo.
2. Settings: production branch `main`, framework preset **Vite** (or None), build command `npm run build`, output directory `dist`.
3. **Environment variables**: `NODE_VERSION` = `22`, plus `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` from step 2.
4. **Save and Deploy**. Other branches get their own preview address, so you can test this branch before merging it into `main`.

## 4. Domain
1. In Cloudflare, **Add a domain**: `aiassistedauthor.ai`, Free plan. Cloudflare copies your existing DNS records; check that any email records (MX, TXT) came across.
2. At your registrar, change the nameservers to the two Cloudflare gives you. This can take a few hours to take effect.
3. In the Pages project, **Custom domains > Set up a domain**: add `aiassistedauthor.ai` (and `www` if you want it).

## 5. Test, then cancel Lovable
Submit an email on `/empowered` and confirm the lead shows up in the `leads` table and the notification arrives.
