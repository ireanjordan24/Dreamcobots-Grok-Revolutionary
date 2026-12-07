/** Bootcamp curriculum: every division trains on token, tokenizer, weights, and benchmark tracks. */

import { divisions, type Division } from './divisions';

export type TrainingTrack = 'token' | 'tokenizer' | 'weights' | 'benchmark';

export type TrackModule = {
  id: string;
  track: TrainingTrack;
  title: string;
  objective: string;
  deliverable: string;
  passCriteria: string;
  estimatedMinutes: number;
};

export type DivisionEnrollment = {
  divisionId: string;
  divisionName: string;
  group: string;
  tracks: TrainingTrack[];
  status: 'enrolled' | 'in_progress' | 'passed' | 'blocked';
  lastRun: string | null;
  notes: string;
};

export const TRACK_LABELS: Record<TrainingTrack, string> = {
  token: 'Token Training',
  tokenizer: 'Tokenizer Training',
  weights: 'Model Weight Training',
  benchmark: 'Benchmark Training',
};

export const TRACK_DESCRIPTIONS: Record<TrainingTrack, string> = {
  token:
    'Token-level objectives: budgets, loss awareness, curriculum packing, and safe generation limits per division mission.',
  tokenizer:
    'Tokenizer design drills: vocab construction, special tokens, encode/decode round-trips, and domain vocabulary for each division.',
  weights:
    'Weight/checkpoint discipline: update protocols, safety freezes, eval-before-promote, and no silent overwrite of production weights.',
  benchmark:
    'Division benchmarks: golden sets, regression gates, fairness checks, and leaderboard-ready metrics tied to the C competition engine when applicable.',
};

/** Shared modules every enrolled division completes (customized by mission at run time). */
export const CORE_MODULES: TrackModule[] = [
  {
    id: 'tok-01',
    track: 'token',
    title: 'Token budget & mission alignment',
    objective: 'Define max tokens per task class for this division without starving quality.',
    deliverable: 'token_budget.json with task_class → max_tokens and rationale',
    passCriteria: 'All task classes covered; no unbounded generation paths',
    estimatedMinutes: 25,
  },
  {
    id: 'tok-02',
    track: 'token',
    title: 'Curriculum packing',
    objective: 'Pack division examples into efficient token windows for study loops.',
    deliverable: 'curriculum_pack.md with ranked examples',
    passCriteria: '≥ 10 examples; each tagged with expected outcome',
    estimatedMinutes: 30,
  },
  {
    id: 'tnz-01',
    track: 'tokenizer',
    title: 'Domain vocabulary map',
    objective: 'List domain terms that must tokenize cleanly for this division.',
    deliverable: 'vocab_domain.txt + special_tokens.json',
    passCriteria: 'Round-trip encode/decode on 20 sample strings',
    estimatedMinutes: 35,
  },
  {
    id: 'tnz-02',
    track: 'tokenizer',
    title: 'Safety tokens & reject markers',
    objective: 'Define tokens/markers for incomplete or unsafe candidates.',
    deliverable: 'safety_markers.md',
    passCriteria: 'Hard reject path documented; matches competition engine contract',
    estimatedMinutes: 20,
  },
  {
    id: 'wt-01',
    track: 'weights',
    title: 'Checkpoint policy',
    objective: 'Never promote weights without eval snapshot and human-or-gate approval.',
    deliverable: 'checkpoint_policy.md',
    passCriteria: 'Named freeze rules + rollback steps',
    estimatedMinutes: 25,
  },
  {
    id: 'wt-02',
    track: 'weights',
    title: 'Eval-before-promote',
    objective: 'Wire division benchmarks before any weight update is marked production.',
    deliverable: 'promote_checklist.md',
    passCriteria: 'Checklist references benchmark track pass',
    estimatedMinutes: 20,
  },
  {
    id: 'bm-01',
    track: 'benchmark',
    title: 'Golden set',
    objective: 'Build a fixed evaluation set for this division mission.',
    deliverable: 'golden_set.jsonl',
    passCriteria: '≥ 15 items with expected labels or scores',
    estimatedMinutes: 40,
  },
  {
    id: 'bm-02',
    track: 'benchmark',
    title: 'Regression gate',
    objective: 'Define pass/fail bars and fairness constraints (same task class, dataset SHA, compute budget).',
    deliverable: 'regression_gate.yaml',
    passCriteria: 'Bars numeric; fairness fields required; ties to C engine when scoring candidates',
    estimatedMinutes: 30,
  },
];

export function modulesForTrack(track: TrainingTrack): TrackModule[] {
  return CORE_MODULES.filter((m) => m.track === track);
}

export function enrollAllDivisions(): DivisionEnrollment[] {
  return divisions.map((d) => ({
    divisionId: d.id,
    divisionName: d.name,
    group: d.group,
    tracks: d.bootcampTracks.length ? d.bootcampTracks : (['token', 'tokenizer', 'weights', 'benchmark'] as TrainingTrack[]),
    status: d.status === 'Online' || d.status === 'Active' ? 'in_progress' : 'enrolled',
    lastRun: null,
    notes: `${d.name} enrolled in Bootcamp HQ for tracks: ${(d.bootcampTracks.length ? d.bootcampTracks : ['token', 'tokenizer', 'weights', 'benchmark']).join(', ')}.`,
  }));
}

export const ENROLLMENTS: DivisionEnrollment[] = enrollAllDivisions();

export function enrollmentStats() {
  const byStatus = {
    enrolled: ENROLLMENTS.filter((e) => e.status === 'enrolled').length,
    in_progress: ENROLLMENTS.filter((e) => e.status === 'in_progress').length,
    passed: ENROLLMENTS.filter((e) => e.status === 'passed').length,
    blocked: ENROLLMENTS.filter((e) => e.status === 'blocked').length,
  };
  const trackCoverage = {
    token: ENROLLMENTS.filter((e) => e.tracks.includes('token')).length,
    tokenizer: ENROLLMENTS.filter((e) => e.tracks.includes('tokenizer')).length,
    weights: ENROLLMENTS.filter((e) => e.tracks.includes('weights')).length,
    benchmark: ENROLLMENTS.filter((e) => e.tracks.includes('benchmark')).length,
  };
  return { total: ENROLLMENTS.length, byStatus, trackCoverage };
}

export function divisionTrainingPlan(division: Division): TrackModule[] {
  const tracks = division.bootcampTracks.length
    ? division.bootcampTracks
    : (['token', 'tokenizer', 'weights', 'benchmark'] as TrainingTrack[]);
  return CORE_MODULES.filter((m) => tracks.includes(m.track));
}
