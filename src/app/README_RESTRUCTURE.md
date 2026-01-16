Overview
--------
This file documents the reorganized frontend folder layout and how it maps to the assessment requirements.

Canonical layout
- portal/
  - pages/        -> Route components for customer-facing UI (home, product, cart, checkout, orders, profile, auth)
  - features/     -> Feature modules and state for portal-specific logic (products, cart, checkout, orders, profile)
  - components/   -> Reusable UI used by portal pages (product-card, filters, pagination)
  - services/     -> Portal-specific services (if needed)

- back-office/
  - pages/        -> Admin route components (product-management, category-management, order-management)
  - features/     -> Admin feature modules and state
  - components/   -> Admin-specific UI pieces

- core/           -> Auth, guards, interceptors, layout components (kept at root `core`)
- shared/         -> Shared components, pipes, directives, models

What I changed
- Added barrel re-exports under `portal/pages/*` and `back-office/pages/*` so routes can reference the new namespaces without moving original files.
- Updated `src/app/app.routes.ts` to import components from `portal` and `back-office` namespaces.

Notes & next steps
- Current approach uses re-exports (barrels) to minimize churn. If you prefer a physical move of files into the `portal` / `back-office` folders, I can perform that and update all relative template/style paths.
- Run the test/build locally (PowerShell task failed earlier under current permissions). Example commands:

```bash
npm run test
npm start
```

If you want, I will now:
- Physically move the page files into the new folders and fix template/style paths, or
- Continue creating barrels for feature modules and shared components.
