# System model (living)

Status: living
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/briefs/project-entrance-and-experience-structure.md
Work: agent-ready

## Intent

Agent-Ready is a frontend investigation, informed by the rise of AI agents, demonstrated through the fictional clothing retailer Form & Field. Success is a quiet Agent-Ready entrance, an excellent conventional storefront, truthful agent-aware presentations, and a guided reviewer experience that can inhabit the five interaction contexts without the site inventing facts, authority, or purchases.

## Capabilities

- Project information
- Direct storefront
- Referral presentation
- Delegated research
- Observable activity
- Mediated evidence
- Collaborative continuation
- Portfolio guidance

## Boundaries

- Client: presentation, navigation, and interaction for visitors, shoppers, and reviewers. It may present the Agent-Ready information homepage, guided portfolio, project notes, contextual environments, and Form & Field as distinct surfaces.
- Server / source of truth: product facts, availability and other check results, recorded activity, and session records when a session exists.
- Never on the client: authority decisions; treating a referral, view request, portfolio navigation, environment preview, or other URL signal as proof of agent operation or permission.
- External seams not crossed (mock-first): live external AI hosts, real payment or fulfilment providers, and real third-party commerce APIs. Simulated environments are labelled client presentations, not live hosts.

## Invariants

- One product truth, multiple presentations.
- The default project entry is the Agent-Ready information homepage. Form & Field remains independently accessible as a conventional storefront.
- Portfolio guidance, contextual environments, and the retailer remain distinct. A shopper path does not carry portfolio guidance, homepage explanation, or project notes.
- A referral, view request, portfolio action, or environment preview may change presentation only. It never grants authority.
- Research results do not imply selection, cart change, order, or purchase.
- Activity and evidence report only observed checks and outcomes. They do not invent prior work or an external agent’s private reasoning.
- A mediated snapshot keeps its time and status. Current facts are revalidated before any later commitment.
- Direct use remains complete without agent-specific surfaces.
- Simulated or experimental behaviour is labelled as such.
- Portfolio and engineering explanation stays off the shopper path.
- A full-screen environment preview presents that environment without the portfolio wrapping it.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Returning from project notes restores the previously explored context and relevant research and session context.
- Retailer-generated representations may be reused across environments only as projections of the same product truth, provenance, and brand identity.
- A referral signal may change presentation only to the extent of what that signal legitimately communicates.
- The Agent-Ready homepage, guided interface, and project notes share the accepted midnight-instrument identity. Form & Field and the established contextual environments keep their accepted identities.

## Authority / state

Operational truth is the retailer’s current product, inventory, check, activity, and session records. Storefront, referral, delegated, mediated, collaborative, portfolio, and environment views are projections of that truth. Historical evidence is not current stock or price. Session continuation, including inspect, continue, and take-over, is allowed only when a real session record exists and is authorised. Project notes may remember the reviewer’s previous guided context so return restores that place; that memory is presentation continuity, not operational truth.

## Contracts

None yet. Capability inputs, results, and session references have not emerged as named interfaces.
