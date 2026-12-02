# Audit Fix Changelog — Alvision Media

Branch: `fix/audit-2026-12` · Date: 2026-12-02
Pre-change backup: `C:\Users\admin\Downloads\Alvision-Media-backup-2026-12-02`

## Commits

### `7c386ee` — Security (C1–C6)
- **C1/C2** Real server-side auth: HMAC-SHA256 signed session tokens (`src/lib/session.ts`), httpOnly `alvision_session` cookie, 24h expiry. All API routes session-locked — PII routes (`/api/leads`, `/api/careers`, `/api/stats`) for ALL methods; writes on `/api/blogs` + `/api/portfolio` require a session; public GETs on blogs/portfolio stay open for the public blog page.
- **C3** Passwords: bcrypt hashes (cost 10) in seed data; one-time migration hashes legacy plain-text entries on first load. New dependency: `bcryptjs`.
- **C4** Removed "Quick Login Simulator" buttons from `/admin/login` and the "Simulate Console Role" dropdown from the admin layout.
- **C5** Upgraded Next.js 16.2.10 → 16.4.6; `npm audit fix` — 18 vulnerabilities (2 critical) → **0**.
- **C6** `/database.json` excluded from git (PII); documented JSON-file DB limitation (see handover).
- Added `.env.example` documenting required `AUTH_SECRET`.
- Proxy (`src/proxy.ts`) now verifies signature + expiry; forged cookies redirect to login. Verified: forged/garbage/no cookie → 302 to `/admin/login`; real session → 200.

### `c434473` — SEO (H1, H2, H3, H5, H6)
- **H1** Unique title + description per page via per-route server layouts.
- **H2** `metadataBase` (https://www.alvisionmedia.com), canonical per page, Open Graph + Twitter cards, Organization + WebSite JSON-LD.
- **H3** `sitemap.ts` on www with all 11 static routes + blog slugs; robots.txt Sitemap URL → www.
- **H5** Mobile hero H1 no longer clipped under fixed navbar (`pt-24`).
- **H6** `generateMetadata` on blog posts (title, description, OG article, Twitter, canonical); featured images get real alt text.

### `ce84bfa` — Performance, headers, a11y polish (M1–M8, L1, L2)
- **M1/L1** Image pipeline: all PNG banners/photos → WebP (max 1600w, q82); logo recompressed 1.13 MB → 19 KB; icons regenerated (64px + 180px); duplicate `favicon.png`/`icon.png` deleted; 5 unreferenced images deleted. **Total: 16.7 MB → 1.7 MB (−90%)**. All 43 references updated across 9 files. Script kept at `scripts/optimize-images.mjs`.
- **M6/M8** `next.config.ts`: CSP, Permissions-Policy, HSTS, X-Content-Type-Options, Referrer-Policy; 7-day cache + SWR on `/images/*`.
- **M2** Branded 404 (`src/app/not-found.tsx`).
- **M3** Home form: real `<label htmlFor>` on all fields, `autoComplete`, honeypot field.
- **M4** All ESLint errors/warnings resolved (0 problems): unescaped entities, setState-in-effect, used-before-declared, unused imports/vars.
- **M5** Deleted `alvision-services-effect.html` (root + public copies).
- **M7** Honeypot bot protection on home form; honest "Almost done!" copy on both forms (WhatsApp pre-fill explained, no false "delivered" claim).

### `a359252` — UI fixes (user-reported)
- **Mobile menu transparency**: drawer was `fixed` *inside* the `<header>` whose `backdrop-blur` made it the containing block, collapsing the drawer to the header's box (transparent-looking menu overlapping page). Drawer now renders outside the header — opaque fullscreen panel.
- **Dull terms/privacy panels**: `.glass-panel` (dark navy bg, unlayered CSS) beat Tailwind's `bg-white`, rendering light cards dark with dark text. Moved to `@layer components` so utilities win. Terms page body contrast now 7.58:1 (AAA); hero subtext lightened.
- **Contact form**: cleaner inputs (1px slate borders, 8px radius, white bg, soft focus ring) replacing bulky light-blue `border-2` style.
- **Footer**: removed "S Sanath is a sole proprietorship" / "Entity: S Sanath (Sole Proprietorship)" from the footer; GSTIN kept once. Legal entity definition remains in Terms/Privacy where it belongs.

## Post-deploy addition

- **Horizontal Gallery restored** (user request): the pinned horizontal-scroll project showcase ("VIEW, before you read.") had been replaced by the ClientGoals section in commit `bf5eebc`. Restored on the home page between CoveringPanels and ClientGoals — both now render. Images updated to optimized WebP. Verified: GSAP pin engages, track scrubs 0 → −1959px, all 6 cards load.

## Lighthouse after-scores (local production build)

| Page | Accessibility | Best Practices | SEO |
|---|---|---|---|
| / (before → after) | 90 → **95** | 100 → **100** | 83 → **100** |
| /contact | **95** | **100** | **100** |
| /terms | **96** | **100** | **100** |
| /blog | **95** | **100** | **100** |

`npm audit`: **0 vulnerabilities**. `npm run lint`: **0 problems**. `npm run build`: clean.

## 2026-12-02 — later changes (deployed)

### `47d4e75` — Client Goals card photos
- Added real photos to all 6 "02 Strategic Roadmap" (ClientGoals) cards: brand awareness (megaphone), hospital CRM (healthcare worker on phone), doctor video (camera), Google visibility (Maps on phone), lead generation (analytics laptop), maternity care (ultrasound). Free-license Pexels images, WebP 800×500 q80, 15–31 KB each, in `public/images/goals/`.
- Card redesign: photo header with gradient fade, watermark number over image, icon chip overlapping (`-mt-7`).
- Fixed duplicate `id="our-work"` (gallery section owns it now; anchor div removed from ClientGoals).

### `07db667` — Admin panel removed (owner decision)
- Deleted: all `/admin` pages, `src/lib/session.ts`, `/api/auth`, `/api/leads`, `/api/stats`, `/api/careers`, `bcryptjs` dependency.
- Kept: `/api/blogs` + `/api/portfolio` as public read-only GETs (blog/portfolio pages depend on them); proxy rate limiting + security headers.
- `src/lib/db.ts` slimmed to a read-only content layer (blogs/channels/portfolio).
- **No environment variables required anymore** (`AUTH_SECRET` obsolete). Content edits go through `database.json`.
- Verified live: `/admin/login` → 404; blog, blog posts, portfolio, sitemap all 200.

### `cfc61eb` — Home page content tweaks (owner request)
- HQ Address card image replaced: generic studio banner (`about_story_banner.webp`) → behind-the-scenes production shoot photo (`hq_studio_banner.webp`, Pexels, WebP 45 KB).
- Removed the "OUR CLIENTS / Clients & Partners" badge section entirely (no `#clients` links existed).

### `4625436` — Text brand lockup
- Replaced the image-based navbar/footer logo with a pure text lockup: "ALVISION MEDIA" (white + sky-400) and the tagline **"Digital Brilliance Delivered"** in white underneath — the tagline was missing from the rendered logo. The old inverted-PNG approach turned the logo's text into a white blob; no raster logo image is used in the chrome anymore (404 page updated too).
- Follow-up (`a5ef431`): added the blue "A" emblem back beside the text — cropped from the master logo into a standalone transparent `alvision-mark.png` (14 KB), so the icon, wordmark, and tagline all render cleanly on dark backgrounds.

### `38bfda8` — Content-mismatched images fixed
Full visual audit of every image on the site against its content. Replaced:
- **About banner** (was an architecture "Museum Concept" chalkboard) → creative team brainstorming photo (Pexels, `about_story_banner_v2.webp`, 71 KB).
- **Contact banner** (was an architecture desk with blueprints) → marketing agency office with SEO/SWOT strategy boards (`contact_office_banner_v2.webp`, 62 KB).
- **WhatsApp Marketing service** (phone said "Shopify Chat") → hand holding phone with a chat conversation (`service_whatsapp_v2.webp`, 26 KB).
- **Home gallery "Preetham Infra Campaign"** (was a cinema camera rig) → steel construction/infrastructure photo (`case_infra.webp`, 155 KB).
- **Home gallery "Slam Book Tamil"** (was a snack flat-lay) → podcast/interview studio setup (`case_interview_studio.webp`, 17 KB).
- **Home gallery "D2C Skincare Launch"** (was a Porsche car-magazine website) → actual skincare e-commerce site image (`case_skincare_web.webp`).
- **DB portfolio**: Preetham Infra (construction client) had a *skincare* image → construction photo; Jyothi Dental had a luxury-watch checkout phone → dental clinic photo (X-ray review) (`case_dental.webp`).
- Replaced files were **renamed with a `_v2` suffix** so the 7-day browser/CDN image cache can't serve the old pictures to returning visitors.
- Verified good and left as-is: careers, design, influencer, web-dev, Google Ads dashboard, all 6 goal cards, channel logos.
- **Incident note**: during this commit `database.json` was accidentally re-added to the repo (its `.gitignore` entry had been lost in the earlier history rebuild). Caught immediately; file removed from tracking, re-ignored, and the commit amended + force-pushed (`f262ecc` → `38bfda8`), so the file is not in the current repo history tip. The briefly-visible commit contained local test/sample data (users with bcrypt hashes, sample leads). If any of that data was real, rotate credentials as a precaution.

### `0322f36` — SEO backlink foundations
- **Organization schema `sameAs` filled** (was empty): Instagram (`@alvisionmedia`) and Facebook profile URLs now link the brand entity to its profiles in Google's knowledge graph — the on-site half of backlink equity.
- **Added `ContactPoint`** schema (phone, email, sales, areaServed IN).
- **robots.txt cleaned**: removed stale `Disallow: /admin/` (admin panel was removed in `07db667`).
- Remaining backlink work is **off-page** (directories, profiles, client links, outreach) — see the action plan delivered with this change.

### `3570b77` — Local SEO: Madanapalle search targeting
Goal: appear in Google searches like "digital marketing agency in Madanapalle", "video editors in Madanapalle", "event promotion Madanapalle".
- **Homepage title/description** now leads with "Digital Marketing Agency in Madanapalle" (fixed in `(public)/layout.tsx`, which was overriding the root metadata).
- **Hero subtitle** rewritten with local keywords: video editing, content production, camera & event promotion, influencer campaigns, web development.
- **Hero badge** shows "Alvision Media · Madanapalle".
- **Footer brand paragraph** (every page) now includes the full local keyword sentence.
- **Services page** title/description localized ("Digital Marketing Services in Madanapalle — Video Editing, Events & Ads").
- **Schema upgraded**: `Organization` → `ProfessionalService` (LocalBusiness subtype) with GeoCoordinates, areaServed (Madanapalle / Andhra Pradesh / India), and `knowsAbout` (video editing, event promotion, influencer marketing, etc.).
- Off-page to-dos for the owner: Google Business Profile (critical for the local map pack), JustDial/Sulekha listings, client backlinks.

### `66b958c` — Local SEO deepened: Madanapalle-only focus
- **Precise geo-coordinates** (13.555824, 78.501494 — Madanapalle town center, geocoded via OpenStreetMap) in the ProfessionalService schema.
- **Contact page title** → "Contact — Digital Marketing Agency in Madanapalle".
- **About page title** → "About — Digital Marketing Agency in Madanapalle".
- **Homepage About section** gained a visible local paragraph: "Based in Madanapalle, Andhra Pradesh…" (video editing, camera coverage, event promotion, marketing, web development).
