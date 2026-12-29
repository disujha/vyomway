# VYOMWAY Public Website — Discovery & Pre-Implementation Preservation Plan

**Date:** 28 December 2026  
**Target Repository:** `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)  
**Companion Backend Repository:** `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0)  
**Shared Firebase Project:** `vyomway`  
**Git State Inspected:** Branch `main`, HEAD `41a724ea964238825cd2eabb16b696095a245f94` (*"Final strategic positioning refinement: developer-side connectivity partner, 3-group solutions catalogue, 5-stage developer roadmap and commercial engagement clarity"*). Note: `git` CLI unavailable locally due to missing Xcode Command Line Tools; branch and commit log verified directly from `.git/HEAD` and `.git/logs/HEAD`.

---

## 1. Existing Reusable Components (Preserve & Evolve)

| Component | Path | Reuse Strategy |
| :--- | :--- | :--- |
| `BrandLogo` | `src/components/BrandLogo.tsx` | **Preserve unchanged.** Renders official `/favicon.svg` + wordmark + descriptor in light/dark variants. |
| `Header` | `src/components/Header.tsx` | **Evolve navigation links** to Metro-first Atlas IA (`Explore Atlas`, `Opportunities`, `Solutions`, `Developers & Partners`, `About`, `Participate`, `Contact`) while keeping sticky layout, accessibility (`skip-to-main`, `Escape` handling, ARIA), and responsive mobile drawer. |
| `Footer` | `src/components/Footer.tsx` | **Evolve column links** to surface `/atlas`, `/stations`, `/opportunities`, `/precedents`, `/participate`, keeping 5-column institutional structure, Rethela Technology attribution, and legal links. |
| `PageHero` | `src/components/PageHero.tsx` | **Preserve & standardize container width** (`max-w-[1220px]` vs `1380px` alignment). |
| `SectionHeading`, `CtaBand`, `Reveal` | `src/components/SectionHeading.tsx`, `CtaBand.tsx`, `Reveal.tsx` | **Preserve and reuse** across new Atlas, Station, Corridor, Opportunity, Precedents, and Participate pages. |
| `SolutionComparisonFramework` | `src/components/SolutionComparisonFramework.tsx` | **Preserve unchanged** for `/solutions` and `/compare-solutions`. |
| `InteractiveCorridorDiagram` | `src/components/InteractiveCorridorDiagram.tsx` | **Preserve** for conceptual "How connectivity works" explanation; clearly distinguish from georeferenced Atlas views. |
| `TechnicalDiagrams` (5 SVGs) | `src/components/diagrams/TechnicalDiagrams.tsx` | **Preserve** across `/developers`, `/approach`, `/solutions`, `/public-infrastructure`, `/partnerships`. |
| `HomeFaq`, `DeveloperFaq` | `src/components/HomeFaq.tsx`, `DeveloperFaq.tsx` | **Preserve**; extend homepage or `/participate` FAQs if needed for resident/society clarity. |
| `ContactForm`, `HomeEnquiryForm` | `src/components/ContactForm.tsx`, `HomeEnquiryForm.tsx` | **Preserve existing `/contact` B2B flow** while fixing 503 internal-error leak, honeypot ordering, rate limiting, and adding role-appropriate `/participate` flows. |

---

## 2. Existing Page Structure (11 Routes + 404 + SEO)

- **Root & Layout:** `src/app/layout.tsx` (`Manrope`, `Inter`, `IBM Plex Mono`, JSON-LD `Organization`, OpenGraph/Twitter metadata, `metadataBase`), `src/app/globals.css` (Tailwind v4 `@theme` brand palette `#082B55`, `#0879B9`, `#F58220`, `#454B54`, `#F4F6F8`, `#E3E8ED`), `src/app/not-found.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`.
- **Corporate Pages to Preserve:**
  - `/solutions` (`src/app/solutions/page.tsx`) & `/compare-solutions` (`src/app/compare-solutions/page.tsx`)
  - `/developers` (`src/app/developers/page.tsx`)
  - `/approach` (`src/app/approach/page.tsx`)
  - `/public-infrastructure` (`src/app/public-infrastructure/page.tsx`)
  - `/partnerships` (`src/app/partnerships/page.tsx`)
  - `/about` (`src/app/about/page.tsx`)
  - `/contact` (`src/app/contact/page.tsx`)
  - `/privacy` (`src/app/privacy/page.tsx`) — **must update** for expanded public participation fields, retention, user rights, and Indian DPDP notice (pending legal review)
  - `/terms` (`src/app/terms/page.tsx`)
- **Page to Evolve:**
  - `/` (`src/app/page.tsx`) — Shift from long B2B corporate brochure to Metro-first Urban Connectivity Platform landing page ("See the connections our cities are missing."), integrating Atlas entry point, featured published opportunities, participation roles, verified precedents, and developer/partner pathways.

---

## 3. Existing Form & API Behaviour

- **Endpoint:** `POST /api/enquiries` (`src/app/api/enquiries/route.ts`)
- **Schema:** `enquirySchema` (`src/lib/enquiry-schema.ts`) — 12 B2B fields (`fullName`, `organisation`, `designation`, `workEmail`, `contactNumber`, `organisationType`, `projectLocation`, `projectName`, `requirementNature`, `approxDistance`, `projectStage`, `description`, plus honeypot `website`).
- **Persistence Logic Today:**
  1. Checks Firebase Admin SDK (`src/lib/firebase-admin.ts`: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `GOOGLE_APPLICATION_CREDENTIALS`, or `FIREBASE_CONFIG`).
  2. If Admin SDK is unavailable, falls back to unauthenticated Client SDK `addDoc(collection(clientDb, "enquiries"), ...)` (`src/app/api/enquiries/route.ts:177–187`).
  3. Optionally dispatches internal email via Resend (`RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_EMAIL_TO`) or custom webhook (`ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET`).
  4. Returns HTTP `503 BACKEND_NOT_READY` if neither Firestore nor email succeeded (honest failure handling).
- **Verified Defects to Fix During Evolution:**
  1. **Unauthenticated client-SDK fallback:** Must be removed per Part 7 (*"Firebase Admin SDK writes. No unauthenticated client-side Firestore writes"*).
  2. **Dead-code honeypot:** `enquirySchema` validates `website: z.string().max(0)` *before* the silent discard at `route.ts:123`, returning HTTP 400 instead of silent 200.
  3. **No distributed rate limiting or Turnstile bot check.**
  4. **No automated submitter acknowledgement email** (Resend currently only notifies internal `ENQUIRY_EMAIL_TO`).
  5. **Internal config leakage in `ContactForm.tsx:314–325`** (displays `vyomway`, `firestore.rules`, `RESEND_API_KEY`, `ENQUIRY_WEBHOOK_URL` on 503).
  6. **No resident, commuter, or housing society / CHS / RWA submission types**, and no link to station/corridor/opportunity slugs.

---

## 4. Existing Hosting, Firebase & Environment Variable Assumptions

- **Hosting:** Dual configuration present — `.vercel/project.json` (`vyomway`) AND `firebase.json` (`apphosting.backendId: "vyomway-web"`) + `apphosting.yaml`.
- **Firebase Project:** `.firebaserc` targets `vyomway` — the **exact same project** used by `VyomWay_UCI`.
- **Environment Variable Names Found (Zero Secret Values Logged):**
  - `.env.local`: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`.
  - `.env.example` (additional server vars, not set in `.env.local`): `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `ENQUIRY_EMAIL_TO`, `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET`.
- **New Environment Variables Required for Evolution (Names Only):**
  - `UCI_PUBLIC_API_BASE_URL` (server-side base URL for UCI versioned public API)
  - `UCI_PUBLIC_API_KEY` *(if UCI public API requires server-to-server key)*
  - `UCI_REVALIDATE_SECRET` (HMAC/shared secret for `POST /api/revalidate`)
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile bot protection)
  - Distributed rate-limit store config (e.g., Firestore Admin SDK atomic buckets or Upstash `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`)
  - Map provider config (e.g., `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` + `NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID` if Google Maps, or MapLibre tile style URL if MapLibre GL)

---

## 5. Critical Integration Dependencies & Blocking Prerequisites

### BLOCKER 1 — UCI Public API Contract Does Not Yet Exist in `VyomWay_UCI`
Inspection of `/Users/sk/Documents/Apps/VyomWay_UCI/src/app/api/` confirms the **only** existing UCI API routes are:
- `/api/admin/users` (private RBAC)
- `/api/briefings` & `/api/briefings/[token]` (expiring single-property tokenized briefings — not a public Atlas/catalog API)
- `/api/health`
- `/api/imports`
- `/api/maps/*` (internal proxies)
- `/api/opportunities` (private `POST` create only)
- `/api/sync`

**There is currently NO versioned UCI Public API (`/api/public/v1/*`), NO published projection collections (`publicRegions`, `publicStations`, `publicCorridors`, `publicOpportunities`, `publicPrecedents`), NO UCI publication webhook emitter, and NO UCI inbound triage screen for `enquiries` / `publicSubmissions`.**

Per Part 4 (*"Use the actual UCI API contract and validate responses. Do not invent response fields or assume endpoint behaviour"*) and Non-Negotiable Rules (*"No cosmetic-only API integrations"*), **building the UCI Public Publication API & contract in `VyomWay_UCI` is a prerequisite before wiring live public API integration in `VyomWay`** (unless an explicit v1 contract is defined and implemented across both repos together).

### BLOCKER 2 — Conflicting `firestore.rules` & `firestore.indexes.json` on Project `vyomway`
- `VyomWay/firestore.rules` allows ONLY `enquiries` (public create; `token.admin == true` read/write).
- `VyomWay_UCI/firestore.rules` defines 32 UCI collections (`token.role`) and **omits & denies `enquiries`**.
- Rules and indexes must be unified under a single source of truth so neither repo breaks the other on deploy.

### BLOCKER 3 — Owner Confirmations Needed Before Code Changes
1. **Canonical Public Contact Email:** `enquiry@vyomway.com` (currently in `VyomWay`) vs `connect@vyomway.com` (currently in `VyomWay_UCI` briefings).
2. **2D Atlas Map Provider:** MapLibre GL JS (open vector tiles + OSM attribution) vs Google Maps JS API (`@googlemaps/js-api-loader`).
3. **Implementation Sequencing:** Build UCI's versioned Public API + Inbound Triage + Unified Rules in `VyomWay_UCI` first, then implement `VyomWay` against that real contract — OR build UCI-independent `VyomWay` foundations first.

---

## 6. Planned Changes & Compatibility Risks

### Planned Changes (Once Dependencies Are Resolved)
1. **Public API Client Layer (`src/lib/public-api/*`):** Strict Zod-validated server-side fetchers (`client.ts`, `schemas.ts`, `regions.ts`, `stations.ts`, `corridors.ts`, `opportunities.ts`, `precedents.ts`) with Next.js cache tags, ISR, 404/withdrawn handling, and graceful empty/unavailable states.
2. **Revalidation Endpoint (`POST /api/revalidate`):** HMAC-signed webhook verification, strict allowlist event/entity validation (`publish`, `update`, `withdraw`, `archive`), `revalidateTag` + `revalidatePath` without accepting arbitrary paths.
3. **New Public Routes:** `/atlas`, `/stations`, `/stations/[slug]`, `/corridors/[slug]`, `/opportunities`, `/opportunities/[slug]`, `/precedents`, `/participate`, plus evolved `/` homepage, updated `Header`/`Footer`, and dynamic `sitemap.ts`.
4. **Hardened Participation & Enquiry APIs:** Server-side Firebase Admin writes only, distributed rate limiting, Turnstile verification, fixed honeypot, request size limits, submitter acknowledgement email, and role-tailored `/participate` UX for Residents, Commuters, Housing Societies, Developers, Commercial Owners, Institutions, Planners/Engineers, EPC/Tech Partners, and Authorities.
5. **Testing & Verification:** Add Vitest test suite covering all 18 acceptance criteria, TypeScript strict check, ESLint, and production `next build`.

### Compatibility Risks
- Existing URLs (`/solutions`, `/compare-solutions`, `/developers`, `/approach`, `/public-infrastructure`, `/partnerships`, `/about`, `/contact`, `/privacy`, `/terms`, `/api/enquiries`) **must remain backwards-compatible** (including query-param prefill `?orgType=...&requirement=...&stage=...` on `/contact`).
- Removing unauthenticated client-SDK writes from `/api/enquiries` requires `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` (or ADC) to be set on the production host; otherwise enquiries will return `503` until Admin credentials are configured.
- Dynamic `sitemap.ts` must degrade gracefully to static corporate routes if the UCI Public API is unreachable at build time, never failing `next build`.
