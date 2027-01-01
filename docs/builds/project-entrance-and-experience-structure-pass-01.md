# Pass 1

Work: project-entrance-and-experience-structure
Status: ready for review
Related: docs/plans/project-entrance-and-experience-structure.md, docs/briefs/project-entrance-and-experience-structure.md
Supersedes: none

## Changed

Pass 1 opens Agent-Ready on a dedicated information homepage. Get started enters the guided experience at Direct. The homepage, guided chrome, and project notes share the midnight-instrument identity. Form & Field remains independently available at `/shop`, with its accepted ivory, olive, and serif identity. Contextual environments keep their established interiors. Project notes reuse the homepage introduction and context explanations, then present deeper supporting information, with a visible Return to experience control.

## Files

- `client/routes.tsx`
- `client/lib/project.ts`
- `client/lib/paths.ts`
- `client/components/HomePage.tsx`
- `client/components/ContextIcon.tsx`
- `client/components/PortfolioLayout.tsx`
- `client/components/PortfolioNotesPage.tsx`
- `client/components/ContextPage.tsx`
- `client/components/PreviewPage.tsx`
- `client/components/Layout.tsx`
- `client/components/ProductPage.tsx`
- `client/components/RetailerChrome.tsx`
- `client/components/ContinuePage.tsx`
- `client/components/NotFoundPage.tsx`
- `client/styles/main.css`
- `index.html`
- `README.md`
- `docs/plans/project-entrance-and-experience-structure.md`

## Deviations

Independent Form & Field collection moved from `/` to `/shop` so the homepage can be the default entry. Product, evidence, and continuation paths stay at `/products/:slug`, `/evidence/:id`, and `/continue/:sessionId`. Return to experience is present and currently opens Direct; remembering the previously explored context is Pass 2 and Pass 3. The unused previous portfolio index remains in the tree and is no longer routed.

## Verify

- `/` is the Agent-Ready homepage: title, accepted introduction, cobalt Get started, and five context explanations with icons.
- Get started opens `/portfolio/direct`.
- Guided chrome is midnight instrument, with persistent context navigation and Project notes at the top right.
- `/portfolio/notes` shows the shared introduction and context explanations, then deeper supporting information, and Return to experience.
- `/shop` and `/products/relaxed-linen-shirt` are Form & Field without portfolio navigation or project explanation.
- `/shop?utm_source=chatgpt.com` still changes referral presentation only.
- Direct Open environment and `/preview/direct` open `/shop`.
- Other previews remain unwrapped.
- Referred Visit retailer stays inside `/portfolio/referred/shop/...`.
- Form & Field size check still reports a real availability result without purchase.
- `npx tsc --noEmit`, `npx vitest run`, and `npm run build` passed.
- Rendered inspection covered homepage, guided contexts, notes, shopper paths, framed environments, independent previews, and a narrow layout.

## Incomplete

Pass 2 data wiring, Pass 3 derived behaviour, and Pass 4 polish have not started. Notes do not yet restore the previously explored context or research and session continuity.
