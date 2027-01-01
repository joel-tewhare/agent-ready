# Brief

Work: contextual-portfolio-experience
Status: accepted
Related: docs/briefs/agent-ready.md, docs/investigations/contextual-portfolio-experience.md, docs/architecture/system-model.md, docs/closeouts/agent-ready-mvp.md
Supersedes: none

## Intent

This work refines Agent-ready after human use of the completed Form & Field MVP.

The MVP already provides a conventional storefront, referral-aware presentation, repeatable delegated research, observable activity, a mediated research note, and session continuation. Those retailer capabilities remain the functional foundation.

The refinement is about discoverability and demonstration. A portfolio reviewer should be able to understand the Agent-ready thesis and experience the five interaction contexts without a separate walkthrough. The portfolio should show not only alternative retailer presentations, but how the retailer can participate across application boundaries.

The chosen experience territory is an investigation folio:

1. Agent-ready portfolio layer: a complementary guiding identity that leads the reviewer through the investigation, contexts, demonstrations, and supporting explanation.
2. Contextual environment: a lightly framed setting in which each interaction is experienced.
3. Form & Field: the retailer, its capabilities, product truth, and retailer-generated experiences.

Each demonstrated environment also has a preview action that opens that environment in a new tab, full screen, without the portfolio wrapping it.

Form & Field keeps its accepted visual direction. The portfolio layer may have a complementary identity. Contextual environments support the retailer demonstration and do not become independent full-featured applications.

This brief does not accept architecture, technology, an implementation plan, or exact layouts.

## Users

- Direct shopper: uses Form & Field without portfolio guidance or agent involvement.
- Referred shopper: arrives from an external recommendation and needs to orient quickly.
- Represented human: receives a retailer-generated representation, then may enter the shop to inspect, continue, or take over.
- External operator: invokes retailer capabilities and receives structured outcomes. The operator is not the beneficiary.
- Portfolio reviewer: needs to discover the thesis, experience each context, see genuine capability execution, and inspect what is established, simulated, or experimental.

## Success

When this refinement works:

- A shopper can still use Form & Field as a conventional retailer, with no portfolio guidance on that path.
- A portfolio reviewer can discover all five interaction contexts, understand why each exists, and move among them.
- Each demonstrated environment can be opened full screen in a new tab, without the portfolio wrapping it.
- Each demonstration is grounded in implemented retailer behaviour, not a forced presentation state or a prerecorded story.
- The reviewer can experience transitions between contexts, including recommendation to retailer, research to evidence, and evidence to continuation.
- When a real session record exists, the human can inspect prepared research, continue, and take over with ordinary retailer controls.
- Retailer-generated representations can be reused across environments while preserving product truth, provenance, brand identity, and authority boundaries.
- Historical research evidence remains distinct from current operational truth.
- Established capabilities, simulated environments, and experimental conventions are distinguishable.
- Supporting engineering foundations, industry influences, and original design experiments are inspectable off the shopper path.
- A reviewer can understand the thesis and complete the demonstrations without a live external AI host or a walkthrough from the author.

## Core flow

1. A shopper may enter Form & Field directly and use the existing storefront.
2. A reviewer enters the portfolio layer and learns the thesis and the five contexts.
3. The reviewer experiences Direct as ordinary retailer use.
4. The reviewer experiences Referred as a transition from an external recommendation into the referral-aware shop.
5. The reviewer experiences Delegated research through actual capability execution and observable outcomes.
6. The reviewer experiences Mediated evidence as a retailer-generated representation received away from the shop.
7. If a real session record exists, the reviewer experiences Collaborative continuation in the retailer: inspect the prepared research, continue, and take over with ordinary controls. Otherwise continuation does not appear as prepared work.
8. From the portfolio, the reviewer may open any demonstrated environment in a new tab and inhabit it full screen, without the portfolio frame.
9. The reviewer may inspect honesty labels, engineering foundations, and design notes without those materials entering the shopper path.

## UX shape

Ordinary use remains Form & Field: catalogue, product detail, and ordinary controls. The shop entrance should still feel like a retailer.

The portfolio entrance is for reviewers. It uses an investigation-folio character: complementary to Form & Field, quieter and more documentary, and clearly not the shop itself. It should explain why the project exists, name the five contexts, and lead into genuine demonstrations. Information order: thesis and current context first, supporting explanation later.

Each context is shown in a lightly framed environment so the outer setting is recognisable: independent website use, external recommendation, operator research, indirect receipt of evidence, and return to the shop with prepared context. A preview action opens that same environment in a new tab, full screen, without the portfolio wrapping it. Environments remain generic and clearly labelled as simulations. They must not imply live integration with an external AI platform.

Delegated activity should remain derived from actual checks. The current plain results list may be recomposed if that helps a reviewer understand what the retailer did, without inventing an operator’s private reasoning.

The mediated research note should remain recognisably Form & Field, composed for indirect human experience, and may be presented within an outer environment.

Collaborative continuation remains conditional on a real, appropriately authorised session record. When that context exists, the human can inspect the prepared research, continue, and take over with ordinary retailer controls. The human remains the decision-maker.

Operational language should continue to say what happened. Simulated environments and experimental conventions should be labelled as such.

Form & Field keeps its warm editorial retail character. The portfolio layer uses a complementary investigation-folio identity. Exact navigation, composition, framing, and explanation surfaces remain open until this brief governs later work.

Accepted after Pass 1 review:

- Direct product browsing and ordinary shopping stay inside the simulated browser in the portfolio. The independent Direct preview opens the ordinary storefront.
- Contextual journeys in the portfolio should not unexpectedly drop the reviewer out of the portfolio.
- Mediated reuses the existing retailer-generated evidence representation, including product truth, observed outcomes, provenance, and historical status.
- Collaborative prepared research is immediately discoverable when a real session exists, then yields primary place to ordinary shopping as the human interacts.
- The simulated assistant does not offer controls that imply unprovided assistant functionality.
- Referred may adapt retailer presentation from the referral signal only.

## Scope

In:

- Preserve the completed Form & Field MVP as the functional foundation.
- A reviewer-facing investigation folio that discovers and navigates the five interaction contexts.
- Lightly framed contextual environments, each with a full-screen new-tab preview that removes the portfolio wrapping.
- Demonstrations that invoke genuine implemented behaviours.
- Clearer relationships and transitions between contexts.
- Honest labelling of established, simulated, and experimental behaviour.
- Inspectable supporting explanation off the shopper path.
- Continued separation of historical evidence from current truth.
- Collaborative inspect, continue, and take-over only with a real session record.

Preserved from the product brief:

- Direct, Referred, Delegated, Mediated, and Collaborative interaction contexts.
- One product truth across presentations.
- Referral and view signals never grant authority.
- Research is not purchase.
- Direct use remains complete without agent-specific surfaces.

Out:

- Replacing or redesigning the accepted Form & Field visual foundation.
- Live external AI host integration.
- Full-featured simulated assistant, browser, or operator products.
- Treating hypothetical view or session parameters as industry standards.
- Purchase, cart mutation, or authority inferred from research or referral.
- Portfolio or engineering explanation on the ordinary shopper path.
- Treating the investigation-folio territory as a pixel-level layout or a second retailer brand.
- Architecture, framework, or vendor selection.

## Open questions

None.
