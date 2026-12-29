# VYOMWAY — Public Website Architecture & Capability Audit

**Audit Date:** 28 December 2026  
**Audited Repository:** `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)  
**Separate Administrative Backend Referenced:** `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0)  
**Shared Firebase Project Inspected (Read-Only):** `vyomway`  
**Scope:** Inspection and technical documentation only. Zero modifications were made to source code, website design, APIs, database schemas, Firebase configuration, dependencies, or deployment state.

> **Epistemic Tagging Convention Used Throughout This Report**  
> Every significant finding is explicitly labelled:
> - **[Verified implementation]** — Directly confirmed in repository source files, config, rules, or live read-only Firestore inspection.
> - **[Inference from code]** — Logical architectural consequence derived from verified code/config without executing live production mutations.
> - **[Missing implementation]** — Confirmed absent after inspecting 100% of files in `VyomWay`.
> - **[Unknown — not verifiable]** — Cannot be verified from local repositories alone (e.g., Vercel production dashboard environment variables, active Resend API keys, DNS routing between Vercel and Firebase App Hosting, or which repo's `firestore.rules` was last deployed to `vyomway`).

---

## 1. Executive Summary

The existing **`VyomWay`** public website (`vyomway.com`) is a clean, well-structured **11-page static B2B corporate brochure website** built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4 **[Verified implementation]**.

### Headline Findings

1. **What `VyomWay` Actually Is Today:**  
   It is a **static corporate marketing & lead-capture site** positioning VYOMWAY as a developer-side urban connectivity project-development and integration partner **[Verified implementation]**. Its **only dynamic, database-backed feature** is a single API endpoint (`POST /api/enquiries`) serving two B2B project enquiry forms (`HomeEnquiryForm` on `/` and `ContactForm` on `/contact`) **[Verified implementation]**.

2. **Distance From the Intended "MMR Urban Connectivity Atlas" Vision:**  
   **Very far (~10–15% foundation only — brand, Next.js shell, and B2B contact intake).** Across all 6,402 lines of `VyomWay/src/`:
   - **Zero maps or GIS capabilities:** No map library (Google Maps, Mapbox, Leaflet, MapLibre), no coordinates, no GeoJSON, no stations, no routes, no catchment calculations **[Missing implementation]**.
   - **Zero 3D visualisation:** No WebGL, Three.js, CesiumJS, Deck.gl, or 3D models — only 10 static illustrative WebP images and 6 conceptual 2D SVG schematics **[Verified implementation]**.
   - **Zero Mumbai / MMR specificity:** Neither `"Mumbai"` nor `"MMR"` appears anywhere in `VyomWay/src/`; there are zero real station pages, zero real connectivity gap examples, and zero real properties **[Verified implementation]**.
   - **Zero public/resident/society participation:** Enquiry forms strictly require B2B fields (`organisation`, `designation`, `workEmail`) and `ORGANISATION_TYPES` omits residents, commuters, and housing societies/RWAs **[Verified implementation]**.

3. **Zero Integration With `VyomWay_UCI` — Plus a Critical Shared-Firebase Rules Collision:**  
   - `VyomWay` does **not** reference any UCI API, UCI Firestore collection, or UCI briefing route **[Verified implementation]**.
   - However, **both `VyomWay` and `VyomWay_UCI` point `.firebaserc` to the exact same Firebase project (`vyomway`) while shipping mutually incompatible `firestore.rules` and `firestore.indexes.json` files** **[Verified implementation]**:
     - `VyomWay/firestore.rules` allows public `create` ONLY on `enquiries/{enquiryId}` (and checks `request.auth.token.admin == true` for admin reads), denying everything else.
     - `VyomWay_UCI/firestore.rules` defines 32 UCI collections (checking `request.auth.token.role`) and **omits `enquiries`**, denying it via `match /{document=**} { allow read, write: if false; }`.
   - Read-only inspection of live Firestore `vyomway` proved that 3 real `enquiries` (`source: "vyomway.com"`) exist with auto-generated `addDoc()` IDs (`Ss5GrRbr6wnIwDi3oBvc`, `TDqLXq3wXIFYrhAoLDQR`, `cgFkicbr7sbgAXQ8qVi2`) rather than `VW-YYYYMMDD-XXXXXX` — **proving `POST /api/enquiries` executed via the unauthenticated client-SDK fallback path** (`src/app/api/enquiries/route.ts:177–187`) **[Verified implementation]**. Consequently, if `VyomWay_UCI/firestore.rules` is the ruleset currently deployed on `vyomway`, **public enquiry submissions on `vyomway.com` will fail with `PERMISSION_DENIED` (HTTP 503 `BACKEND_NOT_READY`)** unless Firebase Admin credentials or Resend/webhook env vars were separately configured on the production host **[Inference from code]**.

---

## 2. What the Website Currently Does

Based on line-by-line inspection of all 12 page files and 14 component files in `/Users/sk/Documents/Apps/VyomWay/src/`:

1. **Explains VYOMWAY's Developer-Side Positioning:** Communicates that VYOMWAY (a venture of Rethela Technology) acts as a technology-neutral, developer-side project-development and integration partner coordinating licensed engineering consultants, equipment OEMs, and EPC contractors **[Verified implementation]**.
2. **Presents a Static, Conceptual Solutions & Process Catalogue:** Describes 5 conceptual infrastructure categories (Elevated Walkways & Skywalks, Integrated Access Infrastructure, Automated Passenger Systems, Ropeways & Specialised Guided Transport, Hybrid & Custom Infrastructure), a 4-option comparison matrix, 6 project development stages, 5 post-appointment deliverables for developers, 6 partner collaborator categories, and 13 FAQ items across two accordions **[Verified implementation]**.
3. **Captures B2B Project Enquiries:** Provides a 7-field quick enquiry form on `/` (`HomeEnquiryForm`) and a 12-field structured assessment form on `/contact` (`ContactForm`, supporting URL query pre-selection via `?orgType=...&requirement=...&stage=...`), validating with Zod, persisting to Firestore `enquiries`, optionally sending notifications via Resend or a webhook, and returning a `VW-YYYYMMDD-XXXXXX` reference ID **[Verified implementation]**.
4. **Provides SEO Metadata & Legal Pages:** Exposes structured `Organization` JSON-LD (`src/app/layout.tsx:120–137`), OpenGraph/Twitter cards, `robots.txt` (`/robots.ts`), `sitemap.xml` (`/sitemap.ts`), `/privacy`, `/terms`, and a custom 404 page (`/not-found.tsx`) **[Verified implementation]**.

### What the Website Does *Not* Do Today
- Does **not** display any interactive map, Metro network, station page, building, or Mumbai/MMR location **[Missing implementation]**.
- Does **not** showcase any real connectivity gap, corridor concept, or published UCI record **[Missing implementation]**.
- Does **not** render any 3D model, photorealistic city environment, or before/after spatial comparison **[Missing implementation]**.
- Does **not** provide any resident, commuter, or housing society participation workflow, voting, public feedback, or admin portal to view submitted `enquiries` **[Missing implementation]**.

---

## 3. Technical Architecture

### 3.1 Framework & Package Versions (`package.json`) **[Verified implementation]**

| Layer | Package | Version | Notes |
| :--- | :--- | :--- | :--- |
| Framework | `next` (App Router) | `^16.5.0` | `reactStrictMode: true`, `poweredByHeader: false`, AVIF/WebP image optimization (`next.config.ts`) |
| UI Runtime | `react` / `react-dom` | `^19.1.0` | Mostly React Server Components; only 6 `"use client"` interactive components |
| Language | `typescript` | `^5.8.3` | Strict mode (`tsconfig.json`) |
| Styling | `tailwindcss` / `@tailwindcss/postcss` | `^4.1.11` | Custom brand theme tokens in `src/app/globals.css` (`#082B55`, `#0879B9`, `#F58220`, `#454B54`) |
| Icons | `lucide-react` | `^0.542.0` | UI icons |
| Validation | `zod` | `^3.25.76` | Shared client/server validation in `src/lib/enquiry-schema.ts` |
| Firebase Client | `firebase` | `^11.10.0` | Firestore (`getFirestore`) + unused Analytics helper (`getAnalytics`) in `src/lib/firebase.ts` |
| Firebase Server | `firebase-admin` | `^13.4.0` | Firestore Admin SDK (`src/lib/firebase-admin.ts`) |
| Image Processing | `sharp` | `^0.34.3` | Next.js image optimization |
| Maps / GIS Libraries | **None** | — | Zero map SDKs installed **[Missing implementation]** |
| 3D Rendering Libraries | **None** | — | Zero 3D/WebGL libraries installed **[Missing implementation]** |
| Automated Tests | **None** | — | No test runner (`vitest`/`jest`/`playwright`) configured **[Missing implementation]** |

### 3.2 Application Architecture & Request Flow **[Verified implementation]**

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         PUBLIC VISITOR BROWSER                             │
│  • 11 static/pre-rendered Next.js App Router pages                         │
│  • 10 static WebP renders (/public/images/*) + 6 inline SVG diagrams       │
│  • 6 Client Components: Header, InteractiveCorridorDiagram, HomeFaq,       │
│    DeveloperFaq, Reveal, HomeEnquiryForm / ContactForm                     │
└───────────────────────────────┬────────────────────────────────────────────┘
                                │ POST /api/enquiries (JSON)
                                ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                NEXT.JS API ROUTE: src/app/api/enquiries/route.ts           │
│  1. Zod validation (enquirySchema)                                         │
│  2. Dead-code honeypot check (website field rejected by Zod max(0) first)  │
│  3. Primary write: Firebase Admin SDK -> enquiries/{VW-YYYYMMDD-XXXXXX}    │
│     Fallback write (if Admin env unset): Client SDK -> addDoc(enquiries)   │
│  4. Optional notification: Resend REST API OR ENQUIRY_WEBHOOK_URL          │
│  5. Fails honestly with HTTP 503 if neither Firestore nor email succeeded  │
└───────────────┬──────────────────────────────────┬─────────────────────────┘
                ▼                                  ▼
┌───────────────────────────────┐  ┌─────────────────────────────────────────┐
│ Firebase Project: `vyomway`   │  │ Optional External Notification APIs     │
│ • Firestore: `enquiries` (3)  │  │ • Resend (https://api.resend.com/emails)│
│ • Auth: NOT used              │  │ • Custom Webhook (ENQUIRY_WEBHOOK_URL)  │
│ • Storage: NOT used           │  │   (Neither set in local .env.local)     │
└───────────────────────────────┘  └─────────────────────────────────────────┘
```

### 3.3 Hosting, Deployment & Environment Variables **[Verified implementation]**
- **Dual Hosting Configuration Present:**
  1. **Vercel:** `.vercel/project.json` links to project `"vyomway"` (`prj_Z0Rm9eyAIsLkwBUMi9SHACSAHGkr`).
  2. **Firebase App Hosting:** `firebase.json` configures `apphosting` (`backendId: "vyomway-web"`, `rootDir: "/"`) alongside `apphosting.yaml` (`minInstances: 0`, `maxInstances: 10`, `concurrency: 80`, `cpu: 1`, `memoryMiB: 512`).
  - Which platform currently serves live `https://vyomway.com` DNS traffic is **[Unknown — not verifiable]** from the repository alone.
- **Firebase Services Used:** Cloud Firestore ONLY (single `enquiries` collection). Firebase Auth is **not imported**; Firebase Storage is **not imported**; Firebase Analytics (`getFirebaseAnalytics()` in `src/lib/firebase.ts:55`) is **defined but never called** **[Verified implementation]**.
- **External APIs:** Only optional `https://api.resend.com/emails` and `process.env.ENQUIRY_WEBHOOK_URL` in `src/app/api/enquiries/route.ts:34–92` **[Verified implementation]**.
- **Environment Variables (Names Only — Zero Secret Values):**
  - *Present in `.env.local` & `.env.example` (client/public):* `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`.
  - *Present in `.env.example` only (server-side; absent from `.env.local`):* `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `ENQUIRY_EMAIL_TO` *(also set in `apphosting.yaml`)*, `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET`.
  - *Checked in code (`firebase-admin.ts` / `api/enquiries/route.ts`) but not in `.env.example`:* `GOOGLE_APPLICATION_CREDENTIALS`, `FIREBASE_CONFIG`, `ENQUIRY_EMAIL_INFO`.

---

## 4. Page and Component Inventory

### 4.1 All Routes & Pages (11 Content Pages + 404 + 1 API Route + SEO Routes) **[Verified implementation]**

| Route | Source File | Purpose & What Visitor Sees | Interactions Supported | Data Source | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` (688 L) | Corporate homepage: hero ("Developing Better Connections Around Your Development"), 3 audience strips, 4 distinctive role items, 4 conceptual application photos, 4 alternating solutions, interactive 4-step SVG journey diagram, 3 why-VYOMWAY principles, 3 engagement tiers, 6-item FAQ, and embedded 7-field enquiry form. | Anchor scroll, nav links, 4-step SVG tab switch (`InteractiveCorridorDiagram`), FAQ accordion (`HomeFaq`), live enquiry submission (`HomeEnquiryForm`). | 100% hardcoded arrays + static WebPs; form posts to `/api/enquiries`. | **Fully functional** *(as static brochure + short enquiry)* |
| `/solutions` | `src/app/solutions/page.tsx` (324 L) | Technology-neutral solutions catalogue across 3 groups (5 solutions), quick anchor index, comparison framework, and solution selection SVG diagram. | Anchor links (`#elevated-walkways`, etc.), deep-links to `/contact?requirement=...`. | 100% hardcoded (`SOLUTION_GROUPS`). | **Fully functional** *(static brochure)* |
| `/compare-solutions` | `src/app/compare-solutions/page.tsx` (62 L) | Side-by-side comparison of 4 conceptual infrastructure pathways (A–D) + 9 suitability determinants + selection flow SVG. | CTA links only. | 100% hardcoded (`SolutionComparisonFramework`). | **Fully functional** *(static brochure)* |
| `/developers` | `src/app/developers/page.tsx` (567 L) | Developer-focused landing page: hero, problem statement, 6 evaluation dimensions, 3 alternatives, `MetroToTownshipDiagram`, 5 post-appointment stages with deliverables, `StakeholderEcosystemDiagram`, 3 engagement tiers, 7-item `DeveloperFaq`. | Anchor link (`#after-appointment`), FAQ accordion, pre-filled `/contact` links. | 100% hardcoded. | **Fully functional** *(static brochure)* |
| `/approach` | `src/app/approach/page.tsx` (237 L) | Problem-first project development philosophy, 6 detailed stages with deliverables, plus Diagrams 02, 03, and 05. | CTA links only. | 100% hardcoded. | **Fully functional** *(static brochure)* |
| `/public-infrastructure` | `src/app/public-infrastructure/page.tsx` (232 L) | Public-sector & transit-agency overview: 6 civic focus areas, 5 target stakeholder types, Diagram 02, institutional clarity disclaimer. | Pre-filled `/contact?orgType=government_public_authority...` links. | 100% hardcoded. | **Fully functional** *(static brochure; hidden from top nav)* |
| `/partnerships` | `src/app/partnerships/page.tsx` (254 L) | Engineering, architecture, and EPC collaborator invitation: 6 discipline categories, VYOMWAY vs partner role comparison, Diagram 05. | Pre-filled `/contact?orgType=epc_contractor...` links. | 100% hardcoded. | **Fully functional** *(static brochure; hidden from top nav)* |
| `/about` | `src/app/about/page.tsx` (246 L) | Institutional narrative, Rethela Technology attribution, Mission & Vision, 6 core values. | CTA links only. | 100% hardcoded (`SITE_CONFIG`). | **Fully functional** *(static brochure)* |
| `/contact` | `src/app/contact/page.tsx` (181 L) | Structured 12-field project assessment form (`ContactForm`) + direct email (`enquiry@vyomway.com`), audience guide, and 3-step review overview. | Full Zod-validated form submission (`POST /api/enquiries`), URL query param prefill, `mailto:` link. | Submits to Firestore `enquiries` via `/api/enquiries`. | **Partially functional** *(at risk from UCI `firestore.rules` overwrite)* |
| `/privacy` | `src/app/privacy/page.tsx` (91 L) | Basic 4-section privacy notice covering enquiry data. | `mailto:` and `/contact` links. | Hardcoded. | **Fully functional** *(static legal)* |
| `/terms` | `src/app/terms/page.tsx` (68 L) | Basic 3-section terms of use & illustrative disclaimer. | None. | Hardcoded. | **Fully functional** *(static legal)* |
| `404` | `src/app/not-found.tsx` (40 L) | Custom 404 recovery page with links to `/` and `/contact`. | Navigation links. | Static. | **Fully functional** |
| `/robots.txt`, `/sitemap.xml` | `src/app/robots.ts`, `src/app/sitemap.ts` | SEO crawl directives (disallows `/api/`) and 11-route XML sitemap. | Machine-readable. | Static list in `sitemap.ts`. | **Fully functional** |
| **Maps / Location / Station / Opportunity / Project Pages** | **None** | — | — | — | **Missing implementation** |

### 4.2 Components Inventory (14 Files) **[Verified implementation]**
- **Layout & Navigation:** `Header.tsx` (sticky desktop dropdown nav + mobile drawer + skip link), `Footer.tsx` (5-column institutional footer), `BrandLogo.tsx` (renders `/favicon.svg`), `PageHero.tsx`, `SectionHeading.tsx`, `CtaBand.tsx`, `Reveal.tsx` (`IntersectionObserver` entrance animation).
- **Interactive Forms:** `ContactForm.tsx` (727 L, 12-field client form + Zod validation + confirmation panel), `HomeEnquiryForm.tsx` (455 L, 7-field short form mapping defaults onto `/api/enquiries`).
- **Interactive UI / Conceptual Visuals:** `InteractiveCorridorDiagram.tsx` (274 L, 4-tab SVG elevation diagram), `HomeFaq.tsx` (6 items), `DeveloperFaq.tsx` (7 items), `SolutionComparisonFramework.tsx` (4-card matrix + 9 factors), `diagrams/TechnicalDiagrams.tsx` (774 L, 5 static inline SVG schematics).

---

## 5. Map and Geospatial Capabilities

| Required Atlas Capability | Current Status in `VyomWay` | Verified Evidence |
| :--- | :---: | :--- |
| MMR interactive map | **Not implemented** | Zero map libraries in `package.json`; grep across `src/` returns 0 hits for `google.maps`, `mapbox`, `leaflet`, `MMR`, `Mumbai`. **[Missing implementation]** |
| Metro lines & stations | **Not implemented** | Only generic mentions of "metro station" in marketing copy and conceptual SVGs. **[Missing implementation]** |
| Operational / under-construction / proposed station distinctions | **Not implemented** | No station entities or status enums exist. **[Missing implementation]** |
| Building locations & footprints | **Not implemented** | No building data or geometry. **[Missing implementation]** |
| Housing societies & commercial developments | **Not implemented** | Mentioned generically as target use cases; zero real MMR developments listed. **[Missing implementation]** |
| Roads, railways, waterways & barriers | **Not implemented** | Illustrated only as generic grey road stripes in `MetroToTownshipDiagram` (`TechnicalDiagrams.tsx:66–81`). **[Missing implementation]** |
| Existing pedestrian connections | **Not implemented** | No skywalk/FOB inventory. **[Missing implementation]** |
| Walking routes & distance calculations | **Not implemented** | `approxDistance` is only a free-text optional input on `/contact`. **[Missing implementation]** |
| Catchment analysis & opportunity discovery | **Not implemented** | Zero spatial calculations or discovery pages. **[Missing implementation]** |
| Map provider & ToS compliance | **N/A (No map provider integrated)** | No Google Maps or OSM tiles/APIs are loaded. *(When Google Maps / OSM / Kontur are added later for the Atlas, dual browser/server key restriction, Google Maps attribution/non-caching rules, OSM ODbL 1.0 attribution, and Kontur CC-BY 4.0 attribution will be required.)* |

---

## 6. 3D and Infrastructure Visualisation Capabilities

| Capability | Current Status in `VyomWay` | Verified Evidence |
| :--- | :---: | :--- |
| Photorealistic or 3D city environments | **Not implemented** | Zero WebGL, Three.js, CesiumJS, Mapbox 3D, or Google Photorealistic 3D Tiles. **[Missing implementation]** |
| Building geometry, Metro stations & entrances | **Decorative illustration only** | 10 static `.webp` renders in `public/images/` (41 KB–155 KB each), explicitly captioned *"Conceptual scenario — Illustrative, not a completed VYOMWAY project"* (`src/app/page.tsx:86–128`, `solutions/page.tsx:246`). **[Verified implementation]** |
| FOBs, elevated walkways, skywalks, stairs, lifts, escalators, structural supports & landings | **Decorative 2D SVG / static renders only** | Drawn schematically in `InteractiveCorridorDiagram.tsx:48–137` (4 micro-SVGs) and `MetroToTownshipDiagram` (`TechnicalDiagrams.tsx:18–232`). Not georeferenced, not parametric, not to scale. **[Verified implementation]** |
| Proposed infrastructure anchored to actual coordinates | **Not implemented** | Zero coordinate pairs anywhere in `VyomWay/src/`. **[Missing implementation]** |
| Before-and-after comparisons | **Not implemented** | `/developers` places two unrelated static conceptual WebP images side-by-side (`connectivity-challenge.webp` and `people-connected-city.webp`, `developers/page.tsx:241–273`), not a real site before/after slider. **[Missing implementation]** |
| Interactive model controls & 3D asset storage | **Not implemented** | Zero `.glb`/`.gltf`/`.obj`/`.3dtiles` assets; Firebase Storage unused. **[Missing implementation]** |

**Distinction Verdict:** 100% of current visuals in `VyomWay` are **decorative marketing illustrations and conceptual 2D schematics**, not geospatial or engineering 3D models **[Verified implementation]**.

---

## 7. Existing Data Sources & Data Architecture

| Data Category | Source & Storage | Verified Details |
| :--- | :--- | :--- |
| **Hardcoded Website Content** | TypeScript constants inside page & component files | Brand config (`src/lib/site-config.ts`), navigation, hero copy, solutions, comparison matrix, 13 FAQs, 6 stages, 5 deliverables, 6 partner categories, legal text. Manually edited in Git & redeployed. **[Verified implementation]** |
| **Static Media Assets** | Local `public/images/*.webp` (10 files, ~926 KB total) + `public/favicon*`, `og-image-1200x630.png` | Note: an identical duplicate copy of favicons/OG image also sits unused in root `/images/` (13 files, `images/head-snippet.html`). **[Verified implementation]** |
| **Firebase Data Model** | Single Cloud Firestore collection: `enquiries` | 16 fields (`referenceId`, `fullName`, `organisation`, `designation`, `workEmail`, `contactNumber`, `organisationType`, `projectLocation`, `projectName`, `requirementNature`, `approxDistance`, `projectStage`, `description`, `status`, `source: "vyomway.com"`, `createdAt`). Live Firestore currently holds **3 documents** (`Ss5GrRbr6wnIwDi3oBvc`, `TDqLXq3wXIFYrhAoLDQR`, `cgFkicbr7sbgAXQ8qVi2`). **[Verified implementation]** |
| **External APIs Consumed** | None for content; optional outbound Resend / webhook on enquiry submit | No CMS, no GIS API, no UCI API called anywhere in `VyomWay`. **[Verified implementation]** |
| **UCI Data / APIs Referenced** | **None** | Zero imports, zero fetches, zero references to UCI collections or `/api/briefings`. **[Verified implementation]** |

---

## 8. Participation and Enquiry Functionality

### 8.1 Stakeholder Support Matrix **[Verified implementation]**

| Stakeholder / Participation Type | Supported Today? | Actual Implementation & Limitations |
| :--- | :---: | :--- |
| **Developer Enquiries** | **Yes** | Primary focus of `HomeEnquiryForm` and `ContactForm` (`real_estate_developer`, `township_commercial`). |
| **Commercial Property Owner Enquiries** | **Partial** | Covered under `township_commercial` option; no property/location lookup or parcel binding. |
| **Planner / Engineer / EPC Partner Participation** | **Yes** | Covered under `engineering_consultant`, `epc_contractor`, `technology_provider`, plus `/partnerships` pre-filled links. |
| **Authority / Metro Agency Enquiries** | **Yes** | Covered under `government_public_authority`, `metro_transport_organisation`, plus `/public-infrastructure` pre-filled links. |
| **Resident Enquiries / Commuter Feedback** | **No** **[Missing implementation]** | No "Resident / Commuter" option in `ORGANISATION_TYPES`; form mandates `organisation`, `designation`, and `workEmail`. |
| **Housing Society / RWA Participation** | **No** **[Missing implementation]** | No "Housing Society / CHS / Federation" option in `ORGANISATION_TYPES`; no society committee submission or resolution flow. |
| **Public Feedback on a Connectivity Opportunity** | **No** **[Missing implementation]** | No opportunity pages, comment/feedback threads, or community support signals exist. |
| **Structured Expressions of Interest (EOI)** | **No** **[Missing implementation]** | Only generic free-text enquiry; cannot tie an EOI to a specific Metro station, corridor, or UCI opportunity ID. |

### 8.2 Form Submission, Storage, Confirmation & Admin Access Audit **[Verified implementation]**
- **Validation:** Both client (`ContactForm.tsx:128`, `HomeEnquiryForm.tsx:86–108`) and server (`src/app/api/enquiries/route.ts:100`) validate payloads. Note a subtle mismatch: `HomeEnquiryForm` submits hardcoded placeholders (`designation: "Homepage Enquiry"`, `projectLocation: locationValue || "Not specified"`, `projectName: locationValue || "Not specified"`, `projectStage: "concept_early_planning"`) to satisfy the 12-field `enquirySchema` (`HomeEnquiryForm.tsx:129–144`).
- **Storage vs Simulation:** **Real persistence, NOT simulated.** `POST /api/enquiries` explicitly refuses to fake success: if neither Firestore (`firestore-admin` or `firestore-client`) nor email/webhook dispatch succeeds, it returns HTTP `503 BACKEND_NOT_READY` (`route.ts:195–213`).
- **Confirmation & Acknowledgement:** Displays an on-screen confirmation banner with generated `VW-YYYYMMDD-XXXXXX` reference number (`ContactForm.tsx:188–236`, `HomeEnquiryForm.tsx:167–207`). **Does NOT send an automated acknowledgement email to the submitter** (Resend only emails internal `ENQUIRY_EMAIL_TO` with `reply_to` set to the submitter, `route.ts:43–46`).
- **Admin Access to Submitted Information:** **None in either application.** `VyomWay` has zero login/admin UI; `VyomWay_UCI` does not load or display `enquiries`. Submitted enquiries can currently be inspected **only via the raw Firebase Console** **[Verified implementation]**.

---

## 9. Current Relationship With `VyomWay_UCI`

| Dimension | `VyomWay` (Public Website) | `VyomWay_UCI` (Admin Backend) | Conflict / Gap |
| :--- | :--- | :--- | :--- |
| **Firebase Project (`.firebaserc`)** | `vyomway` | `vyomway` | **SHARED DATABASE** with zero coordination layer! **[Verified implementation]** |
| **`firestore.rules`** | Allows ONLY `enquiries` (public create; `token.admin == true` read/write); denies all else | Defines 32 UCI collections (`token.role`); **omits & denies `enquiries`** | **CRITICAL DEPLOYMENT COLLISION:** Deploying either repo's rules breaks the other repo's Firestore access! **[Verified implementation]** |
| **`firestore.indexes.json`** | 2 composite indexes on `enquiries` | 8 composite indexes on UCI collections (0 on `enquiries`) | Deploying one repo's indexes risks dropping/conflicting with the other's indexes. **[Verified implementation]** |
| **Admin Auth Claim Convention** | `request.auth.token.admin == true` | `request.auth.token.role in ['super_admin', ...]` | Incompatible RBAC claim schemas on the same Firebase Auth instance! **[Verified implementation]** |
| **Data Consumption** | Reads 0 UCI collections / 0 UCI APIs | Reads 0 `enquiries` from `VyomWay` | Completely disconnected despite sharing the same Firestore DB. **[Verified implementation]** |
| **Public Contact Email** | `enquiry@vyomway.com` (`site-config.ts`, `apphosting.yaml`) | `connect@vyomway.com` (`api/briefings/route.ts:242`) | Brand contact email mismatch between public site and shared briefings. **[Verified implementation]** |
| **Client-SDK Enquiry Breakage Proof** | 3 live `enquiries` docs have `addDoc()` auto-IDs (`Ss5GrRbr...`), proving `VyomWay` used the **client SDK fallback** | Deployed `VyomWay_UCI/firestore.rules` blocks client writes to `enquiries` | If UCI's rules are currently live on `vyomway` and `VyomWay`'s production host lacks Admin SDK/Resend keys, `vyomway.com` form submissions are currently broken with 503. **[Verified implementation + Inference from code]** |

---

## 10. Security and Privacy Assessment

| Severity | Finding | Verified Evidence | Impact |
| :---: | :--- | :--- | :--- |
| **CRITICAL** | **Conflicting `firestore.rules` Deployment Across Shared Firebase Project `vyomway`** | `VyomWay/firestore.rules` vs `VyomWay_UCI/firestore.rules` both target `.firebaserc -> "vyomway"`. | Deploying `VyomWay_UCI` breaks `vyomway.com` client-SDK enquiry submission; deploying `VyomWay` locks out all 32 UCI collections! |
| **HIGH** | **No Rate Limiting or Bot Protection on Public `POST /api/enquiries` + Dead-Code Honeypot** | `src/app/api/enquiries/route.ts:98–132` has zero IP/sliding-window rate limiting and no CAPTCHA/Turnstile. Furthermore, `enquirySchema` (`enquiry-schema.ts:144`) enforces `website: z.string().max(0)` *before* the silent honeypot handler at `route.ts:123`, rendering the silent discard unreachable and signalling validation failure to bots. | Trivial automated spam flooding into Firestore `enquiries` (billing & PII noise) and Resend/webhook quota exhaustion. |
| **MEDIUM** | **Internal Infrastructure Details Leaked to Public Users on 503 Error** | `src/components/ContactForm.tsx:314–325` renders Firebase project ID (`vyomway`), `firestore.rules`, `RESEND_API_KEY`, `ENQUIRY_WEBHOOK_URL`, and `/api/enquiries` in the public browser error box when `code === "BACKEND_NOT_READY"`. | Information disclosure of internal stack and misconfiguration state to unauthenticated visitors. |
| **MEDIUM** | **Missing HTTP Security Headers** | `next.config.ts` sets `poweredByHeader: false` but defines no `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, or `Referrer-Policy`. | Reduced clickjacking, MIME-sniffing, and XSS defense-in-depth (especially critical once external map tiles and 3D viewers are added). |
| **MEDIUM** | **Privacy Policy / Compliance Gaps for Future Resident & Public Participation** | `src/app/privacy/page.tsx` is a minimal 4-paragraph B2B notice; lacks DPDP Act (India) consent notice, retention period, grievance officer contact, and cookie/analytics disclosure (despite `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` configured in `apphosting.yaml` & `firebase.ts`). | Insufficient privacy governance if expanding to general public residents and housing societies in MMR. |
| **LOW** | **Hardcoded Firebase Web Config Fallbacks & Duplicate Hosting Configs** | `src/lib/firebase.ts:5–22` and `apphosting.yaml` embed Firebase Web config values (public client identifiers, not server secrets, so low risk, but hardcodes production project `vyomway` even in local dev). Dual `.vercel/` + `apphosting.yaml` risks deployment drift. | Accidental local dev writes directly into production `vyomway` Firestore `enquiries` collection! **[Inference from code]** |

### Security Positives Verified
- Strict Zod input validation on all 12 enquiry fields (`src/lib/enquiry-schema.ts`).
- `VyomWay/firestore.rules` properly enforces write-only public creation (`allow read: if isAdmin()`), strict field allowlists, enum checks, length bounds, and server-timestamp enforcement (`request.resource.data.createdAt == request.time`).
- `robots.ts` disallows `/api/`.

---

## 11. User Experience and Design Review

### Strengths **[Verified implementation]**
- **Strong Visual Discipline & Brand Clarity:** Clean editorial typography (`Manrope` headings, `Inter` body, `IBM Plex Mono` technical labels), restrained navy/blue/orange palette, generous whitespace, and clear honesty about illustrative imagery and technology neutrality.
- **Responsive & Accessible Foundations:** Sticky mobile-friendly `Header` with drawer (`Header.tsx:214–358`), skip-to-content link (`Header.tsx:45`), proper ARIA attributes (`aria-expanded`, `aria-invalid`, `role="alert"`, `role="status"`), keyboard Escape dismissal, `prefers-reduced-motion` media query (`globals.css:59–74`), and well-sized WebP assets (41–155 KB).

### Most Important UX Problems (Against the Intended Urban Connectivity Atlas Vision)
1. **Strictly Developer-Only Tone — Alienates the Public & Housing Societies:** The headline (*"Developing Better Connections Around Your Development"*), navigation (*"For Developers"*), FAQs, and contact forms speak exclusively to real-estate developers and corporate sponsors. An MMR resident, daily Metro commuter, or housing society secretary visiting `vyomway.com` has no clear entry point or language explaining how they can explore their station or participate **[Verified implementation]**.
2. **Zero Real Geography or Concrete Examples:** Visitors never see Mumbai, Thane, Mira-Bhayandar, Andheri, BKC, or a single real Metro station. Every single visual is captioned *"Conceptual scenario — Illustrative, not a completed VYOMWAY project"*, making the venture feel abstract rather than grounded in real MMR connectivity bottlenecks **[Verified implementation]**.
3. **Metro Connectivity Is Secondary Instead of Front-and-Center:** Metro connectivity is buried as Application `01` of 4 and inside generic copy rather than being the hero exploration experience of an MMR Urban Connectivity Atlas **[Verified implementation]**.
4. **No Discoverable Map or Interactive Exploration:** The only interactive visual on the entire site is `InteractiveCorridorDiagram` (a 4-tab schematic icon strip). Visitors cannot search their neighbourhood, inspect walking detours/barriers, or see how proposed links help their community **[Verified implementation]**.
5. **Layout & Navigation Inconsistencies:**
   - Container width jumps between `max-w-[1220px]` (`/`, `/solutions`, `/developers`, `Header`, `Footer`) and `max-w-[1380px]` (`/approach`, `/about`, `/compare-solutions`, `/public-infrastructure`, `/partnerships`, `/contact`, `PageHero`, `CtaBand`) **[Verified implementation]**.
   - `/public-infrastructure`, `/partnerships`, and `/compare-solutions` are omitted from top-level navigation links, hurting discoverability **[Verified implementation]**.
   - Horizontal overflow risk on mobile for the 5 SVG diagrams in `TechnicalDiagrams.tsx` (uses `min-w-[740px]`–`min-w-[780px]` inside `overflow-x-auto` with no scroll affordance hint) **[Verified implementation]**.

---

## 12. Integration Opportunities With `VyomWay_UCI`

Because `VyomWay` is already a Next.js 16 App Router application with Tailwind CSS v4, TypeScript, and Firebase Admin SDK configured, it is structurally well-suited to evolve into the public **MMR Urban Connectivity Atlas** frontend consuming curated, published outputs from `VyomWay_UCI`:

1. **Dynamic Public Atlas & Opportunity Pages Generated From Published UCI Projections:**
   - `/atlas` — Interactive MMR Metro & Connectivity Atlas (map-first exploration).
   - `/corridors/[slug]` (or `/stations/[slug]`) — Individual published Metro station & corridor pages (station status, verified directional catchment context, existing vs proposed pedestrian access, barrier summary, Kontur/OSM attribution, and community participation CTA).
   - `/opportunities/[slug]` — Published, human-verified connectivity gap & preliminary infrastructure concept pages (rendered strictly from sanitized UCI published snapshots, never raw internal `opportunities` or `properties`).
   - `/precedents` — Verified Mumbai real-world connectivity precedents (sourced from curated `precedentProjects`).
2. **Consuming a Dedicated Public API / Published Projection Layer:**  
   `VyomWay` Server Components (`async function Page()`) can read curated **Published Projections** (either via UCI's dedicated read-only public API or via read-only Firestore collections like `publicCorridors`, `publicOpportunities`, `publicPrecedents` fetched server-side via Firebase Admin SDK) with Next.js Incremental Static Regeneration (`revalidate` / `revalidateTag`) so UCI admin publish/withdraw events update `vyomway.com` automatically without manual code edits or redeploys.
3. **Displaying Approved 3D Assets, Maps & Project Concepts:**  
   Public opportunity/corridor pages can fetch approved sanitized GeoJSON overlays, hero renders, and `.glb`/`.gltf` conceptual 3D models from a dedicated public-read Firebase Storage prefix (e.g., `public-published/{slug}/{version}/*`) managed exclusively by UCI admins.
4. **Routing Public Participation & Feedback Back Into UCI:**  
   Extending `POST /api/enquiries` (or adding `POST /api/participate`) with typed stakeholder categories (`resident`, `housing_society`, `developer`, `commercial_owner`, `planner_engineer`, `authority`) and optional `corridorSlug` / `opportunitySlug` links allows structured submissions to land directly in an authenticated **UCI Inbound Participation Triage Queue** while keeping all submitter PII strictly private (`allow read: if false` for public users).
5. **Keeping Confidential UCI Data Strictly Private:**  
   `VyomWay` must **never** receive client read access to internal UCI collections (`properties`, `participationAssessments`, `consortiums`, `developers`, `contacts`, `outreachPlans`, `projectReadinessPlans`, `developerBriefings`, `activityLogs`, `users`). All public reads should come exclusively from explicitly published projection documents validated by allow-list mappers in UCI.

---

## 13. Missing Capabilities (Gap Summary Against Intended Atlas Experience)

| Area | Missing Capabilities in `VyomWay` |
| :--- | :--- |
| **Geospatial / Atlas** | Interactive MMR map engine (e.g., Google Maps JS API or MapLibre GL), Metro line/station layers (Operational / Under-Construction / Proposed), station/locality search, catchment & walking detour display, barrier highlights, existing vs proposed route visual overlay. |
| **3D Visualisation** | 3D city/terrain context (e.g., Google Photorealistic 3D Tiles or CesiumJS/Deck.gl/Three.js), coordinate-anchored conceptual skywalk/FOB/lift/escalator models, interactive orbit/camera presets, before-and-after comparison viewer. |
| **Dynamic Content & UCI Integration** | Dynamic routes (`/atlas`, `/stations/[slug]`, `/opportunities/[slug]`, `/precedents`), public data-fetching layer consuming UCI published projections, on-demand ISR webhook (`/api/revalidate`), dynamic sitemap generation from published slugs. |
| **Public & Multi-Stakeholder Participation** | Resident & commuter feedback/support forms, Housing Society / RWA participation pathway, location-linked Expression of Interest (EOI) tied to specific corridors/opportunities, automated submitter confirmation email, rate-limiting & bot protection (Cloudflare Turnstile / distributed rate limiter). |
| **Governance, Ops & Security** | Unified `firestore.rules` & `firestore.indexes.json` governance across `VyomWay` and `VyomWay_UCI`, standardized RBAC claims, single canonical hosting target (Vercel vs App Hosting), HTTP security headers, automated test suite, DPDP-compliant privacy policy, consistent `enquiry@vyomway.com` / `connect@vyomway.com` contact alignment. |

---

## 14. Recommended Next-Stage Architecture (Recommendations Only — No Implementation)

### 14.1 Immediate Stabilisation (Before Building Atlas Features)
1. **Resolve the Shared-Firebase Rules & Indexes Collision Immediately:** Designate **one canonical repository** (recommended: `VyomWay_UCI` or a dedicated `vyomway-infra` rules folder) as the sole source of truth for `firestore.rules` and `firestore.indexes.json` on project `vyomway`. Include `match /enquiries/{enquiryId}` inside the unified ruleset, harmonize admin claim checks (`role in ['super_admin', 'administrator']` instead of conflicting `admin == true`), and configure Firebase Admin credentials on `VyomWay`'s production host so `/api/enquiries` never depends on unauthenticated client-SDK writes.
2. **Harden `/api/enquiries`:** Add distributed rate limiting + bot challenge (e.g., Cloudflare Turnstile), fix the unreachable honeypot check (`website` validation order), strip internal env-var names from `ContactForm.tsx`'s 503 error message, and pick one canonical hosting platform (Vercel *or* Firebase App Hosting — retire the unused config).
3. **Align Contact & Privacy Foundations:** Standardize contact email across both apps (`enquiry@vyomway.com` vs `connect@vyomway.com`) and expand `/privacy` for Indian DPDP compliance ahead of public resident participation.

### 14.2 Target Public-Atlas Architecture (`VyomWay` + `VyomWay_UCI`)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  VyomWay_UCI (Private Admin & GIS Intelligence Workbench)                  │
│  • Internal 32 collections (STRICTLY PRIVATE — zero public read access)    │
│  • Human verification + Editorial Approval + "Publish / Withdraw" action   │
│  • Inbound Triage Queue reading `enquiries` & `publicSubmissions`          │
└───────────────────────────────┬──────────────────────────▲─────────────────┘
                                │ Publish curated          │ Inbound EOI /
                                │ allow-listed snapshot    │ feedback / enquiry
                                ▼                          │ (write-only API)
┌────────────────────────────────────────────────────────────────────────────┐
│  SHARED PUBLICATION BOUNDARY (Dedicated Projections + Public Assets)       │
│  • Firestore: `publicCorridors/{slug}`, `publicOpportunities/{slug}`,      │
│    `publicPrecedents/{slug}`, `publicRegions/{id}` (read-only projections) │
│  • Storage: `public-published/{slug}/{version}/*` (renders, GeoJSON, GLB)  │
│  • Firestore: `enquiries` / `publicSubmissions` (Admin-SDK write-only;     │
│    UCI-admin read/triage only; NEVER publicly readable)                    │
└───────────────────────────────┬──────────────────────────▲─────────────────┘
                                │ Server-side fetch +      │ Validated, rate-
                                │ ISR revalidate webhook   │ limited POST APIs
                                ▼                          │
┌────────────────────────────────────────────────────────────────────────────┐
│  VyomWay (Public MMR Urban Connectivity Atlas — vyomway.com)               │
│  • `/` — Dual-clarity Hero (Public Metro Atlas + Developer Project Dev)    │
│  • `/atlas` — Interactive MMR 2D/3D Metro Connectivity Explorer            │
│  • `/stations/[slug]` & `/opportunities/[slug]` — Published Concept Pages  │
│  • `/participate` — Role-tailored paths (Resident, Society, Developer,     │
│    Commercial Owner, Planner/EPC, Authority)                               │
│  • Existing corporate pages (`/solutions`, `/developers`, `/approach`, etc.)│
└────────────────────────────────────────────────────────────────────────────┘
```

### 14.3 Phased Evolution Roadmap (Recommended Sequence)
- **Phase 1 — Stabilise & Connect Inbound:** Unify `firestore.rules`, harden `/api/enquiries`, build UCI's `enquiries` triage view, and add Housing Society / Resident stakeholder options to `VyomWay`'s participation forms.
- **Phase 2 — Published Data Contract & 2D MMR Atlas:** Stand up UCI's editorial Publish/Withdraw workflow producing `publicCorridors` + `publicOpportunities` snapshots (strictly after fixing UCI's data quality issues); launch `/atlas` and `/stations/[slug]` on `VyomWay` with real verified MMR Metro stations, directional catchments, existing vs proposed walking routes, and ISR revalidation.
- **Phase 3 — 3D Visualisation & Interactive Public Participation:** Introduce public Firebase Storage asset management for curated conceptual 3D models (`.glb`/`.gltf` over MapLibre/CesiumJS or Google Photorealistic 3D Tiles) on priority flagship corridors, with before/after concept toggles and corridor-linked resident/society/developer EOI submission flowing directly into UCI's Participation Intelligence module.

---

## 15. Important Source Files, Routes and Components

### Configuration, Deployment & Firebase Rules
- [package.json](file:///Users/sk/Documents/Apps/VyomWay/package.json) — Dependencies (`next` 16.5.0, `react` 19.1.0, `firebase` 11.10.0, `firebase-admin` 13.4.0, `zod` 3.25.76; zero map/3D packages)
- [next.config.ts](file:///Users/sk/Documents/Apps/VyomWay/next.config.ts) — Image formats & Next config (no custom security headers)
- [firebase.json](file:///Users/sk/Documents/Apps/VyomWay/firebase.json), [.firebaserc](file:///Users/sk/Documents/Apps/VyomWay/.firebaserc), [apphosting.yaml](file:///Users/sk/Documents/Apps/VyomWay/apphosting.yaml), [.vercel/project.json](file:///Users/sk/Documents/Apps/VyomWay/.vercel/project.json) — Shared `vyomway` Firebase project & dual Vercel / App Hosting configuration
- [firestore.rules](file:///Users/sk/Documents/Apps/VyomWay/firestore.rules) & [firestore.indexes.json](file:///Users/sk/Documents/Apps/VyomWay/firestore.indexes.json) — `enquiries`-only ruleset conflicting directly with `VyomWay_UCI/firestore.rules`

### Backend API & Firebase Libraries
- [src/app/api/enquiries/route.ts](file:///Users/sk/Documents/Apps/VyomWay/src/app/api/enquiries/route.ts) — Sole backend API route (Admin SDK → Client SDK fallback, Resend/webhook dispatch, dead-code honeypot, missing rate limiter)
- [src/lib/enquiry-schema.ts](file:///Users/sk/Documents/Apps/VyomWay/src/lib/enquiry-schema.ts) — Zod 12-field B2B enquiry schema (no resident or housing society types)
- [src/lib/firebase.ts](file:///Users/sk/Documents/Apps/VyomWay/src/lib/firebase.ts) & [src/lib/firebase-admin.ts](file:///Users/sk/Documents/Apps/VyomWay/src/lib/firebase-admin.ts) — Firebase client (with hardcoded `vyomway` fallback & unused `getFirebaseAnalytics`) and Admin SDK loaders
- [src/lib/site-config.ts](file:///Users/sk/Documents/Apps/VyomWay/src/lib/site-config.ts) — Brand config (`enquiry@vyomway.com`), navigation items, brand palette

### Key Pages & Components
- [src/app/layout.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/layout.tsx), [src/app/globals.css](file:///Users/sk/Documents/Apps/VyomWay/src/app/globals.css), [src/app/robots.ts](file:///Users/sk/Documents/Apps/VyomWay/src/app/robots.ts), [src/app/sitemap.ts](file:///Users/sk/Documents/Apps/VyomWay/src/app/sitemap.ts) — Root layout, JSON-LD SEO, design tokens, crawl config
- [src/app/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/page.tsx) — Homepage (688 lines, 10 sections)
- [src/app/solutions/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/solutions/page.tsx) & [src/app/compare-solutions/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/compare-solutions/page.tsx) — Solutions catalogue & 4-option comparison
- [src/app/developers/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/developers/page.tsx) — Developer roadmap, deliverables & FAQ
- [src/app/approach/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/approach/page.tsx), [src/app/public-infrastructure/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/public-infrastructure/page.tsx), [src/app/partnerships/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/partnerships/page.tsx), [src/app/about/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/about/page.tsx) — Static corporate pages
- [src/app/contact/page.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/app/contact/page.tsx), [src/components/ContactForm.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/ContactForm.tsx), [src/components/HomeEnquiryForm.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/HomeEnquiryForm.tsx) — Enquiry UIs & error handling
- [src/components/InteractiveCorridorDiagram.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/InteractiveCorridorDiagram.tsx) & [src/components/diagrams/TechnicalDiagrams.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/diagrams/TechnicalDiagrams.tsx) — Conceptual 2D SVG visuals
- [src/components/Header.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/Header.tsx) & [src/components/Footer.tsx](file:///Users/sk/Documents/Apps/VyomWay/src/components/Footer.tsx) — Navigation chrome & mobile drawer
