# Brief

Work: agent-ready
Status: accepted
Related: docs/agentic-v2.md, docs/architecture/system-model.md
Supersedes: none

## Intent

Agent-ready is a frontend portfolio investigation of an independently operated clothing retailer that an external personal AI may use on a person’s behalf.

The governing thesis is: designed for the agent to operate efficiently and for the human to experience indirectly.

The website remains human-centred. Direct use should stay excellent. Agent-mediated use should complement that baseline, not replace it with a chat interface or a machine-only view.

The broader product intent keeps all five interaction contexts: Direct, Referred, Delegated, Mediated, and Collaborative. The first version demonstrates that thesis with a smaller coherent slice. Accepting that slice does not remove collaborative interaction from the longer-term ambition.

This brief does not accept architecture, technology, or an implementation plan.

## Users

- Direct shopper: visits and uses the site without any agent involvement.
- Referred shopper: arrives from an external AI recommendation and needs to orient quickly.
- Represented human: experiences retailer-generated evidence through another application, then may enter the site to inspect, continue, or take over.
- External agent: needs discoverable capabilities, structured facts, predictable actions, and clear outcomes. The agent is an operator, not the beneficiary.
- Portfolio reviewer: needs to see why the project exists and which behaviours are established, simulated, or experimental. That inspection stays off the shopper path.

## Success

When this first version works:

- A shopper can browse a small catalogue, inspect a product, and use ordinary controls without encountering an AI dashboard.
- A shopper arriving with a referral-style URL can orient from a concise, truthful overview and still reach the full conventional experience.
- An external operator can invoke at least one real product capability in a controlled scenario, and the site shows the observed result rather than a prerecorded story.
- A portfolio reviewer can repeat that delegated research demonstration. Observable outcomes come from actual capability execution. This does not require a live external AI host, an agent orchestration product, or a particular demonstration mechanism.
- A person can experience a capture-friendly retailer representation that communicates product, evidence, provenance, and brand continuity. It is an experience in its own right, not merely a technical report of agent activity. The evidence view should feel recognisably produced by the same retailer as the conventional storefront, composed for indirect human experience.
- Collaborative continuation is available only when meaningful session context actually exists. The first version does not need a fully realised collaborative overlay.
- Facts stay consistent across presentations. A referral or view request never grants authority. Research never implies a cart change, order, or payment.

## Core flow

1. A person uses the conventional storefront directly, establishing the quality of the original frontend experience.
2. A person may arrive through an external AI recommendation and receive a context-aware overview.
3. An external operator researches a product against explicit criteria, such as size, material, and delivered cost.
4. The retailer returns structured facts from actual checks and records only what it observed.
5. The represented human experiences a website-generated evidence view indirectly, then may follow a continuation link into the site.
6. If meaningful session context exists, the human can continue from prepared work. Otherwise the site remains a conventional or referral-aware storefront.
7. The human inspects current facts, continues or takes over with ordinary controls, and remains the decision-maker.

## UX shape

The primary surface is a conventional clothing storefront: catalogue, product detail, and ordinary shopping controls. The entrance should feel like a retailer, not an engineering console.

First-version contexts:

- Direct: polished conventional browsing and controls.
- Referred: concise orientation without invented prior activity.
- Delegated: structured capability use and observable website activity.
- Mediated: a capture-friendly evidence experience with brand continuity, not a bare activity log.
- Collaborative: conditional on meaningful session context; preserved as product intent even if only lightly realised in the first version.

Information order on shopper surfaces: product and task first, supporting explanation later. Activity and session state appear when they help the current task.

Operational language should say what happened: size checked, available or not, delivery assumed or calculated, research incomplete, purchase not made. Do not describe an external agent’s private reasoning.

Ordinary users need a usable, accessible storefront. Reviewers may inspect demonstration honesty, capability behaviour, and supporting engineering explanation off the shopper path, in documentation or a separate inspect surface.

Intended character: a warm clothing retailer with editorial identity and information utility. The entrance should feel composed, photographic, and shoppable. Product facts should be clear enough to support confidence. The mediated evidence view should keep that same brand character rather than becoming a technical report.

Visual direction follows the supplied reference qualities, not the source designs:
- Editorial identity: composition, photography, and typography.
- Information utility: clarity, product facts, and confidence.
- Retail experience: warmth, visual quality, and brand character.

These references inform original work. They are not interfaces to reproduce. Form & Field remains a placeholder retailer name.

## Scope

In for the first version:

- A small fictional clothing catalogue sufficient to compare direct and agent-aware presentation.
- An excellent conventional storefront as the baseline.
- Referral-aware presentation using an observed attribution-style URL signal, without treating that signal as proof of agent operation.
- At least one genuine product capability, such as search, detail retrieval, or size-availability checking, invoked in a controlled demonstration.
- Observable activity derived from actual checks.
- A capture-friendly mediated evidence experience with a structured or accessible equivalent.
- Honest labelling of established, simulated, and experimental behaviour.
- Collaborative continuation only where meaningful session context exists.

Preserved as broader product intent, not all required in full for the first version:

- Direct, Referred, Delegated, Mediated, and Collaborative interaction contexts.
- Collaborative continuity between delegated and direct use.

Out:

- A comprehensive ecommerce platform, real payments, fulfilment, or a large catalogue.
- A live ChatGPT or other external AI host integration as a first-version requirement.
- Building an agent orchestration product or making a simulated personal-AI host the main product.
- Treating hypothetical view or session parameters as industry standards.
- Purchase, cart mutation, or other commitment inferred from research.
- Putting portfolio or engineering explanation on the shopper path.
- Architecture, framework, or vendor selection.

## Open questions

None.
