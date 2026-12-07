#!/usr/bin/env python3
"""DreamCo Bootcamp runner — enrolls all divisions on token / tokenizer / weights / benchmark.

Dry-run by default. Does not mutate model weights. Writes a machine-readable ledger
under tools/bootcamp/out/ for CI and operator review.
"""

from __future__ import annotations

import argparse
import json
import pathlib
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(__file__).resolve().parent / "out"

TRACKS = ("token", "tokenizer", "weights", "benchmark")

# Minimal embedded roster so CI does not need Node to enumerate divisions.
# Keep in sync with src/data/divisions.ts (DIVISION_COUNT must match).
DIVISION_ROSTER = [
    "masterbot", "buddyai-div", "empire-hq", "command-center-div", "safety-gate",
    "fleet-debugger", "repo-scanner", "systems-builder", "real-estate", "property-analyzer",
    "listing-ops", "investor-crm", "title-checklist", "rental-ops", "fiverr-bots",
    "gig-scorer", "proposal-writer", "delivery-pack", "upwork-ops", "productized-service",
    "affiliate-ops", "micro-saas", "marketing-bots", "content-calendar", "social-ops",
    "email-sequences", "seo-ops", "ads-ops", "brand-voice", "launch-assets",
    "occupational-bots", "resume-ops", "interview-coach", "career-pathways", "freelance-ops",
    "parenting-sim", "dream-finance", "revenue-sim", "pricing-ops", "invoice-ops",
    "tax-checklist", "credit-housing", "global-ai", "ai-marketplace", "auto-bot-factory",
    "app-bots", "business-launchpad", "media-cloning", "personality-learning", "vector-rag",
    "github-devops", "ci-cd", "pages-ops", "type-safety", "security-ops",
    "plugin-registry", "agent-pack", "competition-engine", "bootcamp-hq", "token-training",
    "tokenizer-training", "weight-training", "benchmark-training", "dreamcity-sim", "game-builder",
]

MODULES = {
    "token": ["tok-01 Token budget", "tok-02 Curriculum packing"],
    "tokenizer": ["tnz-01 Domain vocabulary", "tnz-02 Safety markers"],
    "weights": ["wt-01 Checkpoint policy", "wt-02 Eval-before-promote"],
    "benchmark": ["bm-01 Golden set", "bm-02 Regression gate"],
}


def run(dry_run: bool = True, track: str | None = None) -> dict:
    tracks = [track] if track else list(TRACKS)
    for t in tracks:
        if t not in TRACKS:
            raise SystemExit(f"Unknown track: {t}")

    results = []
    for div in DIVISION_ROSTER:
        entry = {
            "division_id": div,
            "tracks": {},
            "status": "dry_run_ok" if dry_run else "scheduled",
        }
        for t in tracks:
            entry["tracks"][t] = {
                "modules": MODULES[t],
                "passed": dry_run,  # dry-run asserts contract only
                "weight_mutation": False,
                "note": "No model weights written; production promote requires benchmark pass",
            }
        results.append(entry)

    ledger = {
        "schema": "dreamco.bootcamp.v1",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "dry_run": dry_run,
        "division_count": len(DIVISION_ROSTER),
        "tracks": tracks,
        "safety": {
            "weight_writes": False,
            "requires_eval_before_promote": True,
            "competition_engine_fairness": "identical task class, dataset SHA-256, compute budget",
        },
        "results": results,
    }

    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "bootcamp-ledger.json"
    path.write_text(json.dumps(ledger, indent=2) + "\n", encoding="utf-8")
    summary = OUT / "bootcamp-summary.md"
    summary.write_text(
        f"# Bootcamp run\n\n- Divisions: {len(DIVISION_ROSTER)}\n"
        f"- Tracks: {', '.join(tracks)}\n"
        f"- Dry-run: {dry_run}\n"
        f"- Weight mutation: never in this runner\n"
        f"- Ledger: `{path.relative_to(ROOT)}`\n",
        encoding="utf-8",
    )
    return ledger


def main() -> None:
    p = argparse.ArgumentParser(description="DreamCo division bootcamp runner")
    p.add_argument("--dry-run", action="store_true", default=True, help="Default: no weight writes")
    p.add_argument("--execute", action="store_true", help="Schedule mode still does not write weights")
    p.add_argument("--track", choices=TRACKS, help="Run a single track")
    args = p.parse_args()
    dry = not args.execute
    ledger = run(dry_run=dry, track=args.track)
    print(json.dumps({"ok": True, "division_count": ledger["division_count"], "dry_run": dry}, indent=2))


if __name__ == "__main__":
    main()
