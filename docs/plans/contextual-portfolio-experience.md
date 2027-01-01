# Plan

Work: contextual-portfolio-experience
Status: accepted
Related: docs/briefs/contextual-portfolio-experience.md, docs/architecture/system-model.md, docs/closeouts/agent-ready-mvp.md
Supersedes: none

Four-pass calibration for this UI/product refinement. Not a universal law.

## Objective

Extend the completed Form & Field MVP with an investigation-folio portfolio experience. A reviewer can discover the five interaction contexts, experience them in lightly framed environments, open any demonstrated environment full screen without the portfolio wrapping it, and follow genuine retailer behaviour across those boundaries. Ordinary shoppers still meet Form & Field alone.

## Governing capabilities

- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation
- Portfolio guidance

## Scope

In:

- Preserve existing Form & Field catalogue, product, referral, research, evidence, and session behaviour as the functional foundation.
- A reviewer-facing investigation folio that explains the thesis and navigates the five contexts.
- Lightly framed contextual environments for Direct, Referred, Delegated, Mediated, and Collaborative.
- A preview action on each demonstrated environment that opens it full screen in a new tab, without the portfolio wrapping.
- Demonstrations that invoke genuine implemented retailer capabilities.
- Clearer transitions between recommendation, retailer, research, evidence, and continuation.
- Collaborative inspect, continue, and take-over when a real session record exists.
- Honest labelling of established capabilities, simulated environments, and experimental conventions.
- Inspectable engineering foundations, industry influences, and design notes off the shopper path.

Out:

- Redesigning the accepted Form & Field visual foundation.
- Live external AI host integration.
- Full-featured simulated assistant, browser, or operator products.
- Treating hypothetical view or session parameters as industry standards.
- Purchase, cart mutation, or authority inferred from research, referral, portfolio navigation, or environment preview.
- Portfolio or engineering explanation on the ordinary shopper path.
- Pixel-level layout lock or a second retailer brand.
- Exact component architecture as a governing contract.

## Preserve

- Client presents; operational truth is not owned by presentation state.
- URL signals, portfolio actions, and environment previews never grant authority.
- One product truth across presentations.
- Research is not commitment.
- Direct use remains complete without agent-specific surfaces.
- Portfolio, contextual environments, and retailer remain distinct.
- Historical evidence is not current stock or price.
- Mock-first external seams stay uncrossed.
- Accepted Form & Field character: editorial identity, information utility, and warm retail experience.
- Accepted investigation-folio character for the portfolio layer: complementary, quieter, and documentary.
- Direct shopping in the portfolio stays inside the simulated browser; the independent Direct preview is the ordinary storefront.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Mediated reuses the existing retailer evidence representation rather than a parallel note.
- Collaborative prepared research is prominent when a real session exists, then yields to ordinary shopping.
- Simulated assistant environments do not imply unprovided assistant controls.
- Referral presentation uses only what the referral signal legitimately communicates.

## External seams not crossed

Mock-first: no live AI host, payment provider, fulfilment service, or real third-party commerce API. Simulated environments remain labelled presentations. Internal catalogue, checks, activity, and session records remain allowed.

## Pass 1 — UI / structure

Primary: portfolio shape, five context entries, lightly framed environments, full-screen preview affordances, mediated and collaborative surfaces, and shopper paths that remain Form & Field. Compose from the accepted investigation-folio and retailer characters. Keep the three layers visually and navigationally distinct. Minimal local state only if needed to inspect the shape. Not substantive data wiring or derived research behaviour.

## Pass 2 — Data / state

Primary: wire portfolio demonstrations and environments to existing catalogue, check, activity, evidence, and session sources. Include loading, empty, and error where relevant. Reuse retailer-generated representations rather than inventing parallel product facts. Defer matching rules, session authority, and research-versus-commitment decisions to Pass 3.

## Pass 3 — Derived behaviour / logic

Primary: genuine capability execution inside demonstrations, referral presentation without invented history, evidence status and timestamps, collaborative inspect/continue/take-over only with a real session record, full-screen preview without portfolio wrapping, and refusal of authority or purchase inferred from research, referral, portfolio navigation, or preview.

## Pass 4 — Polish / coherence

Primary: visual and interaction coherence across the three layers, remaining empty and error states, accessibility and narrow layouts, honest simulation labelling, and cleanup. No new product behaviour.

## Acceptance

- A shopper can still browse and inspect products on Form & Field with no portfolio guidance.
- A reviewer can discover all five contexts from the portfolio and understand why each exists.
- Each context can be experienced in a lightly framed environment and opened full screen without the portfolio wrapping it.
- Demonstrations invoke real retailer capabilities and show observed outcomes.
- Transitions between recommendation, retailer, research, evidence, and continuation are experienceable.
- Collaborative inspect, continue, and take-over appear only with a real session record.
- Facts stay consistent. Portfolio actions, previews, referral, and view requests do not grant authority.
- Historical evidence remains distinct from current operational truth.
- Established, simulated, and experimental behaviour are distinguishable.
- The portfolio feels like an investigation folio; Form & Field keeps its accepted retail character; the three layers remain distinct.

## Proof

- Typecheck and production build of the application.
- Targeted checks that existing retailer invariants still hold: unmatched or unknown availability, referral presentation without changed product truth or authority, research without purchase, and continuation refused without a real session.
- Rendered inspection of the portfolio, each framed environment, each full-screen preview, Form & Field shopper paths, mediated evidence, and collaborative take-over, including a narrow layout.
- Journey inspection from shopper use, portfolio discovery, each context demonstration, full-screen preview, and continuation when session context exists.
- Human use of the refinement after closeout.

Formal verification is not part of this proof contract.

## Stop / return

Stop and return to investigate, architect, or preplan if scope expands, a new invariant or capability appears, architecture conflicts with reality, product or experience behaviour is ambiguous, the three layers collapse into one another, or an external side-effect boundary would be crossed.
