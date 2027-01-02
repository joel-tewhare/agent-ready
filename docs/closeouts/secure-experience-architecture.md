# Closeout

Work: secure-experience-architecture
Status: complete
Related: docs/plans/secure-experience-architecture.md, docs/architecture/system-model.md
Supersedes: none

## Shipped

The five experiences now rest on a published retailer capability contract, a local demonstration issuer, scoped expiring operator credentials, record-level research protection, negotiated evidence representations, an opaque-origin sandboxed evidence frame, and a distinct expiring handoff. Public catalogue access remains public. The demonstration client credential stays on the server. Continuation remains inspect-then-shop.

## Not touched

Live AI hosts, payment, fulfilment, Auth0, and emerging agent protocols remain out of scope. Form & Field and the contextual environments keep their accepted identities. The storefront is still a client-rendered application.

## Invariants

A referral, portfolio action, frontend route, or session identifier does not grant authority. Research is not a purchase. Historical evidence stays distinct from current availability. Unmatched and unknown size outcomes remain accurate. Public catalogue reads stay public. Refused protected operations change nothing.

## Deviations

Independent continuation moved from `/continue/:sessionId` to `/continue`. The handoff is remembered as presentation continuity and sent as a bearer token, not placed in the URL.

Mediated evidence is rendered in a sandboxed frame with no script execution. Host actions sit outside the frame, so a message contract was not required.

The simulated operator consumes the published OpenAPI contract on the server, using the seeded demonstration client credential. Ordinary frontend requests do not carry that credential.

## Proof

- `npx tsc --noEmit` passed.
- `npx vitest run` passed: public catalogue facts, unmatched and unknown availability, research without purchase, missing authority refusals, record-level refusal of unrelated credentials and handoffs, HTML/JSON negotiation with `Vary` and `no-store`, unsupported representations, expired authority, atomic rollback after a mid-write failure, bounded automated research, local-host enforcement, OpenAPI publication, demonstration-runner research, and absence of the demonstration client secret from client source and public responses.
- `npm run build` passed. Built client assets did not contain the demonstration client secret.
- Rendered inspection covered Direct, Referred, Delegated, Mediated, Collaborative, Form & Field shopper paths, notes, sandboxed evidence, continuation, and missing-authority states, including a narrow layout.
- Browser inspection confirmed the evidence frame is isolated: the host cannot read the framed document.
- Journeys inspected: direct shopping and size check; referred arrival; delegated research; mediated receipt of sandboxed evidence; collaborative continuation with a valid handoff; notes and return; continuation and evidence refused without a handoff.
- Server logs from the inspected run did not contain bearer tokens. Handoff values are stored as hashes. Protected responses use `Referrer-Policy: no-referrer` and `Cache-Control: private, no-store`.

## Remaining limitations

Mock-first seams are still uncrossed. The demonstration client credential is a local stand-in, not a production secret. Reusable-until-expiry handoffs retain residual bearer replay risk until expiry. Human use of the evolved demonstration is still required after this closeout.

## Architecture

The living system model remains accurate. Messaging was unnecessary because host actions sit outside the sandboxed evidence representation.
