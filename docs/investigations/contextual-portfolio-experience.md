# Investigation

Work: contextual-portfolio-experience
Status: complete
Related: docs/briefs/agent-ready.md, docs/architecture/system-model.md, docs/plans/agent-ready-mvp.md, docs/closeouts/agent-ready-mvp.md
Supersedes: none

## Question

After human use of the completed MVP, how should the proposed contextual portfolio experience progress, and which parts are already implemented versus genuinely new?

## Evidence

The MVP is complete on `feat/agent-ready-mvp`. Form & Field already realises the first-version slice:

- Direct storefront at `/` and `/products/:slug`, with ordinary size checks.
- Referred presentation when `utm_source=chatgpt.com` is present. The signal changes overview copy only. Product facts stay the same.
- Delegated research at `/review`, which runs real search, retrieval, size check, and delivery calculation, then records activity.
- Mediated evidence at `/evidence/:id`, a Form & Field research note with historical check time and a separate current-availability statement.
- Collaborative continuation at `/continue/:sessionId` only when that session record exists. A missing session does not open prepared research.

The shopper chrome does not expose `/review`. Reviewer explanation stays off the ordinary collection path. README documents the reviewer path. There is no portfolio entrance, no guided tour of the five contexts, and no outer environment around the retailer.

`/review` is a Form & Field page with a run button and a plain activity list. It is not an external operator environment. Referral starts after arrival; the reviewer does not experience a recommendation leaving another application. The research note is a retailer page, not a representation received inside an assistant conversation. Continuation is a light session record view, not a fuller inspect-or-take-over environment.

The accepted brief already names all five contexts as broader product intent, keeps portfolio explanation off the shopper path, and excludes making a simulated personal-AI host the main product. The living system model covers retailer capabilities, not a portfolio layer or contextual shells.

The human findings accept the Form & Field visual foundation and say the five contexts are not sufficiently discoverable or demonstrable. The proposed three layers and contextual environments are experience propositions, not accepted layouts.

## Classification

Likely depth: Contractual.

This is new human-led product and experience input after MVP closeout. It is not a defect against the accepted MVP contract, and it is not Local polish inside that contract. It may add a portfolio capability, change how reviewer experience is shaped, and reopen experience character for surfaces outside Form & Field.

## Options

These are progression options, not accepted designs:

1. Treat the findings as MVP defects and implement contextual shells now. This would expand scope and accept unsettled experience direction.
2. Investigate further in code. Current behaviour is already clear enough.
3. Take the findings into `preplan` as a new work brief, keeping Form & Field as the functional foundation and leaving layouts, shells, and portfolio identity unaccepted until human product choices are made.

## Non-decisions

This investigation does not accept the three-layer model, any contextual environment, a portfolio visual identity, navigation structure, or component architecture. It does not change the living system model, the accepted MVP brief, or the completed MVP plan. It does not authorise implementation.

## Conclusion

**Decide**

The MVP already supplies retailer truth, checks, evidence, referral presentation, and session continuation. What is missing is a reviewer-facing way to discover, enter, and relate the five contexts. That is a product and experience question, not an implementation task inside the current plan.

`Next: preplan`

A new brief should separate preserved MVP capabilities from proposed portfolio and contextual-environment intent, keep ordinary Form & Field use free of portfolio guidance, and stop for consequential experience choices before architecture or implementation.
