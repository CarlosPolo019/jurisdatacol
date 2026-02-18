---
name: feature-implementation
description: Implement a UI or behavior change in this MVP without violating legal/source constraints.
argument-hint: <task-summary>
---

# Feature Implementation Skill

## Goal
Apply a requested change with minimal surface area and keep architecture boundaries.

## Steps
1. Read `AGENTS.md`.
2. Identify touch points from `docs/architecture/frontend-map.md`.
3. Implement change in the right layer:
   - UI only -> `src/components/*`
   - URL behavior -> `src/utils/buildSearchUrl.js`
   - source definitions -> `src/config/courts.js`
4. Keep accessibility and reduced-motion behavior.
5. Run:
   - `npm run lint`
   - `npm run build`
6. If behavior changed, update docs under `docs/`.

## Hard Stops
- Do not add backend.
- Do not add external fetch calls.
- Do not move URL logic into UI components.
