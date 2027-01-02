# Plan

Work: secure-experience-architecture-remediation
Status: accepted
Related: docs/plans/secure-experience-architecture.md, docs/reviews/secure-experience-architecture.md, docs/reviews/secure-experience-architecture-disposition.md, docs/architecture/system-model.md, docs/closeouts/secure-experience-architecture.md
Supersedes: none

Bounded remediation of accepted review findings. Not a new product slice and not a four-pass rebuild.

## Objective

Correct the accepted contract failures and bounded defects from the secure-experience-architecture review, without changing product intent, visual identities, the five experiences, simulated environments, bearer-token continuation, or the script-free sandbox.

## Governing capabilities

- Capability contract
- Delegated authority
- Secure handoff
- Mediated evidence
- Collaborative continuation
- Delegated research
- Observable activity
- Project information

## Scope

In:

- Stop local development serving from exposing the demonstration client credential file and protected persistence files.
- Keep a bounded predetermined simulated operator. It reads the published OpenAPI document, authenticates with the server-held demonstration client credential, obtains an operator credential through the published issuance operation, and invokes the published protected research operations with that credential.
- Complete the published OpenAPI document enough to describe the real operations’ inputs, results, authority requirements, and error shapes.
- Correct evidence negotiation so explicit exclusions and compatible media ranges are honoured, while ordinary JSON and HTML requests continue to work.
- Stop guided Mediated, Collaborative, and Delegated views from displaying protected research after the latest authorised read has failed.
- Reject present invalid demonstration input. Keep omitted fields as the labelled default research scenario.
- Correct Project Notes so they describe actual operator behaviour, server-side hash storage versus the browser-held handoff, residual risks, and the security proof.

Out:

- Finding 7 limiter-map cleanup. That residual is accepted and is not an outstanding obligation.
- A general-purpose OpenAPI execution engine, production identity, WAF, live hosts, or other new infrastructure.
- Reopening bearer-token continuation, script-free sandboxing, visual identity, or the five experiences.
- Production-scope remediation beyond the accepted portfolio demonstration.

## Preserve

- Existing product intent, experiences, and visual identities.
- Server-held demonstration client credential; frontend routes are not authority.
- Public catalogue access.
- Record-level research, evidence, and activity protection.
- Reusable-until-expiry bearer handoff distinct from the session identifier.
- Opaque-origin sandboxed evidence with no script privilege.
- Quiet frontend; technical explanation stays in Project Notes.
- Mock-first external seams.

## External seams not crossed

No live AI host, payment, fulfilment, real identity provider, or emerging agent protocol. The simulated operator remains a local stand-in.

## Pass 1 — Boundary and contract wiring

Primary: prevent development static serving of credential and persistence files; publish a complete enough OpenAPI document; keep the demonstration trigger as local orchestration only.

## Pass 2 — Operator authority and contract consumption

Primary: make the bounded operator fetch the published contract, call the published issuance operation, and invoke the published protected research operations with the issued credential. Do not write research records by skipping that enforcement.

## Pass 3 — Negotiation, validation, and refusal states

Primary: honour genuine evidence negotiation preferences; reject invalid demonstration input; hide protected research in guided views after a failed authorised read.

## Pass 4 — Notes coherence

Primary: make Project Notes match the corrected behaviour, proof, and residual limitations. No new product behaviour.

## Acceptance

- The demonstration client credential file and protected database are not served by the local frontend development server.
- The delegated demonstration obtains a scoped operator credential only after server verification of the demonstration client credential, then exercises the protected research operation with that credential.
- The published OpenAPI document describes the operations the operator actually invokes, including inputs, results, authority, and errors.
- Evidence negotiation returns the requested supported representation, refuses unsupported or excluded representations, and keeps the same access rule.
- Guided experiences do not continue to present protected research after a failed authority revalidation.
- Present invalid demonstration input creates no research records.
- Project Notes no longer overclaim operator invocation or token storage, and they carry the security proof and residual limitations.
- Finding 7 remains an accepted residual and is not treated as unfinished work.
- Existing experiences, identities, bearer continuation, and script-free sandboxing remain intact.

## Proof

- `npx tsc --noEmit`
- `npx vitest run`
- `npm run build`
- Targeted checks that the local frontend development server does not serve the demonstration secret file or the development database.
- Targeted checks that the demonstration path issues and then uses an operator credential against the protected research operation, and that a broken or refused protected operation cannot be bypassed by the demonstration runner.
- Targeted checks that the operator’s invoked paths and methods come from the published OpenAPI document.
- Targeted negotiation checks for explicit JSON, HTML, `q=0` exclusion, compatible wildcards, and unsupported types, with the same authorisation rule.
- Targeted checks that invalid demonstration input creates no session or evidence, while an omitted-field request may still run the labelled default scenario.
- Targeted or rendered checks that a failed authorised reread does not leave protected research visible in the guided experiences.
- Rendered inspection of the five experiences, sandboxed evidence, continuation, refusal states, and Project Notes.
- Independent review of the remediation delta before merge, with findings assessed against the accepted portfolio scope and `docs/reviews/secure-experience-architecture-disposition.md`.

Formal verification is not part of this proof contract.

## Stop / return

Stop and return to architect or preplan if remediation would introduce a general-purpose contract engine, put the demonstration client credential in the browser, reopen accepted experience or identity decisions, or expand into production infrastructure.
