# Handover — Post-Audit Deployment & Manual Actions

**STATUS: DEPLOYED.** All fix commits were merged to `main` on GitHub
(2026-12-02) and Vercel auto-deployed them. Verified live: new robots.txt/sitemap
(14 URLs), CSP/HSTS/Permissions-Policy headers, updated footer, terms page,
branded 404, admin login without the old simulator. `database.json` was removed
from the GitHub repo entirely (it contained personal data).

**UPDATE (2026-12-02, later):** The admin panel was removed entirely at the
owner's request — `/admin` pages, auth/session system, and all admin-only API
routes are gone. Public read endpoints (`/api/blogs`, `/api/portfolio`) remain
for the blog and portfolio pages. **`AUTH_SECRET` is no longer needed** — no
env vars are required. Blog/portfolio content is managed by editing
`database.json` (or ask a developer). The HorizontalGallery scroll section and
Client Goals card photos were also (re)added.

### a) ~~Set `AUTH_SECRET` in Vercel~~ — OBSOLETE
The admin panel and session system were removed (see update above). No environment
variables are required anymore.

### b) ~~Rotate admin passwords~~ — OBSOLETE
There are no logins anymore.

## 2. Things needing your real values

| Item | Where | What to do |
|---|---|---|
| Broken YouTube links (H4) | Home + Channels pages point to `youtube.com/c/alvisionfusion` and `/c/alvisiontamil` — both 404 | Give me the real channel URLs (or confirm removal) |
| GA4 (H7) | No analytics installed | Create GA4 property, send me the Measurement ID (`G-…`), I'll wire it in |
| Google Search Console (H7) | Not verified | Verify www.alvisionmedia.com, then submit `https://www.alvisionmedia.com/sitemap.xml` |
| Social profiles | Organization JSON-LD `sameAs` is empty | Send your real Instagram/Facebook/YouTube URLs to enrich rich results |

## 3. Known limitations (documented, not fixable in this stack)

- **Database**: data lives in `database.json` on the server filesystem. On Vercel this is
  **ephemeral** — writes (new leads, blog posts, portfolio edits) are lost on redeploy/restart,
  and on serverless they don't persist across instances at all. Reads work; the seed data
  always renders. Proper fix when you're ready: migrate to a hosted DB (Supabase/Neon/Mongo
  free tiers exist). Leads currently arrive via WhatsApp anyway, so nothing critical is lost.
- **next/image**: intentionally left `unoptimized` — all images are hand-optimized WebP;
  enabling it would add Vercel image-processing costs for no gain.

## 4. Deploy checklist

1. ~~`AUTH_SECRET` set in Vercel~~ — no longer needed (admin removed)
2. ~~Merge branch~~ — done, deployed
3. Vercel redeploys automatically on every push to `main`
4. After deploy, verify on the live site:
   - `/admin/*` returns 404 (panel removed)
   - Blog and portfolio pages still load their content
   - Mobile menu opens opaque
   - View-source on home: canonical + OG tags + JSON-LD present
   - `https://www.alvisionmedia.com/sitemap.xml` lists blog posts
5. Submit sitemap in Search Console
6. GA4 measurement ID → I'll add the script

## 5. What was fixed (summary)

All 23 issues from the audit: C1–C6 (critical security), H1–H7 (SEO — except H4/H7 awaiting
your URLs/IDs), M1–M8, L1–L2. Full detail in `audit/CHANGELOG.md`; issue-by-issue table in
`audit/REPORT.md`. After-scores: SEO 83→100, Accessibility 90→95, Best Practices 100.
