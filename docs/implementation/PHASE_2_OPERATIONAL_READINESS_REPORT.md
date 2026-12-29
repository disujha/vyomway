# VYOMWAY — Phase 2 Operational Readiness Report

**Date:** 2026-12-28  
**Repositories:**
1. `/Users/sk/Documents/Apps/VyomWay_UCI` (`vyomway-uci` v0.1.0 — Private Administrative Backend)
2. `/Users/sk/Documents/Apps/VyomWay` (`vyomway-web` v1.0.0 — Public Urban Connectivity Platform)

**Shared Firebase Project:** `vyomway`  
**Deployment Status:** **NOT DEPLOYED** (No production rules deployment, no application deployment, and no test data written to production Firestore.)

---

## 1. Executive Summary

Phase 2 closed the remaining server-side security gaps, built the complete staff-facing **Public Publication Operations Console** (`/publications`) inside `VyomWay_UCI`, executed automated **RBAC, Security Closure, and 12-step End-to-End Integration Tests** across both repositories, and executed **real Firebase Firestore Emulator Security Rules tests** across all user roles and collections.

Two high-value real-world findings were established and resolved or documented honestly:
1. **Runtime Firestore Rules Expression-Budget Bug Caught & Fixed:** Running real Firestore Emulator tests (`npm run test:rules`) caught a runtime failure that `firebase deploy --only firestore:rules --dry-run` compilation did not detect: `isValidPublicOpportunity` exceeded Firestore's 1,000-expression per-request evaluation limit. The specialist `firestore-rules-author` refactored all 5 `isValidPublic*` validators plus `isValidEnquiry` and `isValidPublicSubmission` to cut expression cost by >60% while preserving every security invariant; all **7/7 Firestore Emulator test suites now pass**.
2. **Real Live MMR Data Readiness Gate Enforced (Zero Premature Publication):** Read-only inspection of live `vyomway` Firestore confirmed that **0 of 30** `opportunities` and **0 of 218** `properties` are human-verified, **0 of 20** `evidenceRecords` link to active records, **0** `siteAssessments` exist, and both `precedentProjects` still lack attached primary source URLs/documents. Per policy, **no real Metro opportunity was published**; exact missing evidence is itemized in Section 8.

---

## 2. Exact Files Changed

### A. `/Users/sk/Documents/Apps/VyomWay_UCI`

| File | Change Type | Purpose |
| :--- | :--- | :--- |
| `src/lib/auth/rbac.ts` | Modified | Added explicit separation-of-duties permissions: `prepare_publication`, `approve_publication`, `triage_submissions`. |
| `src/lib/auth/server-auth.ts` | Modified | Blocked `users/{uid}.status === "disabled"` accounts (`403`) even when a Firebase custom claim is present. |
| `src/app/api/sync/route.ts` | Modified | Made `CRON_SECRET` mandatory and fail-closed (`503` when unset, constant-time `timingSafeEqual` -> `401` on mismatch). |
| `src/lib/public-publication/server.ts` | Modified | Made `UCI_PUBLIC_API_KEY` mandatory and fail-closed in production (`NODE_ENV === "production"` or `VERCEL_ENV === "production"` -> `503`), with constant-time `timingSafeEqual` verification. |
| `src/app/api/briefings/route.ts` | Modified | Tightened `GET /api/briefings` permission from `view_all` to `manage_briefings` so `viewer` and analysts cannot read briefing `accessToken`s. |
| `src/lib/public-publication/workflow.ts` | Created | Shared editorial readiness evaluator (`evaluatePublicationReadiness`), verification checklist schema, and strict allow-list projection sanitizer. |
| `src/app/api/admin/publish/route.ts` | Modified | Added `GET /api/admin/publish` (queues + audit trail + live readiness) and upgraded `POST /api/admin/publish` to strict multi-stage workflow (`save_draft`, `submit_for_review`, `request_changes`, `approve_and_publish`, `update`, `withdraw`, `archive`) with separation of duties (`prepare_publication` vs `approve_publication`), private `publicationWorkflows` staging, immutable `activityLogs`, and signed HMAC revalidation dispatch. |
| `src/app/api/admin/submissions/route.ts` | Modified | Enforced dedicated `triage_submissions` RBAC on both `GET` and `PATCH` and per-collection status enum validation (`enquiries` vs `publicSubmissions`). |
| `src/components/layout/AppShell.tsx` | Modified | Added `Public Publications` (`/publications`) primary navigation link to UCI sidebar. |
| `src/app/publications/page.tsx` | Created | Complete UCI Publication Operations UI (Dashboard KPIs, RBAC strip, Drafts/Verification Queue, Reviewer Approval Queue, Published Live, Withdrawn/Archived, Audit Trail, Inbound Triage tab). |
| `src/components/publications/PublicationDraftEditor.tsx` | Created | Guided public projection editor with optional UCI corridor geographic seeding (strictly resetting `humanVerified = false`), verification checklist, missing-evidence tracker, live schema validation panel, and Save Draft / Submit for Review actions (no self-publish button). |
| `src/components/publications/PublicPreviewModal.tsx` | Created | WYSIWYG public-page preview + Sanitized Allow-List JSON viewer proving zero internal UCI fields leak. |
| `src/components/publications/SubmissionsTriageTab.tsx` | Created | Role-gated inbound triage inbox for `publicSubmissions` and `enquiries` with status updates, internal notes, and UCI opportunity linking. |
| `firestore.rules` | Modified (by `firestore-rules-author`) | Streamlined `isValidPublic*`, `isValidEnquiry`, and `isValidPublicSubmission` to stay well within Firestore's 1,000-expression runtime limit while preserving all RBAC, allow-list, monotonic version, and default-deny invariants; strengthened `isValidPublicBase` to require `sourceAttribution.size() >= 1` when `published`. |
| `src/lib/__tests__/phase2-security-e2e.test.ts` | Created | Automated security closure, RBAC separation-of-duties, and full 12-step publication/triage/withdrawal E2E test suite. |
| `src/lib/__tests__/firestore-rules.emulator.test.ts` | Created | Real Firebase Firestore Emulator security rules test suite across all roles and public/private collections. |
| `vitest.config.ts` & `vitest.rules.config.ts` | Modified / Created | Separated fast unit/E2E suite (`npm run test`) from Emulator rules suite (`npm run test:rules`). |
| `package.json` | Modified | Added `@firebase/rules-unit-testing` devDependency and `test:rules` script. |

### B. `/Users/sk/Documents/Apps/VyomWay`

| File | Change Type | Purpose |
| :--- | :--- | :--- |
| `src/app/api/revalidate/route.ts` | Modified | Used immediate cache expiration (`revalidateTag(tag, { expire: 0 })`) on `withdraw` and `archive` events so withdrawn opportunities are never served stale. |
| `src/lib/__tests__/phase2-e2e-consumer.test.ts` | Created | Automated tests verifying `POST /api/revalidate` HMAC verification & immediate withdrawal expiration, `POST /api/participate` Admin SDK persistence & honest `503` failure, and `sitemap.ts` dynamic inclusion/removal on publish & withdrawal. |

---

## 3. Screens and Workflows Implemented (`/publications` in `VyomWay_UCI`)

| Screen / Tab | Capabilities & Governance |
| :--- | :--- |
| **Publication Dashboard & RBAC Strip** | Displays live counts across Drafts/Verification, Reviewer Approval Queue, Published Live, Withdrawn/Archived, Inbound Submissions, and Audit Events, alongside active caller role and explicit capability badges (`Prepare & Verify`, `Approve / Publish / Withdraw`, `Inbound Triage`). |
| **Draft & Verification Queue (`draft`)** | Shows every draft stored privately in `publicationWorkflows` (never in `public*`), listing exact Zod schema errors, unchecked human-verification gates, and `missingEvidence` items. Includes **New Public Draft** and **Verify & Edit** editor. |
| **Draft Editor (`PublicationDraftEditor`)** | Supports all 5 entity types (`opportunity`, `station`, `corridor`, `precedent`, `region`), optional geographic reference seeding from UCI corridors (explicitly resetting `humanVerified = false` and populating mandatory missing-evidence checklist items), real-time allow-list validation, **Save Draft**, and **Submit for Reviewer Approval** (disabled until all schema & verification gates pass). Contains **no direct Publish button**. |
| **Reviewer Approval Queue (`in_review`)** | Displays verified drafts awaiting reviewer sign-off with **Public Preview** (rendered page preview + sanitized allow-list JSON). Authorised approvers (`super_admin`, `administrator`, `project_development_manager`) can enter review notes and click **Approve & Publish** or **Request Changes**. Analysts without `approve_publication` see a clear lock message and are blocked both in UI and server API (`403`). |
| **Published Live (`published`)** | Lists active published projections with version number, **Public Preview**, **Update Snapshot** (increments version + revalidates), **Withdraw** (transitions to `withdrawn` + invalidates cache immediately), and **Archive** actions. Displays exact webhook dispatch status or honest warning if webhook env vars are unset. |
| **Withdrawn & Archived** | Retains version history and recorded withdrawal/archive reasons while `/api/public/v1/*` returns `404`. |
| **Inbound Public Submissions Triage** | Role-gated (`triage_submissions`) inbox displaying `publicSubmissions` (`/participate`) and `enquiries` (`/contact`), allowing authorised staff to review reference IDs, linked station/opportunity slugs, messages, update triage status, record internal notes, and link UCI opportunity IDs via `PATCH /api/admin/submissions`. |
| **Publication Audit Trail** | Displays immutable `activityLogs` filtered to `SAVE_PUBLIC_DRAFT`, `SUBMIT_PUBLIC_REVIEW`, `REQUEST_PUBLIC_CHANGES`, `PUBLISH_PUBLIC_RECORD`, `UPDATE_PUBLIC_RECORD`, `WITHDRAW_PUBLIC_RECORD`, `ARCHIVE_PUBLIC_RECORD`, and `TRIAGE_PUBLIC_SUBMISSION`. |

---

## 4. Security Controls Verified

| Control | Implementation Location | Verified Result |
| :--- | :--- | :--- |
| **Mandatory `CRON_SECRET` (Fail-Closed)** | `VyomWay_UCI/src/app/api/sync/route.ts` | Missing secret -> `503`; missing/wrong Bearer token -> `401` (constant-time `timingSafeEqual`). Tested in `phase2-security-e2e.test.ts`. |
| **Mandatory `UCI_PUBLIC_API_KEY` in Production** | `VyomWay_UCI/src/lib/public-publication/server.ts` | Missing key when `NODE_ENV=production` or `VERCEL_ENV=production` -> `503`; invalid header -> `401`; valid key -> passes. Tested in `phase2-security-e2e.test.ts`. |
| **HMAC-SHA256 Revalidation Signing & Verification** | `VyomWay_UCI/src/lib/public-publication/server.ts` ↔ `VyomWay/src/app/api/revalidate/route.ts` | Signature format `sha256=HMAC_SHA256(secret, "${timestamp}.${rawBody}")`, 300s replay window, constant-time verification, fail-closed `503` without secret, `401` on bad/stale signature, `{ expire: 0 }` immediate tag expiration on `withdraw`/`archive`, strict allow-listed paths/tags only. Verified in both repos' test suites. |
| **Zero Private UCI Collection Exposure** | `VyomWay_UCI/src/app/api/public/v1/*` + `contract.ts` + `workflow.ts` | Public endpoints read ONLY `public*` collections filtered by `publicationStatus == "published"` and parsed through strict Zod allow-list schemas. Planted internal keys (`leadScores`, `commercialPriorityScore`, `outreachStage`, `consortiumFundingStrategy`, `privateContactPhone`) and private collections (`properties`, `participationAssessments`, `publicationWorkflows`, `enquiries`, `publicSubmissions`) verified stripped/unreachable. |
| **Disabled User Denial** | `VyomWay_UCI/src/lib/auth/server-auth.ts` & `firestore.rules` | Accounts with `users/{uid}.status === "disabled"` receive `403` in API routes and `PERMISSION_DENIED` in Firestore Emulator even if `role` was `administrator`. |
| **Briefing Token Exposure Closure** | `VyomWay_UCI/src/app/api/briefings/route.ts` | `viewer`, `gis_analyst`, and `research_analyst` receive `403` on `GET /api/briefings`; `developer_briefing_manager` / `administrator` succeed (`200`). |
| **No Direct Public Writes/Reads on Submissions** | `firestore.rules` + `VyomWay/src/app/api/participate/route.ts` + `enquiries/route.ts` | `allow create: if false` on `enquiries` and `publicSubmissions` (Admin SDK only); anonymous read/write denied in Firestore Emulator; `POST /api/participate` fails honestly (`503`) if Admin SDK is unavailable. |
| **No Bypassing Publication Approval** | `VyomWay_UCI/src/app/api/admin/publish/route.ts` + `firestore.rules` | Unverified drafts return `400` on `submit_for_review`; direct `approve_and_publish` from `draft` returns `409`; analysts receive `403` on all approval/publish/withdraw/archive actions and `PERMISSION_DENIED` on direct Firestore client writes to `public*`. |

---

## 5. RBAC Test Results Matrix (Verified via Automated Tests)

| Role | `GET /api/admin/publish` | `save_draft` / `submit_for_review` | `approve_and_publish` / `request_changes` / `update` / `withdraw` / `archive` | `GET / PATCH /api/admin/submissions` | `GET /api/briefings` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Anonymous / Unauthenticated** | `401` | `401` | `401` | `401` | `401` |
| **Disabled Account** | `403` | `403` | `403` | `403` | `403` |
| **`viewer`** | `403` | `403` | `403` | `403` | `403` |
| **`gis_analyst`** | `200` | `200` | **`403` (Blocked)** | **`403` (Blocked)** | **`403` (Blocked)** |
| **`research_analyst`** | `200` | `200` | **`403` (Blocked)** | **`403` (Blocked)** | **`403` (Blocked)** |
| **`business_development`** | `403` | `403` | **`403` (Blocked)** | `200` | `200` |
| **`project_development_manager`** | `200` | `200` | `200` | `200` | `200` |
| **`administrator`** | `200` | `200` | `200` | `200` | `200` |
| **`super_admin`** | `200` | `200` | `200` | `200` | `200` |

---

## 6. Firestore Access Test Results (Real Firebase Firestore Emulator)

Executed locally against `cloud-firestore-emulator-v1.19.8.jar` using `@firebase/rules-unit-testing` via:
```bash
npm run test:rules
# -> firebase emulators:exec --only firestore "npx vitest run --config vitest.rules.config.ts"
```

- **Dry-run compilation:** `firebase deploy --only firestore:rules --dry-run --non-interactive` -> **PASSED** (`206,382 bytes`, 4,006 lines, under 256 KB limit).
- **Emulator Execution Result:** **Test Files: 1 passed (1) | Tests: 7 passed (7) | Exit code 0**

| Test Case | Verified Boundaries | Status |
| :--- | :--- | :---: |
| **1. Anonymous (Unauthenticated)** | Denied read on `publicOpportunities`, `enquiries`, `publicSubmissions`, `properties`, `developerBriefings`, `rateLimitBuckets`, `publicationWorkflows`; denied create on `enquiries`, `publicSubmissions`, `publicOpportunities`. | **PASS** |
| **2. Disabled User (Fallback Role)** | Denied read on `properties`, `publicOpportunities`, `enquiries` despite `users/{uid}.role == "administrator"`. | **PASS** |
| **3. Viewer** | Allowed read on `properties`, `publicOpportunities`; denied read on `enquiries`, `publicSubmissions`, `developerBriefings`, `rateLimitBuckets`, `publicationWorkflows`; denied write on `publicOpportunities`. | **PASS** |
| **4. GIS Analyst** | Allowed read on `properties`, `publicOpportunities`; denied read on `enquiries`, `publicSubmissions`, `developerBriefings`, `publicationWorkflows`, `rateLimitBuckets`; denied create/update/delete on `publicOpportunities`. | **PASS** |
| **5. Publication Approver (`project_development_manager`)** | Allowed valid `publicOpportunities` create & monotonic update (v1 -> v2); denied leaked internal field (`leadScores`), denied version downgrade (v2 -> v1), denied delete; allowed `enquiries`/`publicSubmissions` read & triage-only field update; denied mutating immutable submitter fields, denied client create on `enquiries`/`publicSubmissions`, denied mutating `activityLogs` or accessing `syncRuns`/`rateLimitBuckets`/`publicationWorkflows`. | **PASS** |
| **6. Administrator & Super Admin** | Administrator allowed create/update `publicOpportunities` and delete `enquiries`, denied deleting `publicOpportunities`; Super Admin allowed deleting `publicOpportunities`; BOTH still denied client-create on `enquiries`/`publicSubmissions`, `activityLogs` delete, `syncRuns` create, and `rateLimitBuckets`/`publicationWorkflows` read. | **PASS** |
| **7. Business Development, Research Analyst & Other `public*` Collections** | BD allowed triage on `publicSubmissions`, denied writes to `publicOpportunities`; Research Analyst allowed read on `publicSubmissions`, denied update, denied `enquiries`, denied `publicOpportunities` write; `publicStations` valid write succeeds within expression budget; `publicPrecedents` strictly enforces `isVyomwayProject == false` (denies `true`, allows `false`). | **PASS** |

---

## 7. API Integration, Publication & Withdrawal Test Results

### Automated Test Runs Executed
1. **`VyomWay_UCI` (`npm run test`):** **3 test files passed (3) | 16 tests passed (16)**
   - `uci-core.test.ts` (7/7)
   - `public-publication.test.ts` (3/3)
   - `phase2-security-e2e.test.ts` (6/6 — includes complete 12-step lifecycle on clearly identified test record `test-kashigaon-metro-e2e`)
2. **`VyomWay_UCI` (`npm run test:rules`):** **1 test file passed (1) | 7 tests passed (7)** (Firebase Firestore Emulator)
3. **`VyomWay_UCI` (`npm run typecheck && npm run build`):** **PASSED** (`tsc --noEmit` 0 errors; Next.js 16.5.3 production build 41/41 routes including `/publications`)
4. **`VyomWay` (`npm run typecheck && npm run lint && npm run test && npm run build`):** **PASSED** (`tsc --noEmit` 0 errors; `eslint .` 0 errors; **2 test files / 14 tests passed** including `phase2-e2e-consumer.test.ts`; Next.js 16.5.3 production build 23/23 routes)

### 12-Step E2E Lifecycle Verification Summary (`test-kashigaon-metro-e2e`)
1. **Create draft (`save_draft` as `gis_analyst`):** Stored in private `publicationWorkflows`, unverified; public API returns `404`; `submit_for_review` blocked (`400`); direct approver publish blocked (`409`). ✅
2. **Complete human verification (`save_draft` with verified checklist):** Readiness transitions to `canSubmitForReview: true`. ✅
3. **Submit public projection (`submit_for_review`):** Transitions to `in_review`; public API still returns `404`. ✅
4. **Preview public projection (`GET /api/admin/publish`):** Returns `sanitizedPreview` with all planted internal UCI keys stripped. ✅
5. **Authorised reviewer approval (`approve_and_publish`):** Analyst attempt blocked (`403`); `project_development_manager` succeeds (`200`, `version: 1`, `PUBLISH_PUBLIC_RECORD` logged, HMAC webhook signed & verified). ✅
6. **Public website receives record:** UCI `/api/public/v1/opportunities/test-kashigaon-metro-e2e` & `/api/public/v1/atlas` return sanitized v1 record (`200`); VyomWay `sitemap()` includes `/opportunities/test-kashigaon-metro-e2e`. ✅
7. **Public participation submission (`POST /api/participate`):** Persists privately into `publicSubmissions` (`201`, `VW-PART-*`, `opportunitySlug` linked); fails honestly (`503`) if Admin SDK unavailable. ✅
8. **UCI private triage (`GET/PATCH /api/admin/submissions`):** Analyst blocked (`403`); `project_development_manager` reads submission (`200`), updates triage status to `verified` (`200`), logs `TRIAGE_PUBLIC_SUBMISSION`. ✅
9. **Update publication (`action: "update"`):** Increments to `version: 2`, updates public projection, logs `UPDATE_PUBLIC_RECORD`, dispatches HMAC-signed `update` webhook. ✅
10. **Withdraw publication (`action: "withdraw"`):** Transitions to `withdrawn` (`version: 3`), logs `WITHDRAW_PUBLIC_RECORD`, dispatches HMAC-signed `withdraw` webhook. ✅
11. **Cache, Atlas, Page & Sitemap invalidation:** UCI `/api/public/v1/opportunities/test-kashigaon-metro-e2e` immediately returns `404`, Atlas returns `0` opportunities, VyomWay `POST /api/revalidate` calls `revalidateTag(..., { expire: 0 })` and `revalidatePath` on `/opportunities/test-kashigaon-metro-e2e`, `/opportunities`, `/atlas`, and `/sitemap.xml`, and `sitemap()` omits the withdrawn URL. ✅

---

## 8. Part 3 — Real Metro Opportunity Publication Readiness Assessment

A strictly read-only inspection of live `vyomway` Firestore confirmed the following state on 2026-12-28:

| Collection | Live Docs | Verification Status | Readiness Verdict |
| :--- | :---: | :--- | :--- |
| `opportunities` | 30 | **0 / 30** verified (`all validationStatus: "unverified"`, `algorithmicallyGenerated: true`, `provenance: "Modelled estimate"`) | **NOT READY** — Several still cite unverified small clinics/shops/nursing homes as beneficiary landmarks. |
| `properties` | 218 | **0 / 218** `humanVerified === true`; **0 / 218** verified developer ownership | **NOT READY** — No named property or developer ownership may be published yet. |
| `evidenceRecords` | 20 | **0 / 20** linked to active properties/opportunities (all 20 orphaned) | **NOT READY** — Missing attached primary evidence for any active corridor/opportunity. |
| `siteAssessments` | 0 | **0** field assessments recorded | **NOT READY** — No field verification of station exits, FOBs, or footpaths. |
| `connectivityCorridors` | 155 | Top corridors (`corr-andheri-chakala-seepz`, `corr-belapur-cbd`, `corr-bkc-kurla`, `corr-borivali-interchange`, `corr-cadbury-viviana-metro`) all report `exitsMapped: null`, `fobsMapped: null`, and explicit unresolved `missingInformation` | **NOT READY** — Missing field pedestrian survey, MahaRERA/society verification, and alignment/CTS verification. |
| `precedentProjects` | 2 | `prec-oberoi-skycity-borivali` ("attach official completion reference") and `prec-godrej-vikhroli` ("Unverified — requires primary source document attachment") | **NOT READY** — Requires attaching verified primary public source URLs/documents before publishing via `/publications`. |
| `public*` & `publicationWorkflows` | 0 | Clean baseline (zero premature records published) | **CLEAN** |

**Exact Missing Evidence Required Before Publishing the First Real Metro Opportunity:**
1. Field-verified station entrance, FOB, skywalk, and pedestrian crossing audit for the chosen target station (cannot be inferred from OSM absence).
2. Verified existing pedestrian condition narrative supported by timestamped site observations or official public engineering/agency references.
3. At least one verified primary source attribution record (official MMRDA/Maha Mumbai Metro/MCGM/news/disclosure URL or archival citation).
4. Explicit decision on whether to publish beneficiary **categories only** (`approvedNamedProperties: []`) or attach MahaRERA / CHS verification for any named property.
5. Authorised Publication Approver (`project_development_manager`, `administrator`, or `super_admin`) sign-off in `/publications` after analyst verification.

---

## 9. Remaining Production Environment Variables (Names Only)

### `VyomWay_UCI` (Private Admin Backend)
- `FIREBASE_ADMIN_PROJECT_ID`
- `FIREBASE_ADMIN_CLIENT_EMAIL`
- `FIREBASE_ADMIN_PRIVATE_KEY`
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `CRON_SECRET` *(now mandatory, fail-closed `503`)*
- `UCI_PUBLIC_API_KEY` *(now mandatory in production, fail-closed `503`)*
- `UCI_REVALIDATE_SECRET` *(must match `VyomWay`)*
- `VYOMWAY_REVALIDATE_WEBHOOK_URL` *(e.g. `https://<vyomway-host>/api/revalidate`)*
- `GOOGLE_MAPS_SERVER_API_KEY` *(optional server-side geocoding/routes/elevation)*

### `VyomWay` (Public Website)
- `UCI_PUBLIC_API_BASE_URL` *(server-only base URL of deployed `VyomWay_UCI`)*
- `UCI_PUBLIC_API_KEY` *(server-only, must match `VyomWay_UCI`)*
- `UCI_REVALIDATE_SECRET` *(server-only, must match `VyomWay_UCI`)*
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` *(recommended distributed rate limiter; falls back cleanly to Firestore Admin `rateLimitBuckets`)*
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` *(recommended bot protection for public `/participate` and `/contact` forms)*
- `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_EMAIL_TO` *(canonical email: `enquiry@vyomway.com`)*

---

## 10. Known Limitations

1. **Pre-existing `VyomWay_UCI` ESLint FlatCompat Issue:** `VyomWay_UCI/eslint.config.mjs` (pre-existing, untouched) throws `TypeError: Converting circular structure to JSON` under `eslint@9.39.5` + `eslint-config-next@16.5.3`. `VyomWay_UCI` is verified via `npm run typecheck`, `npm run test`, `npm run test:rules`, and `npm run build`.
2. **Draft Editor Uses Structured JSON + Guided Controls:** `PublicationDraftEditor` provides entity templates, corridor seeding, checklist controls, and live allow-list validation, with the projection body editable in validated JSON for full schema coverage across all 5 entity types. Field-by-field visual form inputs for individual entity fields can be layered on incrementally later without changing the API or contract.
3. **`publicationWorkflows` Access Posture:** `publicationWorkflows` is strictly private and server-managed (Firebase Admin SDK only via `/api/admin/publish`). It is intentionally blocked to all client SDKs by the default-deny rule (`match /{document=**}`) in `firestore.rules` (verified in Emulator tests).
4. **Privacy Notice Legal Sign-Off:** The updated DPDP-aligned privacy notice on `VyomWay` (`/privacy`) still requires formal legal counsel review before claiming statutory compliance.

---

## 11. Explicitly Not Tested in Phase 2

The following were **not** executed (because production deployment and live external service calls were out of scope / forbidden without approval):
- Live network HTTP round-trip between deployed production hosts (`VyomWay_UCI` -> `VyomWay` `/api/revalidate` and `VyomWay` -> `VyomWay_UCI` `/api/public/v1/*`).
- Live Resend email delivery to `enquiry@vyomway.com` and submitter acknowledgement inbox delivery.
- Live Cloudflare Turnstile widget challenge solving and Upstash Redis live cluster rate-limiting.
- Live headless/interactive browser session testing of `/publications` with real Firebase Auth login tokens.
- Firebase Storage security rules (`storage.rules`) emulator tests.
- `VyomWay_UCI` `npm run lint` (blocked by pre-existing `eslint.config.mjs` issue noted above).

---

## 12. Actions Requiring Owner Approval Before Production Go-Live

1. **Approve & Deploy Unified `firestore.rules`** from `/Users/sk/Documents/Apps/VyomWay_UCI/firestore.rules` to Firebase project `vyomway` (`firebase deploy --only firestore:rules`).
2. **Provision Production Secrets & Environment Variables** listed in Section 9 in both hosting environments (`VyomWay_UCI` and `VyomWay`), ensuring `UCI_PUBLIC_API_KEY` and `UCI_REVALIDATE_SECRET` match across both deployments and `CRON_SECRET` is set in `VyomWay_UCI`.
3. **Verify Firebase Auth Custom Claims (`role`)** for all authorised staff accounts (confirm analysts hold `gis_analyst`/`research_analyst` and only designated reviewers hold `project_development_manager`, `administrator`, or `super_admin`).
4. **Approve & Deploy `VyomWay_UCI` and `VyomWay`** builds to production, then run a live smoke test of `/api/public/v1/atlas`, `/api/revalidate`, and `/participate` using a test record followed by withdrawal.
5. **Complete Field Verification & Source Attribution** for the first real MMR Metro opportunity (and/or attach primary completion citations to `prec-oberoi-skycity-borivali`) before approving its publication in `/publications`.
6. **Obtain Legal Review** of `VyomWay` `/privacy` under the Indian Digital Personal Data Protection (DPDP) Act.
