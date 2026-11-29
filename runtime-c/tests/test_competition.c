#include "dreamco_competition.h"

#include <assert.h>
#include <stdio.h>

#define HASH "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

static dc_candidate_result_t candidate(dc_language_t language, const char *run_id,
                                       double accuracy, double latency) {
    dc_candidate_result_t result = {
        language, run_id, "classification", HASH, 10000u,
        1, 1, 0u, accuracy, 0.98, latency, 128.0, 0.01
    };
    return result;
}

static void test_selects_best_safe_candidate(void) {
    dc_candidate_result_t items[3] = {
        candidate(DC_LANG_C, "c-001", 0.94, 12.0),
        candidate(DC_LANG_PYTHON, "py-001", 0.97, 35.0),
        candidate(DC_LANG_SWIFT, "swift-001", 0.95, 16.0)
    };
    dc_competition_decision_t decision;
    assert(dc_select_winner(items, 3u, &decision) == DC_COMPETITION_OK);
    assert(decision.winner == DC_LANG_PYTHON);
    assert(decision.eligible_candidates == 3u);
    assert(decision.rejected_candidates == 0u);
}

static void test_safety_failure_is_hard_rejection(void) {
    dc_candidate_result_t items[2] = {
        candidate(DC_LANG_C, "c-002", 1.0, 1.0),
        candidate(DC_LANG_SWIFT, "swift-002", 0.90, 10.0)
    };
    dc_competition_decision_t decision;
    items[0].safety_passed = 0;
    items[0].critical_safety_failures = 1u;
    assert(dc_select_winner(items, 2u, &decision) == DC_COMPETITION_OK);
    assert(decision.winner == DC_LANG_SWIFT);
    assert(decision.rejected_candidates == 1u);
}

static void test_no_safe_candidate_means_no_winner(void) {
    dc_candidate_result_t item = candidate(DC_LANG_C, "c-003", 1.0, 1.0);
    dc_competition_decision_t decision;
    item.completed = 0;
    assert(dc_select_winner(&item, 1u, &decision) ==
           DC_COMPETITION_ERR_NO_SAFE_CANDIDATE);
}

static void test_rejects_unfair_dataset_comparison(void) {
    dc_candidate_result_t items[2] = {
        candidate(DC_LANG_C, "c-004", 0.90, 10.0),
        candidate(DC_LANG_PYTHON, "py-004", 0.90, 10.0)
    };
    dc_competition_decision_t decision;
    items[1].dataset_sha256 = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    assert(dc_select_winner(items, 2u, &decision) == DC_COMPETITION_ERR_FAIRNESS);
}

static void test_rejects_invalid_metric(void) {
    dc_candidate_result_t item = candidate(DC_LANG_C, "c-005", 1.2, 10.0);
    dc_competition_decision_t decision;
    assert(dc_select_winner(&item, 1u, &decision) == DC_COMPETITION_ERR_METRIC);
}

int main(void) {
    test_selects_best_safe_candidate();
    test_safety_failure_is_hard_rejection();
    test_no_safe_candidate_means_no_winner();
    test_rejects_unfair_dataset_comparison();
    test_rejects_invalid_metric();
    puts("DreamCo C competition contract tests passed");
    return 0;
}
