# Investigation

Work: secure-experience-architecture
Status: complete
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/briefs/project-entrance-and-experience-structure.md, docs/architecture/system-model.md, docs/closeouts/project-entrance-and-experience-structure.md
Supersedes: none

## Question

After completion of the Agent-Ready MVP and later experience refinements, how could the underlying engineering evolve to support the five frontend experiences through realistic, security-conscious application architecture?

The five experiences, existing retailer, and frontend investigation remain the subject of the project. This investigation does not implement changes.

## Evidence

Prior documents were treated as hypotheses. Current code, live local requests on 2 January 2027, and external sources were used to establish what is true.

### Current system

Agent-Ready is a mock-first React/Express/SQLite application. The server owns catalogue, inventory, checks, activity, evidence, and session records. The client presents the Agent-Ready homepage, guided portfolio, project notes, simulated environments, and Form & Field.

The living system model records one product truth, presentation-only referral signals, research that is not purchase, historical evidence distinct from current facts, and continuation only when a session record exists and is authorised. Named contracts have not been recorded. The model currently says contracts have not emerged.

Live probes used the development server on port 3000 and the Vite client on port 5173. Those probes created additional research sessions and activity rows in the local SQLite file. That is investigation evidence, not a product change.

### 1. Safe presentation selection

Referral presentation is selected on the client. `isReferralVisit` treats `utm_source=chatgpt.com` as a presentation signal. The signal changes overview copy only. Product facts stay the same, including when the same query is sent to the product API.

OpenAI’s archived Publishers and Developers FAQ documented that ChatGPT automatically adds `utm_source=chatgpt.com` to referral URLs. The live FAQ URL now redirects after ChatGPT Atlas retirement. The parameter is an observed vendor attribution convention. It is not a standard, and it is spoofable. Anyone can append it. The current implementation already refuses to treat it as authority.

Portfolio and preview routes select experiences by path. That is ordinary navigation, not proof of agent operation.

Project notes discuss hypothetical `?view=agent`, `?view=evidence`, and `?mode=collaborative` parameters and correctly decline to treat them as industry standards. Those parameters are not implemented.

Alternatives that already exist on the web:

- Distinct resources and routes for distinct representations.
- HTTP content negotiation with `Accept`, `Vary`, and `406` where the same resource has more than one representation (RFC 9110).
- Explicit representation links (`rel="alternate"`, RFC 8288) so a client can choose rather than infer.

Signals that should not select authority, and are weak even for presentation: `User-Agent`, `Referer`, and arbitrary query flags. Google’s UCP documentation separately warns that spoofable headers must not authenticate requests.

### 2. Content negotiation and alternative representations

The JSON API always returns `application/json`. Product, evidence, and session routes do not vary on `Accept`. HTML routes return the client-rendered shell. A request for `/shop?utm_source=chatgpt.com` returned a 616-byte HTML document with no product facts and no referral copy. A request for `/products/relaxed-linen-shirt` with `Accept: application/json` returned 404 from Vite.

Established practice is one resource with negotiated or linked representations: HTML for people, JSON or JSON-LD for machines, with `Vary: Accept` when the server chooses. Schema.org Product is a widely used vocabulary for name, material, offer, and availability. Form & Field currently keeps those facts in its catalogue API and does not publish JSON-LD.

An emerging IETF draft discusses machine-readable alternates and `Prefer`-based consolidation. It is not a standard.

Original experimental conventions in this project include the referral query and the five contextual presentations. They are labelled as such in the notes.

### 3. External capability discovery and interaction contracts

The retailer already has callable capabilities: list and retrieve products, search, check size availability, run a bounded research sequence, read activity, read a session, and read evidence. The delegated demonstration invokes search, retrieval, size check, and delivery calculation, then records observed outcomes.

There is no discovery document. `/robots.txt`, `/llms.txt`, `/.well-known/ucp`, `/.well-known/agent-card.json`, `/api/v1`, and `/openapi.json` returned 404. An external operator cannot discover inputs, outcomes, or limits without reading the client or this repository.

Industry context:

| Mechanism | Kind | Relevance |
|-----------|------|-----------|
| HTTP, OpenAPI, JSON Schema, RFC 9457 problem details | Established | Describe and validate the existing JSON capabilities |
| RFC 8615 well-known URIs | Established | Host discovery metadata at a registered path |
| RFC 9309 robots.txt | Established | Crawler access control, not capability advertisement |
| Schema.org Product / JSON-LD | Established | Portable product facts |
| Model Context Protocol tools, resources, discovery | Emerging protocol with current spec revisions | Delegated capability use; project notes already cite it |
| MCP authorization (OAuth 2.1, RFC 9728, RFC 8707) | Emerging profile of established OAuth | Relevant only if capabilities become protected |
| WebMCP | W3C Community Group draft, not a W3C Standard | Page-declared tools for in-browser collaborative use |
| MCP Apps / SEP-1865 | Emerging MCP extension | Host-rendered retailer UI in a sandboxed iframe |
| A2A `agent-card.json` | Registered well-known URI | Agent-to-agent discovery; Form & Field is a retailer, not an agent |
| NLWeb `/ask` and MCP binding | Emerging | Natural-language site access; would add a model, not a missing catalogue |
| UCP `/.well-known/ucp` | Emerging commerce protocol | Discovery and checkout; purchase is out of current product intent |
| ACP | Emerging checkout protocol | Delegated payment; out of current product intent |
| `llms.txt` | Individual proposal | Content index; weakly consumed; not a capability contract |
| `agents.txt` / similar manifests | Contested drafts | Unsettled names and formats |

A bounded project can publish an honest capability description of the JSON API it already has, without implementing MCP, UCP, ACP, or NLWeb. Project notes already say Form & Field does not implement the cited protocols.

### 4. Identity, trust boundaries, and delegated authority

There are no shopper accounts. Auth0 scaffolding is unused. Catalogue reads are public, which fits a public retailer.

Research sessions and evidence records use UUID identifiers. Possession of the identifier is the only access check. The living model says continuation requires a real session that is authorised. The implementation treats identifier possession as sufficient. That is a capability-URL pattern (W3C TAG guidance): unguessable identifiers, preferably with expiry and leak protection. Current identifiers are unguessable. They do not expire. There is no revocation.

`GET /api/v1/research/activity` with no `sessionId` returned every activity row, including session identifiers. After earlier use and later probes, that dump exposed 22 session identifiers. Knowing an identifier is enough to read `GET /api/v1/research/sessions/:id`. The unguessability of UUIDs is therefore not the actual access control.

`POST /api/v1/research/availability` accepts a client-supplied `sessionId` and appends activity to that session. A probe attached a later size-M check to an existing session. A missing session identifier produced a foreign-key failure and HTTP 500.

The delegated operator is a labelled simulation. No external agent identity is established. That is honest for mock-first work. It also means the current demonstration does not yet show delegated authority, only unauthenticated capability use.

Clearance, the earlier portfolio project, kept a similar split: simulated identity and external services, with the server enforcing what each operation may do. Agent-Ready currently enforces product truth and non-purchase more carefully than it enforces session access.

A full identity provider is not required to make this boundary real. Options include local demonstration isolation, capability URLs that are not enumerable, and a simulated delegated token that the server checks. Live OAuth is an external seam.

### 5. Secure portable content and component presentation

Mediated presentation reuses `EvidenceNote` inside a labelled simulated assistant. The note carries Form & Field identity, historical check time, current availability, and a statement that research is not a purchase. Continuation is a link.

That is a same-origin React composition. It demonstrates brand continuity. It does not yet demonstrate a portable representation received across an application boundary.

Established mechanisms for portable presentation: a distinct evidence resource, HTML and JSON representations of that resource, sandboxed iframes, CSP `frame-ancestors` / `frame-src`, and `postMessage` with exact origin checks.

Emerging mechanisms: MCP Apps render server-provided HTML in a host-controlled sandboxed iframe, with restrictive default CSP and auditable messages. WebMCP keeps tools inside the page the human already has open.

The current same-origin reuse is a sound presentation foundation. A later architecture can keep the simulated host, while making the evidence resource independently fetchable and, if useful, embeddable under an explicit sandbox. A live third-party host is not required.

### 6. Research activity, evidence integrity, and provenance

Activity summaries are written by the server from actual checks. Evidence stores check time, size outcome, budget outcome, and research completeness. Evidence reads return `historical: true` and a freshly computed current availability. Tests cover unmatched and unknown availability, referral queries that do not change product facts, research that creates no purchase tables, and missing-session 404s.

Gaps against integrity and provenance:

- Activity for a session can be extended by anyone who knows the session identifier.
- Unscoped activity listing exposes every recorded check.
- `GET /api/v1/products/search` records unscoped activity for ordinary searches.
- Research input is coerced with `String()` and `Number()`. Invalid types created sessions or failed later with 500.
- A non-numeric budget created a session, then failed on evidence insert because `budget_nzd` cannot store `NaN`.
- Evidence rows have no content hash, signature, or issuer field. Integrity currently depends on the server being the only writer.

W3C PROV is an established conceptual model of entities, activities, and agents. C2PA is an established media-provenance standard with signatures. Neither judges whether a claim is true. For this retailer, server-authored records with immutable evidence snapshots, recorded check times, and refusal of client-authored activity are proportionate. Cryptographic content credentials are disproportionate unless portable evidence must be verified away from the origin.

### 7. Secure agent-to-human handoff and session continuity

Independent continuation exists at `/continue/:sessionId` and `/evidence/:id`. Missing sessions return 404 and do not open prepared research. The research note links to continuation.

Inside the guided portfolio, mediated and collaborative continuity uses `sessionStorage` keys for the latest session and evidence identifiers. That preserves reviewer journey continuity after notes return. It is tab memory, not a handoff token. A new tab, another browser, or a cleared store loses the prepared research unless the reviewer still has the continuation URL from `/review`.

Collaborative prepared research appears only when `useSession` succeeds for the remembered identifier. Ordinary product controls remain available when no session exists.

A realistic handoff for this project is a continuation resource whose identifier is unguessable, unlisted, optionally time-bounded, and sufficient only to inspect recorded research. Take-over remains ordinary shopping. Research still does not reserve stock or purchase.

### 8. API security, validation, and automated abuse protection

Observed local behaviour:

- No request-schema validation beyond coercion.
- Malformed JSON returns an HTML 400 with a stack trace and filesystem paths.
- Bodies over Express’s default 100kb limit return HTML 413 with a stack trace.
- A 50,000-character query stayed under that limit and produced HTTP 500 from SQLite.
- Ten sequential research runs all returned 201. There is no rate limit.
- Search treats `%` as a LIKE wildcard and returned the whole catalogue.
- The API process listens on all interfaces. CORS headers are absent, so browsers still block cross-origin reads, while non-browser clients can call the API directly.
- Successful responses advertise `X-Powered-By: Express`.
- Catalogue reads expose exact inventory quantities.

OWASP API Security Top 10 2023 is the established checklist: object-level access, authentication, property exposure, resource consumption, function-level access, and unrestricted sensitive flows. This application has no purchase flow. Research-run creation and activity writes are the sensitive automated flows that exist today.

Proportionate controls for a local portfolio API: schema validation, JSON error bodies, length limits, a bounded research-run rate, session-scoped activity reads, ignored or rejected client-supplied session identifiers, and local bind if the demonstration is meant to stay on this computer. Production WAF, bot vendors, and account lockout are out of scale.

### 9. Positive and negative security demonstrations

Already demonstrable, and already part of the product:

- Positive: one product truth; referral copy without changed facts; observed research outcomes; historical evidence with a separate current check; continuation only with a real session; missing session refused; research is not a purchase.
- Negative, currently implicit or only in tests: spoofed `utm_source` still cannot grant authority; unknown size stays unknown; unmatched size stays unmatched.

Not currently demonstrable as honest refusals:

- Guessed or listed session access.
- Client-authored activity on another session.
- Invalid research input refused without creating a session.
- Repeated automated research bounded.
- A referred visit that claims prior agent work the retailer never recorded.

Negative demonstrations belong off the shopper path, in reviewer notes or a inspectable refusal, unless they help the represented human understand a real continuation failure.

### System-model mismatches

| Claim | Reality | Classification |
|-------|---------|----------------|
| Continuation requires a session that is authorised | Continuation requires possession of a session identifier | Implementation drift against an existing invariant |
| Named contracts have not emerged | Stable JSON capability shapes already exist and are used by the client | Stale architecture docs; contracts can be named later if accepted |
| Simulated environments are labelled client presentations | Still true | Aligned |
| Referral never grants authority | Still true | Aligned |
| Research does not purchase | Still true; no cart or order tables | Aligned |

Assured production security is outside this experiment. Remaining work can stay mock-first: no live AI host, payment provider, or real identity provider.

## Classification

Likely depth: Contractual.

The five experiences already exist. What is unsettled is the architectural contract underneath them: presentation selection, capability discovery, session authority, evidence integrity, handoff, and abuse bounds. Those choices would constrain later work. They are not Local polish, and they are not Assured production infrastructure.

## Options

These are architectural options, not accepted designs.

### A. Presentation selection

1. Keep URL referral as a spoofable presentation hint, and add distinct evidence and continuation resources as the primary way to request another representation.
2. Add HTTP content negotiation and alternate links for product and evidence resources, leaving HTML as the human representation.
3. Introduce additional experimental view parameters. This would expand the notes’ hypothetical conventions without an industry standard behind them.

### B. Capability discovery and contracts

1. Name the existing JSON capabilities, validate them, and publish a small honest capability document. Label it as this retailer’s contract, not an industry protocol.
2. Implement a real MCP or WebMCP surface for the same capabilities. This crosses a protocol and, for WebMCP, a browser-experiment boundary.
3. Leave discovery undocumented. External operators continue to depend on the demonstration UI.

### C. Identity and delegated authority

1. Keep public catalogue reads. Make session and evidence access depend on unguessable, unlisted identifiers. Stop treating client-supplied session identifiers as write authority. Optionally expire continuation.
2. Add a simulated delegated operator credential that the server checks, still without a live identity provider.
3. Introduce Auth0 or another identity service. This is new infrastructure and is not required by current product intent.

### D. Portable evidence

1. Keep the current same-origin note, and also serve evidence as an independent HTML and JSON resource the simulated host can fetch.
2. Embed that resource in a sandboxed frame inside the simulated host, using established iframe and CSP controls.
3. Implement MCP Apps. This requires host protocol work the simulated assistant does not currently claim.

### E. Handoff

1. Make continuation a server-issued capability URL, keep inspect / continue / take-over as read-then-shop behaviour, and treat portfolio `sessionStorage` as reviewer convenience only.
2. Bind continuation to a short-lived handoff token distinct from the research session identifier.
3. Require a human account before continuation. This changes the current no-account demonstration.

### F. What stays simulated

Remain simulated: personal assistant, operator workspace, browser chrome, referral origin, and any external host.

Genuinely implement: retailer truth, capability execution, representation rules, session and evidence access, validation, activity authorship, and bounded abuse controls.

Do not require: live ChatGPT or other hosts, payments, UCP/ACP checkout, NLWeb question answering, production identity, or a second retailer.

## Trade-offs

- Distinct resources and content negotiation are established and fit one-product-truth. They add server routing and representation work the SPA currently avoids.
- A small capability document makes delegated use real for an external operator. Implementing MCP or UCP would demonstrate protocol literacy and also date quickly.
- Capability URLs match the current no-account product. They leak through history, logs, and any listing endpoint, so listing and referrer behaviour matter.
- Simulated delegated credentials make authority visible without proving a real agent’s identity. That must stay labelled.
- Sandboxed embedding is closer to mediated receipt than same-origin composition. It adds a host/content boundary the current portfolio does not enforce.
- Rate limits and validation make refusals demonstrable. They can also make a local demonstration feel less immediate if set too tightly.
- Putting negative security cases on the shopper path would violate the accepted rule that engineering explanation stays off that path.

## Recommended scope

A bounded next architecture, if accepted, would keep the five experiences and visual identities, and would make the following true underneath them:

1. Presentation selection uses distinct resources and, where useful, established content negotiation. `utm_source=chatgpt.com` remains a spoofable presentation hint. Hypothetical view parameters stay unimplemented unless a later product decision accepts them as labelled experiments.
2. Existing JSON capabilities become a named, validated contract, with an honest discovery document for this retailer. MCP, WebMCP, UCP, ACP, NLWeb, and A2A remain research context unless a later decision explicitly adopts one as a labelled experiment.
3. Catalogue reads stay public. Session, evidence, and activity reads are not enumerable. Clients cannot append activity to a session they did not just create through the research operation. Continuation remains inspect-then-shop, and never becomes purchase authority.
4. Evidence remains a retailer-authored snapshot with check time, provenance of observed operations, and a separate current revalidation. Portable presentation can reuse that resource inside the simulated host.
5. Handoff uses a real session or evidence identifier. Portfolio memory may still restore the reviewer’s place. It is not the authority record.
6. The API validates input, returns JSON errors, limits size and query length, and bounds automated research runs. Local demonstration isolation can follow the same computer-only stance used by Clearance if that remains the intended runtime.
7. Reviewer-facing positive and negative cases stay off the shopper path: spoofed referral, missing session, invalid input, unlisted activity, and research that still cannot purchase.

Out of that recommended scope: live hosts, payments, real identity, cryptographic media provenance, production monitoring, and redesign of Form & Field or the contextual environments.

## Open human decisions

1. Whether the next work is an architectural evolution of the current demonstration, or a later product change. This investigation assumes the former.
2. Which presentation mechanisms to accept: keep URL referral only; add distinct resources; add content negotiation; or introduce labelled experimental view parameters.
3. Whether to publish a retailer capability document, and if so whether it is an original JSON/OpenAPI description or a labelled experiment with MCP or WebMCP.
4. Session authority model: unlisted capability URLs; expiring handoff tokens; simulated delegated credentials; or real accounts.
5. Whether mediated evidence should remain same-origin composition, become an independently fetchable resource, or be embedded under a sandbox.
6. Whether negative security cases should become inspectable reviewer demonstrations.
7. Whether the local server should remain reachable beyond this computer.
8. Whether unused Auth0 scaffolding should stay, be removed later, or be brought into a real identity design. Removal or adoption is a later choice; it is not required to settle the architecture.

## Non-decisions

This investigation does not accept an architecture, protocol, identity model, route design, visual change, or implementation plan. It does not update the living system model. It does not treat industry protocols as requirements. It does not authorise implementation. Probe traffic wrote extra local demonstration records; that is not a product change.

## Conclusion

**Decide**

The current application already supports the five experiences as presentations of one retailer truth, with real checks, historical evidence, and conditional continuation. The meaningful gaps are underneath those experiences: presentation is mostly a client URL convention; capabilities are callable but undiscoverable; session authority is identifier possession plus an activity listing that reveals those identifiers; evidence is server-authored but not closed against later client writes; handoff in the portfolio depends on tab memory; and the API coerces input and does not bound automated research.

Established web mechanisms can close most of those gaps without new infrastructure. Emerging agent protocols explain the industry direction and do not need to be implemented for this portfolio project to become realistic. External hosts, payments, and identity providers should remain simulated or absent.

`Next: human decision`

The human needs to choose the architectural scope and the open decisions above. After that choice, `architect` can record any accepted contracts, boundaries, and invariants. `preplan` is the destination only if the human wants to change product intent, such as adding a new reviewer security experience that is not already implied by the accepted briefs.
