# Investigation

Work: project-entrance-and-experience-structure
Status: complete
Related: docs/briefs/agent-ready.md, docs/briefs/contextual-portfolio-experience.md, docs/architecture/system-model.md, docs/closeouts/contextual-portfolio-experience.md
Supersedes: none

## Question

After human use of the completed contextual portfolio experience, how should the proposed project entrance and information structure progress?

## Evidence

The contextual portfolio work is complete on `feat/agent-ready-mvp`. Current entry and structure:

- `/` is the Form & Field collection. Shopper routes remain catalogue, product, evidence, and continuation.
- `/portfolio` is the reviewer entrance. It currently introduces the retailer thesis and lists the five contexts with enter and preview actions.
- `/portfolio/:context` is the guided experience, with persistent context navigation, established environments, genuine retailer checks, and independent previews.
- `/portfolio/notes` holds a short honesty and foundations page. It does not yet carry the requested project introduction, five context explanations, industry influences, original design experiments, or limitations.
- `/review` still exists as the earlier delegated demonstration inside Form & Field chrome.

The accepted product brief still treats Form & Field as the primary entrance. The accepted contextual-portfolio brief treats `/portfolio` as the reviewer entrance and keeps ordinary shoppers on the storefront. The living system model still describes Agent-ready as a clothing-retailer investigation.

The new human input changes project positioning: frontend development is the subject, AI agents are the motivation, and Form & Field is the demonstration environment. It also asks for a dedicated information homepage as the default project entry, a quieter guided experience, reusable project notes, and an independently accessible Form & Field storefront.

The supplied homepage mockup is human-approved visual direction: centred introduction, generous whitespace, restrained typography, context icons, and a clear Get started action. Exact route names remain open.

## Classification

Likely depth: Contractual.

This is new human-led product and experience input after closeout. It is not a defect against the completed portfolio contract, and it is not Local polish. It changes default entry, project positioning, and the relationship between the information homepage, guided experience, project notes, and Form & Field.

## Options

These are progression options, not accepted designs:

1. Implement the homepage and notes now against the current briefs. This would silently change accepted product intent and default entry.
2. Treat the findings as a new product-and-experience refinement: preplan a brief, update the living model only where architectural truth changes, then plan and implement.
3. Keep Form & Field as the default entrance and add the homepage only under `/portfolio`. This would not satisfy the requested default project entry.

## Non-decisions

This investigation does not lock routes, homepage composition, icon choices, or notes layout. It does not reopen the completed contextual environments, retailer capabilities, or operational invariants.

## Conclusion

**Decide**

The intended experience direction is established by the human input and visual mockup. The remaining step is to record that direction as governing product intent before planning or implementation.

Next: preplan
