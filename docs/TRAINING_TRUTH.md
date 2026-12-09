# Training truth — HQ vs canonical fleet

## This repository (Dreamcobots-Grok-Revolutionary)

**Working as documented for curriculum only:**

- `tools/bootcamp/run_bootcamp.py --dry-run` enrolls all 65 division ids
- Writes `tools/bootcamp/out/bootcamp-ledger.json` with `weight_mutation: false`
- CI asserts `division_count == 65` and no weight writes
- Courses and goals: `docs/DIVISIONS.md`, `docs/BOT_TRAINING.md`, `docs/TRAINING_GOALS.md`

**Not working / not present:**

- No rights-cleared datasets
- No tokenizer artifacts
- No training logs, loss curves, or step counts
- No `safetensors` / checkpoint files
- No continuous training worker

## Canonical fleet (DreamCo-Technologies/Dreamcobots)

Source of truth for MasterBot registry, bootcamp professional training UI, and production-closure audit.

- Live domain divisions in Pages data: **45**
- MasterBot lanes: **65** (1–45 domain, 46–65 platform profiles)
- Production-closure audit: **fails closed** until real checkpoints and holdout evidence exist
- Professional Bootcamp website: task packets + benchmark *calculator* + training *handoff forms* — explicitly “No job submitted and no weights trained”
- Open training-related PRs (owner merge): evidence-backed learning promotion, 120-model inventory gates — they **block** fake weight claims; they do not create trained models by themselves

## Rule

A plan, curriculum, dry-run ledger, or MD course is not a trained model.
