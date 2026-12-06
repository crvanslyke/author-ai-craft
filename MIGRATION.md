# Moving off Lovable: setup checklist

This branch (`migrate-off-lovable`) runs the site on GitHub Pages with your own Supabase project and Resend for email. It starts with empty data.

## What changed
- Email now goes straight to Resend from `send-transactional-email`. Lovable's queue, cron job, and webhook functions were removed.
- Site URLs now point to `https://aiassistedauthor.ai` (pages, sitemap, robots.txt).
- `.github/workflows/deploy-pages.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
- The build no longer needs Bun, and `package-lock.json` is back in sync.

## 1. Resend (email)
1. Sign up at resend.com.
2. Add the domain `aiassistedauthor.ai` and add the DNS records Resend shows you at your domain registrar. Wait until Resend says it's verified.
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

## 3. GitHub
1. **Settings > Secrets and variables > Actions > Variables**: add
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`.
2. **Settings > Pages > Build and deployment > Source**: choose **GitHub Actions**.
3. Merge this branch into `main`. The workflow publishes the site (check the **Actions** tab).
4. **Settings > Pages > Custom domain**: enter `aiassistedauthor.ai` and save.

## 4. DNS for aiassistedauthor.ai
At your registrar, replace the records that point to Lovable with GitHub Pages A records:
`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
Optionally add a `www` CNAME to `crvanslyke.github.io`. Once GitHub shows the domain as verified, turn on **Enforce HTTPS**.

## 5. Test, then cancel Lovable
Submit an email on `/empowered` and confirm the lead shows up in the `leads` table and the notification arrives.
