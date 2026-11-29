# DreamCo C Competition Engine

This is the independent C11 benchmark/evaluation implementation for the DreamCo three-engine competition. It lives in this repository as a separate runtime component; it does not create a second Buddy operating system.

## Safety boundary

- This library evaluates benchmark observations only.
- It does not execute candidate programs, load model weights, access the network, modify datasets, or start training.
- A candidate is eligible only when it completed, passed safety validation, and recorded zero critical safety failures.
- If no candidate passes, the engine returns `DC_COMPETITION_ERR_NO_SAFE_CANDIDATE`; it never chooses an unsafe fallback.
- Candidate comparisons are rejected unless task class, dataset SHA-256, and compute budget match.
- The caller remains responsible for immutable, append-only experiment storage and checkpoint retention.

## Build and test

```sh
cmake -S runtime-c -B build/runtime-c
cmake --build build/runtime-c --parallel
ctest --test-dir build/runtime-c --output-on-failure
```

## Scoring

Safety and completion are hard gates. Eligible candidates are ranked with a deterministic score:

- Accuracy: 50%
- Reliability: 25%
- Speed: 10%
- Memory efficiency: 10%
- Cost efficiency: 5%

This score is a routing signal, not a claim that one language is universally superior. Buddy should learn winners by task class from repeated, reproducible trials and retain per-task confidence and sample counts.

## Integration contract

Python remains the canonical orchestration and durable experiment ledger. Swift is the only repository/runtime authorized for any future continuous training runs, and only after its safety checks pass. C and Python participate in benchmark/evaluation first; this component does not dispatch training.
