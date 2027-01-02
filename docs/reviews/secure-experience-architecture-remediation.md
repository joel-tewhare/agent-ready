# Review

Work: secure-experience-architecture-remediation  
Status: complete  
Related: `docs/briefs/agent-ready.md`, `docs/briefs/contextual-portfolio-experience.md`, `docs/briefs/project-entrance-and-experience-structure.md`, `docs/architecture/system-model.md`, `docs/plans/secure-experience-architecture-remediation.md`, `docs/closeouts/secure-experience-architecture-remediation.md`  
Supersedes: none

Reviewed: Bounded remediation of the accepted independent review, including uncommitted implementation, tests, architecture clarification, Project Notes and the new negotiation module. The original branch delta provides context for the contracts touched by the remediation.

Branch / base: `feat/secure-experience-architecture` / `main`

Governing contracts loaded:

- `docs/briefs/agent-ready.md`
- `docs/briefs/contextual-portfolio-experience.md`
- `docs/briefs/project-entrance-and-experience-structure.md`
- `docs/architecture/system-model.md`
- `docs/investigations/secure-experience-architecture.md`
- `docs/plans/secure-experience-architecture.md`
- `docs/plans/secure-experience-architecture-remediation.md`
- `docs/closeouts/secure-experience-architecture.md`
- `docs/closeouts/secure-experience-architecture-remediation.md`
- `docs/reviews/secure-experience-architecture.md`
- `docs/reviews/secure-experience-architecture-disposition.md`

Methodology: `.agentic-v2/skills/review.md`, `.agentic-v2/methodology/workflow.md`, `.agentic-v2/methodology/human-authority.md`, `.agentic-v2/conventions/artefact-naming.md`.

Existing proof: The remediation closeout records passing TypeScript, Vitest and build checks, development-server file refusals, operator invocation and negative-path checks, negotiation and validation checks, rendered experience inspection, sandbox isolation, expiry behaviour and log inspection. The changed implementation and relevant test assertions were inspected independently. The proof suite and rendered inspection were not repeated. Formal verification is outside the accepted proof contract.

Reviewer: Independent Codex reviewer with no implementation history, using repository evidence and the accepted human disposition (read-only).

## Findings

### 1. A non-JSON demonstration request with supplied invalid fields still starts default research

**Claim** — The corrected demonstration handler distinguishes omitted properties from invalid properties in parsed JSON, but a supplied request body in an unsupported media type can still be interpreted as an omitted-field request.

**Evidence / location** — `server/server.ts` installs `express.json({ limit: '20kb' })` as the request-body parser. The installed JSON middleware in `node_modules/body-parser/lib/types/json.js` initialises the request body to an empty object and skips parsing when the content type does not match JSON.

`server/routes/demonstration.ts` accepts that empty object and applies defaults independently to each missing property. It does not distinguish a genuinely omitted body from an unparsed, non-empty request body.

For example, a demonstration POST with `Content-Type: application/x-www-form-urlencoded` and body `size=nope&budgetNzd=-1` reaches the default scenario through this path. The runner can then obtain an operator credential and create research records using the default query, size and budget.

The added tests in `server/routes/catalogue.test.ts` cover invalid parsed JSON values, an array body and omitted fields. They do not cover this distinction at the request-parsing boundary.

**Affected contract** — Remediation acceptance requiring present invalid demonstration input to create no research records. Original disposition finding 6. System Model invalid-input and malformed-request invariant.

**Consequence** — A caller supplying invalid research parameters can receive successful default research and a handoff instead of refusal. The resulting research records describe a different request from the one supplied. The corresponding Project Notes proof statement is broader than the implemented behaviour.

**Confidence** — Confirmed defect through inspection of the installed parser and handler control flow. No mutating request was executed during Review.

**Kind:** concrete defect  
**Severity:** medium  
**Route hint:** `local-fix`

## Residual / exclusions

### Accepted disposition coverage

| Original finding | Independent assessment |
|---|---|
| 1. Development static serving | The Vite filesystem deny configuration covers the demonstration credential file, SQLite database and associated SQLite sidecar filenames. The reported development-server refusals support the bounded correction. |
| 2. Operator credential enforcement | Corrected. The runner obtains a credential through the retailer issuance endpoint and presents it to the protected research endpoint. The direct research-writing bypass has been removed from the runner. |
| 3. Published capability consumption | Corrected for the accepted bounded runner. The published document determines operation discovery, paths and methods. The runner checks required input fields and the research authority requirement before invocation. |
| 4. Evidence negotiation | The replacement negotiation logic handles explicit quality exclusions, supported wildcards, relative preferences and unsupported representations. The same evidence authority path remains in place. |
| 5. Guided revalidation | The changed rendering conditions suppress previously returned research data when the relevant restored session or evidence query reports an error. The expiry inspection reported in closeout supports this correction. |
| 6. Invalid demonstration input | Corrected for the inspected JSON cases. A remaining request-parsing defect is recorded in finding 1 above. |
| 7. Limiter retention | Accepted residual limitation under the existing human disposition. No outstanding obligation raised. |
| 8. Project Notes | Substantially corrected. The notes distinguish server-side hash storage from browser-held bearer authority and accurately explain the bounded operator and local proof scope. The invalid-input proof qualification follows finding 1 above. |

### Operator and capability contract

The implementation now has meaningful separation between demonstration orchestration and retailer enforcement. `server/operator/run.ts` retrieves the published document, resolves named operations, checks the expected bounded contract and uses the discovered operations for HTTP invocation. `server/routes/operator.ts` performs demonstration client verification. `server/routes/research.ts` enforces the issued credential on the protected operation.

The changed tests provide useful independent evidence within the existing proof suite. They observe the issuance and authorised research sequence, alter the published research path, simulate a protected-operation refusal and check that the failed runs do not create sessions.

Retaining predetermined operation names, supported methods, request construction and response handling is consistent with the accepted simulation. A general-purpose OpenAPI interpreter is unnecessary within this scope.

### Preserved experience and authority boundaries

The reviewed remediation keeps the five experiences, established visual identities, simulated external environments, public catalogue access and ordinary shopping paths. The changed guided rendering conditions are consistent with the intended refusal behaviour.

Reusable-until-expiry bearer continuation remains an accepted architectural choice, including its acknowledged replay limitation. The script-free, opaque-origin evidence sandbox remains intact. No new host messaging or external integration requirement arises from this review.

The remediation touches credential issuance, protected persistence and handoff authority. Ordinary Review can assess correspondence with those accepted demonstration contracts. It is insufficient to establish broader security assurance. No production security assessment was performed or implied.

### Evidence limitations

The review relied on repository inspection, the installed request-parser implementation, test assertions and recorded closeout evidence. It did not independently reproduce browser rendering, development-server responses or database mutations.

The original independent review and its human disposition remain separate and unchanged. This artefact does not supersede either record or confer implementation authority.

## Unresolved disposition

Human not yet decided. Finding 1 remains for disposition against the accepted malformed-input and demonstration-default contract.