---
name: qa-gate
description: Final verification gate before handoff for MVP constraints, UX, and technical quality.
argument-hint: <changed-files-or-scope>
---

# QA Gate Skill

## Goal
Prevent regressions and enforce MVP constraints before final response.

## Checklist
1. Run validation commands:
   - `npm run lint`
   - `npm run build`
2. Confirm key behavior:
   - Empty input cannot trigger redirects
   - Enter submits search
   - `todas` opens all courts
3. Confirm constraints:
   - No external fetch
   - No backend code
   - No iframe usage
4. Confirm security:
   - `window.open(..., "_blank", "noopener,noreferrer")`

## Handoff Output
Report:
- files changed
- validations run
- residual risk (if any)
