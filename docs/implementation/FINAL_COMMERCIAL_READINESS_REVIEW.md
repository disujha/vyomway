# VYOMWAY — Final Commercial Usability & Readiness Review

**Date:** 2026-12-28  
**Perspective:** Founder personally using `VyomWay_UCI` and `VyomWay` to identify private developments near Metro stations, conduct field walkthroughs, run developer outreach, send private proposals, and convert meetings into paid feasibility assignments.  
**Repositories Reviewed:**
1. `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0)
2. `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0)

**Firebase Project:** `vyomway` (**NOT DEPLOYED**; zero production changes made during this review.)

---

## Classification Key

- **Verified working** — Verified end-to-end in live/running infrastructure or live datastore.
- **Integration tested** — Verified across multi-step API/route handler or Firebase Emulator integration tests, but not yet verified on deployed production hosts.
- **Unit tested only** — Verified via isolated schema/function/mocked-DB tests only.
- **Requires manual configuration** — Code exists, but requires environment variables, secrets, Firebase claims, or external service setup before working in production.
- **Not implemented** — Missing from UI, API, or infrastructure.
- **Requires owner decision** — Blocked on a business, legal, commercial, or domain decision by the founder.

---

## 1. Executive Founder Verdict

**Can you use VYOMWAY today to run your first real developer sales engagement?**  
**Almost — the core commercial architecture, security guardrails, public developer website, and 12-section private proposal system are built and tested, BUT six concrete founder-workflow gaps must be closed (mostly small UI/wiring fixes, not rewrites) before your first real field-to-proposal-to-meeting cycle is frictionless.**

Specifically, if you walked out to a real Mumbai Metro station tomorrow with your phone and laptop:
1. You **cannot** upload a site photograph from your phone into `/workbench` or attach it to a proposal via UI (only raw external URLs via JSON/API, and `storage.rules` currently blocks anonymous proposal viewers from reading Firebase Storage `site-assessments/` files).
2. Copying a proposal link from `VyomWay_UCI` `/proposals` currently copies the **internal UCI URL** (`/proposals/<token>`, which lacks the Leaflet map and embedded meeting request form) instead of the polished public-domain URL (`https://vyomway.com/proposal/<token>`).
3. In `VyomWay_UCI` `/crm`, you **cannot** link a developer record to a `/workbench` opportunity or enter a phone number/designation in the form UI (the fields exist in the Zod schema, not in the UI inputs).
4. Passcode-protected proposals have **no rate limiting** on brute-force passcode guesses in either repo.
5. When a developer requests a meeting directly from `vyomway.com` or `/proposal/[token]`, the submission lands in `/publications -> Inbound Submissions -> B2B Enquiries` (buried under the de-emphasised section), and the triage card does **not display** `contactNumber`, `metroStation`, `requestIntent`, `preferredContactMethod`, or `proposalReferenceId`.
6. Neither repository has been deployed yet, production env vars are unconfigured, and live Firestore still contains **0 verified real opportunities** and **0 verified properties**.

---

## 2. Ten Founder Workflow Checks

| # | Founder Question | Status | Honest Code-Verified Finding |
| :--- | :--- | :--- | :--- |
| **1** | **Can an analyst create a new Metro connectivity opportunity without developer or engineering expertise?** | **Integration tested** *(with UX friction)* | `/workbench` (`src/app/workbench/page.tsx`) provides guided plain-language forms across 4 tabs (Screening, 10-Dim Scoring, Concepts, Feasibility) and lets an analyst optionally seed station coordinates from existing UCI corridors. **Friction:** Required fields (`metroLine`, `stationName`, `sourceAttribution`, `developmentName`, `address`) are marked `*`, but validation errors only show as a flat top banner rather than inline per field; also Tab 1 does not expose `coordinates` inputs (they stay at the default Mumbai center unless seeded from a corridor). |
| **2** | **Can an opportunity be linked to the correct developer and development?** | **Unit tested only** *(incomplete UI link)* | On `/workbench`, `privateDevelopment` stores `developmentName` and enforces verified-only `developerOrOwner` (requiring `developerOwnershipVerified: true`). **Gap:** On `/crm` (`src/app/crm/page.tsx`), `linkedOpportunityId` is initialized to `null` in `emptyCrmRecord()` and has **no UI dropdown or input**, so you cannot link a CRM developer record to a `/workbench` opportunity through the UI. |
| **3** | **Can we record a real site visit and attach photographs?** | **Not implemented** *(photo upload)* / **Unit tested only** *(site visit flag)* | `/workbench` has a `"Site walkthrough verified"` checkbox (`connectivityConditions.siteVerified`) and text fields for walking distance, time, crossings, and barriers. **Gaps:** (a) `siteVerificationDate` has no UI date input; (b) there is **no file upload UI** for site photos in `/workbench` or `/proposals`; (c) `storage.rules` (`site-assessments/{opportunityId}/{fileName}`) requires `isSignedIn()`, which blocks external developers viewing `/proposal/[token]` from loading Storage images directly. |
| **4** | **Can we compare at-grade, covered and elevated alternatives?** | **Integration tested** | `/workbench` Tab 3 (`concepts`) allows adding multiple alternatives across all 6 types (`at_grade_improvement`, `covered_walkway`, `elevated_pedestrian_connection`, `fob`, `skywalk`, `no_project_or_non_structural`), automatically stamping `PRELIMINARY CONCEPT — NOT SURVEYED / NOT ENGINEERED / NOT APPROVED`. **Minor UX gap:** Concepts render vertically stacked rather than in a side-by-side comparison table, and `keyRisksAndUnknowns` / `possibleLandingLocations` / `approxElevationAndLevelDifferences` exist in the Zod schema (`schema.ts`) but are not yet rendered as inputs in the Tab 3 card. |
| **5** | **Can we clearly see which information is verified and which remains assumed?** | **Integration tested** | Strong implementation: Tab 2 (`scoring`) displays live counts of `Verified`, `Modelled`, `Observed`, and `Assumed` dimensions plus a `Verified-Facts-Only Avg`, and enforces `isEngineeringFeasible: false` and `isStatutorilyApproved: false`. Opportunity list cards show `Site Verified` vs `Desktop / Unverified` and `Developer ownership unverified` explicitly. |
| **6** | **Can we prepare a professional developer proposal without exposing internal notes?** | **Integration tested** *(with field-mapping gap)* | Server-side allow-list sanitization (`sanitizeDeveloperProposalSnapshot` in UCI + `resolvedProposalEnvelopeSchema` in VyomWay) strictly strips `internalAnalystNotes`, private contacts, unverified evidence, and confidential cost items (verified by automated leakage tests in both repos). **Gap:** UCI's `/proposals` builder (`src/app/proposals/page.tsx`) only edits 10 of the 17 extended fields rendered by `VyomWay`'s `/proposal/[token]` (it does not yet emit `mapContext`, `walkingDistanceMeters`, `walkingTimeMinutes`, `approximateDimensions`, `verifiedSitePhotographs`, or `costRanges` into the snapshot, and contains a minor typo `"unsuryeyed"` on line 187). |
| **7** | **Can we generate, protect, share and revoke a proposal link?** | **Integration tested** *(URL mismatch + no passcode rate limit)* | Token generation (48-char hex), SHA-256 passcode hashing, expiry (`1–90d` + `+14d` extend), and revocation (`403`) all work in automated route tests. **Critical Gaps:** (a) UCI's `"Copy Private URL"` button copies `${window.location.origin}/proposals/${token}` (internal UCI domain & plural route) instead of `https://vyomway.com/proposal/${token}` (public website singular route with embedded meeting form & map); (b) **zero rate limiting** on passcode guessing. |
| **8** | **Can a developer request a meeting directly from the proposal?** | **Unit tested only** *(on VyomWay `/proposal/[token]`)* / **Not implemented** *(on UCI `/proposals/[token]`)* | `VyomWay`'s `/proposal/[token]` embeds `DeveloperMeetingForm` pre-filled with development name, recipient organisation, Metro station, `proposalReferenceId`, and 4 intent options (`Initial discussion`, `Site walkthrough`, `Preliminary connectivity assessment`, `Paid feasibility proposal`), submitting to hardened `POST /api/enquiries`. **Gap:** Only works when the developer is sent the **`vyomway.com/proposal/[token]`** link (NOT UCI's `/proposals/[token]` link), and requires live Firebase Admin SDK credentials on `VyomWay`. |
| **9** | **Can we track the meeting and follow-up through CRM?** | **Integration tested** *(partial UI)* | `/crm` supports logging outreach interactions (`Email`, `Phone`, `In-person meeting`, `Video call`, `Site walkthrough`), `meetingRequested`, `followUpDate`, `commercialInterest`, `siteVisitStatus`, `feasibilityProposalStatus`, `nextAction`, and `internalNotes`. **Gaps:** (a) `meetingOutcome`, `verifiedBusinessPhone`, `designation`, and `linkedOpportunityId` are in the schema but missing from `/crm` form inputs; (b) no follow-up reminder alerts or overdue sorting; (c) inbound website meeting requests are **not visible** inside `/crm` (they sit in `/publications -> Inbound Submissions`). |
| **10** | **Can we identify which opportunities are closest to a paid feasibility assignment?** | **Not implemented** *(ranking/pipeline board)* | `/workbench` displays KPI counts (`Tracked`, `Site Verified`, `Developer Outreach / Proposal`, `Feasibility Won / Active`) and a single-stage dropdown filter, but lists opportunities sorted only by `updatedAt desc`. There is **no pipeline stage ordering (stage 13→1)**, **no Kanban/funnel view**, **no sort by screening score**, and **no unified view** joining opportunity stage + CRM proposal status + proposal view count. |

---

## 3. Specific Operational Controls Matrix

| Control | Classification | Verified Code Evidence & Gaps |
| :--- | :--- | :--- |
| **Photo storage and access controls** | **Not implemented** *(UI upload & external viewer access)* / **Requires manual configuration** *(Storage rules deployment)* | `VyomWay_UCI/storage.rules` defines `site-assessments/{opportunityId}/{fileName}` (max 10 MB, `jpeg/png/webp`, authenticated staff write), but: (1) no upload UI exists in `/workbench` or `/proposals`; (2) `storage.rules` has not been emulator-tested or deployed; (3) `allow read: if isSignedIn()` prevents unauthenticated developers viewing `/proposal/[token]` from loading Firebase Storage photos directly — requires server-generated signed URLs or token-gated image proxy. |
| **Proposal passcode protection** | **Integration tested** | Constant-time SHA-256 hash comparison (`crypto.timingSafeEqual`) with salt prefix `vyomway-dev-proposal:` verified identically in both `VyomWay_UCI/src/app/api/workbench/proposals/[token]/route.ts` and `VyomWay/src/app/api/proposals/[token]/route.ts`. Missing or wrong passcode returns `401`. Minimum length is currently 4 chars (`min(4)` — recommend `min(6)`). |
| **Passcode rate limiting** | **Not implemented** | Neither `VyomWay_UCI/src/app/api/workbench/proposals/[token]/route.ts` nor `VyomWay/src/app/api/proposals/[token]/route.ts` invokes rate limiting on `POST` passcode verification attempts. `VyomWay` already has `checkDistributedRateLimit` in `src/lib/rate-limit.ts` that can be wired in quickly. |
| **Proposal expiry and revocation** | **Integration tested** | Verified in both `workbench-repositioning.test.ts` (UCI) and `developer-repositioning.test.ts` (VyomWay): revoked proposals return `403`; expired proposals return `410`; UCI `PATCH /api/workbench/proposals` supports `revoke` and `extend` (+14 days) with immutable `activityLogs` auditing. |
| **CRM opportunity linking** | **Not implemented** *(UI)* / **Unit tested only** *(schema)* | `developerCrmRecordSchema` accepts `linkedOpportunityId`, and `PATCH /api/admin/submissions` accepts `linkedOpportunityId` for enquiries, but `VyomWay_UCI/src/app/crm/page.tsx` renders **no UI field** to pick or edit `linkedOpportunityId`. |
| **Follow-up reminders** | **Not implemented** | `followUpDate` is saved and printed as plain text on `/crm` cards; there is no overdue highlight, no "Due This Week" filter/panel, and no email/cron notification. |
| **Meeting enquiry persistence** | **Integration tested** *(mocked Admin DB)* / **Requires manual configuration** *(live production env vars)* | `VyomWay/src/app/api/enquiries/route.ts` validates via Zod, enforces honeypot, 32 KB limit, distributed rate limit (`8 / 15 min`), duplicate suppression, optional Turnstile, writes exclusively via Firebase Admin SDK to `enquiries/{refId}` (failing honestly with `503` if DB unavailable), and supports optional Resend emails to `enquiry@vyomway.com` + submitter acknowledgement. **Requires manual configuration:** `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_EMAIL_TO`, Turnstile, and Upstash Redis in hosting. |
| **Inbound enquiry triage** | **Integration tested** *(API)* / **Incomplete UI** *(new developer fields hidden)* | `GET/PATCH /api/admin/submissions` strictly enforces `triage_submissions` RBAC (`403` for viewer/analysts) and logs `TRIAGE_PUBLIC_SUBMISSION`. **Gaps:** (1) Triage UI sits inside `/publications` instead of `/crm`; (2) `SubmissionsTriageTab.tsx` does **not display** `contactNumber`, `metroStation`, `requestIntent`, `preferredContactMethod`, or `proposalReferenceId` written by `DeveloperMeetingForm`; (3) `firestore.rules` `isValidEnquiry` `hasOnly` list does not yet include those 4 new fields (safe for Admin SDK triage today, but must be added before any client-SDK update). |

---

## 4. Mobile Usability (Field Visits) & Proposal Presentation Review

### A. Mobile Usability for Actual Field Visits (`VyomWay_UCI` `/workbench`)
- **Classification:** **Not implemented** *(field-optimised mobile mode)* / **Unit tested only** *(responsive Tailwind grids)*
- **What works on mobile:** `AppShell.tsx` has a clean mobile drawer; `/workbench` uses responsive Tailwind grids (`sm:grid-cols-3`, `md:grid-cols-12`) so nothing overflows horizontally.
- **Real founder friction on site:**
  1. No **"Capture / Upload Site Photo"** button (critical during a Mumbai Metro walkthrough).
  2. No **"Use Current GPS Location"** button to pin station entrance or development coordinates while standing at the site.
  3. No **"Quick Field Note / Site Visit Log"** shortcut — you must open the full desktop-oriented 4-tab editor and scroll past corridor seeding, coordinates, and 10 scoring cards on a phone screen.
  4. No offline caching for underground/low-signal Metro concourses (saving requires live network + Firebase Auth token).

### B. Proposal Presentation on Desktop & Mobile (`VyomWay` `/proposal/[token]`)
- **Classification:** **Unit tested only** *(no live browser visual QA run yet)*
- **Strengths verified in code (`PrivateProposalView.tsx`):**
  - Clean architectural editorial layout (`max-w-[920px]`), site header/footer chrome automatically hidden on `/proposal/*`, strong typography (`Manrope` / `Inter` / `IBM Plex Mono`), high-contrast VYOMWAY navy/blue/orange palette.
  - Sections automatically hide when empty — never prints invented numbers or blank placeholders.
  - Every concept card carries the preliminary disclaimer; every visual carries `"Illustrative preliminary concept — subject to site survey, engineering assessment and statutory approvals."`
  - Pure 2D Leaflet map (`ProposalRouteMap.tsx`) works without WebGL2 on iOS Safari, Android Chrome, and older corporate laptops.
  - Print/PDF button (`window.print()`) hides navigation bars and the interactive meeting form (`print:hidden`) cleanly.
  - Mobile stacking is clean (`grid-cols-1 md:grid-cols-2`, responsive padding `px-6 sm:px-10`).
- **Gaps to verify in live browser QA:**
  - Print-to-PDF rendering of Leaflet map tiles can occasionally clip or shift depending on browser print tile-load timing (should be visually tested in Chrome/Safari print preview before sending to the first developer).
  - Long cost-range tables rely on `overflow-x-auto` on narrow mobile screens (acceptable, though stacked cards read better on phones).

---

## 5. Full UCI-to-Website Proposal Integration & Untested Dependencies

### How the Seam Currently Works
```
[Founder in VyomWay_UCI /proposals]
    ──POST /api/workbench/proposals──► Firestore `workbenchDeveloperProposals/{id}`
                                              ▲
[Developer opens vyomway.com/proposal/<token>]│
    ──GET/POST /api/proposals/[token]─────────┤
        ├─ Path A (if UCI_PUBLIC_API_BASE_URL set): HTTP proxy to UCI /api/workbench/proposals/[token]
        └─ Path B (if unset): Direct Firebase Admin SDK read from `workbenchDeveloperProposals`
```

### Untested Dependencies & Integration Risks

| Dependency / Seam | Classification | Concrete Risk |
| :--- | :--- | :--- |
| **Share URL Domain Mismatch** | **Not implemented** *(env var / link fix)* | UCI `/proposals` copies `${window.location.origin}/proposals/${token}` (internal UCI host) instead of `${NEXT_PUBLIC_PUBLIC_SITE_URL}/proposal/${token}` (`https://vyomway.com/proposal/${token}`). |
| **UCI Proxy Reachability (`UCI_PUBLIC_API_BASE_URL`)** | **Requires manual configuration** | If `VyomWay_UCI` is deployed behind Vercel Authentication / IP allow-listing / private VPN, `VyomWay`'s server-side proxy `fetch(${UCI_PUBLIC_API_BASE_URL}/api/workbench/proposals/${token})` will fail with `401/403/503`. Path B (direct shared-Firebase Admin SDK read in `VyomWay`) avoids public exposure of UCI, **OR** UCI needs a server-to-server key bypass on `/api/workbench/proposals/[token]`. |
| **Snapshot Field Parity (UCI → VyomWay)** | **Not implemented** *(UI fields)* | UCI's `/proposals` UI creates 12 core sections, whereas `VyomWay`'s `PrivateProposalView` renders 17 sections (including `mapContext`, `walkingDistanceMeters`, `walkingTimeMinutes`, `approximateDimensions`, `verifiedSitePhotographs`, `costRanges`, `approvalDependencies`). Until UCI's builder populates those fields when seeding from `/workbench`, those richer sections stay hidden on `vyomway.com/proposal/[token]`. |
| **Live Resend Email Delivery (`enquiry@vyomway.com`)** | **Requires manual configuration** | SPF/DKIM/DMARC domain verification for `vyomway.com` in Resend + `RESEND_API_KEY` + `ENQUIRY_FROM_EMAIL` + `ENQUIRY_EMAIL_TO` have not been tested live. |
| **Live Turnstile Bot Protection & Upstash Redis** | **Requires manual configuration** | Both degrade gracefully when unset (Turnstile skips; rate limiter falls back to Firestore Admin `rateLimitBuckets`), but live widget rendering and Redis counters are untested. |
| **Live Firebase Auth Custom Claims (`role`)** | **Requires manual configuration** | Staff accounts in Firebase Auth must have custom claim `role` (or active `users/{uid}` doc) set to `super_admin` / `administrator` / `project_development_manager` / `business_development`. |
| **Firestore Rules Deployment & `isValidEnquiry` Alignment** | **Requires owner decision** | Unified `firestore.rules` (7/7 emulator tests passed) has NOT been deployed to production `vyomway`, and `isValidEnquiry` needs the 4 new `DeveloperMeetingForm` fields added before any client-SDK update touches new enquiries. |
| **Live Browser E2E Walkthrough** | **Not implemented** | Neither `/workbench` → `/proposals` → `vyomway.com/proposal/[token]` → `DeveloperMeetingForm` → UCI Inbound Triage has been clicked through in a live browser against deployed staging servers. |

---

## 6. Misleading Labels, Incomplete Workflows & Unnecessary Complexity

### Misleading Labels
1. **Top Bar `"MMR Focus"` Dropdown (`VyomWay_UCI/src/components/layout/AppShell.tsx`):** Remains visible on `/workbench`, `/crm`, `/proposals`, `/authorities`, and `/partners`, even though it does **nothing** on those screens (it only filters legacy `DataStoreContext` GIS pages).
2. **`"Copy Private URL"` in `/proposals` (`VyomWay_UCI/src/app/proposals/page.tsx:266`):** Copies the internal UCI `/proposals/<token>` URL rather than the public `vyomway.com/proposal/<token>` URL with the embedded meeting request form.
3. **`"(Section 4 Verified Photos via URL JSON/API)"` in `/proposals` (`VyomWay_UCI/src/app/proposals/page.tsx:444`):** Exposes developer/API jargon to a business user and implies photo attachment exists when there is no UI input for it.
4. **Typo in `/proposals` seeding (`VyomWay_UCI/src/app/proposals/page.tsx:187`):** `"(indicative, unsuryeyed)"` should read `"(indicative, unsurveyed)"` — could accidentally leak into a client-facing developer proposal!

### Incomplete Workflows
1. **Inbound Developer Meeting → CRM Loop Is Disconnected:** A developer submitting a meeting request from `/proposal/[token]` or `/contact` lands in `/publications -> Inbound Submissions -> B2B Enquiries` (hidden under Supporting GIS & Public API), without showing their phone number (`contactNumber`), Metro station, request intent, or proposal ID, and with no one-click `"Convert to CRM Record"` action.
2. **CRM Form Missing Key Schema Fields:** `linkedOpportunityId`, `verifiedBusinessPhone`, `designation`, and `meetingOutcome` exist in `developerCrmRecordSchema` (`schema.ts`) but are missing from `/crm` form UI (`src/app/crm/page.tsx`).
3. **Opportunity Workbench Missing Field-Visit Photo & GPS Capture:** No mobile photo uploader or signed-URL bridge to proposals.

### Unnecessary Complexity for First Developer Sales
1. **Duplicate-Sounding Navigation Pairs in `VyomWay_UCI`:** The sidebar currently lists both `/workbench` AND `/opportunities` (under Legacy Process), `/crm` AND `/developers` (under Properties & Leads), `/authorities` AND `/approvals`, `/proposals` AND `/participation` (legacy Developer Briefings). For a lean founder-led team, collapsing the legacy **"Supporting GIS & Public API"** group behind a collapsible toggle (closed by default) would remove daily clutter without deleting any route.
2. **Two Parallel Proposal/Briefing Systems:** Both legacy `/briefings/[token]` (in `VyomWay_UCI`) and new `/proposals/[token]` (in `VyomWay_UCI`) + `/proposal/[token]` (in `VyomWay`) exist simultaneously. Standardising externally shared developer links strictly on `https://vyomway.com/proposal/[token]` eliminates confusion.

---

## 7. Prioritised Pre-Sales Action Checklist (Minimum Fixes for First Real Developer Engagement)

### Must-Fix Before Sending Proposal #1 (Small, Surgical Fixes — No Rewrite)
1. **Fix Proposal Share URL & Snapshot Seeding in `VyomWay_UCI`:** Point `"Copy Private URL"` to `https://vyomway.com/proposal/${token}` (via `NEXT_PUBLIC_VYOMWAY_PUBLIC_URL`), fix `"unsuryeyed"` typo, and pass `developmentName`, `metroStationName`, `locationLabel`, `walkingDistanceMeters`, `walkingTimeMinutes`, and `mapContext` from `/workbench` into `/proposals`.
2. **Add Passcode Rate Limiting** to `POST /api/proposals/[token]` (wiring existing `checkDistributedRateLimit`, e.g., 5 attempts per IP/token per 15 min) and raise minimum passcode length to 6 characters.
3. **Complete Missing `/crm` UI Fields & Surface Inbound Developer Enquiries:** Add `linkedOpportunityId` dropdown, `verifiedBusinessPhone`, `designation`, and `meetingOutcome` to `/crm`; display `contactNumber`, `metroStation`, `requestIntent`, `preferredContactMethod`, and `proposalReferenceId` in inbound enquiry triage (and link to it directly from `/crm`).
4. **Add Stage-Proximity Sorting on `/workbench`:** Allow sorting by pipeline stage (closest to Feasibility Proposal / Negotiation / Won) and overdue follow-up highlighting on `/crm`.
5. **Solve Site Photo Upload + Safe Proposal Serving:** Add a simple image upload input in `/workbench` / `/proposals` uploading to Firebase Storage via an authenticated server endpoint and serving verified proposal photos safely via token-verified server proxy or time-limited signed URLs.

### Owner Decisions Required Before Go-Live
1. **Hosting Topology Decision:** Decide whether `VyomWay` `/api/proposals/[token]` should read `workbenchDeveloperProposals` directly via shared Firebase Admin SDK (simplest when `VyomWay_UCI` is kept strictly private/VPN-protected) or call `VyomWay_UCI` over HTTPS.
2. **Production Rules & Deployment Approval:** Approve adding the 4 new enquiry fields to `firestore.rules` (`isValidEnquiry` via `firestore-rules-author`), deploying `firestore.rules` + `storage.rules` to `vyomway`, provisioning production env vars (Section 9 of Phase 2 report), and deploying both apps.
3. **Legal Review:** Confirm DPDP review of `VyomWay` `/privacy` and verify `enquiry@vyomway.com` Resend DNS records.
4. **First 3–5 Target Developments:** Pick 3–5 real Mumbai Metro commercial/mixed-use sites, walk them personally, verify entrances/FOBs/ownership, and run the first live end-to-end staging test before sending link #1 to a developer.
