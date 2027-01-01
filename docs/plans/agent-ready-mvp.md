# Plan

Work: agent-ready-mvp
Status: accepted
Related: docs/briefs/agent-ready.md, docs/architecture/system-model.md
Supersedes: none

Four-pass calibration for this UI/product MVP. Not a universal law.

## Objective

Deliver the first Agent-ready demonstration: a warm conventional clothing storefront, a referral-aware overview, one honest delegated research path with observable activity, and a capture-friendly mediated evidence experience. Collaborative continuation appears only when meaningful session context exists.

## Governing capabilities

- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation

## Scope

In:

- Small fictional clothing catalogue, with a placeholder retailer identity.
- Conventional catalogue, product detail, and ordinary shopping controls.
- Referral-aware overview from an attribution-style URL signal.
- At least one genuine product capability invoked in a controlled demonstration, such as search, detail retrieval, or size-availability checking.
- Observable activity derived from actual checks.
- Capture-friendly mediated evidence view with a structured or accessible equivalent.
- Honest labelling of established, simulated, and experimental behaviour.
- Collaborative continuation only when a real session record exists.
- Off-path reviewer documentation or inspect surface.

Out:

- Comprehensive ecommerce, real payments, fulfilment, or a large catalogue.
- Live external AI host integration.
- An agent-orchestration product or a simulated personal-AI host as the main product.
- Treating hypothetical view or session parameters as industry standards.
- Purchase, cart mutation, or other commitment inferred from research.
- Portfolio or engineering explanation on the shopper path.
- Full collaborative overlay as a first-version requirement.

## Preserve

- Client presents; operational truth is not owned by presentation state.
- URL signals never grant authority.
- One product truth across presentations.
- Research is not commitment.
- Direct use remains complete without agent-specific surfaces.
- Mock-first external seams stay uncrossed.
- Accepted visual character: editorial identity, information utility, and warm retail experience. References are qualities, not designs to reproduce.

## External seams not crossed

Mock-first: no live AI host, payment provider, fulfilment service, or real third-party commerce API. Internal catalogue, checks, activity, and session records are allowed.

## Pass 1 — UI / structure

Primary: storefront shape, catalogue and product surfaces, referral overview, delegated activity placement, mediated evidence composition, and collaborative continuation only as a conditional surface. Compose from accepted UX and visual intent. Minimal local state only if needed to inspect the shape. Not substantive data wiring or derived research behaviour.

## Pass 2 — Data / state

Primary: seeded catalogue and inventory, check results, activity records, and session records where used. Wire presentation to those sources. Include loading, empty, and error where relevant. Defer matching rules, revalidation, and research-versus-commitment decisions to Pass 3.

## Pass 3 — Derived behaviour / logic

Primary: capability checks, match / non-match / unknown outcomes, referral presentation without invented history, evidence status and timestamps, session continuation only with a real record, and refusal of authority or purchase inferred from research or URL signals.

## Pass 4 — Polish / coherence

Primary: visual and interaction coherence against accepted character, remaining empty and error states, accessibility and narrow layouts, honest simulation labelling, and cleanup. No new product behaviour.

## Acceptance

- A shopper can browse and inspect products with ordinary controls and no AI dashboard.
- A referral-style arrival can orient from a truthful overview and still use the full storefront.
- A controlled operator can invoke a real product capability, and the site shows the observed result.
- A portfolio reviewer can repeat the delegated research demonstration, with observable outcomes derived from actual capability execution. No live external AI host, orchestration product, or particular demonstration mechanism is required.
- A person can use a capture-friendly evidence view that communicates product, provenance, uncertainty, and that research is not a purchase. The evidence view feels recognisably produced by the same retailer as the storefront, composed for indirect human experience.
- Collaborative continuation appears only with meaningful session context.
- Facts stay consistent. Referral and view requests do not grant authority.
- Reviewer explanation stays off the shopper path.
- The rendered storefront and evidence view express the accepted warm editorial and utility character.

## Proof

- Typecheck and production build of the application.
- Targeted checks that a negative or unknown availability result appears accurately, that a referral signal changes presentation without changing product truth or authority, and that research does not create a purchase.
- Rendered inspection of representative storefront, referral, delegated, and evidence states, including a narrow layout.
- Journey inspection from direct browsing, referral arrival, delegated research, mediated evidence, and continuation when session context exists.
- Human use of the MVP after closeout.

Formal verification is not part of this proof contract.

## Stop / return

Stop and return to investigate, architect, or preplan if scope expands, a new invariant or capability appears, architecture conflicts with reality, product or experience behaviour is ambiguous, or an external side-effect boundary would be crossed.
