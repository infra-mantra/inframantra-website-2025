---
name: inframantra-website
description: Implement or maintain the Inframantra Next.js website, including its pages, components, styles, and CMS integrations.
---

# Inframantra Website

Work in `inframantra-website-2025/`. Trace the affected route in `pages/` and its components in `components/` or `common/` before changing behavior. Place static assets in `public/`, shared helpers in `utils/`, and follow existing CSS modules or styles for the affected feature.

For API changes, inspect the existing client in `components/lib/` and the corresponding CMS route and response shape. Preserve server-rendering compatibility: browser-only APIs belong in client-side code. Follow `.prettierrc` and the existing Next.js ESLint configuration.

Run `npm run lint` and, when appropriate, `npm run build`; report failures and manually check affected routes and responsive layouts. If a development server is using `.next`, set `NEXT_DIST_DIR=.next-prod` for a separate production build. Do not commit build output or environment secrets.
