# Production readiness — Dreamcobots-Grok-Revolutionary

**Honest status as of 2026-12-07.** This board is production-ready as an **Empire HQ operator surface + training curriculum system**. It is **not** yet a trained model product with weight checkpoints.

## Green (working)

| Item | Evidence |
|------|----------|
| Vite + React + TS HQ | `npm run build` path; bot pages; HashRouter |
| 4 specialist bots | `src/data/bots.ts` + `/bots/:id` |
| 65 division registry | `src/data/divisions.ts` + Divisions tab |
| Bootcamp curriculum (4 tracks) | `src/data/bootcamp.ts` + Bootcamp tab |
| Bootcamp dry-run CI | `.github/workflows/bootcamp.yml` success |
| C competition scorer | `runtime-c/` + CTest CI success |
| Buddy intake | workflow success |
| Plugin registry | `system/*` shared names |
| Open pull requests | **None** |

## Blocked only by operator setting

| Item | Fix |
|------|-----|
| Deploy to GitHub Pages | Settings → Pages → Source = **GitHub Actions** |

Build job is independent; deploy requires the Pages environment.

## Not production as “trained Buddy”

| Claim | Reality |
|-------|---------|
| Model weights generated | **No** |
| 65 real datasets | **No** — labels + courses only |
| Continuous weight training | **No** — dry-run + policy only |
| Live Grok replies in UI | Stage 3 — needs API key |

See [TRAINING_GOALS.md](./TRAINING_GOALS.md), [DIVISIONS.md](./DIVISIONS.md), [BOT_TRAINING.md](./BOT_TRAINING.md).

## Production definition for *this* repo

1. HQ UI builds and typechecks on every push.
2. All MD training catalogs list 65 divisions + 4 bots with goals and courses.
3. Bootcamp runner dry-run asserts 65 enrollments and no weight writes.
4. C engine tests pass.
5. Zero open PRs; failures documented with owner action.
6. Commercial claims match evidence (curriculum system ≠ trained weights).

## Operator checklist

- [ ] Enable GitHub Pages (Actions source)
- [ ] `npm run typecheck && npm run build`
- [ ] `python tools/bootcamp/run_bootcamp.py --dry-run`
- [ ] Paste `system/SHARED_SYSTEM_PROMPT.md` into Grok
- [ ] Do not market “trained model” until datasets + checkpoints exist
