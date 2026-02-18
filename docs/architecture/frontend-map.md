# Frontend Map

## Core Data Flow
1. User types query in `SearchBar`.
2. Query is sanitized in `buildSearchUrl`.
3. Selected court(s) come from `Filters` state in `App`.
4. App opens one tab per target court through `openCourtSearch`.

## Source of Truth
- Courts: `src/config/courts.js`
- URL logic: `src/utils/buildSearchUrl.js`

## Component Responsibilities
- `App.jsx`: page orchestration, state, URL params sync.
- `SearchBar.jsx`: controlled input + submit behavior.
- `Filters.jsx`: court selector.
- `CourtsGrid.jsx`: dynamic list rendering.
- `CourtCard.jsx`: per-court CTA.
- `components/ui/*`: reusable primitives.

## Guardrails
- Never duplicate URL composition logic in UI.
- Keep all official endpoints inside `src/config/courts.js`.
