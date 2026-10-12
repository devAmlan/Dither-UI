# PROPS_AUDIT.md template

Copy this structure into `PROPS_AUDIT.md` at the repo root. Keep it updated as fixes land — it is the source of truth between agent sessions.

```markdown
# Dither UI — Props Audit

_Last updated: YYYY-MM-DD · Components audited: N · Open findings: P0 x / P1 y / P2 z_

## Conventions (from Phase 0)
- React version / ref style:
- Class merge helper:
- Variant system:
- Canonical size scale:
- Canonical variant names:
- Polymorphism (`asChild` vs `as`):
- Icon prop pair:
- State hook (`useControllableState` path or "none — create one"):
- Docs / demo / registry locations:
- Open decisions for the user:

## Summary

| Component | Category | P0 | P1 | P2 | Status |
|---|---|---|---|---|---|
| Button | Action | 0 | 2 | 1 | ☐ todo |
| ... | | | | | |

Status values: ☐ todo · ◐ in progress · ☑ done · ⏸ needs decision

## Fix batches
1. Batch 1 — all P0s (universal rules) across every component
2. Batch 2 — Form input + Choice P1s
3. Batch 3 — Overlay + Disclosure P1s
4. Batch 4 — Effect/Animated P1s
5. Batch 5 — remaining P1s
6. Batch 6 — P2 consistency sweep

## Findings

### Button — `components/ui/button.tsx` (Action)
- [ ] **P0 U2** No rest spread — `onClick`, `aria-*`, `type` can't be passed. Fix: extend `React.ComponentProps<"button">`, spread `...props` on `<button>`.
- [ ] **P1** No `loading` prop. Fix: add `loading?: boolean`; render spinner, set `disabled` + `aria-busy`.
- [ ] **P2** Uses `isDisabled`; canonical is `disabled`. Fix: add `disabled`, keep `isDisabled` as `@deprecated` alias.

### <Next component> — `path` (Category)
- [ ] ...

## Changelog
- YYYY-MM-DD — Batch 1 done (12 components). Typecheck ✓ Lint ✓.
```

Finding format rules:
- One line per finding: checkbox, priority, rule id (U1–U12 or the category prop name), what's wrong, the concrete fix.
- Include the file path in each component heading.
- Never list a finding the agent hasn't confirmed by reading the source.
- Flag breaking-change risk explicitly: `⚠ breaking unless aliased`.
