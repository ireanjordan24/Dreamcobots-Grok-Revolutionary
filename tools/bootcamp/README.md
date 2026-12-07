# Bootcamp HQ

All **65 divisions** enroll here for curriculum tracks:

1. **Token training** — budgets, curriculum packing  
2. **Tokenizer training** — domain vocab, safety markers  
3. **Model weight training** — checkpoint policy, eval-before-promote (no silent overwrites)  
4. **Benchmark training** — golden sets, regression gates (ties to C competition fairness)

Full per-division goals and courses: [docs/DIVISIONS.md](../../docs/DIVISIONS.md)  
Bot courses: [docs/BOT_TRAINING.md](../../docs/BOT_TRAINING.md)  
Merged goals: [docs/TRAINING_GOALS.md](../../docs/TRAINING_GOALS.md)

## Run

```bash
python tools/bootcamp/run_bootcamp.py --dry-run
python tools/bootcamp/run_bootcamp.py --track benchmark --dry-run
```

Outputs:

- `tools/bootcamp/out/bootcamp-ledger.json`
- `tools/bootcamp/out/bootcamp-summary.md`

**Safety:** this runner never writes model weights. Production promote requires benchmark pass + checkpoint policy.

UI: Empire HQ → **Bootcamp** tab.
