# VYOMWAY — Developer Engagement Experience: Final Pre-Sales Improvements & Founder Demonstration

**Date:** 2026-12-28  
**Repositories:**
1. `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0)
2. `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)

**Firebase Project:** `vyomway`  
**Deployment Status:** **NOT DEPLOYED** (No production deployment, no production `firestore.rules` or `storage.rules` changes, no test data written to production Firestore.)

---

## 1. Summary of Pre-Sales Improvements Implemented

### A. Fixed Commercial Workflow (`VyomWay_UCI`)
- **Public Proposal URL Sharing Fixed (`src/app/api/workbench/proposals/route.ts`, `src/app/proposals/page.tsx`):** Every generated proposal now emits and copies the public website URL on the singular route (`${NEXT_PUBLIC_VYOMWAY_PUBLIC_URL}/proposal/${accessToken}`, defaulting to `https://vyomway.com/proposal/${accessToken}`). Fixed the `"unsuryeyed"` typo to `"unsurveyed"`.
- **Full Opportunity → Proposal Flow (`src/lib/workbench/schema.ts`, `src/app/proposals/page.tsx`):** Selecting a `/workbench` opportunity in `/proposals` now populates `developmentName`, `metroStationName`, `locationLabel`, `existingSiteConditions`, `walkingDistanceMeters`, `walkingTimeMinutes`, `mapContext` (station + development coordinates for the Leaflet map), `verifiedSitePhotographs` (strictly `verifiedOnSite === true` only), non-confidential `costRanges`, and `approvalDependencies`, while stripping all `internalAnalystNotes` and `confidentialInternalOnly` cost lines.
- **CRM Connected to Opportunities, Proposals & Inbound Enquiries (`src/app/crm/page.tsx`, `src/components/publications/SubmissionsTriageTab.tsx`):**
  - Added `linkedOpportunityId` dropdown, `designation`, `verifiedBusinessPhone`, and `meetingOutcome` per outreach interaction.
  - Added **Follow-Up Visibility**: overdue follow-up alert banner, red `OVERDUE FOLLOW-UP` card badges, and `"Due / Overdue"` filter sorted chronologically by `followUpDate`.
  - Added **Proposal Views Rollup** directly on CRM cards (view count across linked proposals).
  - Added **"Inbound Developer Enquiries"** tab inside `/crm` displaying ALL developer meeting fields (`fullName`, `designation`, `workEmail`, `contactNumber`, `projectName`, `projectLocation`, `metroStation`, `requestIntent`, `preferredContactMethod`, `proposalReferenceId`) with one-click **"Add to CRM"** conversion.
- **Workbench Sorting & UI Polish (`src/app/workbench/page.tsx`, `src/components/layout/AppShell.tsx`):** Added `"Closest to Paid Feasibility"` stage sorting (`SortMode`) and replaced the misleading legacy `"MMR Focus"` dropdown on workbench routes with a clean workflow indicator.

### B. Mobile Site Assessment & Secure Photo Pipeline (`VyomWay_UCI` & `VyomWay`)
- **Authenticated Site Photo Upload (`VyomWay_UCI/src/app/api/workbench/photos/route.ts`):** Validates RBAC (`manage_workbench_opportunities`), MIME type (`image/jpeg`, `image/png`, `image/webp`), file magic bytes, and <= 10 MB size; stores privately in Firebase Storage `site-assessments/{opportunityId}/{photoId}.{ext}` with attribution, capture date, opportunity ID, optional GPS, and verification status.
- **Mobile Field Panel (`VyomWay_UCI/src/components/workbench/SiteVisitFieldPanel.tsx`):** Added one-tap browser GPS capture (`navigator.geolocation.getCurrentPosition`) to pin Metro station or development coordinates, quick site-visit & weather field-note log (`siteVisitLogs`), `siteVerificationDate` picker, and mobile camera-ready photo uploader (`capture="environment"`).
- **Secure Token-Gated Photo Serving (`VyomWay_UCI/src/app/api/workbench/proposals/[token]/photo/route.ts` & `VyomWay/src/app/api/proposals/[token]/photo/route.ts`):** Firebase Storage site photos remain private (`storage.rules` untouched). When a developer unlocks `/proposal/[token]`, the server issues short-lived (1-hour) HMAC-SHA256 photo grants bound to `proposalId | photoId | exp` and strips raw `storagePath` from browser JSON. The photo proxy enforces active token (non-revoked, non-expired), valid HMAC signature, and allow-list `photoId` membership before streaming bytes (`Cache-Control: private, no-store`).

### C. Executive Private Developer Proposal (`VyomWay/src/components/proposal/PrivateProposalView.tsx`)
- Upgraded to tell the 10-part executive visual story with a prominent **Epistemic Clarity Legend** (`Verified Fact` | `Site Observation` | `Assumption / Subject to Survey` | `Preliminary Concept — Not Engineered`), executive navy cover header, interactive 2D Leaflet map (`ProposalRouteMap`), attributed real site photographs, structured comparison of at-grade/covered/elevated/FOB/skywalk options, contextual visual slot (strictly captioned *"Illustrative preliminary concept — subject to site survey, engineering assessment and statutory approvals."*), non-guaranteed benefits with limitations, feasibility/unknowns/statutory dependencies, VYOMWAY 4-stage owner-side diagram strip, and embedded pre-filled `DeveloperMeetingForm`.

### D. Security & Passcode Hardening
- **Per-Proposal Salted `scrypt` Passcode Storage (`src/lib/workbench/proposal-security.ts` & `VyomWay/src/app/api/proposals/[token]/route.ts`):** Upgraded from unsalted SHA-256 to `scrypt$<16-byte-salt>$<32-byte-key>` verified via `crypto.timingSafeEqual` (backward-compatible with legacy SHA-256 hashes), and raised minimum passcode length from 4 to 6 characters.
- **Passcode Brute-Force Rate Limiting:** Enforced **5 attempts per IP + token per 15 minutes (`HTTP 429`)** in BOTH `VyomWay_UCI` (`checkProposalPasscodeRateLimit`) and `VyomWay` (`checkDistributedRateLimit`).

---

## 2. Founder-Oriented End-to-End Demonstration (Realistic Test Development)

**Test Development:** `[TEST] Andheri East Commercial Park ↔ SEEPZ Metro Station (Line 3 Aqua)`  
**Automated E2E Proof:** Executed in `VyomWay_UCI/src/lib/__tests__/founder-journey-e2e.test.ts` and `VyomWay/src/lib/__tests__/developer-repositioning.test.ts` (zero production Firestore writes).

| Journey Step | Action Executed | Observed Result | Honest Status |
| :--- | :--- | :--- | :--- |
| **1. Create opportunity** | `POST /api/workbench/opportunities` with SEEPZ Metro Station, Andheri East Commercial Park, verified ownership, 340m / 5-min walk, 2 road crossings, and planted `internalAnalystNotes`. | Stored (`201`), assigned `oppId`, transparent assessment computed with `isEngineeringFeasible: false`. | **Integration tested** |
| **2. Record site visit & GPS** | Updated opportunity with `siteVerified: true`, `siteVerificationDate: "2026-12-28"`, GPS `(19.1251, 72.8768)`, and field-walk log (`09:30 AM peak`). | Saved (`200`) with immutable `activityLogs` entry; GPS browser API wired in `SiteVisitFieldPanel.tsx`. | **Integration tested** *(API)* / **Unit tested** *(UI)* |
| **3. Upload verified photograph** | Tested `viewer` (`403`), forged non-PNG bytes (`400`), and valid PNG upload (`201`) to `site-assessments/{oppId}/{photoId}.png` with caption, attribution, capture date, GPS, and `verifiedOnSite: true`. | Stored in Storage bucket; unverified/forged/unauthorised attempts blocked. | **Integration tested** *(mocked Storage)* / **Configuration required** *(live bucket & `storage.rules`)* |
| **4. Develop alternatives** | Recorded 3 comparative alternatives: Option A (At-Grade Raised Crossing), Option B (Covered At-Grade Walkway), Option C (Elevated Pedestrian Link / FOB), each stamped `PRELIMINARY CONCEPT — NOT SURVEYED / NOT ENGINEERED / NOT APPROVED`. | Saved (`200`) and ordered cleanly in `/workbench` (`Closest to Paid Feasibility`). | **Integration tested** |
| **5. Create passcode-protected proposal** | Short 4-char passcode rejected (`400`); 9-char passcode (`SEEPZ2026`) accepted (`201`), hashed with salted `scrypt$...`, returned `publicShareUrl: https://vyomway.com/proposal/<48-hex-token>`, and stripped `internalAnalystNotes`. | Confirmed `scrypt$` hash stored, public singular URL returned, zero internal notes in snapshot. | **Integration tested** |
| **6. Open public link, test rate limit & secure photo** | Opened `/api/proposals/[token]` without passcode (`401`); simulated 5 wrong guesses from brute-force IP (`401`) -> 6th attempt blocked (`429`); legitimate IP unlocked with `SEEPZ2026` (`200`), received signed `/api/proposals/<token>/photo?photoId=...&exp=...&sig=...` URL (raw `storagePath` stripped!). Unsigned photo request blocked (`401`); valid signed photo request streamed PNG bytes (`200`, `Cache-Control: private, no-store`). | All security controls, rate limiting, and photo permissions verified end-to-end. | **Integration tested** *(in-process)* / **Configuration required** *(live deployed staging HTTP)* |
| **7. Submit meeting request from proposal** | Verified `DeveloperMeetingForm` schema & `POST /api/enquiries` persistence with `proposalReferenceId`, `metroStation: "SEEPZ Metro Station"`, `requestIntent: "paid_feasibility_proposal"`, `contactNumber: "+91 98200 12345"`, `preferredContactMethod: "video_meeting"`. | Validated & persisted into `enquiries/{refId}` (`201`). | **Integration tested** *(mocked Admin DB)* / **Configuration required** *(live Firebase Admin + Resend)* |
| **8. Receive enquiry in CRM & track follow-up** | Retrieved enquiry via `GET /api/admin/submissions` (`200`, all new fields present), converted into linked CRM stakeholder (`POST /api/workbench/crm` -> `201`) with `linkedOpportunityId: oppId`, `designation`, `verifiedBusinessPhone`, and `followUpDate: "2026-12-30"`. | Linked cleanly to opportunity, shows proposal views & follow-up alert in `/crm`. | **Integration tested** |
| **9. Revoke & expire proposal** | Called `PATCH /api/workbench/proposals` (`revoke` -> `200`); verified BOTH proposal endpoint AND previously issued signed photo URL immediately returned `403`, and expired timestamp returned `410`. | Immediate access revocation across proposal JSON and photo stream verified. | **Integration tested** |

---

## 3. Build & Automated Test Evidence

| Repository | Command | Result |
| :--- | :--- | :--- |
| **`VyomWay_UCI`** | `npm run typecheck` | **PASSED** (0 errors) |
| **`VyomWay_UCI`** | `npm run test` | **PASSED — 5 test files / 23 tests passed** (`founder-journey-e2e.test.ts`, `workbench-repositioning.test.ts`, `phase2-security-e2e.test.ts`, `public-publication.test.ts`, `uci-core.test.ts`) |
| **`VyomWay_UCI`** | `npm run build` | **PASSED — 52 / 52 routes compiled** |
| **`VyomWay`** | `npm run typecheck` | **PASSED** (0 errors) |
| **`VyomWay`** | `npm run lint` | **PASSED** (0 errors, 0 warnings) |
| **`VyomWay`** | `npm run test` | **PASSED — 3 test files / 17 tests passed** (`developer-repositioning.test.ts`, `phase2-e2e-consumer.test.ts`, `public-atlas.test.ts`) |
| **`VyomWay`** | `npm run build` | **PASSED — 24 / 24 routes compiled** |

---

## 4. Honest Readiness Classification — What Still Stands Between Here & Live Commercial Use

| Item | Classification | Exact Remaining Requirement |
| :--- | :--- | :--- |
| **Workbench, Mobile Field Panel, CRM, Proposals API & Security Controls** | **Integration tested** | All route handlers, schemas, RBAC, `scrypt` passcodes, 429 rate limits, and token-gated photo streaming pass automated integration tests. |
| **Staging Deployment & Live Browser Walkthrough (Desktop + Mobile + Print-to-PDF)** | **Configuration required** | Neither app is deployed to staging/production yet. Requires provisioning production/staging env vars (`NEXT_PUBLIC_VYOMWAY_PUBLIC_URL`, Firebase Admin keys, `FIREBASE_STORAGE_BUCKET`, `CRON_SECRET`, `UCI_PUBLIC_API_KEY`, `UCI_REVALIDATE_SECRET`, Resend, Turnstile, Upstash) and executing a live phone-to-laptop smoke test on staging before sending link #1 to a developer. |
| **Firebase Storage Rules Deployment (`storage.rules`) & `isValidEnquiry` Rules Alignment** | **Configuration required** | `storage.rules` and unified `firestore.rules` (plus adding the 4 new `DeveloperMeetingForm` fields to `isValidEnquiry`) have not been deployed to production `vyomway` pending explicit owner approval. |
| **Live Resend Email Delivery (`enquiry@vyomway.com`)** | **Configuration required** | Requires Resend API key and `vyomway.com` DNS (SPF/DKIM) verification. |
| **Real Mumbai Metro Opportunity Field Data** | **Not implemented** *(manual founder work)* | Zero real opportunities in live Firestore are field-verified yet; founder/analyst must walk the first 3–5 target commercial sites and capture real photos and verified facts. |
| **Automated Email Follow-Up Reminders (Cron)** | **Not implemented** | Follow-up overdue banners and filters work inside `/crm`; automated morning digest emails for overdue follow-ups are not implemented (intentionally kept simple for v1). |
