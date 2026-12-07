# Start here

Buddy is the easy way to use this project.

Hard GitHub words → easy words live in the org repo:
https://github.com/DreamCo-Technologies/Dreamcobots/blob/main/buddy/easy_github/WORDS.md

## This repo is the Empire HQ website

- Dashboard, bot pages, Buddy chat, Actions, stages, **System map**
- **65 divisions** + **Bootcamp** tabs (token · tokenizer · weights · benchmark)
- Nothing original was erased (`bots/`, `chats/`, `.devcontainer`)

## Production docs

| Doc | Purpose |
|-----|---------|
| [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md) | What is green vs blocked |
| [docs/TRAINING_GOALS.md](docs/TRAINING_GOALS.md) | Goals merged from all MD files |
| [docs/DIVISIONS.md](docs/DIVISIONS.md) | All 65 divisions: goals + courses |
| [docs/BOT_TRAINING.md](docs/BOT_TRAINING.md) | Buddy, Deal, Build, Content courses |
| [tools/bootcamp/README.md](tools/bootcamp/README.md) | Dry-run bootcamp runner |

## One system (Grok + GitHub + ChatGPT)

1. Open Empire HQ → **System** tab
2. Paste `system/SHARED_SYSTEM_PROMPT.md` into Grok instructions
3. Paste `system/CHATGPT_CUSTOM_GPTS.md` into ChatGPT Custom GPTs
4. Always talk to Buddy first
5. Enable **Settings → Pages → Source = GitHub Actions** so deploy goes green

## Say instead of jargon

| Easy | GitHub |
|------|--------|
| ticket | issue |
| change request | pull request |
| robot check | Action / CI |
| save my work | commit |
| send up | push |
| official copy | main |

## Next

```bash
npm install
npm run typecheck
npm run build
python tools/bootcamp/run_bootcamp.py --dry-run
npm run dev
```

Full Easy GitHub kit: `DreamCo-Technologies/Dreamcobots` → `buddy/easy_github/`
