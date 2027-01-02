# Agent-ready

Form & Field is a fictional clothing retailer used to demonstrate a storefront that people can browse directly, and that an external operator can research without turning the shop into a chat interface.

## Run

```
npm install --legacy-peer-deps
npm run dev
```

The client runs on [http://localhost:5173](http://localhost:5173). The server runs on [http://localhost:3000](http://localhost:3000).

## Shopper paths

- Agent-Ready homepage: `/`
- Direct collection: `/shop`
- Product: `/products/relaxed-linen-shirt`
- Referral-style arrival: `/shop?utm_source=chatgpt.com`

A referral signal changes the overview only. It does not change product facts or grant authority.

## Reviewer path

Get started from `/` opens the guided experience at `/portfolio/direct`. Project notes are at `/portfolio/notes`.

`/review` is off the shopper path. It repeats a controlled research request against the shop catalogue: search, product retrieval, size check, and delivery calculation. Outcomes come from those checks. No live AI host is connected.

After a run, open the research note and continue from that page. Continuation uses a short-lived handoff, not the research session identifier.

## Checks

```
npx tsc --noEmit
npx vitest run
npm run build
```
