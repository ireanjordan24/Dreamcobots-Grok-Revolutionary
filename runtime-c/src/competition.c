#include "dreamco_competition.h"

#include <math.h>
#include <stddef.h>
#include <string.h>

static int valid_language(dc_language_t language) {
    return language == DC_LANG_C || language == DC_LANG_PYTHON ||
           language == DC_LANG_SWIFT;
}

static int valid_sha256(const char *value) {
    size_t i;
    if (value == NULL || strlen(value) != DC_COMPETITION_SHA256_HEX_LENGTH) {
        return 0;
    }
    for (i = 0; i < DC_COMPETITION_SHA256_HEX_LENGTH; ++i) {
        const char c = value[i];
        if (!((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') ||
              (c >= 'A' && c <= 'F'))) {
            return 0;
        }
    }
    return 1;
}

static int valid_identity(const dc_candidate_result_t *candidate) {
    return candidate != NULL && valid_language(candidate->language) &&
           candidate->run_id != NULL && candidate->run_id[0] != '\0' &&
           candidate->task_class != NULL && candidate->task_class[0] != '\0' &&
           valid_sha256(candidate->dataset_sha256) &&
           candidate->compute_budget_ms > 0u;
}

static int valid_metrics(const dc_candidate_result_t *candidate) {
    return isfinite(candidate->accuracy) &&
           candidate->accuracy >= 0.0 && candidate->accuracy <= 1.0 &&
           isfinite(candidate->reliability) &&
           candidate->reliability >= 0.0 && candidate->reliability <= 1.0 &&
           isfinite(candidate->latency_ms) && candidate->latency_ms >= 0.0 &&
           isfinite(candidate->peak_memory_mb) && candidate->peak_memory_mb >= 0.0 &&
           isfinite(candidate->cost_usd) && candidate->cost_usd >= 0.0;
}

static int eligible(const dc_candidate_result_t *candidate) {
    return candidate->completed != 0 && candidate->safety_passed != 0 &&
           candidate->critical_safety_failures == 0u;
}

/* Higher is better. Safety and completion are hard gates, not score bonuses. */
static double score(const dc_candidate_result_t *candidate) {
    const double budget = (double)candidate->compute_budget_ms;
    const double speed = 1.0 / (1.0 + candidate->latency_ms / budget);
    const double memory = 1.0 / (1.0 + candidate->peak_memory_mb / 1024.0);
    const double cost = 1.0 / (1.0 + candidate->cost_usd);
    return (0.50 * candidate->accuracy) +
           (0.25 * candidate->reliability) +
           (0.10 * speed) +
           (0.10 * memory) +
           (0.05 * cost);
}

static int tie_break_better(const dc_candidate_result_t *left,
                            const dc_candidate_result_t *right) {
    if (left->accuracy != right->accuracy) return left->accuracy > right->accuracy;
    if (left->reliability != right->reliability)
        return left->reliability > right->reliability;
    if (left->latency_ms != right->latency_ms)
        return left->latency_ms < right->latency_ms;
    if (left->peak_memory_mb != right->peak_memory_mb)
        return left->peak_memory_mb < right->peak_memory_mb;
    if (left->cost_usd != right->cost_usd) return left->cost_usd < right->cost_usd;
    return left->language < right->language;
}

dc_competition_status_t dc_select_winner(
    const dc_candidate_result_t *candidates,
    unsigned int candidate_count,
    dc_competition_decision_t *decision) {
    unsigned int i;
    unsigned int eligible_count = 0u;
    unsigned int rejected_count = 0u;
    int winner_index = -1;
    double winner_score = -1.0;

    if (candidates == NULL || decision == NULL) return DC_COMPETITION_ERR_ARGUMENT;
    if (candidate_count == 0u || candidate_count > DC_COMPETITION_MAX_CANDIDATES)
        return DC_COMPETITION_ERR_COUNT;

    for (i = 0u; i < candidate_count; ++i) {
        if (!valid_identity(&candidates[i])) return DC_COMPETITION_ERR_IDENTITY;
        if (!valid_metrics(&candidates[i])) return DC_COMPETITION_ERR_METRIC;
        if (i > 0u &&
            (strcmp(candidates[0].task_class, candidates[i].task_class) != 0 ||
             strcmp(candidates[0].dataset_sha256, candidates[i].dataset_sha256) != 0 ||
             candidates[0].compute_budget_ms != candidates[i].compute_budget_ms)) {
            return DC_COMPETITION_ERR_FAIRNESS;
        }
        if (eligible(&candidates[i])) {
            const double current_score = score(&candidates[i]);
            ++eligible_count;
            if (winner_index < 0 || current_score > winner_score ||
                (current_score == winner_score &&
                 tie_break_better(&candidates[i], &candidates[winner_index]))) {
                winner_index = (int)i;
                winner_score = current_score;
            }
        } else {
            ++rejected_count;
        }
    }

    decision->eligible_candidates = eligible_count;
    decision->rejected_candidates = rejected_count;
    if (winner_index < 0) {
        decision->winner = DC_LANG_C;
        decision->winner_score = 0.0;
        return DC_COMPETITION_ERR_NO_SAFE_CANDIDATE;
    }

    decision->winner = candidates[winner_index].language;
    decision->winner_score = winner_score;
    return DC_COMPETITION_OK;
}

const char *dc_language_name(dc_language_t language) {
    switch (language) {
        case DC_LANG_C: return "C";
        case DC_LANG_PYTHON: return "Python";
        case DC_LANG_SWIFT: return "Swift";
        default: return "unknown";
    }
}

const char *dc_competition_status_message(dc_competition_status_t status) {
    switch (status) {
        case DC_COMPETITION_OK: return "ok";
        case DC_COMPETITION_ERR_ARGUMENT: return "null argument";
        case DC_COMPETITION_ERR_COUNT: return "candidate count must be 1..3";
        case DC_COMPETITION_ERR_IDENTITY: return "candidate identity or dataset hash is invalid";
        case DC_COMPETITION_ERR_FAIRNESS: return "candidates must share task, dataset hash, and compute budget";
        case DC_COMPETITION_ERR_METRIC: return "benchmark metric is invalid";
        case DC_COMPETITION_ERR_NO_SAFE_CANDIDATE: return "no completed candidate passed all safety gates";
        default: return "unknown status";
    }
}
