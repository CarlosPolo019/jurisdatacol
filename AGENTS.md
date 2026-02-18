# AGENTS.md

## Purpose
This repository is the MVP frontend for **JurisData Colombia**.
It is a legal meta-search UI that only builds official search URLs and opens them in new tabs.

## Non-Negotiable Constraints
- No backend.
- No Supabase.
- No scraping.
- No `fetch` to external domains.
- No iframes.
- Only URL composition + secure redirect with `window.open(url, "_blank", "noopener,noreferrer")`.

## Stack
- React 18 + Vite
- TailwindCSS
- shadcn-style UI primitives (local `src/components/ui`)
- lucide-react
- framer-motion

## Quickstart
- Install: `npm install`
- Dev server: `npm run dev`
- Lint: `npm run lint`
- Build: `npm run build`

## Project Map (Read This First)
- App shell and orchestration: `src/App.jsx`
- Court config (single source of truth): `src/config/courts.js`
- URL logic and sanitization: `src/utils/buildSearchUrl.js`
- Search input: `src/components/SearchBar.jsx`
- Court filter: `src/components/Filters.jsx`
- Court cards/grid: `src/components/CourtCard.jsx`, `src/components/CourtsGrid.jsx`
- UI primitives: `src/components/ui/*`

## Change Rules
1. Keep UI, URL logic, and configuration separated.
2. Never hardcode court URLs inside UI components.
3. Any search behavior change starts in `src/utils/buildSearchUrl.js`.
4. Any new court starts in `src/config/courts.js`.
5. Preserve accessibility (`label`, keyboard submit, focus-visible states).
6. Respect reduced motion (`useReducedMotion`) when touching animations.

## Definition of Done
- `npm run lint` passes.
- `npm run build` passes.
- Search works with one selected court and with `todas`.
- Empty query does not trigger redirects.
- No external API calls were introduced.

## Documentation Index
- Documentation home: `docs/README.md`
- Skills catalog: `skills/README.md`

## Recommended Agent Workflow
1. Read `docs/product/scope-and-constraints.md`.
2. Read `docs/architecture/frontend-map.md`.
3. Pick and follow one skill from `skills/README.md`.
4. Implement minimal change.
5. Run lint/build.
6. Update docs only if behavior changed.
