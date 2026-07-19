# InsureFlow

A clickable prototype built for the **Product Matters 6.0 Capstone** — reimagining how customers discover, buy, and manage insurance with IndusInd General Insurance.

> Independent student capstone project. Not an official IndusInd product or an endorsed proposal.

## What this is

InsureFlow turns insurance from a one-time purchase into an ongoing, managed relationship, built around three pillars:

- **Discover** — a 2-question needs-based match with transparent pricing, no jargon
- **Vault** — every policy and renewal date in one dashboard, with proactive renewal nudges
- **Claims** — a camera-first, guided claims flow (FNOL) with live status tracking
- **Services** — an ecosystem layer (vehicle servicing, telemedicine, home assistance) that gives customers a reason to open the app between policy events

Full product thinking — persona, market research, journey maps, metrics, roadmap — is in the accompanying presentation deck. This repo is the interactive prototype referenced in that deck.

## Tech stack

- React 18 + Vite
- [lucide-react](https://lucide.dev/) for icons
- No backend — all data is mocked in-component for demo purposes

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Deploy your own copy

### Option A — Vercel CLI (fastest)

```bash
npm install
npx vercel        # follow prompts, accept defaults — gives a preview URL
npx vercel --prod # promotes to a clean production URL
```

### Option B — GitHub + Vercel dashboard

1. Push this folder to a new GitHub repo
2. [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Framework preset **Vite** is auto-detected → **Deploy**

### Option C — CodeSandbox / StackBlitz (zero install)

Create a new React sandbox on either platform and paste the contents of `src/App.jsx` in as the main component. Both auto-install `lucide-react` from the import statement.

## Project structure

```
├── index.html          Vite entry HTML
├── src/
│   ├── main.jsx         React root mount
│   └── App.jsx          InsureFlow prototype (all 4 screens)
├── vite.config.js
├── vercel.json          Build/output config for Vercel
└── package.json
```

## Notes for reviewers

- Best viewed on a mobile-width viewport or actual phone browser — this is a mobile-first design.
- Every screen shares a recurring "coverage ring" visual (used for match %, renewal countdown, and claim progress) — intentional, ties the three pillars together.
- Interactions (buttons, renew, upload photo, etc.) trigger toast confirmations rather than real backend calls — this is a UX/flow prototype, not a functional backend.