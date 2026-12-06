# IDONO Roulette

A dark, purple-themed random file roulette app built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vite writes the production website to `dist/`.

## Deploy to the existing Cloudflare Worker

This repository is configured for the Cloudflare Worker named `idono-site`. The Wrangler configuration serves the Vite `dist/` output as static assets and uses SPA fallback handling.

For Cloudflare Workers Builds connected to this GitHub repository, use:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

Alternatively, after authenticating Wrangler to the correct Cloudflare account, run:

```bash
npm run deploy
```

The Cloudflare deployment must target the same account and Worker name for the existing `idono-site.sandmangdd.workers.dev` address to keep working. If Cloudflare asks to authorize GitHub or choose an existing Worker, select the existing `idono-site` Worker rather than creating a differently named one.

## Current status

The frontend prototype currently includes:
- Roulette landing page and spin animation
- Demo file results
- About page
- Admin-area placeholder

The file list is sample data only. Secure admin authentication, file storage, real uploads, and public file serving still need to be implemented before this is production-ready.
