# VYOMWAY — Developer Website Repositioning Audit

**Date:** 2026-12-28  
**Repository:** `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)  
**Administrative Backend:** `/Users/sk/Documents/Apps/VyomWay_UCI`  
**Shared Firebase Project:** `vyomway`

---

## 1. Current Website Inventory

The existing `VyomWay` Next.js 16 application contains 23 routes:
- **Brand & Corporate Pages:** `/`, `/about`, `/approach`, `/solutions`, `/compare-solutions`, `/developers`, `/public-infrastructure`, `/partnerships`, `/contact`, `/privacy`, `/terms`.
- **Phase 1 Public Atlas & Participation Pages:** `/atlas` (2D Leaflet + OpenStreetMap), `/stations`, `/stations/[slug]`, `/corridors/[slug]`, `/opportunities`, `/opportunities/[slug]`, `/precedents`, `/participate`.
- **Hardened Server-Side APIs:**
  - `POST /api/enquiries` — Zod-validated, Firebase Admin SDK persistence into `enquiries`, honeypot, 32 KB limit, distributed rate limiting (`Upstash` -> Firestore Admin `rateLimitBuckets` -> memory), duplicate suppression, optional Turnstile, optional Resend email notifications & submitter acknowledgement.
  - `POST /api/participate` — Multi-stakeholder participation intake into `publicSubmissions`.
  - `POST /api/revalidate` — HMAC-SHA256 authenticated webhook receiver with immediate `{ expire: 0 }` invalidation on `withdraw`/`archive`.
- **UCI Public API v1 Consumer:** `src/lib/public-api/{client,schemas,regions,stations,corridors,opportunities,precedents,atlas}.ts`.
- **Visual Assets:** Architectural WebP imagery in `public/images/` (`hero-urban-connectivity.webp`, `elevated-walkway.webp`, `integrated-access-terminal.webp`, `township-connectivity.webp`, `engineering-integration.webp`, `structural-engineering.webp`, `connectivity-challenge.webp`, `urban-infrastructure-future.webp`, `people-connected-city.webp`).

---

## 2. Repositioning Disposition Matrix

| Element | Action | Rationale |
| :--- | :--- | :--- |
| **Brand Palette, Typography, Logo, Legal Pages (`/privacy`, `/terms`), `/about`, `/partnerships`, `/public-infrastructure`, `/compare-solutions`** | **RETAIN** | Strong architectural visual identity (`#082B55`, `#0879B9`, `#F58220`, `#454B54`, `Manrope` / `Inter` / `IBM Plex Mono`) and DPDP-aware legal base. |
| **Firebase Admin SDK, Rate Limiter, Turnstile, `/api/enquiries`, `/api/participate`, `/api/revalidate`, UCI Public API v1 Client** | **RETAIN & EXTEND** | Hardened security infrastructure; preserve full backward compatibility with UCI Public API v1 while extending `/api/enquiries` to support the developer meeting request workflow cleanly. |
| **Header Navigation (`Header.tsx`, `site-config.ts`) & Footer (`Footer.tsx`)** | **MODIFY** | Rework primary navigation to developer-engagement IA: `Home`, `Our Approach`, `Connectivity Solutions`, `For Developers`, `Project Development`, `About`, `Contact` + primary CTA `"Discuss a Development"`. Move Atlas/Opportunities/Participate to a secondary footer research section. |
| **Homepage (`src/app/page.tsx`)** | **MODIFY** | Reposition hero to *"Your development. Better connected to Metro."* with primary CTA *"Discuss a Development"* and secondary CTA *"Explore Our Approach"*, architectural imagery with conceptual disclosure, *"How We Develop a Connectivity Project"* credibility section, developer value framing (no guaranteed commercial returns), solution overview, and direct developer meeting request form. |
| **Connectivity Solutions (`src/app/solutions/page.tsx`)** | **MODIFY** | Refocus clearly around the 6 primary Metro pedestrian connectivity categories: Direct Metro connectivity, FOBs, Skywalks, Covered pedestrian links, Elevated pedestrian connections, and Integrated pedestrian access for new developments — detailing problem solved, suitability, site constraints, engineering/authority dependencies, and explicitly stating that at-grade/non-structural solutions are sometimes better than elevated structures. |
| **For Developers (`src/app/developers/page.tsx`)** | **MODIFY** | Elevate as a core conversion page articulating realistic developer benefits (no guaranteed leasing/sales/value appreciation claims), site-economics framing, and the clear 7-step engagement process from property identification to paid feasibility and delivery coordination. |
| **Project Development Process (`src/app/project-development/page.tsx` + `src/app/approach/page.tsx`)** | **ADD / ALIGN** | Create dedicated `/project-development` explaining VYOMWAY's 6-stage owner-side role (`Opportunity screening` → `Project implementation coordination`) and strict role boundary separating VYOMWAY from licensed structural engineers, architects, traffic consultants, statutory authorities, EPC contractors, and safety/inspection professionals. Align `/approach` with *"How We Develop a Connectivity Project"*. |
| **Private Developer Proposals (`src/app/proposal/[token]/page.tsx` + `src/app/api/proposals/[token]/route.ts`)** | **ADD** | High-priority editorial presentation template accessible ONLY via controlled private token (passcode, expiry, revocation enforced server-side, `noindex/nofollow`), supporting all 17 proposal elements, hiding sections automatically when unavailable (zero invented values), labelling all assumptions and concept imagery (*"Illustrative preliminary concept — subject to site survey, engineering assessment and statutory approvals."*), and embedding a direct developer meeting request form. |
| **Developer Meeting Conversion (`src/components/DeveloperMeetingForm.tsx`, `src/lib/enquiry-schema.ts`, `src/app/contact/page.tsx`, `src/app/api/enquiries/route.ts`)** | **MODIFY / EXTEND** | Extend existing hardened `/api/enquiries` (backward-compatible with existing fields) to capture Metro station, preferred contact method, and explicit request intent (`Initial discussion`, `Site walkthrough`, `Preliminary connectivity assessment`, `Paid feasibility proposal`), preserving `enquiry@vyomway.com` and Firebase Admin persistence. |
| **SEO, Metadata & Sitemap (`src/app/layout.tsx`, `src/app/sitemap.ts`)** | **MODIFY** | Focus titles, descriptions, keywords, and JSON-LD on developer & pedestrian infrastructure search intent (Metro connectivity for commercial developments, FOB/skywalk development, private development Metro access) without keyword stuffing; prioritize developer routes in `sitemap.ts` while retaining dynamic published UCI slugs and strictly excluding private `/proposal/*` routes. |
| **Public Atlas (`/atlas`, `/stations`, `/corridors`, `/opportunities`, `/precedents`, `/participate`)** | **DE-EMPHASISE (RETAIN)** | Removed from primary header navigation; remain fully functional and linked subtly under secondary research links in Footer for backward compatibility and future verified public data. |
