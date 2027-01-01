# Pass 1

Work: contextual-portfolio-experience
Status: accepted
Related: docs/plans/contextual-portfolio-experience.md, docs/briefs/contextual-portfolio-experience.md
Supersedes: none

## Changed

Pass 1 now presents the five contexts as inhabitable environments inside the investigation folio. Persistent context navigation, a compact context toolbar, and a clearer full-screen preview action keep the portfolio quieter than the environment. Direct sits in a lightweight browser frame around Form & Field. Referred and Mediated share a generic assistant setting. Delegated is a distinct operator workspace. Collaborative returns to the ordinary product experience, with prepared research shown only as an empty slot until a real session exists.

## Files

- `client/routes.tsx`
- `client/lib/contexts.ts`
- `client/components/PortfolioLayout.tsx`
- `client/components/PortfolioPage.tsx`
- `client/components/PortfolioNotesPage.tsx`
- `client/components/ContextPage.tsx`
- `client/components/PreviewPage.tsx`
- `client/components/EnvironmentStage.tsx`
- `client/components/AssistantShell.tsx`
- `client/components/RetailerChrome.tsx`
- `client/components/ProductPage.tsx`
- `client/styles/main.css`
- `docs/plans/contextual-portfolio-experience.md`

## Deviations

None from Pass 1 scope. Direct preview opens the ordinary Form & Field storefront. Mediated still shows the research-note shape with awaiting checks; live note wiring stays for later passes. Collaborative does not invent session outcomes.

## Verify

- `/` remains Form & Field with no portfolio guidance.
- `/portfolio` presents the thesis and five contexts.
- `/portfolio/direct`, `/referred`, `/delegated`, `/mediated`, `/collaborative` show persistent context navigation and the framed environment.
- Direct preview: `/` or `/preview/direct`.
- Other previews: `/preview/referred`, `/preview/delegated`, `/preview/mediated`, `/preview/collaborative`.
- Referred transition: Visit retailer → `/products/relaxed-linen-shirt?utm_source=chatgpt.com`.
- Delegated: Run retailer checks records actual catalogue, availability, and delivery outcomes.
- Ordinary product page has no prepared-research slot.
- `/portfolio/notes` keeps honesty and foundations off the shopper path.

## Accepted experience decisions

- Direct product browsing and ordinary shopping stay inside the simulated browser when experienced through the portfolio. Open environment opens the independent Form & Field storefront.
- Reviewers should be able to experience contextual journeys without unexpectedly losing their place in the portfolio.
- Mediated reuses the existing retailer-generated evidence representation.
- Collaborative prepared research has contextual prominence when a real session exists. Ordinary shopping remains primary as the human interacts.
- The simulated assistant has no follow-up field or other implied assistant controls.
- Referred demonstrates retailer presentation adapted from the referral signal only. It does not invent prior activity, intent, identity, or authority.

## Incomplete

Pass 2 data wiring, Pass 3 derived behaviour, and Pass 4 polish have not started. Mediated does not yet host a live research note. Collaborative does not yet open a real session.
