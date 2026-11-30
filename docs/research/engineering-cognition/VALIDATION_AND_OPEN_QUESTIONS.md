# Practical Scenario Validation, Architectural Risks, Roadmap & Open Questions

**Status:** `PROPOSED` / `PRELIMINARY` (Analytical dry-run validation; zero fabricated empirical metrics)  
**Related Documents:** [README.md](README.md), [FOUR_Q_DECOMPOSITION.md](FOUR_Q_DECOMPOSITION.md), [GEOMETRICAL_LOGICS.md](GEOMETRICAL_LOGICS.md), [JUDGMENT_DECOMPOSITION.md](JUDGMENT_DECOMPOSITION.md), [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md), [ENGINEERING_REASONING_PIPELINE.md](ENGINEERING_REASONING_PIPELINE.md), [PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md)

---

## 1. Practical Validation Across Three Engineering Scenarios

Each scenario below applies the full ECL pipeline (**4Q -> Judgment Decomposition -> Entities & Relations -> Analytical Perspectives -> Preliminary Engineering Spec -> Existing Atlas Mapping -> Missing Capabilities -> Epistemic Split -> Utility & Friction Audit**) against the verified 56-entity Atlas registry.

---

### Scenario A — Geometric Research Stand
*Prompt Under Test:* *"Build an interactive stand for university researchers to investigate triangle/four-circle constructions, scale-independent curvature and area ratios, and verify candidate geometric identities."*

1. **4Q + `ContextEnvelope` Decomposition:**
   - **Level I (`WHAT?`):** Planar 2D geometric constructions (triangles, inscribed/tangent circles, reference basis $B$ with scale $L$), derived curvatures/areas, dimensionless ratios, model parameters $p$.
   - **Level I (`WHO?` — Strictly Agentive):** `RESEARCHER` (plus optional AI analytical assistant). *(Geometric incidence and scale links sit in Direction D `analytical_relations`, not `WHO?`.)*
   - **Level II (`WHY?`):** `RESEARCH_BENCH` — discover scale-invariant curvature/area laws and falsify candidate algebraic identities.
   - **Level II (`HOW?`):** Interactive geometric canvas + synchronized parametric multi-curve plots + normalized vs absolute modes + external analytical/numerical proof checks.
   - **`ContextEnvelope`:** `temporal_and_realtime = NOT_APPLICABLE` (static non-real-time geometry); `spatial_and_environmental.screensCount = UNKNOWN` (`blocking_for_retrieval: true` before layout finalization); `reversibility = REVERSIBLE_SANDBOX`.
2. **Judgment & Epistemic Qualification (Selected Samples):**
   - `Object`: Reference triangle/circle $B$, variable circle $C_i$.
   - `Property`: Characteristic length $L$ (unit `px` or `mm`), curvature $K_i$.
   - `Constraint`: Never coerce `L <= 0` or missing data to `0.0`; never auto-promote visual match to proven theorem (`L > 0` tracked in `ContextEnvelope.operational_conditions` / `ActivationPredicate`).
   - Epistemic Tuple Examples: Euclidean tangency tolerance (`stance: ASSUMPTION`, `grounding: BOUNDED_INFERENCE`); candidate curvature identity $K_a/K_c + K_b/K_c = 1$ (`stance: HYPOTHESIS`, `verification_status: NOT_ASSESSED`).
3. **Entities & Relations:** `C_i` `PART_OF` `Construction_B`; `Control_p` `TRANSFORMS` `C_i`; `NormalizedRatio` `DERIVED_FROM` `L`; `CurvePlot` `REPRESENTS` `K_i/K_c`; `Experimental_State` `COMPARES_WITH` `Reference_B` (`comparison_role: 'against_locked_baseline'`); `Hypothesis` `VERIFIED_BY` `External_Proof`.
4. **Analytical Perspectives Selected:** All three Geometrical Logics (`L_const` + `L_inv` + `L_alg`) + **VADP** + **DRA** (+ optional external **UMFP** for symbolic expressions).
5. **Preliminary Engineering Spec (`StandRequirementQuery` Projection):**
   - `purpose`: `'RESEARCH_BENCH'`
   - `userLevel`: `'RESEARCHER'`
   - `requiredCapabilities`: `['geometry', 'parametric', 'normalization', 'vadp', 'epistemic-status', 'dual-workspace']`
   - `screensCount`: `1` (minimum; `UNKNOWN` whether dual monitor available)
   - `hardConstraints`: `['Raw values, physical units, basis L, and display scale S stored separately', 'Do not auto-promote visual features to proven theorems']`
6. **Existing Atlas Matches:**
   - Patterns: `pat-parametric-geometry-identification` (`SPECIFIED`), `pat-scale-invariant-geometric-analytics` (`PROPOSED`), `pat-visual-analytical-discovery` (`PROPOSED`), `pat-reference-experiment-dual-workspace` (`IMPLEMENTED`), `pat-decoupled-view-transform` (`IMPLEMENTED`), `pat-preview-validate-commit` (`INDEPENDENTLY_VERIFIED`), `pat-epistemic-status-labeling` (`INDEPENDENTLY_VERIFIED`), `pat-deterministic-reasoning-anchor` (`SPECIFIED`).
   - Primitives: `prim-crosshair-canvas`, `prim-time-series-strip`, `prim-stepper-scrubber`, `prim-split-console-layout`, `prim-state-annunciator-matrix`.
7. **Missing Capabilities & Engine Friction Observed:**
   - **Missing UI Pattern:** Visibility into construction dependency DAG, DoF budget, and root cause of degenerate constructions -> motivates `pat-construction-dependency-inspector` (`PROPOSED`).
   - **Known Retrieval Friction (`BL-07`):** Passing multi-word capability strings like `'symmetry detection'` or `'scale-invariant geometric analytics'` triggers asymmetric tag-matching in `src/atlas/retrievalEngine.ts` (lines 89 vs 255/269), emitting false `knowledgeGaps` alongside matched patterns. ECL keyword normalization must decompose phrases into canonical single/hyphenated tags until `BL-07` is fixed.
8. **Established vs Hypothesis:** Core UI layout/guardrail patterns (`pat-preview-validate-commit`, `pat-epistemic-status-labeling`, `pat-reference-experiment-dual-workspace`) carry `evid-cqns-001-interface-analysis`; geometric patterns & VADP remain `SPECIFIED`/`PROPOSED` (`evidenceIds: []`), so `RetrievalEngine` accurately reports `validationStatus: 'UNVERIFIED'` (`HEURISTIC_MATCH_ONLY`).
9. **Agent Utility Evaluation:** **High.** 4Q + Three Geometrical Logics prevented jumping straight to a generic plotting screen and immediately surfaced `L > 0` normalization constraints, DoF inspection needs, and `BL-07` tag formatting sensitivity.

---

### Scenario B — Physical Experimental Stand
*Prompt Under Test:* *"Design an undergraduate laboratory rig interface for a heated pressure vessel with live temperature/pressure transducers, proportional heater control, calibration drift, and emergency shutoff."*

1. **4Q + `ContextEnvelope` Decomposition:**
   - **Level I (`WHAT?`):** Pressure vessel plant, temperature & pressure transducers (units `deg C`, `kPa`), proportional heater actuator (bounded power `%` or `W`), physical E-stop switch (`UNKNOWN` whether enclosure interlock exists).
   - **Level I (`WHO?` — Strictly Agentive):** `UNDERGRADUATE` student operator (primary), lab instructor (`technician bypass`).
   - **Level II (`WHY?`):** `STUDENT_LAB_EXPERIMENT` — conduct safe, repeatable heating/pressure sweep after completing tare/zeroing calibration without over-pressurization or equipment damage.
   - **Level II (`HOW?`):** Guided multi-phase step protocol + calibrated live telemetry + non-blocking drift alerting + top-pinned E-stop interlock.
   - **`ContextEnvelope`:** `temporal_and_realtime` surfaces `estop_latency = UNKNOWN` (`blocking_for_retrieval: true` until confirmed); `spatial_and_environmental.screensCount = UNKNOWN`; `reversibility = IRREVERSIBLE_PHYSICAL_THERMAL_PRESSURE`.
2. **Judgment & Epistemic Qualification (Selected Samples):**
   - `Object`: Pressure transducer, heater actuator.
   - `Subject`: Undergraduate student, lab technician.
   - `ActivationPredicate` / `operational_conditions`: Heater slider unlocks only after `Tare & Sensor Zeroing` phase passes.
   - `Constraint`: Missing transducer packet (`null`) must render `[NO_DATA]`, never `0.0 kPa`; technician bypass required.
   - Orthogonal Epistemic Examples: Calibration stability (`stance: ASSUMPTION`, `grounding: BOUNDED_INFERENCE`); step-gating transferability (`grounding: BOUNDED_INFERENCE`, `provenance: CANONICAL_ATLAS` via `evid-aero-lab-student-trials-report`, `stance: HYPOTHESIS`, `verification_status: NOT_ASSESSED` on heated vessel).
3. **Entities & Relations:** `Heater` `CAUSES` `Pressure_Rise` (`stance: ASSERTED_FACT`); `Transducer` `MEASURES` `Vessel_Pressure` (temporal sampling + drift); `Vessel_Limit` `CONSTRAINS` `Heater_Power`; `EStop_Switch` `REQUIRES` `Hardware_Interlock`.
4. **Analytical Perspectives Selected:**
   - **Boundary Test Result:** **Three Geometrical Logics (`L_const`, `L_inv`, `L_alg`) are deliberately ABSTAINED (`NOT_APPLICABLE`)** here! Attempting to force geometry logics onto a thermodynamic lab rig produces pure abstraction overhead. Instead, **4Q + Judgment Decomposition + NHFG Safety/Self-Descriptiveness** govern the design.
5. **Preliminary Engineering Spec (`StandRequirementQuery` Projection):**
   - `purpose`: `'STUDENT_LAB_EXPERIMENT'`
   - `userLevel`: `'UNDERGRADUATE'`
   - `requiredCapabilities`: `['telemetry', 'education', 'drift', 'safety', 'epistemic-status', 'validation']`
   - `peripherals`: `['Hardware E-Stop Mushroom Switch']` (`UNKNOWN` if dual-operator enclosure cage present)
   - `hardConstraints`: `['Never coerce null sensor sample to 0.0', 'Must provide technician bypass toggle']`
6. **Existing Atlas Matches:**
   - Patterns: `pat-calibrated-telemetry-console` (`INDEPENDENTLY_VERIFIED`), `pat-guided-student-experiment-stepper` (`MEASURED`), `pat-graceful-hardware-drift-alerting` (`IMPLEMENTED`), `pat-epistemic-status-labeling` (`INDEPENDENTLY_VERIFIED`), `pat-preview-validate-commit` (`INDEPENDENTLY_VERIFIED`).
   - Conflict Guardrail Verified: `pat-guided-student-experiment-stepper` has `CONFLICTS_WITH` `pat-dual-operator-safety-interlock`—correctly resolved in favor of undergraduate lab stepper unless `HAZARDOUS_FACILITY` + `CERTIFIED_OPERATOR` escalation is declared.
   - Primitives: `prim-split-console-layout`, `prim-time-series-strip`, `prim-calibrated-gauge-dial`, `prim-stepper-scrubber`, `prim-emergency-estop-banner`, `prim-state-annunciator-matrix`.
7. **Missing Capabilities & Ambiguities Recorded:**
   - **4Q Blind Spot (`WHEN?` / Real-Time Latency):** 4Q did not natively prompt for maximum E-stop disarm latency (e.g. `<50 ms`) or DAQ polling rate (`telemetryRateMaxHz`); that gap only surfaced during **Judgment Decomposition (`Constraint`) + Relation (`MEASURES` temporal lag)**.
   - **Ambiguity:** Whether pressure vessel operating pressure classifies the rig as `STUDENT_LAB_EXPERIMENT` vs `HAZARDOUS_FACILITY`—must emit `NEEDS_CLARIFICATION` before finalizing interlock architecture!
8. **Established vs Hypothesis:** `pat-calibrated-telemetry-console`, `pat-guided-student-experiment-stepper`, and `pat-epistemic-status-labeling` have empirical evidence (`evid-iso-9241-ergonomics-study-2023`, `evid-aero-lab-student-trials-report`, `evid-cqns-001-interface-analysis`), **however** transfer from aerospace wind tunnels to pressurized thermal vessels remains an unverified contextual `Assumption`.
9. **Agent Utility Evaluation:** **High, with one clear lesson:** ECL caught the missing `HAZARDOUS_FACILITY` vs `STUDENT_LAB_EXPERIMENT` boundary ambiguity and abstained cleanly from Direction B geometry logics, while exposing 4Q's need for explicit timing/latency prompts under `HOW?` (`MEASURES` temporal bounds).

---

### Scenario C — Analytical Research Stand
*Prompt Under Test:* *"Create an analytical workbench where a researcher explores multi-variable nonlinear dynamics across control parameters, tests correlations and regime bifurcations across plots and spectra, and verifies candidate formulas computationally."*

1. **4Q + `ContextEnvelope` Decomposition:**
   - **Level I (`WHAT?`):** Parameterized dynamical/analytical system $x(t; \mu, \omega)$, dependent trajectories, frequency spectra, parameter sweep domain, sample density, floating-point precision metadata.
   - **Level I (`WHO?` — Strictly Agentive):** `RESEARCHER` + AI analytical collaborator (`pat-agent-gateway-ledger`).
   - **Level II (`WHY?`):** `RESEARCH_BENCH` — detect bifurcations, periodicities, and correlations (`V-08`, `V-09`, `V-10`, `V-12`), formulate candidate laws, and confirm or falsify them independently.
   - **Level II (`HOW?`):** Multi-representation views (time-series + phase plane + spectral waterfall) backed by single authoritative solver state, snapshot history rollback, portable JSON/passport state, external symbolic/numeric checks (DRA + optional UMFP).
   - **`ContextEnvelope`:** `temporal_and_realtime = NOT_APPLICABLE` (offline/batch numerical simulation); `reversibility = REVERSIBLE_SANDBOX`; `spatial_and_environmental.screensCount = UNKNOWN`.
2. **Judgment & Epistemic Qualification (Selected Samples):**
   - `State`: Synchronized parameter cursor + solver trajectory + spectral density slice.
   - `Mechanism`: 7-stage VADP discovery loop + snapshot rollback + DRA separation.
   - Orthogonal Epistemic Examples: Numerical ODE step size $\Delta t$ sufficiency (`stance: ASSUMPTION`, `grounding: BOUNDED_INFERENCE`); observed period-doubling law (`stance: HYPOTHESIS`, `verification_status: NOT_ASSESSED`).
   - `Constraint`: Visual resemblance (`OBSERVED_VISUAL_FEATURE`) cannot be promoted to `ANALYTICALLY_VERIFIED`; numerical corroboration (`NUMERICALLY_SUPPORTED`) remains distinct from symbolic proof.
3. **Entities & Relations:** `Control_Param` `TRANSFORMS` `System_State`; `PhasePlot` `REPRESENTS` `Solver_Output`; `Run_A` `COMPARES_WITH` `Run_B` (`comparison_role: 'peer'`); `Hypothesis` `VERIFIED_BY` `Independent_Numeric_Check`.
4. **Analytical Perspectives Selected:** **VADP** (multi-representation + `V-01..V-12`) + **DRA** (`TOOL_VERIFIED_FACT` vs `AGENT_HYPOTHESIS`) + partial `L_inv` / `L_alg` (scaling `V-11` and formula inspection via external **UMFP**).
5. **Preliminary Engineering Spec (`StandRequirementQuery` Projection):**
   - `purpose`: `'RESEARCH_BENCH'`
   - `userLevel`: `'RESEARCHER'`
   - `requiredCapabilities`: `['vadp', 'waterfall', 'history', 'passport', 'epistemic-status', 'dra']`
   - `screensCount`: `1` (optionally `2` if multi-screen drilldown desired — recorded `UNKNOWN`)
6. **Existing Atlas Matches:**
   - Patterns: `pat-visual-analytical-discovery` (`PROPOSED`), `pat-high-rate-signal-inspection` (`TESTED`), `pat-experiment-history-state-restore` (`IMPLEMENTED`), `pat-dual-state-representation` (`IMPLEMENTED`), `pat-tabular-object-inspector` (`IMPLEMENTED`), `pat-epistemic-status-labeling` (`INDEPENDENTLY_VERIFIED`), `pat-deterministic-reasoning-anchor` (`SPECIFIED`), `pat-agent-gateway-ledger` (`PROPOSED`).
   - Primitives: `prim-crosshair-canvas`, `prim-time-series-strip`, `prim-stepper-scrubber`, `prim-multichannel-waterfall`, `prim-split-console-layout`, `prim-state-annunciator-matrix`.
7. **Missing Capabilities & Unnecessary Complexity Noted:**
   - **Missing UI Pattern:** Explicit side-by-side display of symbolic formula domain restrictions (e.g. UMFP warnings) vs numerical sweep residuals -> motivates Candidate `pat-symbolic-numeric-cross-audit-view` (though it may fit inside VADP Stage 6 UI).
   - **Friction / Risk of Overhead:** Exhaustively tagging all 9 domain concepts and 13 relations on every intermediate visual hypothesis inside a rapid exploratory VADP loop creates unnecessary token overhead; inside active exploration, only the **orthogonal epistemic tuple** (`stance: ASSUMPTION | HYPOTHESIS`, `verification_status`) and `Constraint` need tracking.
8. **Established vs Hypothesis:** Visualization & history mechanics (`pat-high-rate-signal-inspection`, `pat-experiment-history-state-restore`, `pat-dual-state-representation`) are `IMPLEMENTED`/`TESTED`; VADP & DRA reasoning contracts remain `PROPOSED`/`SPECIFIED` (`evidenceIds: []`).
9. **Agent Utility Evaluation:** **High for framing & anti-hallucination**, **Medium overhead if applied exhaustively mid-loop**. Confirms ECL belongs primarily at *problem framing & post-discovery audit*, while lightweight VADP epistemic tags (`OBSERVED_VISUAL_FEATURE`, `DESIGN_HYPOTHESIS`, `NUMERICALLY_SUPPORTED`, `ANALYTICALLY_VERIFIED`) handle rapid iteration.

---

## 2. Architectural Risks & Mitigations

| Risk | Mechanism of Failure | Mitigation Enforced in ECL v0.2 (Stage R2) |
| :--- | :--- | :--- |
| **1. Pattern Inflation & Duplication** | Registering pure reasoning processes (`4Q`, `Judgment Decomposition`) as `pat-*` records bloats `CANONICAL_PATTERNS` and fails Jaccard/scope checks. | Classify processes as `Methodology`/`Taxonomy`/`Contract` ([PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md)); admit to `pat-*` only UI-backed interface patterns passing `IngestionEngine`. |
| **2. Ontology Pollution (`KnowledgeGraph`)** | Adding causal/physical relations (`CAUSES`, `MEASURES`, `PART_OF`) or domain relations to `RELATION_RULES` turns a UI composition graph into a brittle world-modeling ontology. | Isolate the 12 analytical relations and 4 ECL domain intersection types strictly inside `ProblemDecompositionSpec`. Keep `src/atlas/graphEngine.ts` at 8 relations. |
| **3. Anthropomorphizing Non-Human Objects** | Asking *"Who?"* on triangles or sensors invites meaningless pseudo-actors or mixes object relations into `WHO`. | Keep `WHO?` strictly agentive (`Subject` refs); use **contextual blocking** (`WARN_ONLY` on role-neutral software lookup vs `BLOCKED` on hazardous rigs) without fabricating actors. |
| **4. Epistemic Over-Claiming** | Treating ECL-structured specifications, domain labels, or visual VADP observations as verified engineering proof. | Bind the orthogonal Epistemic Qualification tuple + `DomainKnowledgeProfile` gates to `DRA`, `VADP`, and `NHFG`; keep all ECL artifacts at `PROPOSED` with `evidenceIds: []`. |
| **5. Cognitive & Token Overhead** | Forcing full 10-stage + full judgment/relation graphs on trivial single-widget requests slows agents down. | Adopt **proportional invocation**: combine Stages 3+4 on simple single-domain stands while preserving mandatory `DomainContext`, `ContextEnvelope`, and `Register` checks. |

---

## 3. Staged Implementation Roadmap

| Stage | Scope & Deliverable | Entry Gate | Verification Standard |
| :--- | :--- | :--- | :--- |
| **Stage R1 / R1.1 / R1.2 — Research, Audit & Refinement (`COMPLETE`)** | Complete ECL v0.1 research, R1.1 critical audit, and [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md) (zero code/canonical edits). | Architecture & repo audit complete. | Simulated dry-runs + 6 edge-case stress tests; `READY_FOR_R2` gate passed. |
| **Stage R2 — Domain-Aware Contract Design (`COMPLETE: CONTRACT_READY_WITH_REVISIONS`)** | Publish [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md) and [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) covering `DomainContext`, contextual `WHO` blocking, 12 analytical relations, Register, Retrieval Projection, and 8 Scenarios (A–H). | `READY_FOR_R2` + Domain Context Addendum. | Conceptual audit + 8 scenario walkthroughs; **Stage R2.1 revisions + empirical multi-model trials** required before R3 coding. |
| **Stage R3 — Prototype & Retrieval Calibration** | Fix documented `BL-07` (`retrievalEngine.ts` tag asymmetry); prototype non-breaking `ProblemDecompositionSpec -> StandRequirementQuery` validator & projection helper in TypeScript/Python (`pattern_lens` integration check). | Passing R2.1 schema revisions + empirical cross-agent trials + human approval. | Unit tests (`npm test`, `tests_pattern_lens`), zero regression on 56 canonical entities. |
| **Stage R4 — Candidate Pattern Screening & Trials** | Submit narrowed UI candidate (`pat-construction-dependency-inspector`) through `IngestionEngine` duplicate/scope audit, `APPM v0.1` passport drafting, and stand prototyping to verify standalone vs `pat-parametric-geometry-identification` boundary. | Passing R3 deterministic tests. | Empirical trial metrics required before any `TESTED`/`MEASURED` promotion. |

---

## 4. Recommendation: What to Develop First (and Why)

**Develop `ecl-method-4q-decomposition` + `ecl-contract-problem-decomposition-spec` (`Methodology` + `Contract`) FIRST**—before modifying `canonicalData.ts`, adding new `pat-*` cards, or implementing full Judgment/Relation graphs.

**Why this single structure yields the highest value with the lowest architectural risk:**
1. **Fixes the Highest-Leverage Bottleneck:** Every Atlas subsystem (`RetrievalEngine`, `pattern_lens`, `AAMGateway`, `VADP` Stage 1) assumes structured inputs (`StandRequirementQuery`, `PatternQuery`, `ParametricSystemSpec`), yet zero mechanism currently structures raw problem statements or prevents silent assumption guessing (`UNKNOWN` vs `AMBIGUOUS`).
2. **Zero Canonical / Ontology Disruption:** It sits cleanly *upstream* of `RetrievalEngine` and `AAMGateway`, requiring zero schema changes to `PatternEntity` or `RELATION_RULES`.
3. **Domain-Universal Across Atlas:** Unlike Direction B (which applies only to geometric/spatial stands), 4Q + `UNKNOWN` disclosure works equally well on geometric stands (Scenario A), thermal/HV physical stands (Scenario B), and analytical VADP workbenches (Scenario C).

---

## 5. Open Questions for Human Review

1. Should `ProblemDecompositionSpec` (`ecl-contract-problem-decomposition-spec`) be added in a future approved code phase as an optional pre-retrieval TypeScript/Python module (`src/atlas/cognition/`), or maintained purely as agent prompt/workflow guidance in `docs/`?
2. For `pat-construction-dependency-inspector`, do maintainers prefer a **standalone `pat-*` pattern** (`SPECIALIZES` `pat-tabular-object-inspector`) or an **explicit contract/feature enrichment** inside `pat-parametric-geometry-identification` + `pat-live-object-health-indicator`?
3. Should fixing `BL-07` (`src/atlas/retrievalEngine.ts` multi-word capability tag asymmetry) be bundled with Stage R3 prototype work?
4. **[Resolved in Stage R2]** Top-level navigation links to `docs/research/engineering-cognition/` (including [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md) and [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md)) are now indexed in [docs/README.md](../../README.md) under Category 10.
