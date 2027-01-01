# Plan

Work: project-entrance-and-experience-structure
Status: accepted
Related: docs/briefs/project-entrance-and-experience-structure.md, docs/architecture/system-model.md, docs/closeouts/contextual-portfolio-experience.md
Supersedes: none

Four-pass calibration for this UI/product refinement. Not a universal law.

## Objective

Make Agent-Ready open on a dedicated information homepage, lead Get started into the established guided experience at Direct, and provide project notes that can return the reviewer to the previously explored context. Form & Field remains independently accessible. The homepage, guided interface, and project notes share the accepted midnight-instrument identity.

## Governing capabilities

- Project information
- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation
- Portfolio guidance

## Scope

In:

- A dedicated Agent-Ready information homepage as the default project entry, using the accepted introduction, Get started action, and five context explanations.
- Preservation of the established guided experience, contextual environments, genuine retailer execution, transitions, independent previews, and research and session continuity.
- A Project notes action in the guided interface.
- Project notes that reuse the homepage introduction and context explanations, then present deeper supporting information.
- Return from notes to the previously explored context, preserving relevant research and session context.
- Independent Form & Field access without portfolio navigation or project explanation.
- Preservation of existing retailer capabilities, referral behaviour, evidence, session continuation, and independent previews.
- Midnight-instrument identity across the homepage, guided interface, and project notes.

Out:

- Redesigning the completed contextual environments or the accepted Form & Field identity.
- Expanding retailer functionality.
- New external integrations.
- Changing governing operational invariants.
- Presenting Agent-Ready primarily as an ecommerce product or AI shopping assistant.
- Hero imagery, marketing language, or elaborate homepage navigation.
- Pixel-level lock to the homepage mockup or midnight-instrument proposition image.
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
- Established contextual environments keep their accepted identities.
- Direct shopping in the portfolio stays inside the simulated browser; the independent Direct preview is the ordinary storefront.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Mediated reuses the existing retailer evidence representation rather than a parallel note.
- Collaborative prepared research is prominent when a real session exists, then yields to ordinary shopping.
- Simulated assistant environments do not imply unprovided assistant controls.
- Referral presentation uses only what the referral signal legitimately communicates.
- Accepted Agent-Ready character for homepage, guided interface, and project notes: midnight instrument.

## External seams not crossed

Mock-first: no live AI host, payment provider, fulfilment service, or real third-party commerce API. Simulated environments remain labelled presentations. Internal catalogue, checks, activity, and session records remain allowed.

## Pass 1 — UI / structure

Primary: information homepage shape, Get started entry into the guided experience, Project notes placement, notes information order, independent Form & Field access, and midnight-instrument composition of the homepage, guided interface, and project notes. Keep contextual environments and Form & Field visually unchanged. Minimal local state only if needed to inspect the shape. Exact route names may be chosen here if needed to make default entry and independent retailer access inspectable. Not substantive session-return wiring.

## Pass 2 — Data / state

Primary: reuse the shared homepage introduction and context explanations on notes; remember the previously explored guided context so Return to experience can restore it; keep existing catalogue, evidence, and session sources unchanged. Include empty or missing-context handling where return has no prior place. Defer restoration rules to Pass 3.

## Pass 3 — Derived behaviour / logic

Primary: Get started opens Direct; Return to experience restores the previous context and relevant research and session context rather than restarting; Form & Field shopper paths remain free of Agent-Ready homepage, guided navigation, and notes; existing referral, evidence, continuation, and preview behaviour remains intact.

## Pass 4 — Polish / coherence

Primary: midnight-instrument coherence across homepage, guided interface, and notes; remaining empty and error states; accessibility and narrow layouts; honest labelling; cleanup. No new product behaviour.

## Acceptance

- A visitor can open Agent-Ready and understand that it is a frontend investigation demonstrated through a fictional clothing retailer.
- Get started leads into the guided experience, beginning with Direct.
- The homepage gives a concise overview of the five contexts without becoming a second guided interface.
- The guided experience remains focused on inhabiting the contexts, with persistent navigation, established environments, genuine retailer execution, transitions, independent previews, and research and session continuity.
- Project notes are reachable from the guided interface and contain the shared introduction and context explanations, followed by deeper supporting explanation.
- Returning from notes restores the previously explored context, including relevant research and session context.
- Form & Field remains independently accessible without portfolio navigation or project explanation.
- Existing shopper capabilities, referral behaviour, evidence links, session continuation, and independent previews remain intact.
- The homepage, guided interface, and project notes express midnight instrument and remain distinct from Form & Field.
- Contextual environments and Form & Field keep their accepted identities.

## Proof

- Typecheck and production build of the application.
- Targeted checks that existing retailer invariants still hold: unmatched or unknown availability, referral presentation without changed product truth or authority, research without purchase, and continuation refused without a real session.
- Rendered inspection of the homepage, guided interface, project notes, Form & Field shopper paths, each framed environment, and independent previews, including a narrow layout.
- Journey inspection from homepage entry, Get started into Direct, context navigation, notes and return, independent Form & Field use, and continuation when session context exists.
- Human use of the refinement after closeout.

Formal verification is not part of this proof contract.

## Stop / return

Stop and return to investigate, architect, or preplan if scope expands, a new invariant or capability appears, architecture conflicts with reality, product or experience behaviour is ambiguous, midnight instrument is reopened, Form & Field or contextual environments would be redesigned, or an external side-effect boundary would be crossed.
