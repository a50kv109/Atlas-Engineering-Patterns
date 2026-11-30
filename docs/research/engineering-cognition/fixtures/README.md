# `ProblemDecompositionSpec v0.1` Fixtures & Validation Boundaries (Stage R2.1)

**Schema Under Test:** [../PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json](../PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json) (`JSON Schema Draft 2020-12`)  
**Specification:** [../PROBLEM_DECOMPOSITION_SPEC_V0_1.md](../PROBLEM_DECOMPOSITION_SPEC_V0_1.md)

---

## 1. Structural JSON Validation vs. Semantic Engineering Validation

Passing `PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json` is **necessary, not sufficient** for engineering validity:

| Validation Layer | What It Checks | Examples of What It Catches | What It CANNOT Prove |
| :--- | :--- | :--- | :--- |
| **Layer A — Structural JSON Schema (`PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json`)** | Required sections/fields, primitive types, cardinalities, closed enumerations, `additionalProperties: false` (banning numeric confidence floats), `UNKNOWN`/`NOT_APPLICABLE` metadata fields, intra-object `if/then` gate invariants. | Missing `domain_context`; `confidence: 0.92`; `UNRESOLVED_DEPENDENCY` placed in `analytical_relations`; `USES` placed in `domain_intersections`; `RETRIEVAL_BLOCKED` with non-null `projected_query`; `primary_domain: UNKNOWN` claiming `RESOLVED`. | Cross-array ID target typing (`who_actor_refs` pointing to `Object` instead of `Subject`); dimensional unit validity; physical/mathematical law accuracy; unflagged contradictions across natural-language prose. |
| **Layer B — Deterministic Cross-Reference & Policy Checks (Stage R3 Validator)** | Cross-array ID resolution (`who_actor_refs` $\to$ `concept_type == 'Subject'`), `origin_context_ref` / `origin_law_ref` resolution, `SPECULATIVE` exclusion from `hardConstraints`, canonical Atlas tag lookup (`BL-07`). | `err_07_semantic_who_object_and_speculative_constraint.json` (valid JSON structure, invalid cross-reference & epistemic promotion). | Physical truth of equations, adequacy of chosen experimental methodology, or regulatory standard conformance. |
| **Layer C — Domain & Engineering Verification (`DRA`, `UMFP`, `DomainKnowledgeProfile`, Human Review)** | Applicability regimes, dimensional closure, mathematical proofs, empirical calibration, hazard-interlock timing, operator trials. | Invalid linear small-angle assumptions, wrong thermal balance terms, inadequate E-stop latency (`ms`) for pressurized energy release. | N/A — requires domain tools, `DomainKnowledgeProfile` lookup, and physical/empirical validation. |

---

## 2. Valid Fixtures (`valid/`)

| Fixture | Scenario / Gate Demonstrated | `retrieval_projection.decision` |
| :--- | :--- | :--- |
| [valid/scenario_a_theoretical_geometry.json](valid/scenario_a_theoretical_geometry.json) | Role-independent pure math (`WHO = UNKNOWN`, `temporal_and_realtime = NOT_APPLICABLE`, `DERIVED_FROM` `MATHEMATICAL`) | `RETRIEVAL_ALLOWED_WITH_WARNINGS` (`projected_query: null`) |
| [valid/scenario_e_interdisciplinary_vibration.json](valid/scenario_e_interdisciplinary_vibration.json) | Multi-domain (`5` subject domains, `domain_intersections[]`, `UNRESOLVED_DEPENDENCY` in Register) | `PARTIAL_RETRIEVAL_ONLY` (`projected_query: null`) |
| [valid/scenario_f_safety_blocked_autoclave.json](valid/scenario_f_safety_blocked_autoclave.json) | `HAZARD_RATED` autoclave missing E-stop latency & regulatory standard (`SAFETY_CRITICAL` $\to$ `BLOCK_ALL_RETRIEVAL`) | `RETRIEVAL_BLOCKED` (`projected_query: null`) |
| [valid/scenario_resolved_allowed_stand.json](valid/scenario_resolved_allowed_stand.json) | Fully specified stand with normalized `BL-07` tags and complete `StandRequirementQuery` | `RETRIEVAL_ALLOWED` (non-null `StandRequirementQuery`) |

---

## 3. Invalid Fixtures (`invalid/`)

| Fixture | Failure Category Tested | Expected Validation Layer Catch |
| :--- | :--- | :--- |
| [invalid/err_01_missing_required_fields.json](invalid/err_01_missing_required_fields.json) | Missing required fields (`original_request`, `domain_context`) | **Layer A (JSON Schema)** |
| [invalid/err_02_invalid_epistemic_states.json](invalid/err_02_invalid_epistemic_states.json) | Forbidden numeric `confidence` float, invalid `grounding`, `UNKNOWN` without `missing_kind`, `NOT_APPLICABLE` without `na_rationale` | **Layer A (JSON Schema)** |
| [invalid/err_03_contradictory_requirements.json](invalid/err_03_contradictory_requirements.json) | `OPEN` `SAFETY_CRITICAL` `CONTRADICTION` paired with `WARN_ONLY` and `RETRIEVAL_ALLOWED` | **Layer A (JSON Schema)** |
| [invalid/err_04_unresolved_domain_classification.json](invalid/err_04_unresolved_domain_classification.json) | `primary_domain: UNKNOWN` claiming `domain_resolution_status: RESOLVED` and forbidden `compliance_status: VERIFIED` | **Layer A (JSON Schema)** |
| [invalid/err_05_invalid_retrieval_projection.json](invalid/err_05_invalid_retrieval_projection.json) | `RETRIEVAL_BLOCKED` emitting non-null `projected_query` with silent coerced `screensCount: 1` and invalid `StandPurpose` | **Layer A (JSON Schema)** |
| [invalid/err_06_malformed_domain_intersections.json](invalid/err_06_malformed_domain_intersections.json) | Atlas `USES` inside `domain_intersections` and `UNRESOLVED_DEPENDENCY` leaked inside `analytical_relations` | **Layer A (JSON Schema)** |
| [invalid/err_07_semantic_who_object_and_speculative_constraint.json](invalid/err_07_semantic_who_object_and_speculative_constraint.json) | **Boundary Case:** Structurally valid JSON, *but* `who_actor_refs` references an `Object` (`obj-oscilloscope`) and `hardConstraints` promotes a `SPECULATIVE` constraint | **Layer B (Semantic Cross-Ref)** — passes Layer A! |
