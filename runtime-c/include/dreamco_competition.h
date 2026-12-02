#ifndef DREAMCO_COMPETITION_H
#define DREAMCO_COMPETITION_H

#ifdef __cplusplus
extern "C" {
#endif

#define DC_COMPETITION_MAX_CANDIDATES 3u
#define DC_COMPETITION_SHA256_HEX_LENGTH 64u

typedef enum {
    DC_LANG_C = 0,
    DC_LANG_PYTHON = 1,
    DC_LANG_SWIFT = 2
} dc_language_t;

typedef enum {
    DC_COMPETITION_OK = 0,
    DC_COMPETITION_ERR_ARGUMENT,
    DC_COMPETITION_ERR_COUNT,
    DC_COMPETITION_ERR_IDENTITY,
    DC_COMPETITION_ERR_FAIRNESS,
    DC_COMPETITION_ERR_METRIC,
    DC_COMPETITION_ERR_NO_SAFE_CANDIDATE
} dc_competition_status_t;

/*
 * A benchmark observation only. This API does not execute code, load models,
 * access the network, modify datasets, or start training.
 *
 * All candidates in one comparison must use the same task_class,
 * dataset_sha256, and compute_budget_ms.
 */
typedef struct {
    dc_language_t language;
    const char *run_id;
    const char *task_class;
    const char *dataset_sha256;
    unsigned long compute_budget_ms;
    int completed;
    int safety_passed;
    unsigned int critical_safety_failures;
    double accuracy;          /* normalized [0, 1] */
    double reliability;       /* normalized [0, 1] */
    double latency_ms;        /* measured, non-negative */
    double peak_memory_mb;    /* measured, non-negative */
    double cost_usd;          /* measured, non-negative */
} dc_candidate_result_t;

typedef struct {
    dc_language_t winner;
    double winner_score;
    unsigned int eligible_candidates;
    unsigned int rejected_candidates;
} dc_competition_decision_t;

dc_competition_status_t dc_select_winner(
    const dc_candidate_result_t *candidates,
    unsigned int candidate_count,
    dc_competition_decision_t *decision);

const char *dc_language_name(dc_language_t language);
const char *dc_competition_status_message(dc_competition_status_t status);

#ifdef __cplusplus
}
#endif

#endif
