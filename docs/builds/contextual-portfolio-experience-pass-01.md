# Pass 1

Work: contextual-portfolio-experience
Status: complete
Related: docs/plans/contextual-portfolio-experience.md, docs/briefs/contextual-portfolio-experience.md
Supersedes: none

## Changed

Pass 1 composes the investigation folio, five lightly framed contexts, full-screen previews, and inspection notes. Form & Field shopper routes remain the retailer. Existing catalogue and research surfaces are reused inside Direct and Delegated so the shape can be inspected. Mediated and Collaborative currently show receiving and take-over structure; live note and session wiring stay for later passes.

## Files

- `client/routes.tsx`
- `client/lib/contexts.ts`
- `client/components/PortfolioLayout.tsx`
- `client/components/PortfolioPage.tsx`
- `client/components/PortfolioNotesPage.tsx`
- `client/components/ContextPage.tsx`
- `client/components/PreviewPage.tsx`
- `client/components/EnvironmentStage.tsx`
- `client/styles/main.css`
- `docs/plans/contextual-portfolio-experience.md`

## Deviations

None from Pass 1 scope. Direct preview currently shows the shop inside a simulated browser label rather than the ordinary Form & Field chrome. That is left for experience judgement.

## Verify

- `/` remains Form & Field with no portfolio guidance.
- `/portfolio` presents the thesis and five contexts.
- `/portfolio/direct`, `/referred`, `/delegated`, `/mediated`, `/collaborative` show framed environments.
- `/preview/:context` opens without the portfolio wrapping.
- `/portfolio/notes` keeps honesty and foundations off the shopper path.
- Referred transition: `/portfolio/referred` → Open Form & Field → `/?utm_source=chatgpt.com`.

## Incomplete

Pass 2 data wiring, Pass 3 derived behaviour, and Pass 4 polish have not started. Mediated does not yet host a live research note. Collaborative does not yet open a real session. Stopped after Pass 1 for human inspection.
