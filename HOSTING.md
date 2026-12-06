# Hosting on Cloudflare Pages (backend stays on Lovable Cloud)

This branch (`pages-hosting`) serves the site from Cloudflare Pages at `aiassistedauthor.ai`.
The database and email still run on Lovable Cloud, using the values in `.env`, so the Lovable project can drop to the free plan.

## 1. Cloudflare Pages
1. At dash.cloudflare.com, go to **Workers & Pages > Create > Pages > Import an existing Git repository**, connect GitHub, and pick this repo.
2. Settings: production branch `main`, framework preset **Vite** (or None), build command `npm run build`, output directory `dist`.
3. **Environment variables**: `NODE_VERSION` = `22`. No Supabase variables are needed; the build uses `.env`.
4. **Save and Deploy**. This branch gets its own preview address, so you can check it before merging into `main`.

## 2. Domain
1. In Cloudflare, **Add a domain**: `aiassistedauthor.ai`, Free plan. Cloudflare copies your existing DNS records; check that any email records (MX, TXT) came across.
2. At your registrar, change the nameservers to the two Cloudflare gives you. This can take a few hours to take effect.
3. Merge this branch into `main`.
4. In the Pages project, **Custom domains > Set up a domain**: add `aiassistedauthor.ai` (and `www` if you want it). This replaces the old records pointing to Lovable.
5. In Lovable, disconnect `aiassistedauthor.ai` from the project, then downgrade to Free.

## After downgrading, check
- Submit an email on `/empowered`: the lead should appear in Lovable Cloud and the notification email should arrive.
- Lovable's usage page: Cloud usage stays within the free monthly allowance.

If email stops working on the free plan, the `migrate-off-lovable` branch switches it to Resend.
