# Closeout

Work: project-entrance-and-experience-structure
Status: complete
Related: docs/plans/project-entrance-and-experience-structure.md, docs/architecture/system-model.md, docs/investigations/design-execution-remaining-passes.md
Supersedes: none

## Shipped

Agent-Ready now opens on a midnight-instrument information homepage. Get started enters the guided experience at Direct. Project notes reuse the homepage introduction and context explanations, then present engineering foundations, verified industry research, original frontend experiments, and implementation boundaries. Returning from notes restores the previously explored guided path, including nested shopping, referral query state, and recorded research or session context. Form & Field remains independently available at `/shop`.

Passes 2 to 4 ran continuously after Pass 1 acceptance. The unused previous portfolio index was removed.

## Not touched

Contextual environments and Form & Field keep their accepted identities. Live AI hosts, payments, fulfilment, and cart mutation remain out of scope. The adopted methodology and central playbook were not modified.

## Invariants

One product truth across presentations. Referral, portfolio navigation, and previews change presentation only. Research is not a purchase. Historical evidence keeps its check time. Continuation requires a real session. Shopper paths stay free of homepage explanation, guided navigation, and project notes. Notes return memory is presentation continuity, not operational truth.

## Deviations

Independent Form & Field collection moved from `/` to `/shop` so the homepage could become the default entry. Product, evidence, and continuation paths stayed in place. Delegated now redisplays recorded checks from the remembered session after notes return, because mutation-only outcomes disappeared on remount.

## Proof

- `npx tsc --noEmit` passed.
- `npx vitest run` passed: unmatched and unknown availability, referral query does not change product facts, research records no purchase tables, missing session returns 404, notes return path restores or falls back to Direct.
- `npm run build` passed.
- Rendered inspection covered the homepage, guided contexts, notes, shopper paths, framed environments, independent previews, and a 390px layout, against the accepted midnight-instrument entrance and preserved retailer and environment identities.
- Journeys inspected: homepage Get started into Direct; Direct product, notes, and return to that product; Delegated research, notes, and return with recorded outcomes; Mediated note continuity; Collaborative session continuity; nested Referred shopping return with query state; missing-context return to Direct; independent Form & Field use; continuation refused without a session.

## Remaining limitations

Mock-first seams are still uncrossed. No live external AI host is connected. Simulated environments remain labelled stand-ins. Industry references in the notes are research context; Form & Field does not implement those protocols. Human use of the refinement is still required after this closeout.

## Architecture

The living system model remains accurate. Default entry, independent Form & Field access, notes return, and midnight-instrument identity were already recorded.
