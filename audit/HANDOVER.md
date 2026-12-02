# Handover — Post-Audit Deployment & Manual Actions

**STATUS: DEPLOYED.** All fix commits were merged to `main` on GitHub
(2026-12-02) and Vercel auto-deployed them. Verified live: new robots.txt/sitemap
(14 URLs), CSP/HSTS/Permissions-Policy headers, updated footer, terms page,
branded 404, admin login without the old simulator. `database.json` was removed
from the GitHub repo entirely (it contained personal data).

## 1. Before deploying (required)

### a) Set `AUTH_SECRET` in Vercel — REQUIRED
Admin sessions are signed with this secret. Without it the site logs a warning and uses an
**insecure fallback** (anyone could forge admin cookies if they knew it).

1. Generate a secret (any machine): `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
2. Vercel → your project → Settings → Environment Variables → add `AUTH_SECRET` (all environments).
3. Redeploy after adding.

### b) Rotate admin passwords (recommended)
Seed logins exist for 4 roles. Change them before/soon after go-live: sign in, or edit the
seed hashes in `src/lib/db.ts` (bcrypt, cost 10). Do not reuse the seed passwords in production.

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

1. (above) `AUTH_SECRET` set in Vercel
2. Merge `fix/audit-2026-12` → `master` (or I can push the branch — say the word)
3. Vercel redeploys automatically on merge
4. After deploy, verify on the live site:
   - `/admin/login` loads, login works, wrong password rejected
   - Mobile menu opens opaque
   - View-source on home: canonical + OG tags + JSON-LD present
   - `https://www.alvisionmedia.com/sitemap.xml` lists blog posts
5. Submit sitemap in Search Console
6. GA4 measurement ID → I'll add the script

## 5. What was fixed (summary)

All 23 issues from the audit: C1–C6 (critical security), H1–H7 (SEO — except H4/H7 awaiting
your URLs/IDs), M1–M8, L1–L2. Full detail in `audit/CHANGELOG.md`; issue-by-issue table in
`audit/REPORT.md`. After-scores: SEO 83→100, Accessibility 90→95, Best Practices 100.
