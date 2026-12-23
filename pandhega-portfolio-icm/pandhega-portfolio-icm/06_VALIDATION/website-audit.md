# Website Audit — Hirganov Digital Ecosystem

Audited repository: `/Users/mymac/Documents/PORTOFOLIO_WEB`  
Live domain configured: `https://hirganov.my.id`  
Date: 2026-12-23

## 1. Current Architecture

- **Framework**: Next.js `15.1.6` (App Router), React `19.0.0`, TypeScript `5.7.2`, Tailwind CSS `v4` (`@tailwindcss/postcss`), `lucide-react`.
- **Folder Structure (Preserved)**:
  - `src/app/` — App Router pages (`page.tsx`, `about/`, `experience/`, `projects/`, `projects/[slug]/`, `capabilities/`, `resume/`, `contact/`, `sitemap.ts`, `robots.ts`, `not-found.tsx`).
  - `src/components/` — Reusable UI (`SiteHeader`, `SiteFooter`, `ProjectCard`, `ProjectsBrowser`, `ProjectStatusBadge`, `SectionHeading`, `Breadcrumbs`, `BlueprintPlaceholder`).
  - `src/data/` — Typed static content modules (`site.ts`, `projects.ts`, `experience.ts`, `capabilities.ts`).
  - `src/lib/types.ts` — Shared TypeScript interfaces.
  - `public/images/projects/tech-sales-crm/` — 4 verified PNG screenshots (`dashboard.png`, `opportunities.png`, `quotations.png`, `companies.png`).
  - `pandhega-portfolio-icm/pandhega-portfolio-icm/` — Existing ICM documentation folders (`00_BRAND` through `07_DEPLOYMENT`).
- **Deployment / Hosting**: No `vercel.json` or subdomain routing yet; `next.config.ts` sets `images: { unoptimized: true }`. Subdomains (`sales.hirganov.my.id`, `ai.hirganov.my.id`) require DNS + host configuration outside this repo.

## 2. Existing Page Inventory

| Route | Role | Status |
| --- | --- | --- |
| `/` | Personal portfolio homepage (hero, pillars, 6 featured projects, experience snapshot, capabilities, CTA) | Working — needs repositioning to Hirganov Consulting Studio |
| `/projects` | Filterable archive of 12 projects (domain + status filters) | Working — add search, featured hierarchy, updated palette |
| `/projects/[slug]` | Static-generated case study template for all 12 slugs | Working — add Constraints & Lessons Learned mapping + Similar Project CTA |
| `/about` | Personal narrative & working principles | Working — preserve |
| `/experience` | Full timeline, education, certifications vs familiarity, languages, recommendation | Working — preserve & reuse data on `/sales` |
| `/capabilities` | 5 capability groups linked to project evidence | Working — preserve |
| `/resume` | Structured web resume + honest PDF pending state | Working — preserve |
| `/contact` | Verified email (`contactme@hirganov.my.id`) & LinkedIn; GitHub pending | Working — add validated project inquiry form (mailto + copy, no fake backend) |

## 3. Content Inventory & Verification Gaps

- **12 documented projects** in `src/data/projects.ts`:
  - `Implemented & Tested` (4): `PRJ-01` Pixel Story Engine, `PRJ-02` Personal Technical Sales CRM (4 screenshots + verified GitHub repo), `PRJ-09` Music Analyzer (Audio DSP), `PRJ-11` Procedural Short-Film Studio.
  - `Implemented` (1): `PRJ-10` JS Senior Mentor Lab.
  - `In Development` (1): `PRJ-07` AI-Assisted Creative Production.
  - `Research / Concept / Exploration` (6): `PRJ-03`, `PRJ-04`, `PRJ-05`, `PRJ-06`, `PRJ-08`, `PRJ-12`.
- **Requires Confirmation (Do Not Fabricate)**:
  - Standalone "Sales Dashboard" project: does not exist as a separate entry; the Executive Sales Dashboard is part of `PRJ-02` (Personal Technical Sales CRM). Homepage will feature 3 verified projects (`PRJ-02`, `PRJ-01`, `PRJ-09`) instead of inventing a separate project.
  - ATS-friendly PDF resume: `pdfAvailable: false` (`public/` has no PDF yet).
  - Public GitHub profile URL: unconfirmed in `CONTACT_CHANNELS` (only `PRJ-02` repo `https://github.com/sideskewrotate-rgb/tech-sales-crm` is verified).
  - Form backend endpoint: none configured; contact form will use validated `mailto:` + copyable summary rather than faking an API submission.

## 4. UX & Positioning Gaps

1. **Single-persona homepage**: `/` mixes personal CV timeline, freelance developer vibe, and industrial sales in one flow instead of positioning Hirganov as a consulting studio.
2. **No audience separation**: Recruiters for Technical Sales vs Software/AI roles have no dedicated entry points (`sales.hirganov.my.id` / `/sales`, `ai.hirganov.my.id` / `/ai`).
3. **Projects archive**: Missing search input, thumbnail previews on cards (e.g., `PRJ-02` has 4 PNGs not shown on cards), and visual hierarchy separating featured case studies from supporting work.
4. **Palette & Typography**: Uses `#0b0d10` / `#e68a2e` without `Space Grotesk` / `IBM Plex Mono` font loading; needs alignment with `#17191C`, `#1D2024`, `#24282D`, `#D8DEE5`, `#AEB5BD`, `#F28C28`, `#363B42`.
5. **No project inquiry form**: `/contact` only lists static channel cards.

## 5. Technical Risks

- **Subdomain DNS**: Middleware rewrites (`sales.hirganov.my.id` -> `/sales`, `ai.hirganov.my.id` -> `/ai`) work at the app layer, but live subdomains will not resolve until DNS records and Vercel/host domain bindings are added.
- **No external DB/backend**: Keeping the site 100% static/App Router avoids unnecessary infrastructure.
- **Backward compatibility**: All existing routes (`/about`, `/experience`, `/capabilities`, `/resume`, `/contact`, `/projects`, `/projects/[slug]`) must remain intact.

## 6. Recommended Implementation Plan (Minimal, Existing Structure)

1. Keep existing `src/` and `pandhega-portfolio-icm/` structure; do not create a new monorepo or duplicate `docs/`.
2. Update design tokens & font loading in `src/app/globals.css` and `src/app/layout.tsx`.
3. Add `src/middleware.ts` for subdomain-to-route rewriting (`sales.*` -> `/sales`, `ai.*` -> `/ai`) and update `SiteHeader` / `SiteFooter` with context-aware navigation + `Professional Profiles` dropdown.
4. Reposition `src/app/page.tsx` as the Hirganov Consulting Studio landing page (Hero, Business Problems, Solutions, 3 Verified Selected Projects, 4-Stage Process, Credibility, Inquiry Form).
5. Upgrade `ProjectsBrowser`, `ProjectCard`, and `src/app/projects/[slug]/page.tsx` with search, preview thumbnails, featured hierarchy, and CTA.
6. Add `/sales` (`src/app/sales/page.tsx`) and `/ai` (`src/app/ai/page.tsx`) reusing verified data from `src/data/*`.
7. Run `npm run typecheck`, `npm run build`, and verify all routes.
