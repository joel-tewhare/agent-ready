# Closeout

Work: secure-experience-architecture-remediation
Status: complete
Related: docs/plans/secure-experience-architecture-remediation.md, docs/reviews/secure-experience-architecture.md, docs/reviews/secure-experience-architecture-disposition.md, docs/architecture/system-model.md
Supersedes: none

## Shipped

Local development serving no longer exposes the demonstration client credential file or the protected database. The published OpenAPI document now describes the real operations’ inputs, results, authority requirements, and error shapes. The bounded simulated operator reads that published contract, obtains an operator credential through the published issuance operation, and invokes the published protected research operation with that credential. Evidence negotiation honours explicit exclusions and compatible media ranges. Guided Mediated, Collaborative, and Delegated views hide protected research after a failed authorised read. Present invalid demonstration input is refused, including a non-empty request with an unsupported content type, while omitted fields still run the labelled default scenario. Project Notes now describe the actual operator path, server-side hash storage versus the browser-held handoff, residual limitations, and the security proof.

## Not touched

Finding 7 remains an accepted residual limitation and was not remediated. The five experiences, visual identities, simulated environments, bearer-token continuation, and script-free sandbox were preserved. No general-purpose OpenAPI execution engine, extra infrastructure, or live external integration was added.

## Invariants

A frontend route or demonstration trigger is not authority. The demonstration client credential stays on the server. Protected research still requires a verified operator credential. Public catalogue access remains public. Continuation remains inspect-then-shop with a reusable-until-expiry handoff. Evidence HTML and JSON still share the same access rule.

## Deviations

None from the accepted remediation plan.

## Proof

- `./node_modules/.bin/tsc --noEmit` passed.
- `./node_modules/.bin/vitest run` passed, including OpenAPI publication, demonstration issuance and credential presentation, refusal to bypass a broken published research path or a refused protected operation, negotiation exclusions and wildcards, invalid demonstration input, refusal of a non-empty unsupported demonstration content type, and omitted-field default research.
- `npm run build` passed. Built client assets did not contain the demonstration client secret or related secret identifiers.
- The local Vite development server returned 403 for `/server/db/demo-client.secret` and `/server/db/dev.sqlite3`, without serving those files.
- Live API checks confirmed demonstration research, JSON and HTML negotiation, `text/html;q=0` exclusion, `application/*` and `text/*` ranges, unsupported types, unauthorised wildcard reads, invalid demonstration input, omitted-field defaults, and refusal of a non-empty form-encoded demonstration request without creating research records.
- Rendered inspection covered Direct, Referred, Delegated, Mediated, Collaborative, Form & Field shopper paths, continuation refusal, evidence refusal, Project Notes, and a narrow layout.
- Browser inspection confirmed the evidence frame remains opaque-origin with an empty sandbox and is unreadable from the host.
- After stored handoffs were expired, Collaborative, Mediated, and Delegated no longer displayed protected research, and ordinary shopping remained available.
- Server logs from the inspected run did not contain bearer tokens.

## Remaining limitations

Finding 7 remains accepted: the in-memory limiter can retain expired credential keys until the process ends. Mock-first seams are still uncrossed. The demonstration client credential is a local stand-in. Reusable-until-expiry handoffs retain residual bearer replay risk until expiry. Human use of the remediated demonstration is still required after this closeout. Independent confirmation of the request-parsing correction recorded no findings.

## Architecture

The living system model remains accurate. No further architectural change was required for this bounded remediation.
