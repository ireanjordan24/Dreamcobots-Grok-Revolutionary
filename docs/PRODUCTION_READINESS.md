# Production readiness — Dreamcobots-Grok-Revolutionary

**Honest status as of 2026-12-09.** This board is an **Empire HQ operator surface + training curriculum system**. It is **not** a trained model product with weight checkpoints.

## Lifecycle stage (Universal Standard)

| Stage | This repo |
|-------|-----------|
| Catalogued | Yes — 65 divisions, 4 bots |
| Designed | Yes — courses, G0–G6 goals |
| Implemented | Partial — HQ UI, bootcamp dry-run, C scorer |
| Repository-tested | **Target of CI repair** — typecheck/build must pass without lockfile cache error |
| Sandbox-tested | Not met |
| Integration-tested | Not met (not wired to Dreamcobots canonical APIs) |
| Live-verified | Not met (Pages needs Settings enable) |
| Production-ready | **Not met** |

## Green when CI is green

| Item | Evidence |
|------|----------|
| Vite + React + TS HQ | `npm run typecheck` + `npm run build` |
| 4 specialist bots | `src/data/bots.ts` + `/bots/:id` |
| 65 division registry | `src/data/divisions.ts` + Divisions tab + CI count assert |
| Bootcamp curriculum (4 tracks) | `src/data/bootcamp.ts` + Bootcamp tab |
| Bootcamp dry-run | `.github/workflows/bootcamp.yml` — enrolls 65, **no weight writes** |
| C competition scorer | `runtime-c/` + CTest |
| Buddy intake | workflow |
| Plugin registry | `system/*` |

## Blocked by operator setting

| Item | Fix |
|------|-----|
| Deploy to GitHub Pages | Settings → Pages → Source = **GitHub Actions** |

## Training truth (required reading)

| Claim | Reality |
|-------|---------|
| Curriculum / courses for 65 divisions | **Yes** — docs + dry-run ledger |
| Model weights generated | **No** |
| 65 real training datasets | **No** |
| Continuous weight training | **No** |
| Tokenizer artifacts | **No** |
| Live Grok replies in UI | Stage 3 — needs API key |

Canonical fleet training and production closure live in **DreamCo-Technologies/Dreamcobots**. That repo’s production-closure audit still reports missing checkpoints / untrained weights. HQ dry-run is not a substitute.

See [TRAINING_GOALS.md](./TRAINING_GOALS.md), [DIVISIONS.md](./DIVISIONS.md), [BOT_TRAINING.md](./BOT_TRAINING.md).

## Production definition for *this* repo

1. HQ UI typechecks and builds on every push/PR.
2. MD catalogs list 65 divisions + 4 bots with goals and courses.
3. Bootcamp runner dry-run asserts 65 enrollments and `weight_writes: false`.
4. C engine tests pass when that workflow runs.
5. Commercial claims match evidence (curriculum ≠ trained weights).

## Operator checklist

- [ ] Merge CI fix PR so typecheck/build actually runs
- [ ] Enable GitHub Pages (Actions source)
- [ ] `npm run typecheck && npm run build`
- [ ] `python tools/bootcamp/run_bootcamp.py --dry-run`
- [ ] Treat Dreamcobots as source of truth for fleet training evidence
- [ ] Do not market “trained model” until datasets + hashed checkpoints exist
