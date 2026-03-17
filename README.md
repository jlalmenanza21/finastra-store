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
- This project uses the following mock API for product data:
  - https://dummyjson.com/products — used as a mock backend to fetch product data for development and testing purposes.-
- Mobile Support
  - Ionic was added to support potential mobile development.
  - Didnt fully configured or integrated yet, but the dependency is included to allow future expansion to mobile platforms if needed.
