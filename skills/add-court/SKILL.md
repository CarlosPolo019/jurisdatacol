---
name: add-court
description: Safely add or modify an official court source in the COURTS config.
argument-hint: <court-key and metadata>
---

# Add Court Skill

## Goal
Add or update one court source in the single configuration file.

## Steps
1. Edit `src/config/courts.js` only for court metadata.
2. Ensure each court includes:
   - `name`
   - `description`
   - `baseUrl`
3. Keep `baseUrl` ready for encoded query concatenation.
4. Verify flow:
   - Court appears in filter (`Filters.jsx`)
   - Card renders in grid (`CourtsGrid.jsx`)
   - Search opens correct URL (`buildSearchUrl.js`)
5. Run `npm run lint` and `npm run build`.

## Hard Stops
- No per-component hardcoded URLs.
- No scraping adapters.
