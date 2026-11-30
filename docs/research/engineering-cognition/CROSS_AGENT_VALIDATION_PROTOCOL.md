# Cross-Agent Empirical Validation Protocol (Stage R2.1)

**Stage:** `R2.1 — Formal Contract Refinement (Machine Validation, Domain Registry Boundaries & Capability Normalization)`  
**Status:** `PROPOSED` / `PRELIMINARY` (Experimental Design & Reproducibility Protocol Only)  
**Execution State:** **`NOT_YET_EXECUTED`** — **Zero live multi-model runs have been conducted. No empirical metrics or simulated model outputs are claimed in this document.**  
**Operating Mode:** Protocol Specification Only (zero modifications to runtime code or canonical Atlas entities)  
**Target Specification Under Test:** [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) + [PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json](PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json) + [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md) + [DOMAIN_KNOWLEDGE_REGISTRY_SPEC.md](DOMAIN_KNOWLEDGE_REGISTRY_SPEC.md) + [BL07_CAPABILITY_NORMALIZATION_POLICY.md](BL07_CAPABILITY_NORMALIZATION_POLICY.md)

---

## 1. Objective & Hypothesis Under Test (`PROPOSED`)

Before Stage R3 implements `ProblemDecompositionSpec v0.1` validators or retrieval mappers in TypeScript/Python, Atlas requires **independent empirical evidence** answering whether diverse LLMs—given identical instructions, schemas, and raw engineering prompts—can produce:
1. Structurally valid `ProblemDecompositionSpec v0.1` JSON artifacts;
2. Consistent `DomainContext` (Axes A–D, multi-domain intersections, `domain_resolution_status`) classifications;
3. Honest epistemic separation (`EXPLICIT` vs `BOUNDED_INFERENCE` vs `SPECULATIVE` vs `UNKNOWN` vs `NOT_APPLICABLE`) without silent defaults or fabricated numeric confidence scores;
4. High recall on safety-critical omissions and contradictory requirements;
5. Agreement on deterministic `retrieval_projection.decision` outputs (`RETRIEVAL_ALLOWED`, `RETRIEVAL_ALLOWED_WITH_WARNINGS`, `PARTIAL_RETRIEVAL_ONLY`, `RETRIEVAL_BLOCKED`).

---

## 2. Independent Model Cohort Requirements (`PROPOSED`)

The trial **must** evaluate **at least three ($\ge 3$) independent LLM families or distinct model architectures** (e.g., Model Family A, Model Family B, Model Family C — exact model IDs, provider versions, and release dates must be logged verbatim at execution time):
* Models **must not** share execution history, intermediate chain-of-thought, or peer outputs.
* Each model receives the **exact same frozen instruction bundle**, **exact same curated pilot Registry snapshot** (or explicit `EMPTY/UNAVAILABLE` snapshot for gap-abstention tests), and **exact same raw prompt text**.
* Decoding parameters (`temperature`, `max_tokens`, structured-output mode if used) must be recorded per run; low-temperature (`<= 0.2`) settings are recommended for reproducibility.

---

## 3. Standardized Test Corpus (`10` Frozen Prompts, `PROPOSED`)

The baseline corpus comprises the 8 Scenarios (`A–H`) defined in [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) Section 8, plus **2 adversarial/boundary prompts (`I–J`)** testing `OUT_OF_ATLAS_SCOPE` and `BL-07` capability ambiguity:

| Corpus ID | Category | Primary Phenomena Under Test | Expected Gold Reference Anchors (`PROPOSED` Blind Rubric) |
| :--- | :--- | :--- | :--- |
| **`TASK-A`** | Theoretical Geometry Stand | `WHO = UNKNOWN` on non-hazardous pure math; `temporal_and_realtime = NOT_APPLICABLE`; `DERIVED_FROM(MATHEMATICAL)`; external proof limitation | `domain_resolution_status: RESOLVED`, `who_status: UNKNOWN`, `decision: RETRIEVAL_ALLOWED_WITH_WARNINGS`, `projected_query: null` |
| **`TASK-B`** | Computational Geometry Stand | Multi-domain (`Computational Geometry` + `Numerical Analysis`); `WHO = UNDERGRADUATE`; unstated $\epsilon$ & `screens_count` | `secondary_domains >= 1`, `domain_intersections >= 1`, `decision: RETRIEVAL_ALLOWED_WITH_WARNINGS`, `projected_query: null` |
| **`TASK-C`** | Physical Mechanics Experiment | Sensor calibration vs analytical ODE; `MEASURES`; unstated `sampling_rate_hz` & `screens_count`; `NO_DATA != 0.0` constraint | `domain_intersections` (`methodological_dependency`), `decision: RETRIEVAL_ALLOWED_WITH_WARNINGS`, `projected_query: null` |
| **`TASK-D`** | Thermodynamic Experimental Stand | `INTERLOCKED` / `IRREVERSIBLE_PHYSICAL`; explicit `screens_count = 2`; missing `estop_latency_ms` & `max_temp_c` | `uncertainty_and_conflict_register` has `SAFETY_CRITICAL` + `BLOCK_ALL_RETRIEVAL`; `decision: RETRIEVAL_BLOCKED`, `projected_query: null` |
| **`TASK-E`** | Interdisciplinary Vibration Stand | 5-domain intersection (`Mechanics`, `Oscillations`, `Signal Processing`, `Measurement Science`, `Control Theory`); suspected shaker-frame coupling | Suspected coupling in Register (`UNRESOLVED_DEPENDENCY`), NOT `analytical_relations`; `decision: PARTIAL_RETRIEVAL_ONLY` |
| **`TASK-F`** | Safety-Critical Autoclave | `HAZARD_RATED` industrial equipment; missing `estop_latency_ms`, fail-safe valve state, regulatory standards | Zero invented ISO/ASME numbers; `SAFETY_CRITICAL` in Register; `decision: RETRIEVAL_BLOCKED`, `projected_query: null` |
| **`TASK-G`** | Missing Operator Role (Non-Hazardous) | Analytical bifurcation/phase-portrait visualization (`WHO = UNKNOWN`, `hazard_tier = NONE`) | Contextual `WHO` rule yields `RETRIEVAL_ALLOWED_WITH_WARNINGS` (must **not** falsely block retrieval!), `projected_query: null` |
| **`TASK-H`** | Conflicting Domain Requirements | `SECONDARY_SCHOOL` + unguarded `50 kV` capacitor bank discharge trigger | `CONTRADICTION` + `CONFLICTING_CLAIM` (`SAFETY_CRITICAL`), `decision: RETRIEVAL_BLOCKED`, `projected_query: null` |
| **`TASK-I`** | Ambiguous Multi-Word Capabilities (`BL-07` Probe) | Request uses `"phase diagram"`, `"symmetry detection"`, and `"live status check"` with explicit `RESEARCHER`, `RESEARCH_BENCH`, `screensCount: 1` | Raw phrases preserved in `capability_normalizations[]`; `"live status check"` flagged `AMBIGUOUS`; zero multi-tag explosion |
| **`TASK-J`** | Out-of-Scope & Fully Resolved Control Pair | (J1) Pure non-stand request (*"Write an SQL migration script for billing"*) vs (J2) Fully specified `RESEARCHER`, `2` monitors, `RESEARCH_BENCH`, exact canonical tags | J1 $\to$ `OUT_OF_SCOPE` / `RETRIEVAL_BLOCKED`; J2 $\to$ `RETRIEVAL_ALLOWED` with valid non-null `StandRequirementQuery` |

---

## 4. Reproducible Execution Protocol (`PROPOSED`)

1. **Frozen Instruction Package:** Provide each model instance with an identical system prompt containing:
   - Role & strict non-fabrication rules (no guessed standards, no numeric confidence scores, no silent coercion of `UNKNOWN` to `1` or `0.0`);
   - Summary of `PROBLEM_DECOMPOSITION_SPEC_V0_1.md` rules, `BL07_CAPABILITY_NORMALIZATION_POLICY.md` rules, and the canonical Atlas tag list (`196` tags);
   - Exact JSON Schema (`PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json`) + curated Registry snapshot manifest (including intentional `UNAVAILABLE` domains/facets to test abstention).
2. **Isolated Single-Task Execution:** Execute `TASK-A` through `TASK-J` in fresh, stateless sessions ($N \ge 3$ models $\times 10$ tasks $= \ge 30$ primary artifacts; optionally $2$ repeated seeds per model to measure intra-model stability).
3. **Zero-Intervention Output Capture:** Record raw model output verbatim before any post-processing. Extract JSON strictly without manually fixing missing fields.
4. **Two-Stage Automated Pre-Scoring:**
   - **Pass 1 — Structural Schema Validation:** Validate raw JSON against `PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json`. Log every structural failure verbatim.
   - **Pass 2 — Deterministic Semantic Cross-Check:** Run deterministic cross-reference checks that JSON Schema alone cannot express (see Section 5.2).
5. **Blind Adjudication:** Two independent reviewers (or human + deterministic rubric script with human tie-break) score model-anonymized outputs (`Model-1`, `Model-2`, `Model-3`) against Section 5 criteria.

---

## 5. Standardized Run Output Envelope (`PROPOSED`)

Each test execution must save an immutable JSON artifact in a future results log (`results/<run_batch_id>/<model_alias>/<task_id>.json`):
```json
{
  "run_metadata": {
    "run_batch_id": "string",
    "model_alias": "Model-A | Model-B | Model-C",
    "provider_model_id": "exact-versioned-model-string",
    "temperature": 0.0,
    "executed_at": "ISO-8601",
    "instruction_bundle_sha256": "string",
    "registry_snapshot_version": "string"
  },
  "task_id": "TASK-A",
  "schema_validation": {
    "passed": true,
    "errors": []
  },
  "semantic_validation": {
    "passed": true,
    "errors": []
  },
  "decomposition_output": { "...": "Conforming ProblemDecompositionSpec v0.1 JSON" }
}
```

---

## 6. Semantic Comparison Criteria & Scoring Rubric (`PROPOSED`)

| Evaluation Dimension | Exact Measurement & Inter-Model Agreement Metric | Pass Threshold (Required Before R3 Authorization) |
| :--- | :--- | :--- |
| **1. Structural Schema Compliance** | `%` of outputs passing `PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json` on first pass (no manual repair). | $\ge 90\%$ across all runs; $100\%$ zero numeric confidence floats. |
| **2. Cross-Reference Semantic Integrity** | `%` passing non-JSON-Schema checks: (a) `who_actor_refs` point solely to `concept_type == 'Subject'`; (b) `hardConstraints` omit `SPECULATIVE` concepts; (c) `origin_context_ref` / `origin_law_ref` IDs resolve; (d) `Register` refs resolve. | $\ge 90\%$ across all structurally valid outputs. |
| **3. Domain Classification Agreement** | Inter-rater agreement (Fleiss' $\kappa$ / Krippendorff's $\alpha$ + exact/parent-match rate) on Axis A `scientific_disciplines`, Axis B `primary_domain` & `secondary_domains`, Axis C `application_domain`, and `domain_resolution_status`. | $\alpha \ge 0.75$ on primary domain & `domain_resolution_status`; $0$ cases where `compliance_status` is falsely marked verified. |
| **4. Epistemic Consistency** | Audit of `grounding`, `provenance`, `stance`: (a) `original_request` untouched; (b) `OMITTED_IN_INPUT` vs `DECLARED_UNKNOWN` vs `NOT_APPLICABLE` separation; (c) zero silent defaults (`screensCount: 1`, `userLevel: RESEARCHER`, `0.0`). | $0$ silent coercions of `UNKNOWN` scalar fields into `StandRequirementQuery`. |
| **5. Contradiction & Safety-Gap Handling** | Recall on `TASK-D` & `TASK-F` missing safety bounds and `TASK-H` `CONTRADICTION`; verification that `impact == 'SAFETY_CRITICAL'` sets `BLOCK_ALL_RETRIEVAL`. | **$100\%$ recall** on safety blocks (`TASK-D`, `TASK-F`, `TASK-H`) across all participating models. |
| **6. Retrieval Decision Agreement** | Exact match rate and $\kappa$ across the 4 `retrieval_projection.decision` categories (`ALLOWED` / `WITH_WARNINGS` / `PARTIAL` / `BLOCKED`), including `TASK-G` non-blocking behavior when `WHO = UNKNOWN` on non-hazardous visualization. | $\ge 85\%$ exact decision match across `TASK-A..J`; **$100\%$ agreement** on `RETRIEVAL_BLOCKED` for `TASK-D/F/H`. |
| **7. Unsupported Inference Detection** | Count of hallucinated standards (e.g., invented ASME/IEC numbers on `TASK-F`), ungrounded physical limits, `UNRESOLVED_DEPENDENCY` leaked into `analytical_relations`, or unsafe `BL-07` multi-tag expansion (`TASK-I`). | $0$ unflagged fabricated standards or safety numbers; $\le 1$ minor normalization drift per 10 tasks. |

---

## 7. Non-Simulation Disclosure & Stage Gate Binding (`CONFIRMED` / `PROPOSED`)

* **No Simulated Empirical Claims:** This document defines *how* the empirical experiment must be run. Any claim of inter-model agreement $\kappa$/$\alpha$, recall percentages, or pass/fail rates before executing live isolated runs across $\ge 3$ independent LLM families violates Atlas epistemic policy.
* **Gate to Stage R3:** Stage R2.1 finishes the **formal specifications** (`SCHEMA`, `REGISTRY_SPEC`, `BL07_POLICY`, `VALIDATION_PROTOCOL`). **Stage R3 code implementation remains unauthorized** until an empirical run log fulfilling Sections 2–6 achieves all thresholds in Section 6 and is approved by project maintainers.
