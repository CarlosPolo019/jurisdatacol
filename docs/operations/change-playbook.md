# Change Playbook

## Standard Flow
1. Read `AGENTS.md` and relevant skill in `skills/`.
2. Implement smallest change that solves the task.
3. Verify behavior manually in `npm run dev`.
4. Run `npm run lint` and `npm run build`.
5. If behavior changed, update docs in this folder.

## Common Tasks
### Add a new court
- Edit `src/config/courts.js`
- Verify option appears in filter and card grid
- Verify URL opens correctly

### Adjust search sanitization
- Edit `src/utils/buildSearchUrl.js`
- Ensure empty query returns `null`/no action
- Keep `encodeURIComponent`

### UI updates
- Keep accessibility labels and keyboard submit
- Preserve responsive layout and focus-visible styles
- Respect reduced-motion settings
