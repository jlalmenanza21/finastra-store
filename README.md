# Finastra Exam

React + TypeScript + Vite storefront UI with Ionic components.

## Development

```bash
npm install
npm run dev
```

## Cloudflare Deployment

This repo is configured for Wrangler deployment as a static SPA.

```bash
npm run cf:deploy
```

Useful commands:

```bash
npm run cf:build
npm run cf:preview
```

Notes:

- `wrangler.jsonc` serves the Vite `dist` folder.
- SPA routing is enabled so client-side routes continue to work after deployment.
- If native Android/iOS support is needed later, Capacitor can be added separately.
