# DreamCoBots — 1-Day Build System

Realistic stages so one focused operator (or a short pair session) can ship a strong version in a day.

## Stage 0 — Foundation (0–2 hours) ✅
- Vite + React + TypeScript boots
- Nothing from previous work erased (`bots/`, `chats/`, `.devcontainer`, `GROK_CERTIFIED.md`)
- Basic Empire HQ shell

## Stage 1 — Operator UI (2–5 hours) ✅
- HashRouter for GitHub Pages
- Dedicated page per bot
- Custom action buttons
- 30 guided questions
- BuddyAI keyword router + chat UI

## Stage 2 — Bot systems (5–8 hours) ✅
- Learning plan section on every bot page (with add-your-own)
- Task section + personal benchmarks
- Capabilities + tools needed
- Actions page driven by real bot task data
- **65-division registry** (`src/data/divisions.ts`)
- **Bootcamp HQ** — token / tokenizer / weights / benchmark for all divisions
- C competition engine + CI on main
- Repo organized; stages documented
- Pages deploy workflow present (enable Source=GitHub Actions in repo settings)

## Stage 3 — Live intelligence (next session / optional same day)
- Real Grok / xAI API replies
- Persist learning items + routing history
- Ingest `/chats` archives
- Deal intake schema + scoring weights
- Exportable summaries
- Optional: non-dry-run training loops behind safety gates

## How to run a 1-day push
1. Morning: confirm Stage 0–1 green (`npm run typecheck && npm run build`)
2. Midday: Stage 2 (divisions + bootcamp dry-run + Actions)
3. Afternoon: enable GitHub Pages, smoke-test every bot page + Divisions/Bootcamp tabs
4. Optional evening: Stage 3 API key + first live Buddy reply

## Non-goals for day one
- Full multi-user auth
- Mobile native apps
- Silent production weight updates (always eval-before-promote)
- 1000 separate bot OS forks (one Buddy runtime only)
