# DreamCoBots Empire HQ

Central command for Grok-powered bots and **65 divisions**. **Nothing from the original repo was erased** (`bots/`, `chats/`, `.devcontainer`, `GROK_CERTIFIED.md` all remain).

## Live features

- **Empire Dashboard** — status, live Actions, stages, divisions, bootcamp
- **65-division fleet map** — goals and courses in [docs/DIVISIONS.md](docs/DIVISIONS.md)
- **Bootcamp HQ** — all 65 enrolled in token · tokenizer · model-weight · benchmark *curriculum*
- **Bot courses** — [docs/BOT_TRAINING.md](docs/BOT_TRAINING.md)
- **Training goals (all MD merged)** — [docs/TRAINING_GOALS.md](docs/TRAINING_GOALS.md)
- **Production readiness** — [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md)
- **Dedicated bot pages** — BuddyAI, DealAnalyzer, BuildBot, ContentBot
- **BuddyAI Orchestrator** — natural language → correct bot
- **C Competition Engine** — safe scoring CI (`runtime-c/`)
- **GitHub Pages** workflow (enable Source = GitHub Actions in Settings)

## One system

| File | What to do |
|------|------------|
| `system/PLUGIN_REGISTRY.md` | Master list |
| `system/SHARED_SYSTEM_PROMPT.md` | Paste into Grok and ChatGPT |
| `system/GROK_INSTRUCTIONS.md` | Extra Grok rules |
| `system/CHATGPT_CUSTOM_GPTS.md` | Copy into four Custom GPTs |
| `src/data/divisions.ts` | 65-division registry |
| `src/data/bootcamp.ts` | Training curriculum |
| `tools/bootcamp/` | Dry-run safe runner + ledger |

Rule: **one Buddy runtime. Do not fork a second OS.**

## Honest training boundary

Bootcamp **courses and goals** are production-documented. **Model weights and per-division datasets are not generated yet.** Dry-run ledger ≠ checkpoint. See TRAINING_GOALS.md.

## Quick start

```bash
npm install
npm run typecheck
npm run build
python tools/bootcamp/run_bootcamp.py --dry-run
npm run dev
```

## Routes

- `/` — Empire HQ (Dashboard · Actions · Bots · Divisions · Bootcamp · Stages · System)
- `/chat` — BuddyAI
- `/bots/buddyai` · `/bots/dealanalyzer` · `/bots/buildbot` · `/bots/contentbot`

## GitHub Pages

1. Settings → Pages → Source: **GitHub Actions**
2. Push to `main` or run Deploy workflow
3. Site: `https://ireanjordan24.github.io/Dreamcobots-Grok-Revolutionary/`

Grok xAI certified · DreamCoBots Empire
