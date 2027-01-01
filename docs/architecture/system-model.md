# System model (living)

Status: living
Related: docs/briefs/agent-ready.md
Work: agent-ready

## Intent

Agent-ready is a clothing-retailer website for direct shoppers and for people represented by an external agent. Success is an excellent conventional storefront, plus truthful agent-aware presentations that help a person understand, inspect, and continue without the site inventing facts, authority, or purchases.

## Capabilities

- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation

## Boundaries

- Client: presentation, navigation, and interaction for shoppers and reviewers.
- Server / source of truth: product facts, availability and other check results, recorded activity, and session records when a session exists.
- Never on the client: authority decisions; treating a referral, view request, or other URL signal as proof of agent operation or permission.
- External seams not crossed (mock-first): live external AI hosts, real payment or fulfilment providers, and real third-party commerce APIs.

## Invariants

- One product truth, multiple presentations.
- A referral or view request may change presentation only. It never grants authority.
- Research results do not imply selection, cart change, order, or purchase.
- Activity and evidence report only observed checks and outcomes. They do not invent prior work or an external agent’s private reasoning.
- A mediated snapshot keeps its time and status. Current facts are revalidated before any later commitment.
- Direct use remains complete without agent-specific surfaces.
- Simulated or experimental behaviour is labelled as such.
- Portfolio and engineering explanation stays off the shopper path.

## Authority / state

Operational truth is the retailer’s current product, inventory, check, activity, and session records. Storefront, referral, delegated, mediated, and collaborative views are projections of that truth. Historical evidence is not current stock or price. Session continuation is allowed only when a real session record exists and is authorised.

## Contracts

None yet. Capability inputs, results, and session references have not emerged as named interfaces.
