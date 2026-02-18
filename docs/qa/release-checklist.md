# Release Checklist

## Functional
- [ ] Search button disabled when query is empty.
- [ ] Enter key triggers search.
- [ ] `todas` opens one tab per court.
- [ ] Per-court card button opens only that court.

## Technical
- [ ] No `fetch(` added for external domains.
- [ ] No backend code introduced.
- [ ] No iframe usage.
- [ ] `window.open` uses `noopener,noreferrer`.

## Verification
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
