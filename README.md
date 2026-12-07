# DreamCoBots Empire HQ

Central command for Grok-powered bots and **65 divisions**. **Nothing from the original repo was erased** (`bots/`, `chats/`, `.devcontainer`, `GROK_CERTIFIED.md` all remain).

## Live features

- **Empire Dashboard** — status, live Actions, stages, divisions, bootcamp
- **65-division fleet map** — every division lists how it helps, specialist bots, and training tracks
- **Bootcamp HQ** — all 65 divisions enrolled in token · tokenizer · model-weight · benchmark training
- **Dedicated bot pages** — BuddyAI, DealAnalyzer, BuildBot, ContentBot
- **Custom buttons** + **30 guided questions**
- **BuddyAI Orchestrator** — natural language → correct bot
- **System tab** — shared plugin registry for Grok, GitHub agents, and ChatGPT
- **C Competition Engine** (`runtime-c/`) — safe candidate scoring with CI
- **GitHub Pages** workflow included

## One system

Grok chats, GitHub Copilot agents, and ChatGPT Custom GPTs must use the same names.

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

## Bootcamp (all 65 divisions)

```bash
python tools/bootcamp/run_bootcamp.py --dry-run
```

Tracks: **token**, **tokenizer**, **weights**, **benchmark**. The runner never writes model weights; promote requires benchmark pass + checkpoint policy. See `tools/bootcamp/README.md`.

## 1-day build system

| Stage | Hours | Goal |
|-------|-------|------|
| **0 Foundation** | 0–2h | Boots, nothing erased |
| **1 Operator UI** | 2–5h | Bot pages, Buddy, questions |
| **2 Bot systems** | 5–8h | Learning, tasks, Actions, divisions, bootcamp |
| **3 Live intelligence** | optional | Real Grok API, history, deal schema |

Details: `src/data/stages.md`

## Quick start

```bash
npm install
npm run dev
npm run typecheck
npm run build
python tools/bootcamp/run_bootcamp.py --dry-run
```

## Routes

- `/` — Empire HQ (Dashboard · Actions · Bots · Divisions · Bootcamp · Stages · Orchestrator · System)
- `/chat` — BuddyAI + all 30 questions
- `/bots/buddyai` · `/bots/dealanalyzer` · `/bots/buildbot` · `/bots/contentbot`

## Repositories on this account

| Repo | Role |
|------|------|
| **Dreamcobots-Grok-Revolutionary** (this) | Empire HQ, 65 divisions, bootcamp, C engine, Pages |
| **codespaces-react** (private) | Legacy / codespaces sandbox — keep as reference; do not fork a second OS |

Future division-specific repos should only hold specialist code and call back into this HQ via Buddy intake + shared names.

## GitHub Pages (required for deploy green)

1. Open [Settings → Pages](https://github.com/ireanjordan24/Dreamcobots-Grok-Revolutionary/settings/pages)
2. **Build and deployment → Source** = **GitHub Actions**
3. Push to `main` or re-run **Deploy to GitHub Pages**

Site: `https://ireanjordan24.github.io/Dreamcobots-Grok-Revolutionary/`

Uses HashRouter + relative base so static hosting works without a custom 404 server.

Grok xAI certified · DreamCoBots Empire
