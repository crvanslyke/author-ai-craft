# Hosting on GitHub Pages (backend stays on Lovable Cloud)

This branch (`pages-hosting`) serves the site from GitHub Pages at `aiassistedauthor.ai`.
The database and email still run on Lovable Cloud, using the values in `.env`, so the Lovable project can drop to the free plan.

## Steps
1. Merge this branch into `main`.
2. **Settings > Pages > Build and deployment > Source**: choose **GitHub Actions**. The workflow in `.github/workflows/deploy-pages.yml` publishes on every push to `main` (check the **Actions** tab).
3. **Settings > Pages > Custom domain**: enter `aiassistedauthor.ai` and save.
4. At your domain registrar, remove the records pointing to Lovable and add GitHub Pages A records:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   Optionally add a `www` CNAME to `crvanslyke.github.io`.
5. Once GitHub verifies the domain, turn on **Enforce HTTPS**.
6. In Lovable, disconnect `aiassistedauthor.ai` from the project, then downgrade to Free.

## After downgrading, check
- Submit an email on `/empowered`: the lead should appear in Lovable Cloud and the notification email should arrive.
- Lovable's usage page: Cloud usage stays within the free monthly allowance.

If email stops working on the free plan, the `migrate-off-lovable` branch switches it to Resend.
