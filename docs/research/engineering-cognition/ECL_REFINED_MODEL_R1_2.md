# Atlas Engineering Patterns — ECL v0.1.2 Refined Model (Stage R1.2)

**Stage:** `R1.2 — Methodological Corrections Before Contract Specification`  
**Operating Mode:** Research & Documentation Only (zero modifications to canonical entities, runtime code, `KnowledgeGraph`, `RELATION_RULES`, `DRA`/`VADP` contracts, `RetrievalEngine`, or `pattern_lens`)  
**Predecessor:** [CRITICAL_AUDIT_R1_1.md](CRITICAL_AUDIT_R1_1.md) (`READY_WITH_REVISIONS`)  
**Epistemic Labels Used:** `CONFIRMED` | `OBSERVED` | `PROPOSED` | `HYPOTHESIS` | `UNKNOWN`

---

## 1. Refined 4Q Model (`PROPOSED`)

Following R1.1, **4Q** is strictly preserved as a **minimal 4-question core** (`WHAT`, `WHO`, `WHY`, `HOW`)—never expanded into 6Q or 8Q (`CONFIRMED` principle). To eliminate the R1.1 category error (`WHO` overload), `RELATIONAL_SCOPE` (*"between what and what?"*) is **removed from `WHO`** and represented independently in the Analytical Relationship layer (Section 4).

| Question | Conceptual Plane | Strict Refined Scope | Excluded (Moved Elsewhere) |
| :--- | :--- | :--- | :--- |
| **`WHAT?`** | Level I — Structural | Passive objects, apparatus, geometric elements, properties/units, operating states, data artifacts. | Agentive decision roles (`WHO`); causal/structural edges (Section 4). |
| **`WHO?`** | Level I — Structural *(Agentive)* | **Human or system subjects with agency, UI role, or accountability** (`UserLevel`, operators, lab supervisors, safety authorities, AI proposal gateways, external authors). | Non-agentive physical/geometric objects and object-to-object interactions (moved out of `WHO` into `WHAT` + Section 4 relations). |
| **`WHY?`** | Level II — Functional *(Teleological)* | Stand purpose (`StandPurpose`), research/pedagogical objective, expected outcome, acceptance goals. | Runtime mechanisms (`HOW`) and hardware/safety envelopes (`ContextEnvelope`). |
| **`HOW?`** | Level II — Functional *(Operational)* | Mechanisms, workflows, analytical perspectives, operations, and verification procedures. | Environmental/temporal/safety constraints (factored into `ContextEnvelope` unless purely procedural). |

**Rule on Non-Agentive Tasks (`PROPOSED`):** When an engineering request contains no stated human operator or role (e.g., pure mathematical problem framing), `WHO` must **not** be filled with geometric objects; it records `WHO = UNKNOWN` (`blocking_for_retrieval: true` for Atlas stand composition because `UserLevel` is mandatory in `StandRequirementQuery`).

---

## 2. `ContextEnvelope` Specification (`PROPOSED`)

Instead of inflating 4Q to 6Q/8Q, contextual bounds sit in a dedicated 5-dimension **`ContextEnvelope`** alongside 4Q. Every dimension enforces explicit provenance and distinguishes **`UNKNOWN`** (missing/unstated where relevant) from **`NOT_APPLICABLE`** (genuinely irrelevant to the domain).

| Dimension | Meaning | Obligation Status | `UNKNOWN` Representation | `NOT_APPLICABLE` Representation | Provenance Requirement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`temporal_and_realtime`** | Chronological phase gating (`tare -> run`), sampling rates (`Hz`), maximum actuator/E-stop latency (`ms`), drift horizons. | **Conditionally Mandatory** *(Mandatory for physical/DAQ/control/hazardous stands; optional/N/A for static geometry)* | `{ grounding: 'UNKNOWN', missing_kind: 'OMITTED_IN_INPUT' \| 'DECLARED_UNKNOWN', clarification_prompt }` | `{ grounding: 'NOT_APPLICABLE', rationale: 'Static non-real-time geometric exploration' }` | Must tag `USER_STATED` vs `BOUNDED_INFERENCE` vs `UNKNOWN`; latency bounds may never be silently invented. |
| **`spatial_and_environmental`** | Physical display setup (`screensCount`, resolution), ambient glare/eyewear, glove touch targets, co-located vs remote DAQ bus. | **Mandatory** for UI stand composition (`screensCount` required by `RetrievalEngine`) | `{ screensCount: 'UNKNOWN', blocking_for_retrieval: true }` *(never default silently to `1`!)* | `{ grounding: 'NOT_APPLICABLE', rationale }` *(valid only for headless/non-UI analytical framing before stand layout)* | `screensCount` and physical ergonomics must record explicit provenance (`USER_STATED` required before hardware layout commit). |
| **`safety_and_regulatory`** | Hazard tier (`STANDARD` / `INTERLOCKED` / `HAZARD_RATED`), physical peripherals (`E-stop`, enclosure interlocks), standard references (`NHFG` without conformance claims). | **Mandatory** | `{ hazard_tier: 'UNKNOWN', peripherals: 'UNKNOWN', blocking_for_retrieval: true if energetic/pressurized/HV }` | `{ grounding: 'NOT_APPLICABLE', rationale: 'Pure software/geometric bench with no physical actuation' }` | Safety tier must never be downgraded silently; conformance remains `CONFORMANCE_NOT_ESTABLISHED`. |
| **`reversibility`** | Whether actions permit lossless rollback (`pat-experiment-history-state-restore`) vs irreversible physical/energetic state mutation (`pat-preview-validate-commit`). | **Mandatory** | `{ mode: 'UNKNOWN', clarification_prompt: 'Can actuation or parameter commits cause irreversible hardware/model effects?' }` | Rare; only `{ grounding: 'NOT_APPLICABLE' }` for read-only passive display logs. | Must cite whether reversibility is guaranteed by software sandbox or blocked by physical hardware. |
| **`operational_conditions`** | Operating regimes, calibration preconditions (`L > 0`, tare complete), valid envelope limits (`temperature`, `domain bounds`). | **Conditionally Mandatory** *(Mandatory whenever analytical/physical limits exist)* | `{ preconditions: ['UNKNOWN'], clarification_prompt }` | `{ grounding: 'NOT_APPLICABLE', rationale: 'Unbounded conceptual exploration' }` | Separates user-declared operating bounds from agent-inferred model assumptions (`assumption_refs`). |

---

## 3. Revised Judgment Taxonomy (`PROPOSED`)

Addressing R1.1, the original 15-category flat list is **reduced to 9 core domain concepts** partitioned across three distinct layers, while **`Evidence`, `Assumption`, and `Hypothesis` are extracted into an orthogonal Epistemic Qualification Model** (Section 5).

### 3.1 Disposition of All 15 Original Categories

| Original Category | R1.2 Disposition | Resulting Layer / Mechanism |
| :--- | :--- | :--- |
| **`Object`** | **Retained** | Layer 1 — Structural |
| **`Subject`** | **Retained** | Layer 1 — Structural (`WHO` actors/roles) |
| **`Property`** | **Retained** | Layer 1 — Structural (static schema, unit, domain) |
| **`State`** | **Retained** | Layer 1 — Structural Snapshot (time/condition-indexed realization; supports `NO_DATA`) |
| **`Action`** | **Retained** | Layer 2 — Dynamic (single atomic operation without internal verification branching) |
| **`Mechanism`** | **Retained** | Layer 2 — Dynamic (coordinated rule/workflow binding `Action` + bounds; pattern-level) |
| **`Purpose`** | **Retained (Re-layered)** | Layer 3 — Normative & Engineering Commitment (moved out of "Dynamic"!) |
| **`Constraint`** | **Retained (Re-layered)** | Layer 3 — Normative & Engineering Commitment (mandatory invariant/prohibition) |
| **`Decision`** | **Retained** | Layer 3 — Normative & Engineering Commitment (binding choice citing `Purpose`, `Constraint`s, and epistemic status) |
| **`Relation`** | **Removed from Judgment Noun List** | Handled exclusively by **Analytical Relationship Taxonomy** (Section 4) — prevents meta-duplication. |
| **`Consequence`** | **Retired as Standalone Category** | Represented cleanly as target `State` of `CAUSES` / `PRODUCES` edges or `tradeOffs` on `Decision`. |
| **`Condition`** | **Decomposed (No Untyped `Condition`)** | Split into 3 unambiguous bindings: (a) `ActivationPredicate` (`State` guard on `Action`/`Mechanism`), (b) `operational_conditions` / `ApplicabilityScope` (`Assumption`-backed scope), or (c) `Constraint` (hard prohibition). |
| **`Assumption`** | **Moved to Orthogonal Stance** | Epistemic Qualification (`stance: 'ASSUMPTION'`) + `assumption_refs[]` dependency pointer. |
| **`Hypothesis`** | **Moved to Orthogonal Stance** | Epistemic Qualification (`stance: 'HYPOTHESIS'`) awaiting verification/falsification. |
| **`Evidence`** | **Moved to Orthogonal Qualification / Artifact** | `verification_status` + `source_ref` (`VERIFIED_BY` → `evid-*` / `VerificationRecord` / `TOOL_VERIFIED_FACT`). |

### 3.2 Orthogonality Proof: Simultaneous Multi-Axis Assertion Qualification (`CONFIRMED` / `PROPOSED`)
An engineering assertion is **not** forced into a single mutually exclusive bucket (`Evidence` OR `Assumption` OR `Hypothesis`). A single assertion can simultaneously carry **four non-overlapping attributes** without duplicating information:
* *Example Assertion:* `"Guided phase gating reduces student sequence errors on this heated pressure vessel."`
  * **`grounding`:** `BOUNDED_INFERENCE` *(strength of basis in current context)*
  * **`provenance`:** `{ origin: 'CANONICAL_ATLAS', source_ref: 'evid-aero-lab-student-trials-report' }` *(where the claim came from)*
  * **`stance`:** `HYPOTHESIS` *(role in target rig: unverified transfer hypothesis)*
  * **`assumption_refs`:** `['asm-aerolab-transferability-to-thermal-vessel']` *(explicit `ASSUMPTION` assertions on which validity depends)*
  * **`verification_status`:** `NOT_ASSESSED` *(verification state in the target pressure vessel, distinct from wind-tunnel evidence!)*

Each field answers a **strictly disjoint question** (strength vs origin vs inferential role vs premise dependency vs verification state).

---

## 4. Revised Analytical Relationship Taxonomy (`PROPOSED`)

All analytical relationships remain **strictly outside** Atlas's 8-edge `RELATION_RULES` (`src/atlas/graphEngine.ts`).

### 4.1 Investigation of `DEPENDS_ON` & Non-Causal Dependencies
* **Question:** Can `DEPENDS_ON` be removed assuming `PART_OF`, `REQUIRES`, and `CAUSES` cover everything?
* **Answer (`CONFIRMED`):** **No.** Two critical engineering dependency types are neither structural (`PART_OF`), nor operational/hardware prerequisites (`REQUIRES`), nor physical temporal causes (`CAUSES`):
  1. **Mathematical / Functional Value Determination:** e.g., *"Area $A$ depends on radius $r$"* or *"Normalized metric $u$ depends on reference length $L$."* Calling this `CAUSES` confuses mathematical definition with temporal physics; calling it `PART_OF` or `REQUIRES` is false. Solution: **`DERIVED_FROM`**.
  2. **Genuine Unresolved Coupling:** e.g., *"Sensor reading drift appears coupled to enclosure heating, but whether via thermal transducer offset or physical pressure shift is unknown."* Forcing an agent to choose `CAUSES` or `REQUIRES` fabricates certainty. Solution: **`UNRESOLVED_DEPENDENCY`** (retires generic lazy `DEPENDS_ON` while preserving explicit epistemic honesty!).

### 4.2 Retained Analytical Relations (`13` Exact Relations)

| Relation | Semantic Category | Direction & Symmetry | Permitted Source → Target | Epistemic & Ambiguity Rules |
| :--- | :--- | :--- | :--- | :--- |
| **`PART_OF`** | Structural | Directed / Asymmetric | `Object` → `Object` | Mereological containment only (never UI `USES`). |
| **`HAS_PROPERTY`** | Structural | Directed / Asymmetric | `Object \| Subject` → `Property` | Numeric properties require unit or explicit `UNKNOWN`. |
| **`REQUIRES`** | Normative Prerequisite | Directed / Asymmetric | `Action \| Mechanism \| Purpose` → `Object \| State \| Constraint` | Hard admissibility prerequisite; never used for mere mathematical formulas. |
| **`CONSTRAINS`** | Normative Boundary | Directed / Asymmetric | `Constraint` → `Object \| Action \| Mechanism \| State` | Prohibitive/invariant restriction; never swapped with `Assumption`. |
| **`CAUSES`** | Physical/Behavioral Causal | Directed / Asymmetric *(temporal lag)* | `Action \| State \| Mechanism` → `State` | **Mandatory `stance` + `verification_status`**; correlation alone cannot emit `ASSERTED_FACT` `CAUSES`. |
| **`TRANSFORMS`** | Operational Mapping | Directed / Asymmetric *(temporal)* | `Mechanism \| Action` + `State` → `State` | Input state/representation mutated/mapped into output state. |
| **`PRODUCES`** | Operational Emission | Directed / Asymmetric *(temporal)* | `Action \| Mechanism` → `Object(artifact) \| State` | Denotes emission of a new artifact, log, or reading. |
| **`DERIVED_FROM`** | Mathematical / Value Dependence | Directed / Asymmetric | `Property \| State` → `Property \| State` | Functional/algebraic dependency without temporal causality (e.g. $u = x/L$). |
| **`MEASURES`** | Informational Probe | Directed / Asymmetric *(temporal/sampling)* | `Object(sensor)` → `Property \| State` | Must allow `NO_DATA`, sampling interval, and calibration drift metadata. |
| **`REPRESENTS`** | Informational Projection | Directed / Asymmetric | `UI View \| Model M(p)` → `Object \| State \| Relation` | Must carry active scale/normalization basis $S$ (`F = R(B, p; S)`). |
| **`COMPARES_WITH`** | Analytical Comparison | Bidirectional *(or directed via `role: 'baseline_reference'`)* | `State \| Model` ↔ `State \| Reference` | Optional `comparison_role: 'peer' \| 'against_locked_baseline'` eliminates need for a separate `COMPARES_AGAINST` edge. |
| **`VERIFIED_BY`** | Epistemic | Directed / Asymmetric | `Assertion \| Hypothesis \| Mechanism` → `Evidence \| VerificationMethod` | Maps to Atlas `VERIFIED_BY` conceptually without touching `KnowledgeGraph`. |
| **`UNRESOLVED_DEPENDENCY`** | Epistemic Fallback | Directed *(or Undirected if direction unknown)* | `Any Domain Concept` ↔ `Any Domain Concept` | **Mandatory when dependency is stated/suspected without clear structural/causal/prerequisite/mathematical type.** Forces `grounding: 'UNKNOWN'` or `'SPECULATIVE'`. |

---

## 5. Epistemic Representation Model (`PROPOSED`)

Arbitrary numeric confidence floats (e.g., `0.82`) are **strictly prohibited**. Every assertion or field carries categorical epistemic metadata distinguishing five non-collapsible information states:

| Information Situation | `grounding` | `stance` | `provenance` | `missing_kind` / Conflict Flag | Conversion / Retrieval Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Missing information** *(omitted from prompt)* | `UNKNOWN` | `—` | `UNKNOWN` | `missing_kind: 'OMITTED_IN_INPUT'` | **Never fabricate default.** If field is mandatory (`purpose`, `userLevel`, `screensCount`, hazardous `safety`), halt projection (`blocking_for_retrieval: true`). |
| **2. Explicitly unknown** *(user said "unknown/TBD")* | `UNKNOWN` | `—` | `USER_STATED` | `missing_kind: 'DECLARED_UNKNOWN'` | Preserved as explicit `UNKNOWN` slot with clarification prompt. |
| **3. Does not apply** *(irrelevant to domain)* | `NOT_APPLICABLE` | `—` | `AGENT_INFERRED` or `USER_STATED` | `na_rationale` required | **Does not block retrieval** (e.g., `L_const` N/A on thermal rig). |
| **4. Contradictory information** | `UNKNOWN` *(or competing `EXPLICIT`)* | `CONFLICTING_CLAIM` | Multiple sources cited | Recorded in `conflicts_or_ambiguities[]` | **Always blocks silent composition** (`blocks_composition: true`); mirrors `AAMGateway` `CONFLICT_DETECTED`. |
| **5. Inferred information** | `BOUNDED_INFERENCE` \| `SPECULATIVE` | `ASSUMPTION` \| `HYPOTHESIS` \| `ASSERTED_FACT` | `AGENT_INFERRED` | `assumption_refs[]` if premise-bound | Never promoted to `EXPLICIT` or `VERIFIED`; `SPECULATIVE` cannot silently become a `hardConstraint`. |

*Granularity Invariant:* Epistemic tuples attach at the **assertion or field level**, never as a single coarse label over an entire stand specification.

---

## 6. `ProblemDecompositionSpec` Conceptual Field Inventory (`PROPOSED` — Non-Executable)

| Field Identifier | Definition | Data Type | Obligation | Allowed `grounding` States | Provenance | Validation Rules | Relationship to 4Q / `ContextEnvelope` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `spec_id` | Stable identifier for the decomposition record | `string` | **Required** | `EXPLICIT` | `AGENT_INFERRED` / System | Lowercase slug | Metadata |
| `scope_verdict` | Whether task falls within Atlas stand-interface domain | `'IN_SCOPE' \| 'OUT_OF_SCOPE' \| 'UNKNOWN'` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| UNKNOWN` | `AGENT_INFERRED` | `OUT_OF_SCOPE` halts stand composition | Stage 1 Triage |
| `what_entities` | Decomposed objects, properties/units, and initial states | `QualifiedItem<Object \| Property \| State>[]` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| SPECULATIVE \| UNKNOWN` | Per-item `Provenance` | Numeric properties must declare unit or `UNKNOWN` | 4Q `WHAT?` |
| `who_actors` | Human or policy-accountable subjects & candidate `UserLevel` | `QualifiedItem<Subject>[]` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| UNKNOWN` | Per-item `Provenance` | No non-human objects permitted; `UNKNOWN` `UserLevel` blocks `StandRequirementQuery` | 4Q `WHO?` |
| `why_objectives` | Stand purposes (`StandPurpose`) and measurable success goals | `QualifiedItem<Purpose>[]` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| SPECULATIVE \| UNKNOWN` | Per-item `Provenance` | Must map to `StandPurpose` or stay `UNKNOWN` | 4Q `WHY?` |
| `how_mechanisms` | Candidate operations, workflows, analytical perspectives, verification modes | `QualifiedItem<Action \| Mechanism>[]` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| SPECULATIVE \| UNKNOWN` | Per-item `Provenance` | Analytical perspectives (`L_const`/`L_inv`/`L_alg`) optional (`NOT_APPLICABLE` if non-geometric) | 4Q `HOW?` |
| `context_envelope` | 5 contextual dimensions (`temporal_and_realtime`, `spatial_and_environmental`, `safety_and_regulatory`, `reversibility`, `operational_conditions`) | `ContextEnvelopeRecord` | **Required** | All 5 (`EXPLICIT`..`NOT_APPLICABLE`) | Per-dimension `Provenance` | Mandatory dimensions cannot be omitted; `NOT_APPLICABLE` requires `rationale` | `ContextEnvelope` |
| `constraints` | Hard invariants, limits, and prohibitions | `QualifiedItem<Constraint>[]` | **Conditional** *(Required if any limit/safety rule exists)* | `EXPLICIT \| BOUNDED_INFERENCE \| UNKNOWN` | Per-item `Provenance` | `SPECULATIVE` items cannot silently become `hardConstraints` | Normative Commitment |
| `analytical_relations` | Typed problem-domain links from the 13-relation ECL vocabulary | `AnalyticalRelationRecord[]` | **Optional** | `EXPLICIT \| BOUNDED_INFERENCE \| SPECULATIVE \| UNKNOWN` | Per-edge `Provenance` | `CAUSES` requires `stance` + `verification_status`; unknown coupling must use `UNRESOLVED_DEPENDENCY` | Section 4 |
| `assumptions` | Explicit background premises held provisionally | `QualifiedItem<Assertion>[]` | **Required** *(may be `[]` if none)* | `BOUNDED_INFERENCE \| SPECULATIVE \| UNKNOWN` | Per-item `Provenance` | Referenced by ID from dependent assertions (`assumption_refs`) | Epistemic Stance |
| `hypotheses` | Testable propositions awaiting verification/falsification | `QualifiedItem<Assertion>[]` | **Required** *(may be `[]` if none)* | `BOUNDED_INFERENCE \| SPECULATIVE` | Per-item `Provenance` | `verification_status` cannot default to verified | Epistemic Stance |
| `unknowns` | Explicit registry of missing or declared-unknown fields | `UnknownGapRecord[]` | **Required** | `UNKNOWN` | `USER_STATED \| UNKNOWN` | Any entry with `blocking_for_retrieval: true` blocks projection to `StandRequirementQuery` | Non-Silent Ledger |
| `conflicts_or_ambiguities` | Competing interpretations or contradictory constraints | `ConflictAmbiguityRecord[]` | **Required** | `UNKNOWN` (`CONFLICTING_CLAIM`) | Multi-source refs | Any entry with `blocks_composition: true` forces clarification halt | Non-Silent Ledger |
| `stand_query_projection` | Derived `StandRequirementQuery` draft + normalized capability tags | `StandRequirementQuery \| null` | **Conditional** *(Must be `null` if blocked!)* | Derived | `AGENT_INFERRED` | `null` whenever blocking `unknowns` or `conflicts` exist; zero silent defaults | Atlas Bridge |

---

## 7. `Construction Dependency Inspector` Reassessment (`PROPOSED`)

Narrowing `pat-construction-dependency-inspector` strictly to the **three unique constructive capabilities**:
1. **Degrees-of-Freedom (DoF) Budget:** Live tracking of free parameters vs active geometric constraints (`under-constrained`, `well-constrained`, `over-constrained`).
2. **Constructive Admissibility:** Precondition & branch diagnostics (real vs empty intersection, collinear/zero-radius degeneracy cause).
3. **Step-by-Step Construction Dependency Trace:** Ordered constructive lineage showing *which* ancestor step introduces degeneracy or consumes DoF.

### Overlap Reassessment Against Canonical Atlas Patterns (`CONFIRMED` / `PROPOSED`)
* **`pat-tabular-object-inspector` (`IMPLEMENTED`):** Provides generic attribute table + object inspector, **not** DoF budgets or constructive step order.
* **`pat-causal-impact-highlighting` (`PROPOSED`):** Highlights post-edit changed vs unchanged sets; does **not** track DoF counts or constructive admissibility branches.
* **`pat-live-object-health-indicator` (`PROPOSED`):** Shows compact per-object health badges; does **not** explain *why* via parent-child construction steps or DoF accounting.
* **`pat-parametric-geometry-identification` (`SPECIFIED`):** Fits parametric model $M(p)$ to observed geometry $I$; assumes an already-valid model family $M(p)$ rather than diagnosing interactive constructive DoF.

**Decision (`PROPOSED`):** Retain as a **distinct `PROPOSED` UI pattern candidate** (narrowed strictly to *Constructive DoF Budget, Admissibility & Step Trace*, stripping away redundant generic health badges and post-edit impact overlays), declared as `SPECIALIZES` `pat-tabular-object-inspector` and `COMPOSES_WITH` `pat-parametric-geometry-identification`, `pat-live-object-health-indicator`, `pat-preview-validate-commit`. Do **not** register canonically until Stage R4 ingestion & stand prototyping confirm it cannot be absorbed cleanly into `pat-parametric-geometry-identification`.

---

## 8. Updated Validation Scenarios & Edge-Case Stress Tests (**SIMULATED**)

> **Methodological Disclosure:** All runs below are **analytical / simulated dry-runs** (`OBSERVED` within simulation, **not** multi-model empirical execution across separate LLM instances).

### 8.1 Core Scenarios Under R1.2
* **Scenario A (Geometric Research Stand):** Cleanly separates `WHO` (`RESEARCHER` only) from `what_entities` (circles, curvature ratios) and `analytical_relations` (`DERIVED_FROM` for $u = x/L$, `COMPARES_WITH` for $F_1 + F_2$ vs reference). `ContextEnvelope.temporal_and_realtime` = `NOT_APPLICABLE` (non-real-time static geometry); `screensCount` = `UNKNOWN` (`blocking_for_retrieval: true` until confirmed).
* **Scenario B (Physical Experimental Stand — Heated Pressure Vessel):** `ContextEnvelope` immediately surfaces `temporal_and_realtime` (`E-stop latency`, `sampling rate`) and `safety_and_regulatory` (`hazard_tier`), while Direction B geometric perspectives are cleanly marked `NOT_APPLICABLE`. Orthogonal epistemic tuple accurately marks wind-tunnel guidance transfer as `grounding: BOUNDED_INFERENCE`, `stance: HYPOTHESIS`, `verification_status: NOT_ASSESSED`, `assumption_refs: ['asm-transferability']`.
* **Scenario C (Analytical Research Stand — Nonlinear Dynamics):** Tracks ODE step $\Delta t$ as `stance: ASSUMPTION` (`BOUNDED_INFERENCE`), visual bifurcation (`V-12`) as `stance: HYPOTHESIS` (`verification_status: NOT_ASSESSED`), and `REPRESENTS` with disclosed scale/sampling metadata.

### 8.2 Six Mandatory Edge-Case Stress Tests (`OBSERVED` in Simulation)

| Edge Case | Input Trigger | R1.2 Structural Handling | `stand_query_projection` Result |
| :--- | :--- | :--- | :--- |
| **1. Unknown safety response time** | Heated vessel with E-stop requested, no disarm latency or sensor rate stated. | `context_envelope.temporal_and_realtime.estop_latency = UNKNOWN` (`missing_kind: 'OMITTED_IN_INPUT'`, `blocking_for_retrieval: true` because hazard active). | **Blocked (`null`)** — emits explicit latency clarification prompt instead of guessing. |
| **2. Contradictory constraints** | *"Secondary school classroom demo"* + *"50kV capacitor bank requiring certified dual-operator interlock without bypass."* | Recorded in `conflicts_or_ambiguities[]` (`stance: CONFLICTING_CLAIM`, `safety_impact: 'HIGH'`, `blocks_composition: true`). | **Blocked (`null`)** — prevents selecting unsafe or conflicting patterns (`CONFLICTS_WITH`). |
| **3. Missing user role** | *"Build a spectrometer calibration workbench with waterfall plots"* (no operator/learner mentioned). | `who_actors = UNKNOWN` (`missing_kind: 'OMITTED_IN_INPUT'`, `blocking_for_retrieval: true` since `UserLevel` is mandatory). | **Blocked (`null`)** — asks whether `UNDERGRADUATE`, `RESEARCHER`, or `CERTIFIED_OPERATOR`. |
| **4. Ambiguous applicability conditions** | *"Use normalized plots for any experimental run"* (no reference scale $L > 0$ or domain bounds stated). | `context_envelope.operational_conditions` logs `ambiguities[]` (`L > 0` undefined) + explicit `ASSUMPTION` (`asm-valid-reference-basis`). | Allowed *only* with attached `Constraint` (`UNDEFINED_BASIS` guard) and flagged `assumptions[]`. |
| **5. Geometric degeneracy** | Triangle construction with collinear vertices or non-intersecting circles in Scenario A. | `Constraint` (`non-degeneracy`) + `Mechanism` (`pat-preview-validate-commit` + narrowed `pat-construction-dependency-inspector` DoF/admissibility trace). | Maps cleanly without silently dropping geometry or fabricating intersections. |
| **6. Unresolved non-causal dependencies** | *"Baseline temperature reading shifts when pump runs, unclear whether thermal crosstalk or flow cooling."* | Emits **`UNRESOLVED_DEPENDENCY(pump_operation <-> temp_shift)`** with `grounding: UNKNOWN`, `stance: HYPOTHESIS`. | Preserved honestly in `analytical_relations` without forcing a false `CAUSES` edge. |

---

## 9. Remaining Ambiguities (`UNKNOWN` / `OPEN`)

1. **Multi-Word Capability Tag Normalization (`CONFIRMED`):** `RetrievalEngine` (`src/atlas/retrievalEngine.ts` lines 89 vs 255/269, `BL-07`) still fails on multi-word capability phrases; Stage R2 must specify whether `stand_query_projection` normalizes capabilities strictly to existing Atlas tag vocabulary or defers until `BL-07` is fixed.
2. **Empirical Inter-Agent Variance (`UNKNOWN`):** Actual reproducibility across 3 *independent LLM executions* (vs simulated personas) remains untested.
3. **Granularity Cutoff Between `Action` and `Mechanism` (`HYPOTHESIS`):** Even with the *"no internal verification/branching"* rule, borderline multi-step UI gestures may still vary slightly between independent annotators.
4. **`pat-construction-dependency-inspector` Standalone vs Composite (`OPEN`):** Empirical stand prototyping in Stage R4 is still needed to verify whether DoF budget + constructive trace justifies a standalone `pat-*` card or belongs inside `pat-parametric-geometry-identification`.

---

## 10. Readiness Assessment & Final Decision Gate

### Final Decision: **`READY_FOR_R2`**

**Justification (`CONFIRMED` / `PROPOSED`):**
1. All five structural defects identified in `CRITICAL_AUDIT_R1_1.md` are resolved cleanly without bloating 4Q (`WHAT`/`WHO`/`WHY`/`HOW` + 5-dimension `ContextEnvelope`), without mixing agency with object relations, without overloading judgment nouns (`9` domain concepts + orthogonal 5-field epistemic tuple), without forcing dubious dependencies into `CAUSES` (`DERIVED_FROM` + `UNRESOLVED_DEPENDENCY`), and without arbitrary numeric confidence weights.
2. All 6 edge cases—including missing roles, contradictory safety constraints, unknown latency, and unresolved non-causal dependencies—fail safe via explicit `UNKNOWN` / `CONFLICTING_CLAIM` blocking rules instead of silent defaults.
3. **Stage R2 Scope Boundary:** `READY_FOR_R2` authorizes **formal specification of the `ProblemDecompositionSpec` contract** (YAML/JSON schema + validation invariants). Empirical cross-agent consistency trials across real independent model runs remain a mandatory gate **between Stage R2 (Contract Specification) and Stage R3 (TypeScript/Python mapper code)**.
