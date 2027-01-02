# Review

Work: secure-experience-architecture  
Status: complete  
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/briefs/project-entrance-and-experience-structure.md, docs/architecture/system-model.md, docs/investigations/secure-experience-architecture.md, docs/plans/secure-experience-architecture.md, docs/closeouts/secure-experience-architecture.md  
Supersedes: none

Reviewed: Complete `main...HEAD` delta, covering 44 changed files and the supporting implementation contracts.  
Branch / base: `feat/secure-experience-architecture` / `main`  
Governing contracts loaded: All seven documents listed above, `.agentic-v2/skills/review.md`, `.agentic-v2/methodology/workflow.md`, `.agentic-v2/methodology/human-authority.md`, `.agentic-v2/conventions/artefact-naming.md`  
Existing proof: Closeout reports passing TypeScript, Vitest and build checks, targeted positive and negative API tests, browser sandbox isolation, rendered journey inspection, narrow-layout inspection and credential leakage checks. Reviewed the changed tests and implementation against those claims. No proof commands were rerun.  
Reviewer: Codex CLI — independent reviewer with no implementation history (read-only)

## Findings

### 1. Development static serving exposes the demonstration credential and protected database outside the API boundary

- **Claim** — The default development configuration places sensitive server files within Vite’s static serving root.
- **Evidence / location** — `server/auth/demo-client.ts` creates `server/db/demo-client.secret` when `AGENT_READY_DEMO_CLIENT_SECRET` is absent. The development database configuration places `dev.sqlite3` in the same directory. `vite.config.js` retains the repository root and configures API proxies without restricting access to server files. The installed Vite implementation in `node_modules/vite/dist/node/chunks/dep-BK3b2jBa.js`, `serveStaticMiddleware` and its filesystem deny defaults, does not exclude either file type. `.gitignore` controls repository tracking only. The secret-exposure test in `server/routes/catalogue.test.ts` checks client source and selected Express responses, leaving Vite static serving outside its coverage.
- **Affected contract** — System Model server authority and credential issuance boundaries. Plan proof requiring the seeded credential to remain inaccessible through ordinary frontend requests and protected research records to require matching authority.
- **Consequence** — A browser client with access to the development service can potentially obtain the demonstration issuer credential or read the underlying research database independently of the Express authorisation checks. Local-only binding limits exposure to this computer but does not establish the required separation between application principals.
- **Confidence** — Grounded risk. Established from configuration and installed middleware inspection. No sensitive file was retrieved or inspected.
- **Kind** — Meaningful risk
- **Severity** — High
- **Route hint** — `human`

### 2. The demonstrated operator bypasses the protected research capability

- **Claim** — The primary delegated demonstration performs research without exercising the delegated credential enforcement that the architecture is intended to demonstrate.
- **Evidence / location** — `server/operator/run.ts`, `runDelegatedResearch`, directly reads the demonstration client record, compares its configured secret with the stored hash, calls `issueOperatorCredential`, then passes `issued.id` directly to `persistResearch`. The issued bearer token is never presented or verified. `secretsMatch(secret, secret)` compares the same value with itself. The separate `server/routes/research.ts` `/run` handler performs principal resolution, expiry and scope enforcement, but the demonstration never enters that handler or an equivalent shared enforcement function. `client/apis/catalogue.ts` directs the actual frontend journey through `/demonstration/research`.
- **Affected contract** — System Model delegated authority, server-verified scoped credentials and protected research operations. Plan Pass 3 and acceptance covering genuine operator invocation and refusal of insufficient authority.
- **Consequence** — The reviewer can complete the entire delegated demonstration while the protected research capability is unusable or its enforcement is incompatible with the issued credential. A successful demonstration therefore establishes genuine catalogue execution and persistence, but cannot establish that delegated authority was exercised. The separate protected API has stronger enforcement than the experience demonstrating it.
- **Confidence** — Confirmed defect
- **Kind** — Contract mismatch
- **Severity** — High
- **Route hint** — `human`

### 3. OpenAPI discovery does not determine invocation, and the published contract omits essential operation shapes

- **Claim** — The operator verifies that named operations exist, while its actual execution remains independently hardcoded. The published document is insufficient to describe how to invoke those operations.
- **Evidence / location** — `server/operator/run.ts` loads the exported `retailerOpenApi` object. `findOperation` locates the issuance and research operation IDs, but their methods and paths are never used for dispatch. Execution proceeds through directly imported database and persistence functions. `server/openapi.ts` omits request bodies for credential issuance, research and availability, response payload schemas, the research no-match response, relevant validation and rate-limit responses, and negotiated response content definitions. The publication test independently asserts that a path exists and that the demonstration succeeds. It does not establish a dependency between the two behaviours.
- **Affected contract** — System Model retailer capability contract describing inputs, results, authority requirements and error shapes. Plan objective requiring discovery and invocation from the published, validated OpenAPI document.
- **Consequence** — An operation can change its method, request shape or implementation contract without the demonstration detecting the mismatch. A consumer cannot derive a working credential or research request from the published document alone. The Closeout and Project Notes overstate the demonstrated level of contract consumption.
- **Confidence** — Confirmed defect
- **Kind** — Contract mismatch
- **Severity** — High
- **Route hint** — `architect`

### 4. Evidence negotiation ignores HTTP media preferences and explicit exclusions

- **Claim** — The evidence endpoint can return a representation the caller explicitly rejected and can reject supported media ranges.
- **Evidence / location** — `server/routes/evidence.ts`, `negotiate`, uses substring checks and gives HTML unconditional precedence whenever `text/html` occurs. An `Accept` header containing `text/html;q=0, application/json` selects HTML despite its zero quality. An `Accept` value of `application/*` fails both supported-type checks and receives 406. The existing negotiation proof covers straightforward individual media types and an unsupported type.
- **Affected contract** — System Model genuine HTTP content negotiation and Plan acceptance requiring the requested representation with appropriate HTTP responses.
- **Consequence** — A structured consumer can receive HTML despite explicitly excluding it, or receive an unsupported-representation response for a compatible request. The common authorisation rule and cache controls remain effective on these paths.
- **Confidence** — Confirmed defect
- **Kind** — Concrete defect
- **Severity** — Medium
- **Route hint** — `local-fix`

### 5. Guided experiences can continue displaying protected research after a failed authority revalidation

- **Claim** — A previously successful query can leave prepared research visible even after the server refuses a later read.
- **Evidence / location** — `client/hooks/useCatalogue.ts` retains evidence and session results through React Query. The installed query implementation in `node_modules/@tanstack/query-core/src/query.ts` preserves prior data in its error transition. In `client/components/EnvironmentStage.tsx`, `MediatedStage` renders the refusal message and independently renders the frame whenever `data` exists. `CollaborativeStage` derives `hasSession` from `Boolean(session.data)` and renders recorded research even when `session.error` is present. `DelegatedStage` also consumes restored activity without handling restoration errors. The standalone `ContinuePage` and `EvidencePage` correctly prioritise errors.
- **Affected contract** — Plan preservation of prepared research only with valid continuation authority, genuine expiry and refusal states, and presentation memory that does not recreate authority.
- **Consequence** — Following expiry and a failed background refetch, the guided interface can simultaneously report that research cannot be opened and display it as available. This undermines the demonstrated expiry behaviour. The server still refuses the new request.
- **Confidence** — Confirmed defect
- **Kind** — Concrete defect
- **Severity** — Medium
- **Route hint** — `local-fix`

### 6. The demonstration endpoint accepts malformed research requests by substituting defaults

- **Claim** — The public demonstration runner can create research records from explicitly invalid input.
- **Evidence / location** — `server/routes/demonstration.ts` applies nullish defaults to `query`, `size` and `budgetNzd` before validating them. Explicit `null` values therefore become the default research scenario. An array body also supplies none of the named properties and receives the defaults. The protected `/research/run` handler validates its required fields directly. The invalid-input rollback test exercises the protected route.
- **Affected contract** — System Model invalid-input invariant and Plan Pass 3 input validation and acceptance requiring invalid research input to leave no research records.
- **Consequence** — An explicitly malformed demonstration request can trigger credential issuance, research persistence and handoff creation instead of refusal. Supporting an intentional default scenario does not resolve the distinction between omitted options and invalid supplied values.
- **Confidence** — Confirmed defect
- **Kind** — Concrete defect
- **Severity** — Medium
- **Route hint** — `local-fix`

### 7. Automated research limits retain expired credential entries indefinitely

- **Claim** — The rate limiter bounds requests within individual windows while accumulating obsolete credential-specific state for the lifetime of the process.
- **Evidence / location** — `server/http/limit.ts` maintains a module-level `Map`. Expired entries are replaced only when their original key is reused. `server/routes/research.ts` keys research windows by credential ID. `server/db/authority.ts` creates a fresh ID for each credential and expires credentials after fifteen minutes. `resetLimits` is available for tests, with no runtime expiry cleanup.
- **Affected contract** — System Model bounded resource consumption and Plan Pass 3 protection of automated research and related sensitive flows.
- **Consequence** — Repeated issuance and use of distinct credentials progressively grows in-memory limiter state, including entries that can no longer be used. The existing repeated-request proof establishes a per-window limit without establishing bounded state over time.
- **Confidence** — Grounded risk
- **Kind** — Meaningful risk
- **Severity** — Medium
- **Route hint** — `local-fix`

### 8. Project Notes omit the promised proof and overstate credential storage and invocation behaviour

- **Claim** — The supporting explanation is appropriately located, but several statements exceed what the implementation and recorded proof establish.
- **Evidence / location** — `client/components/PortfolioNotesPage.tsx` states that the operator invokes the named contract operations and that tokens are stored only as hashes. `client/lib/journey.ts` stores the reusable handoff itself in browser session storage, while `server/db/authority.ts` stores hashes on the server. The Notes describe security considerations and production alternatives but do not explain the positive and negative verification performed or its limitations. The contract-invocation claim is affected by Findings 2 and 3.
- **Affected contract** — Plan acceptance requiring Project Notes to carry technical explanation, simulation boundaries, residual risks, production alternatives and security proof. Governing briefs require honest differentiation between established and simulated behaviour.
- **Consequence** — A reviewer cannot reliably distinguish server-side storage protection from browser-held bearer authority, or determine which claims have actually been demonstrated. This matters directly to the portfolio’s stated investigative purpose.
- **Confidence** — Confirmed defect
- **Kind** — Contract mismatch
- **Severity** — Medium
- **Route hint** — `local-fix`

## Residual / exclusions

**Trust boundary.** This work crosses credential issuance, delegated authority, protected persistence, record access and handoff boundaries. Ordinary Review is insufficient as security assurance and is not a security audit. Findings 1 and 2 identify concrete concerns at those boundaries. This Review stops at the ordinary critique boundary.

**Record-level access.** The protected Express routes implement meaningful improvements. `server/auth/access.ts` requires the relevant read scope and matching credential ownership, or a matching handoff. Evidence handoffs are checked against both evidence and session identifiers. Unscoped activity access has been removed, ordinary availability checks no longer append research activity, and session identifiers alone do not confer authority.

**Bearer-token continuation.** The deviation to `/continue` with an independently issued bearer token preserves the core architectural intent. The server verifies the handoff, binds it to recorded research, enforces expiry and stores a hash. Keeping the token out of the URL reduces incidental disclosure. Browser session storage contains actual reusable authority and therefore carries more significance than ordinary presentation memory. Same-tab continuity and the loss of prepared context in a fresh browsing context remain limitations of this mechanism. Reuse until expiry was explicitly accepted. No single-use redemption or account infrastructure is required by this Review.

**Sandbox isolation.** Removing sandbox messaging is consistent with the accepted conditional message contract. `SandboxedEvidence.tsx` uses an empty sandbox permission set, the negotiated HTML contains no scripts, and host actions are rendered outside the frame. The Closeout records browser-enforced isolation. No unnecessary messaging requirement arises.

**Atomic research operations.** `server/research-run.ts` uses one transaction for the session, activity, evidence and handoff writes. The recorded mid-write failure test provides meaningful rollback evidence beyond input rejection. The final activity read occurs after commit, so the proof establishes atomic research writes without establishing that every possible response-delivery failure leaves no committed research. That narrower distinction is residual.

**Resource controls.** The implementation adds real request-body bounds, input limits and rate windows for issuance, protected research and demonstration runs. These provide useful protection within the local demonstration. Finding 7 concerns retained limiter state. Distributed rate limiting, production abuse infrastructure and continuous monitoring are excluded.

**Frontend coherence.** Direct and Referred retain their existing retailer foundations. Delegated activity continues to derive from recorded operations. Mediated retains retailer identity, historical check status and a separate current availability check. Collaborative preserves ordinary shopping when prepared research is unavailable. Technical explanation is generally concentrated in Project Notes and the shopper path remains largely clear of portfolio commentary. Finding 5 identifies a substantive expiry-state inconsistency. In `MediatedStage`, both “Continue on the site” and “View the product” currently resolve to the same Collaborative destination, reducing the distinction between those actions. This is a minor experience observation given that the destination contains the product.

**Existing proof.** The reported checks support the exercised positive and negative cases. They do not establish genuine contract-driven invocation, default development-file isolation, weighted negotiation, or frontend behaviour following a failed revalidation of previously cached research. No independent rendered session, live credential retrieval, mutation, formal verification or external integration was performed.

**Accepted limitations.** Simulated identities and environments, reusable handoffs until expiry, mock-first external seams, local demonstration scope and subsequent human use remain accepted limitations. No production infrastructure, live identity provider, external AI host or additional protocol adoption is required.

## Unresolved disposition

human not yet decided
