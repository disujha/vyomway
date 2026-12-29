# VYOMWAY — Public Urban Connectivity Platform Implementation Report

**Date:** 28 December 2026  
**Public Website Repository:** `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)  
**Administrative Backend Repository:** `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0)  
**Shared Firebase Project:** `vyomway`  
**Deployment Status:** **NOT deployed** (per explicit rule: no production deployment without approval).

---

## 1. Summary of Completed Phases

Following owner confirmation on sequencing, canonical contact email (`enquiry@vyomway.com`), and 2D mapping provider (`MapLibre GL JS` + OSM/ODbL attribution):

1. **Part 1 — Discovery & Preservation:** Created `docs/implementation/PUBLIC_WEBSITE_DISCOVERY.md` before modifying source code, preserving all existing corporate pages (`/solutions`, `/compare-solutions`, `/developers`, `/approach`, `/public-infrastructure`, `/partnerships`, `/about`, `/contact`, `/terms`), brand palette, typography, SEO JSON-LD, and `enquiry@vyomway.com`.
2. **Backend Prerequisite (`VyomWay_UCI`):** Implemented the authoritative versioned **Public Publication API v1** (`/api/public/v1/*`), strict allow-list Zod contract (`src/lib/public-publication/contract.ts`), authenticated **Publish / Withdraw / Archive** route (`POST /api/admin/publish`) with HMAC-SHA256 webhook emission, authenticated **Inbound Submissions Triage API** (`GET`/`PATCH /api/admin/submissions`), standardized briefing contact email to `enquiry@vyomway.com`, and unified **`firestore.rules`** across all 40 shared `vyomway` collections (dry-run compiled via Firebase CLI with zero deployment).
3. **Public Platform Evolution (`VyomWay`):** Built the server-side UCI Public API v1 client layer (`src/lib/public-api/*`), authenticated HMAC-SHA256 revalidation endpoint (`POST /api/revalidate`), 2D MapLibre GL JS Metro-first Atlas (`/atlas`), dynamic published pages (`/stations`, `/stations/[slug]`, `/corridors/[slug]`, `/opportunities`, `/opportunities/[slug]`, `/precedents`), multi-stakeholder `/participate` workflow, hardened server-only `/api/participate` and `/api/enquiries` APIs, evolved homepage (`/`), updated navigation & DPDP-aligned `/privacy`, dynamic `/sitemap.xml`, and Vitest automated test suites in both repos.

---

## 2. Files Changed & Created

### A. In `/Users/sk/Documents/Apps/VyomWay_UCI` (Authoritative Backend)
- **Created:**
  - `src/lib/public-publication/contract.ts` — Authoritative v1 Zod allow-list schemas (`PublicRegion`, `PublicStation`, `PublicCorridor`, `PublicOpportunity`, `PublicPrecedent`, `PublicAtlasResponse`, `RevalidationEvent`, plus future-ready `PublicAssetMetadata`).
  - `src/lib/public-publication/server.ts` — Published-only Firestore queries, Zod response sanitizer, optional `UCI_PUBLIC_API_KEY` verification, and HMAC-SHA256 webhook signer/emitter.
  - `src/app/api/public/v1/regions/route.ts`
  - `src/app/api/public/v1/stations/route.ts` & `src/app/api/public/v1/stations/[slug]/route.ts`
  - `src/app/api/public/v1/corridors/route.ts` & `src/app/api/public/v1/corridors/[slug]/route.ts`
  - `src/app/api/public/v1/opportunities/route.ts` & `src/app/api/public/v1/opportunities/[slug]/route.ts`
  - `src/app/api/public/v1/precedents/route.ts`
  - `src/app/api/public/v1/atlas/route.ts`
  - `src/app/api/admin/publish/route.ts` — Role-gated publish/update/withdraw/archive + `activityLogs` + signed revalidation webhook trigger.
  - `src/app/api/admin/submissions/route.ts` — Role-gated inbound triage API for `enquiries` and `publicSubmissions`.
  - `src/lib/__tests__/public-publication.test.ts` — Unit tests for contract sanitization, draft/withdrawn rejection, precedent rules, and HMAC signing.
  - `docs/PUBLIC_API_V1_CONTRACT.md` — Versioned contract reference.
- **Modified:**
  - `firestore.rules` (authored via `firestore-rules-author`) — Expanded from 32 to 40 protected collections adding `publicRegions`, `publicStations`, `publicCorridors`, `publicOpportunities`, `publicPrecedents`, `enquiries`, `publicSubmissions`, and `rateLimitBuckets` (zero public client reads/writes on submissions; zero unauthenticated reads on projections).
  - `src/app/api/briefings/route.ts` & `src/app/briefings/[token]/page.tsx` — Standardized canonical email from `connect@vyomway.com` to `enquiry@vyomway.com`.
  - `.env.example` — Added `UCI_PUBLIC_API_KEY`, `UCI_REVALIDATE_SECRET`, `VYOMWAY_REVALIDATE_WEBHOOK_URL`, `CRON_SECRET` (names only).

### B. In `/Users/sk/Documents/Apps/VyomWay` (Public Website)
- **Created:**
  - `docs/implementation/PUBLIC_WEBSITE_DISCOVERY.md`
  - `docs/implementation/PUBLIC_ATLAS_IMPLEMENTATION_REPORT.md` (this report)
  - `vitest.config.ts`
  - `src/lib/public-api/schemas.ts`, `client.ts`, `regions.ts`, `stations.ts`, `corridors.ts`, `opportunities.ts`, `precedents.ts`, `atlas.ts`
  - `src/lib/rate-limit.ts` — Distributed rate limiter (Upstash Redis REST → Firestore Admin atomic transaction buckets → dev/test memory fallback) + 10-minute duplicate-submission suppression.
  - `src/lib/turnstile.ts` — Optional Cloudflare Turnstile server verifier.
  - `src/lib/participation-schema.ts` — 9-category, 5-intent non-binding public participation Zod schema.
  - `src/app/api/revalidate/route.ts` — Authenticated HMAC-SHA256 webhook handler supporting `publish`, `update`, `withdraw`, and `archive`.
  - `src/app/api/participate/route.ts` — Hardened Admin-SDK-only public participation submission endpoint.
  - `src/components/public/PublicationPrimitives.tsx` — Status badges, honest empty/unavailable states, attribution/disclaimer box, and approved media gallery.
  - `src/components/atlas/MetroAtlasMap.tsx` — 2D MapLibre GL JS Metro-first Atlas with OSM basemap, ODbL attribution, search, status filters, legend, and inspection panel.
  - `src/components/ParticipationForm.tsx` — Role-adaptive participation form (residents/commuters require no organisation or unnecessary PII).
  - `src/app/atlas/page.tsx`
  - `src/app/stations/page.tsx` & `src/app/stations/[slug]/page.tsx`
  - `src/app/corridors/[slug]/page.tsx`
  - `src/app/opportunities/page.tsx` & `src/app/opportunities/[slug]/page.tsx`
  - `src/app/precedents/page.tsx`
  - `src/app/participate/page.tsx`
  - `src/lib/__tests__/public-atlas.test.ts` — 11 automated tests covering contract sanitization, draft/withdrawn rejection, 404/unconfigured states, revalidation HMAC, participation validation, honeypot/size limits, and browser bundle secret isolation.
- **Modified:**
  - `package.json` — Added `maplibre-gl` runtime dependency, `vitest` devDependency, and `"test": "vitest run"` script.
  - `next.config.ts` — Added `serverExternalPackages: ["firebase-admin"]` and HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
  - `.env.example` — Documented server-only UCI API, revalidation, Turnstile, Upstash, and optional map style variable names.
  - `src/lib/site-config.ts`, `src/components/Header.tsx`, `src/components/Footer.tsx` — Updated IA to Metro-first Atlas navigation while preserving all corporate routes.
  - `src/app/page.tsx` — Evolved homepage ("See the connections our cities are missing.") with live UCI featured opportunities, Atlas entry point, role distinctions, participation pathways, precedents, and quick enquiry form.
  - `src/app/api/enquiries/route.ts` — Hardened to Admin-SDK-only writes (removed unauthenticated client-SDK fallback), fixed honeypot ordering, added distributed rate limiting, duplicate suppression, Turnstile support, 32 KB body cap, PII-free logging, and automated submitter acknowledgement email.
  - `src/components/ContactForm.tsx` — Removed internal Firebase/env-var disclosure from the 503 error alert.
  - `src/app/privacy/page.tsx` — Updated for actual collected fields, abuse-prevention hashes, retention, Indian DPDP user rights, and explicit legal-review notice.
  - `src/app/sitemap.ts` — Dynamic sitemap combining static routes with verified published station, corridor, and opportunity slugs from UCI Public API.

---

## 3. New Routes Added in `VyomWay`

| Route | Type | Description |
| :--- | :---: | :--- |
| `/atlas` | Static / ISR | 2D MapLibre GL JS MMR Metro Connectivity Atlas |
| `/stations` | Static / ISR | Published Metro stations directory |
| `/stations/[slug]` | Dynamic (`404` on unknown/draft/withdrawn) | Verified station access, existing pedestrian links, linked corridors/opportunities |
| `/corridors/[slug]` | Dynamic (`404` on unknown/draft/withdrawn) | Corridor geography, verified conditions, barriers, routes, limitations |
| `/opportunities` | Static / ISR | Published connectivity opportunities directory |
| `/opportunities/[slug]` | Dynamic (`404` on unknown/draft/withdrawn) | Complete 15-section opportunity page + embedded linked participation form |
| `/precedents` | Static / ISR | Verified third-party precedents (`isVyomwayProject: false`) |
| `/participate` | Dynamic (query prefill) | Role-tailored participation hub across 9 stakeholder categories |
| `POST /api/participate` | Dynamic API | Hardened multi-stakeholder public submission endpoint |
| `POST /api/revalidate` | Dynamic API | HMAC-SHA256 signed UCI publication/withdrawal cache revalidation webhook |

---

## 4. Public API Integration & Revalidation Architecture

- **Authoritative Data Flow:** `VyomWay` Server Components call `VyomWay_UCI` `/api/public/v1/*` exclusively via `src/lib/public-api/client.ts` using server-only `UCI_PUBLIC_API_BASE_URL` and optional `UCI_PUBLIC_API_KEY`. Every response is parsed through Zod schemas (`src/lib/public-api/schemas.ts`), stripping any unlisted fields and enforcing `publicationStatus === "published"`.
- **Caching & Withdrawal:** Responses use Next.js `revalidate` + granular cache tags (`uci-public-atlas`, `uci-public-opportunity-${slug}`, etc.). When UCI publishes, updates, withdraws, or archives a record via `POST /api/admin/publish`, UCI emits an HMAC-SHA256 signed `POST /api/revalidate` call to `VyomWay`, immediately invalidating both the detail page, list pages, `/atlas`, `/`, and `/sitemap.xml`. Subsequent visits to a withdrawn slug receive `404` from UCI and trigger Next.js `notFound()`.
- **Zero Fake Data:** When `UCI_PUBLIC_API_BASE_URL` is unset or unreachable, pages render honest empty/unavailable states (`CatalogEmptyState`) without substituting hardcoded MMR records.

---

## 5. Submission Workflow & Privacy Controls

- **Two Admin-SDK-Only Intake Endpoints:**
  - `POST /api/participate` → Firestore `publicSubmissions/{VW-PART-YYYYMMDD-XXXXXX}` (all 9 visitor categories; residents/commuters may submit general feedback without organisation or contact details; mandatory non-binding checkbox distinguishing feedback/EOI from formal legal or society approval).
  - `POST /api/enquiries` → Firestore `enquiries/{VW-YYYYMMDD-XXXXXX}` (preserves existing `/contact` & homepage B2B forms).
- **Abuse & Security Controls:** 32 KB request size cap, silent honeypot discard before Zod validation, distributed rate limiting (`Upstash Redis` or atomic Firestore `rateLimitBuckets`), 10-minute duplicate fingerprint suppression, optional Cloudflare Turnstile verification, PII-free server logs, automated submitter acknowledgement email via Resend (when configured), and zero public read access in unified `firestore.rules`.
- **UCI Retrieval:** Authorised UCI staff retrieve and triage both `enquiries` and `publicSubmissions` via `GET`/`PATCH /api/admin/submissions`.

---

## 6. Environment Variables Required (Names Only — Zero Secret Values)

### On `VyomWay` (Production Host)
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_FIREBASE_*` (existing web config)
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` *(REQUIRED for `/api/enquiries` and `/api/participate`)*
- `UCI_PUBLIC_API_BASE_URL` *(server-only URL of deployed `VyomWay_UCI`)*
- `UCI_PUBLIC_API_KEY` *(shared secret matching UCI)*
- `UCI_REVALIDATE_SECRET` *(shared HMAC secret matching UCI)*
- `ENQUIRY_EMAIL_TO=enquiry@vyomway.com`, `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` *(for internal alerts + submitter acknowledgements)*
- Optional: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_ATLAS_MAP_STYLE_URL`

### On `VyomWay_UCI` (Production Host)
- Existing Firebase & Google Maps keys
- `UCI_PUBLIC_API_KEY` *(matching `VyomWay`)*
- `UCI_REVALIDATE_SECRET` *(matching `VyomWay`)*
- `VYOMWAY_REVALIDATE_WEBHOOK_URL=https://vyomway.com/api/revalidate`
- `CRON_SECRET` *(recommended to lock down `/api/sync?cron=1`)*

---

## 7. Tests & Verification Results

| Check | Repository | Command | Result |
| :--- | :--- | :--- | :--- |
| TypeScript Strict Check | `VyomWay` | `npm run typecheck` | **PASSED** (0 errors) |
| ESLint | `VyomWay` | `npm run lint` | **PASSED** (0 errors, 0 warnings) |
| Automated Unit & Route Tests | `VyomWay` | `npm run test` | **PASSED** (11 / 11 tests in `src/lib/__tests__/public-atlas.test.ts`) |
| Production Build | `VyomWay` | `npm run build` | **PASSED** (23 / 23 routes compiled) |
| TypeScript Strict Check | `VyomWay_UCI` | `npm run typecheck` | **PASSED** (0 errors) |
| Automated Unit Tests | `VyomWay_UCI` | `npm run test` | **PASSED** (10 / 10 tests across 2 suites) |
| Production Build | `VyomWay_UCI` | `npm run build` | **PASSED** (40 / 40 routes compiled) |
| Unified Firestore Rules Compile | `VyomWay_UCI` | `firebase deploy --only firestore:rules --dry-run` | **PASSED** (40 collections compiled cleanly; nothing deployed) |
| ESLint | `VyomWay_UCI` | `npm run lint` | **Pre-existing config issue** (untouched `eslint.config.mjs` circular JSON error in FlatCompat with ESLint 9.39.5; outside scope) |

---

## 8. Deployment Steps (Run Only After Explicit Approval)

1. **Deploy Unified Firestore Rules from `VyomWay_UCI` ONLY** (retire deploying `VyomWay/firestore.rules`):
   ```bash
   cd /Users/sk/Documents/Apps/VyomWay_UCI
   npx -y firebase-tools@latest deploy --only firestore:rules
   ```
2. **Configure Production Environment Variables** on both `VyomWay_UCI` and `VyomWay` (Firebase Admin credentials on `VyomWay`, shared `UCI_PUBLIC_API_KEY`, shared `UCI_REVALIDATE_SECRET`, `UCI_PUBLIC_API_BASE_URL`, `VYOMWAY_REVALIDATE_WEBHOOK_URL`, and optional Resend/Turnstile keys).
3. **Deploy `VyomWay_UCI`** first so `/api/public/v1/*` and `/api/admin/publish` are live.
4. **Deploy `VyomWay`** and verify `/atlas`, `/opportunities`, `/participate`, `/api/revalidate` (valid vs invalid HMAC), and `/api/participate` end-to-end.
5. **Publish First Verified Records** through `POST /api/admin/publish` only after human verification of real MMR station/corridor/opportunity records.

---

## 9. Remaining Gaps & Known Limitations

1. **Zero Published Records Until Curated in UCI:** `publicRegions`, `publicStations`, `publicCorridors`, `publicOpportunities`, and `publicPrecedents` intentionally start empty (0 records) until authorised UCI staff review and publish verified MMR snapshots — no fake data was seeded.
2. **UCI Admin UI Screens for Publishing & Submission Triage:** The backend APIs (`POST /api/admin/publish`, `GET`/`PATCH /api/admin/submissions`) are implemented and tested in `VyomWay_UCI`; dedicated UCI frontend screens for one-click editorial publishing and inbound submission triage UI are a clean next increment inside `VyomWay_UCI`.
3. **Attachment Uploads on `/participate`:** Optional file attachment upload for housing societies was intentionally omitted until a dedicated virus-scanned / size-capped server upload flow and Firebase Storage intake prefix are approved, keeping public submissions strictly validated JSON for launch safety.
4. **Turnstile Client Widget:** Server-side Turnstile verification (`src/lib/turnstile.ts`) is wired on both `/api/participate` and `/api/enquiries` and activates when `TURNSTILE_SECRET_KEY` is configured; the client-side Turnstile widget script should be added to `ParticipationForm` and `ContactForm` before enabling `TURNSTILE_SECRET_KEY` in production.
5. **Future 3D Concept Viewer:** The public API contract (`PublicAssetMetadata`) already supports `glb_model` / `gltf_model` with anchor coordinates and approximate dimension notes; no empty 3D viewer was fabricated in Phase 1.
6. **Legal Review:** Updated `/privacy` includes an explicit notice that independent legal counsel should review DPDP Act compliance prior to broad public campaigns.
