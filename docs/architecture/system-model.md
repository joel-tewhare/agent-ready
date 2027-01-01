# System model (living)

Status: living
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md
Work: agent-ready

## Intent

Agent-ready is a clothing-retailer investigation for direct shoppers, people represented by an external agent, and portfolio reviewers. Success is an excellent conventional storefront, truthful agent-aware presentations, and a reviewer experience that can discover and inhabit the five interaction contexts without the site inventing facts, authority, or purchases.

## Capabilities

- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation
- Portfolio guidance

## Boundaries

- Client: presentation, navigation, and interaction for shoppers and reviewers. It may present three distinct layers: portfolio guidance, contextual environments, and Form & Field.
- Server / source of truth: product facts, availability and other check results, recorded activity, and session records when a session exists.
- Never on the client: authority decisions; treating a referral, view request, portfolio navigation, environment preview, or other URL signal as proof of agent operation or permission.
- External seams not crossed (mock-first): live external AI hosts, real payment or fulfilment providers, and real third-party commerce APIs. Simulated environments are labelled client presentations, not live hosts.

## Invariants

- One product truth, multiple presentations.
- Portfolio guidance, contextual environments, and the retailer remain distinct. A shopper path does not carry portfolio guidance.
- A referral, view request, portfolio action, or environment preview may change presentation only. It never grants authority.
- Research results do not imply selection, cart change, order, or purchase.
- Activity and evidence report only observed checks and outcomes. They do not invent prior work or an external agent’s private reasoning.
- A mediated snapshot keeps its time and status. Current facts are revalidated before any later commitment.
- Direct use remains complete without agent-specific surfaces.
- Simulated or experimental behaviour is labelled as such.
- Portfolio and engineering explanation stays off the shopper path.
- A full-screen environment preview presents that environment without the portfolio wrapping it.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Retailer-generated representations may be reused across environments only as projections of the same product truth, provenance, and brand identity.
- A referral signal may change presentation only to the extent of what that signal legitimately communicates.

## Authority / state

Operational truth is the retailer’s current product, inventory, check, activity, and session records. Storefront, referral, delegated, mediated, collaborative, portfolio, and environment views are projections of that truth. Historical evidence is not current stock or price. Session continuation, including inspect, continue, and take-over, is allowed only when a real session record exists and is authorised.

## Contracts

None yet. Capability inputs, results, and session references have not emerged as named interfaces.
