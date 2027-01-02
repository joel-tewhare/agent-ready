# System model (living)

Status: living
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/briefs/project-entrance-and-experience-structure.md, docs/investigations/secure-experience-architecture.md
Work: agent-ready

## Intent

Agent-Ready is a frontend investigation, informed by the rise of AI agents, demonstrated through the fictional clothing retailer Form & Field. Success is a quiet Agent-Ready entrance, an excellent conventional storefront, truthful agent-aware presentations, and a guided reviewer experience that can inhabit the five interaction contexts without the site inventing facts, authority, or purchases.

The current architectural evolution keeps those experiences, the existing research scenario, the retailer, and the accepted visual identities. External ecosystems remain simulated. The application implements realistic contracts, security boundaries, and behaviour underneath them. The frontend stays quiet: engineering explanation belongs in Project Notes, while genuine application states such as expiry or insufficient permission are still communicated where they occur.

## Capabilities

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

## Boundaries

- Client: presentation, navigation, and interaction for visitors, shoppers, and reviewers. It may present the Agent-Ready information homepage, guided portfolio, project notes, contextual environments, and Form & Field as distinct surfaces. It may hold presentation continuity, including guided-path memory. It does not own authority.
- Server / source of truth: product facts, availability and other check results, recorded activity, research session records, evidence snapshots, delegated credentials, handoff records, and the published capability contract.
- Never on the client: authority decisions; credential verification; treating a referral, view request, portfolio navigation, environment preview, frontend route, session identifier, or other URL signal as proof of agent operation or permission.
- External seams not crossed (mock-first): live external AI hosts, real payment or fulfilment providers, real third-party commerce APIs, and live identity providers. Simulated environments, simulated delegated credentials, and a local demonstration issuer are labelled stand-ins, not proof of a real agent or person.
- Local demonstration services answer this computer only, by default.
- Local development serving does not expose demonstration credential material or protected persistence files.
- Unused Auth0 scaffolding is not part of this trust model.

## Invariants

- One product truth, multiple presentations.
- The default project entry is the Agent-Ready information homepage. Form & Field remains independently accessible as a conventional storefront.
- Portfolio guidance, contextual environments, and the retailer remain distinct. A shopper path does not carry portfolio guidance, homepage explanation, or project notes.
- A referral, view request, portfolio action, or environment preview may change presentation only. It never grants authority.
- The existing `utm_source=chatgpt.com` referral remains an untrusted presentation hint. No additional speculative URL conventions are introduced.
- Research results do not imply selection, cart change, order, or purchase.
- Activity and evidence report only observed checks and outcomes. They do not invent prior work or an external agent’s private reasoning.
- Only the server authors activity, session, and evidence records. A client cannot append activity to a session by supplying an identifier.
- A mediated snapshot keeps its time and status. Current facts are revalidated before any later commitment.
- Direct use remains complete without agent-specific surfaces. Public catalogue information remains publicly accessible.
- Research, evidence, and activity are protected by the accepted access model. A research session identifier is not continuation authority and is not a delegated credential.
- Simulated delegated credentials are verified by the server, scoped, and expiring. Missing, expired, or insufficient authority is refused. A refused operation changes nothing.
- Credential issuance is a server-side trust boundary. Frontend routes, components, and navigation are not proof of authority.
- Handoff is a limited-purpose, expiring, reusable-until-expiry mechanism distinct from research session identification. Continuation remains inspection of recorded research followed by ordinary shopping.
- Simulated or experimental behaviour is labelled as such, without repeating implementation commentary throughout the frontend.
- Portfolio and engineering explanation stays off the shopper path. Technical explanations, research references, implementation boundaries, residual risks, and security proof are consolidated in Project Notes.
- A full-screen environment preview presents that environment without the portfolio wrapping it.
- Portfolio contextual journeys keep the reviewer in the portfolio unless they open an independent preview or otherwise choose to leave.
- Returning from project notes restores the previously explored context and relevant research and session context. That memory is presentation continuity, not operational truth.
- Retailer-generated representations may be reused across environments only as projections of the same product truth, provenance, and brand identity.
- A referral signal may change presentation only to the extent of what that signal legitimately communicates.
- The Agent-Ready homepage, guided interface, and project notes share the accepted midnight-instrument identity. Form & Field and the established contextual environments keep their accepted identities.
- Invalid input, malformed requests, and failed writes do not leave partial research records. Error responses do not expose internals.
- Automated research and other sensitive flows are bounded against unrestricted resource consumption.
- The published OpenAPI document is the capability contract. The simulated external operator is a bounded predetermined runner. It discovers the published operations and invokes those retailer capabilities, including credential issuance and protected research, rather than relying on hardcoded knowledge alone or writing research records directly.
- Mediated evidence is independently retrievable. HTML and JSON are negotiated representations of the same authoritative evidence record, with the same access enforcement.
- Mediated evidence is rendered inside an opaque-origin sandboxed iframe. The host and the evidence representation do not share privileges. The embedded representation receives only the privileges it needs.

## Authority / state

Operational truth is the retailer’s current product, inventory, check, activity, research session, evidence, credential, and handoff records. Storefront, referral, delegated, mediated, collaborative, portfolio, and environment views are projections of that truth. Historical evidence is not current stock or price.

Three principals exist:

- A public catalogue reader, including ordinary shoppers. Catalogue reads and ordinary shopper size checks need no delegated credential and create no research authority.
- A simulated operator holding a delegated credential. Protected research operations, and operator reads of research, evidence, and activity, require a verified, unexpired, sufficiently scoped credential.
- A human holding a handoff. A valid handoff permits inspection of the recorded research it was issued for. It does not permit new research, credential issuance, cart change, or purchase.

The local demonstration issuer is a server capability. The simulated operator authenticates to that issuer with a seeded demonstration client credential. The server verifies that client credential before issuing a short-lived scoped operator credential. The operator then presents that issued credential to the protected research operations. A local demonstration trigger may start that server-side runner so the client credential stays off the browser. The trigger is not itself authority. Reaching a delegated route, component, or navigation state is not issuance authority. Ordinary shoppers never see a login. The demonstration client credential is simulated and is not a production secret; that limitation is explained in Project Notes.

Handoff ownership stays with the retailer. The retailer issues a handoff for one completed research result. Session identifiers remain internal research records. Handoff tokens are unguessable, stored so a stored value cannot be replayed from the database alone, omitted from logs in reusable form, and served with cache controls that keep them out of shared caches. Expiry is enforced by the server. Reuse until expiry is accepted for this bounded demonstration. Stolen-token reuse until expiry is residual bearer-token risk and is explained in Project Notes, together with stronger production alternatives such as single-use redemption into a limited-purpose browser session.

Evidence HTML and JSON reads use the same access rule: a valid operator credential or a valid handoff for that evidence. Independent retrieval does not make evidence public.

The simulated host embeds the negotiated evidence HTML in an iframe sandboxed to an opaque origin, without same-origin privilege. Script execution and extra permissions stay off unless a required action cannot be done otherwise. If the note must ask the host to continue or open a retailer page, that request uses a narrowly scoped message contract. The host validates source, message shape, and permitted action before acting.

Project notes and portfolio memory may remember the reviewer’s previous guided context so return restores that place. Restored presentation does not recreate authority. If the needed credential or handoff is missing, expired, or insufficient, the experience says so and ordinary shopping remains available.

## Contracts

- **Retailer capability contract.** A validated OpenAPI document describing public catalogue operations and protected research operations, including inputs, results, authority requirements, and error shapes. The bounded simulated operator consumes this published document; the project does not provide a general-purpose OpenAPI execution engine.
- **Demonstration client credential.** A seeded simulated credential that the local issuer verifies before issuing an operator credential.
- **Delegated credential.** A simulated, server-verified, scoped, expiring authority for the operator. It is not a shopper account and not a live identity-provider token.
- **Handoff.** A limited-purpose, expiring, reusable-until-expiry continuation authority, distinct from the research session identifier.
- **Evidence representation.** One authoritative evidence record, independently retrievable, with HTML and JSON representations selected by genuine HTTP content negotiation.
- **Sandbox message contract.** Used only when the embedded evidence representation must request a host action. Messages are narrowly scoped and validated for source, shape, and permitted action.
- **Access model.** Public catalogue; issuer-authenticated operator credentials; credential-protected research; evidence and activity readable only with the matching credential or handoff.
