# Training goals — consolidated from all MD sources

Sources merged into this single board:

- `README.md`, `START_HERE.md`, `src/data/stages.md`
- `system/PLUGIN_REGISTRY.md`, `SHARED_SYSTEM_PROMPT.md`, `GROK_INSTRUCTIONS.md`, `CHATGPT_CUSTOM_GPTS.md`
- `runtime-c/README.md`, `tools/bootcamp/README.md`
- `docs/GROK_CAPABILITIES_FOR_DREAMCO.md`, `REPOSITORY_IMPROVEMENT_SUGGESTIONS.md`
- `bots/README.md`, `chats/README.md`
- Division registry + bootcamp curriculum (`src/data/*`)

## North-star goal

Buddy becomes a **genuinely improving system** with evidence (data SHA, eval scores, checkpoints)—not only an orchestrator catalog. Until weights and datasets exist, **ship curriculum + eval infrastructure** honestly.

## Goal ladder (all MD themes)

### G0 — Preserve & one runtime
- Never erase `bots/`, `chats/`, `.devcontainer`, `GROK_CERTIFIED.md`
- One Buddy runtime; no second OS (`grok-buddy-bridge`)
- Same names in Grok, GitHub agents, ChatGPT GPTs

### G1 — Operator HQ (Stage 0–2)
- Empire dashboard, bot pages, Actions, stages, System map
- 65 divisions visible and filterable
- Bootcamp tab shows 4 tracks for every division
- Pages deploy when Settings → Pages → Actions is on

### G2 — Curriculum completeness
- Every **division** has training goals + courses (see DIVISIONS.md)
- Every **bot** has training goals + courses (see BOT_TRAINING.md)
- Tracks: token · tokenizer · weights · benchmark
- Dry-run ledger proves enrollment without faking weight training

### G3 — Evaluation truth
- C competition engine: safe candidate scoring only
- Fairness: same task class, dataset SHA-256, compute budget
- No unsafe fallback winner
- Benchmarks are real only when golden sets + scores exist

### G4 — Collect & categorize (Stage 3 prep)
- Drop approved commercial materials into structured paths
- Export chats into `chats/` for memory experiments
- Assign knowledge to division ids; record license + SHA

### G5 — Teach & verify (future real training)
- Shared foundation + specialized adapters
- Eval-before-promote; checkpoint policy; no silent overwrites
- Save checkpoints, test results, reproducible evidence
- Improve via targeted batches from measured weaknesses
- Repeat without catastrophic forgetting

### G6 — Commercial honesty
- Sell Bootcamp as structured training *system* when evidence matches
- Do not claim 65 trained weight stacks without datasets and scores
- Live Grok API optional for replies; does not equal local trained Buddy

## Bootcamp track goals (shared)

| Track | Goal | Pass signal |
|-------|------|-------------|
| Token | Budgets + curriculum packing per mission | `token_budget` + ranked examples |
| Tokenizer | Domain vocab + safety markers | Encode/decode round-trip |
| Weights | Checkpoint + eval-before-promote policy | Policy docs; **no** silent writes |
| Benchmark | Golden set + regression gate | Numeric bars + fairness fields |

## MD → goal map

| MD theme | Training goal id |
|----------|------------------|
| Preserve folders / cert | G0 |
| One Buddy / plugin registry | G0, G1 |
| Stages 0–2 UI | G1 |
| 65 divisions / bootcamp | G2 |
| C engine safety | G3 |
| chats/bots drop zones | G4 |
| Live Grok / deal schema | G4–G5 |
| Improvement suggestions | G1–G6 |
| Commercial sell path | G6 |

## Next evidence milestone

1. One division with licensed sample data + golden set  
2. One measurable eval score written next to a real artifact  
3. Then scale courses—not before
