# Plan

Work: secure-experience-architecture
Status: accepted
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/briefs/project-entrance-and-experience-structure.md, docs/architecture/system-model.md, docs/investigations/secure-experience-architecture.md
Supersedes: none

Four-pass calibration for this continuation. Not a universal law. Much of the work is server-side contract and authority behaviour; the passes still keep UI structure, wiring, derived rules, and polish distinct.

## Objective

Evolve the existing Agent-Ready demonstration so the five experiences rest on realistic retailer contracts, access control, evidence representation, and handoff, while external ecosystems remain simulated. Preserve the current experiences and visual identities. Keep engineering explanation in Project Notes.

## Governing capabilities

- Project information
- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation
- Portfolio guidance
- Capability contract
- Delegated authority
- Secure handoff

## Scope

In:

- Preserve the five experiences, existing research scenario, retailer, and accepted visual identities.
- Keep `utm_source=chatgpt.com` as an untrusted presentation hint. Add no speculative URL conventions.
- Keep the existing human storefront and JSON API split. Do not server-render the storefront.
- Publish a validated OpenAPI capability contract for public catalogue operations and protected research operations.
- Make the simulated external operator discover and invoke retailer capabilities from that published contract.
- Introduce a local demonstration issuer, seeded demonstration client credential, and server-verified, scoped, expiring operator credentials.
- Enforce the accepted three-principal access model for research, evidence, and activity.
- Serve one evidence record as negotiated HTML and JSON representations with the same access enforcement.
- Render mediated evidence in an opaque-origin sandboxed iframe, with least privilege and a narrow message contract only if a host action is required.
- Issue a limited-purpose, unguessable, reusable-until-expiry handoff distinct from the research session identifier.
- Close the identified gaps: activity exposure, unauthorised writes, input validation, partial records, error responses, and automated resource consumption.
- Bind local demonstration services to this computer by default.
- Consolidate technical explanations, simulation boundaries, residual risks, production alternatives, and security proof in Project Notes.
- Communicate genuine application states such as expired handoff or insufficient permission where they occur.
- Add positive and negative security proof appropriate to the accepted architecture.

Out:

- Live external AI hosts, payment, fulfilment, or a full customer account system.
- Auth0 or any other live identity provider.
- Mandatory adoption of MCP, WebMCP, MCP Apps, UCP, ACP, NLWeb, A2A, or other emerging agent protocols.
- Additional speculative URL conventions.
- Server-rendering conversion of the storefront.
- Redesign of Form & Field, the contextual environments, or the Agent-Ready midnight-instrument identity.
- Production identity infrastructure, production WAF, or continuous assurance monitoring.
- Single-use handoff redemption as the implemented demonstration mechanism. That remains a documented production alternative.

## Preserve

- Client presents; operational truth is not owned by presentation state.
- URL signals, portfolio actions, environment previews, frontend routes, and session identifiers never grant authority.
- One product truth across presentations.
- Research is not commitment.
- Direct use remains complete without agent-specific surfaces.
- Public catalogue access remains public.
- Portfolio, contextual environments, and retailer remain distinct.
- Historical evidence is not current stock or price.
- Mock-first external seams stay uncrossed.
- Accepted Form & Field character and established contextual environment identities.
- Accepted Agent-Ready midnight-instrument identity.
- Direct shopping in the portfolio stays inside the simulated browser; the independent Direct preview is the ordinary storefront.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Mediated reuses the retailer evidence representation rather than a parallel note.
- Collaborative prepared research appears only with valid continuation authority, then yields to ordinary shopping.
- Simulated assistant environments do not imply unprovided assistant controls.
- Referral presentation uses only what the referral signal legitimately communicates.
- Shopper paths stay free of Agent-Ready homepage, guided navigation, notes, and security commentary.
- Notes return restores the previously explored context. Restored presentation does not recreate authority.

## External seams not crossed

Mock-first: no live AI host, payment provider, fulfilment service, real third-party commerce API, or live identity provider. Simulated environments, simulated credentials, and the local issuer remain labelled stand-ins. Internal catalogue, checks, activity, session, evidence, credential, and handoff records are allowed.

## Pass 1 — UI / structure

Primary: keep the existing five experiences and visual identities; place independently retrieved evidence inside the simulated host’s sandboxed frame; show expired, missing, or insufficient-authority states in the experiences where they occur; keep ordinary shopping available when continuation cannot proceed; expand Project Notes with the accepted architecture, simulation boundaries, residual risks, production alternatives, and security proof. Do not add repeated implementation commentary to the experiences. Minimal local state only if needed to inspect the shape. Not substantive authority wiring or derived access rules.

## Pass 2 — Data / state

Primary: introduce credential, handoff, and OpenAPI sources; make evidence independently retrievable as HTML and JSON; stop treating session identifiers and unscoped activity listing as readable state; keep catalogue data public; wire loading, empty, error, expiry, and refusal states. Include the local demonstration client credential as server-verified configuration, not as a frontend route check. Defer validation rules, access decisions, negotiation behaviour, and abuse bounds to Pass 3.

## Pass 3 — Derived behaviour / logic

Primary: issuer verification and scoped credential checks; record-level access for research, evidence, and activity; handoff issue, reuse until expiry, and fail-closed expiry; genuine evidence content negotiation with consistent access enforcement and appropriate HTTP responses; operator discovery and invocation from the published OpenAPI contract; server-authored activity only; input validation; atomic research writes; JSON error responses without internals; bounded automated research and related sensitive flows; sandbox message validation if host actions are required; local-only request handling. Ordinary shopper size checks remain public and create no research authority. Research still cannot purchase.

## Pass 4 — Polish / coherence

Primary: quiet experience wording for genuine refusal and expiry states; notes coherence; accessibility and narrow layouts; sandbox and negotiated evidence presentation that still feels like Form & Field; cleanup of leftover session-identifier continuation assumptions. No new product behaviour.

## Acceptance

- The five experiences, research scenario, retailer, and visual identities remain intact.
- A shopper can still use Form & Field without login, portfolio guidance, or security commentary.
- Referral still changes presentation only and grants no authority.
- Public catalogue reads remain public.
- The simulated operator obtains a short-lived scoped credential only after the server verifies the demonstration client credential. Visiting the delegated route is not enough.
- Protected research, evidence, and activity refuse missing, expired, or insufficient authority, and a refused operation changes nothing.
- A research session identifier alone does not open continuation, evidence, or activity.
- Evidence HTML and JSON are negotiated representations of the same record, with the same access rule.
- Mediated evidence appears inside an opaque-origin sandbox. The host and embedded representation do not share privileges.
- Continuation uses a distinct expiring handoff, remains inspect-then-shop, and communicates expiry or insufficiency without inventing prepared research.
- Invalid input and failed research leave no partial records. Errors do not expose internals.
- Unscoped activity listing is gone. Clients cannot author activity by supplying a session identifier.
- Automated research is bounded.
- The published OpenAPI document describes the real capability contract, and the simulated operator uses it.
- Local demonstration services answer this computer only, by default.
- Project Notes carry technical explanation, simulation boundaries, residual bearer-token replay risk, stronger production alternatives, and security proof.
- Existing invariants still hold: unmatched or unknown availability, research without purchase, historical evidence distinct from current availability.

## Proof

- `npx tsc --noEmit`
- `npx vitest run`
- `npm run build`
- Targeted positive checks: public catalogue read; operator research with a valid credential; negotiated evidence HTML and JSON for the same record; continuation with a valid unexpired handoff; OpenAPI document describing the live operations.
- Targeted negative checks: spoofed referral grants no authority; session identifier alone is refused; missing, expired, or insufficient credential is refused; missing or expired handoff is refused; client-supplied session activity write is refused; unscoped activity listing is refused; invalid research input creates no session or evidence; repeated automated research is bounded; non-local requests are refused.
- The seeded demonstration client credential is not exposed through browser bundles, public configuration, or ordinary frontend requests.
- Record-level authorisation refuses a valid credential or handoff that attempts to access an unrelated protected record.
- Content negotiation returns the requested evidence representation, refuses unsupported representations, sends appropriate `Vary` and cache controls, and applies the same authorisation to HTML and JSON.
- A failure during research persistence rolls back session, activity, and evidence writes. Invalid-input rejection alone is not sufficient proof of atomicity.
- Browser-enforced sandbox isolation is verified. If messaging is implemented, unauthorised messages are refused.
- Credential and handoff leakage protections are verified for logs, caching, and referrers.
- Rendered inspection of the five experiences, sandboxed mediated evidence, continuation states, Form & Field shopper paths, and Project Notes, including a narrow layout.
- Journey inspection from direct shopping, referred arrival, delegated research through the published contract, mediated receipt of sandboxed evidence, collaborative continuation with a valid handoff, notes and return, and refusal when authority is missing or expired.
- Human use of the evolved demonstration after closeout.

Formal verification is not part of this proof contract.

## Stop / return

Stop and return to investigate, architect, or preplan if scope expands, a new invariant or capability appears, architecture conflicts with reality, product or experience behaviour is ambiguous, visual identity is reopened, a live identity or external host boundary would be crossed, or credential issuance would start treating frontend routes or navigation as authority.
