# Bot training goals and courses

Four Empire HQ faces. Each has **goals**, a **course sequence**, and links to bootcamp tracks. Courses are curriculum (study + deliverables). They are not claims of completed weight training.

---

## 1. BuddyAI (`buddyai`)

**Mission:** Route ideas, prompts, memory, and tasks into the right workflow.

### Training goals
1. Raise routing accuracy toward ≥ 90% on a labeled intent set
2. Retain session + export history context
3. Multi-intent split (one message → several bots)
4. Log routes and outcomes for score improvement
5. Never invent a second OS; always use registry names

### Course sequence
| # | Course | Deliverable | Track |
|---|--------|-------------|-------|
| B1 | Intent & keyword routing | Labeled 50-phrase intent set | token, benchmark |
| B2 | Handoff contract | result / next_owner / save templates | token |
| B3 | Memory places | Map of memory targets + privacy rules | tokenizer |
| B4 | Chat archive ingest | Parser for ≥1 export format in `chats/` | token, tokenizer |
| B5 | Live reply path | Grok/xAI endpoint checklist (Stage 3) | benchmark |
| B6 | Confidence UI | Match-strength display spec | benchmark |

### Linked divisions
`buddyai-div`, `masterbot`, `empire-hq`, `bootcamp-hq`, `vector-rag`, `plugin-registry`

---

## 2. DealAnalyzer (`dealanalyzer`)

**Mission:** Score opportunities, flag risks, turn leads into next moves.

### Training goals
1. Consistent scores for identical inputs
2. ≥ 5 risk dimensions per deal class
3. Time-to-next-action under operator target
4. Calibrate from past win/loss when data exists

### Course sequence
| # | Course | Deliverable | Track |
|---|--------|-------------|-------|
| D1 | Deal intake schema | 8–12 field schema | token |
| D2 | Scoring weights | Documented default weights | benchmark |
| D3 | Risk taxonomy | Risk dimension list + examples | token, benchmark |
| D4 | Compare-two-deals | Side-by-side template | token |
| D5 | Export summary | PDF/CSV summary card spec | benchmark |
| D6 | Outcome feedback loop | Win/loss log format | weights, benchmark |

### Linked divisions
`real-estate`, `property-analyzer`, `gig-scorer`, `dream-finance`, `revenue-sim`, `business-launchpad`

---

## 3. BuildBot (`buildbot`)

**Mission:** Keep the app buildable; CI, typecheck, deploy readiness.

### Training goals
1. Clean typecheck (0 errors) on main
2. Deploy success when Pages is configured
3. Fail CI on TypeScript errors
4. Document local + CI build steps

### Course sequence
| # | Course | Deliverable | Track |
|---|--------|-------------|-------|
| G1 | TypeScript strict path | `tsc --noEmit` green | benchmark |
| G2 | Vite production build | `npm run build` artifact | benchmark |
| G3 | Pages workflow | Actions deploy checklist | benchmark |
| G4 | Typecheck-only CI | PR gate workflow | benchmark |
| G5 | Release notes | Template from commits | token |
| G6 | Safety gate | Pre-merge checklist | weights, benchmark |

### Linked divisions
`github-devops`, `ci-cd`, `pages-ops`, `type-safety`, `security-ops`, `competition-engine`, `auto-bot-factory`

---

## 4. ContentBot (`contentbot`)

**Mission:** Posts, offers, scripts, launch assets on-brand.

### Training goals
1. On-brand rate ≥ 95% against voice guide
2. First draft under time target
3. Reusable template library for winning formats

### Course sequence
| # | Course | Deliverable | Track |
|---|--------|-------------|-------|
| C1 | Brand voice one-pager | Voice guide MD | token, tokenizer |
| C2 | Content calendar | 2-week plan | token |
| C3 | Approval checkpoints | Checklist of 5 | benchmark |
| C4 | Launch asset pack | Post + email + script templates | token |
| C5 | Multi-channel variants | One idea → N channel outputs | token, tokenizer |
| C6 | Winning format library | Catalog of proven structures | benchmark |

### Linked divisions
`marketing-bots`, `content-calendar`, `social-ops`, `brand-voice`, `launch-assets`, `proposal-writer`

---

## Shared bot rules (from system MD)

- End work with **result / next_owner / save**
- Prefer existing folders; do not erase preserved paths
- Easy language for operator when explaining GitHub
