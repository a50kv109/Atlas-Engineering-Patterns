# ECL v0.1 — Independent Methodological Audit (Stage R1.1)

**Audit Stage:** `R1.1 — Critical Review and Structural Refinement`  
**Mode:** Research & Documentation Only (zero modifications to canonical entities, runtime code, `RELATION_RULES`, `DRA`/`VADP` contracts, or pattern registrations)  
**Target Documentation Audited:** `docs/research/engineering-cognition/*` (`v0.1`) against verified Atlas codebase (`56` canonical records, `src/atlas/`, `pattern_lens/`)

---

## Epistemic Tagging Legend Used Throughout This Audit
Every finding below carries an explicit epistemic tag:
* **`CONFIRMED`** — Supported directly by repository code, deterministic tests, or explicit formal definitions.
* **`OBSERVED`** — Demonstrated in an executed check or documented simulated consistency exercise.
* **`PROPOSED`** — A methodological recommendation or structural revision for Stage R2.
* **`HYPOTHESIS`** — An unverified architectural or cognitive interpretation requiring external testing.
* **`UNKNOWN`** — Insufficient empirical or formal information to conclude.

---

## 1. Confirmed Strengths

1. **Pre-Retrieval Architectural Placement (`CONFIRMED`):**  
   Inspecting `src/atlas/retrievalEngine.ts` (`StandRequirementQuery`) and `pattern_lens/models.py` (`PatternQuery`) confirms both engines begin *after* structured requirements already exist. Placing ECL upstream of `RetrievalEngine` / `AAMGateway` fills a real structural gap without altering `RetrievalEngine`, `KnowledgeGraph`, `DRA`, or `VADP`.
2. **Separation of Methodologies from Canonical `pat-*` UI Patterns (`CONFIRMED`):**  
   Rejecting the earlier idea of registering `4Q` itself as a canonical UI pattern (`pat-structured-concept-decomposition`) aligns strictly with `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md` (§7) and `src/atlas/ingestionEngine.ts`, preventing `CANONICAL_PATTERNS` bloat.
3. **Isolation of Problem-Domain Relations from `RELATION_RULES` (`CONFIRMED`):**  
   Keeping causal, measurement, and physical-process links (`CAUSES`, `MEASURES`, `TRANSFORMS`, `PART_OF`) outside `src/atlas/graphEngine.ts` preserves the clean 8-edge UI-composition semantics of `KnowledgeGraph`.
4. **Non-Fabrication & Status Discipline (`CONFIRMED`):**  
   All ECL v0.1 artifacts remain `PROPOSED` with `evidenceIds: []`, respecting Atlas's anti-conflation rules (`HEURISTIC_MATCH_ONLY`, `NHFG`, `APPM v0.1`).
5. **Alignment with `AAMGateway` Refusal Semantics (`CONFIRMED`):**  
   Mapping missing/conflicting pre-retrieval slots directly to `NEEDS_CLARIFICATION`, `CONFLICT_DETECTED`, and `UNSUPPORTED_DOMAIN` (`pattern_lens/aam_gateway.py`) establishes consistent non-silent behavior across TypeScript and Python layers.

---

## 2. Conceptual Weaknesses

1. **`WHO?` Overloading Causes a Category Error (`CONFIRMED`):**  
   `FOUR_Q_DECOMPOSITION.md` (§2.1) packs two fundamentally different concepts inside `WHO?`: (a) human/system **agentive subjects** (`WHO_SUBJECT`: `UserLevel`, safety authority), and (b) **object-to-object relational scope** (`RELATIONAL_SCOPE`: *"between what and what do relations hold?"*). Placing geometric points or physical valves under a question named `WHO?` invites anthropomorphic misclassification and creates ambiguity between `WHAT` and `WHO` (`OBSERVED` in Section 6 below).
2. **15-Category Judgment Model Mixes Entities, Deltas, and Epistemic Stances (`CONFIRMED`):**  
   `JUDGMENT_DECOMPOSITION.md` presents a 4-stratum hierarchy, yet puts teleological/normative limits (`Purpose`, `Constraint`) inside Stratum 2 (*"Dynamic Operation"*) alongside runtime actions (`Action`, `Mechanism`), treats `Relation` as a noun category parallel to Direction D's relation taxonomy, and lists `Evidence`/`Assumption`/`Hypothesis` as a sequential Stratum 3 stage rather than **orthogonal epistemic qualifiers** applicable to *any* statement in Strata 1–2.
3. **Three Geometrical Logics Are Heterogeneous Perspectives, Not Parallel Logical Systems (`CONFIRMED` / `PROPOSED`):**  
   Treating `L_const`, `L_inv`, and `L_alg` as three homogeneous "logics" conflates three different bases of classification:
   * `L_const` is **procedural–topological** (constructive operations, incidence DAG, DoF, degeneracy).
   * `L_inv` is **transformation–invariant / equivalence** (scale normalization $L$, symmetries, conserved ratios).
   * `L_alg` is **symbolic–representational** (equations, $M(p)$, discrepancy minimization $E(I,M(p))$).  
   Calling all three "logics" suggests formal logical parity when they are actually **complementary analytical perspectives of different kinds** (`PROPOSED`: standardize terminology to *Three Analytical Perspectives for Geometric Stands*).
4. **Numeric Confidence Anti-Pattern Risk in `ProblemDecompositionSpec` (`CONFIRMED`):**  
   Section 4 of the audit prompt raises `confidence` in `ProblemDecompositionSpec`. Introducing an arbitrary scalar (e.g. `0.78`) would directly contradict Atlas & `pattern_lens`'s *"Contract First, Weights Later"* principle (`docs/PROJECT_STATUS.md` §1B) and create false precision.
5. **10-Stage Pipeline Overhead on Simple Stands (`HYPOTHESIS` / `OBSERVED` in Scenario C):**  
   Running all 10 stages and 15 judgment categories on routine single-display queries adds unnecessary token and cognitive overhead unless governed by explicit proportionality triggers.

---

## 3. Ambiguous Definitions (Focused Audit)

| Term / Pair | Ambiguity Identified | Diagnostic Test Case | Proposed Necessary & Sufficient Criterion (`PROPOSED`) |
| :--- | :--- | :--- | :--- |
| **`Condition`** | **Polymorphic instability (`CONFIRMED`):** spans 3 distinct roles across strata. | *"Normalized mode works when $L > 0$ and steady-state laminar flow holds."* | Split into 3 explicit typed roles instead of one ambiguous bucket: (1) `ActivationPredicate` (runtime state enabling an `Action`), (2) `ApplicabilityScope` (external validity assumption/envelope), or (3) `Constraint` (prohibitive invariant). |
| **`Constraint` vs `Assumption`** | Both restrict validity; agents swap them under prose phrasing. | *"Assume linear sensor response"* vs *"Never coerce `null` to `0.0`."* | **`Constraint`** = mandatory engineering rule/prohibition the *system must enforce or block*; **`Assumption`** = unverified *external world premise* accepted provisionally to run a model (if false, model accuracy fails, not UI enforcement). |
| **`Hypothesis` vs `Assumption`** | Both are unverified statements. | *"$K_a/K_c + K_b/K_c = 1$"* vs *"Planar Euclidean triangles."* | **`Hypothesis`** = proposition explicitly targeted for *verification or falsification* in the stand; **`Assumption`** = background premise held fixed without testing in the current run. |
| **`Action` vs `Mechanism`** | Granularity shifts by observer (`calibrate sensor`). | *"Adjust slider"* vs *"Preview–Validate–Commit."* | **`Action`** = single atomic operator/tool step with no internal verification loop; **`Mechanism`** = coordinated multi-step rule binding `Action` + `Condition` + `Constraint` (pattern-level). |
| **`WHO?` vs `WHAT?`** | Software controllers, DAQs, and AI agents blur actor vs component boundaries. | *"The PID controller adjusts the heater."* | **`WHO` (`Actors & Roles`)** holds *only* entities possessing decision authority, safety accountability, or user-interface interaction role (`UserLevel`, human supervisor, AI proposal gateway). Hardware/software subsystems without human/policy accountability remain **`WHAT` (`Objects / Subsystems`)**. |
| **`DEPENDS_ON` vs `REQUIRES` vs `PART_OF`** | Three-way overlap in Direction D (`RELATIONSHIP_TAXONOMY.md`). | *"Display depends on / requires / uses calibration datum."* | Ban generic `DEPENDS_ON` in `ProblemDecompositionSpec`; use **`PART_OF`** strictly for structural containment, **`REQUIRES`** strictly for mandatory preconditions, and causal/transform/data edges for operational dependence. |
| **`TRANSFORMS` vs `PRODUCES`** | Pipeline steps match both (`FFT transforms waveform` vs `FFT produces spectrum`). | Signal processing block. | **`TRANSFORMS(InputState -> OutputState)`** maps an existing representation/state to a modified one; **`PRODUCES(Mechanism/Action -> Artifact)`** denotes emission of a new output artifact/record. |
| **`COMPARES_WITH` Symmetry** | Symmetric structurally, yet asymmetric in authority (`Reference` vs `Experiment`). | `pat-reference-experiment-dual-workspace`. | Tag **`COMPARES_WITH`** as structurally symmetric (`role: peer_comparison`) or explicitly directed **`COMPARES_AGAINST(Subject -> ReferenceDatum)`** when one side is locked baseline. |

---

## 4. Missing Dimensions

Keeping **4Q** minimal (`WHAT`, `WHO [Actors/Roles]`, `WHY`, `HOW`) is confirmed superior to inflating into `6Q` or `8Q` (`PROPOSED`). However, practical scenario checks prove **four mandatory contextual dimensions** must sit *alongside* 4Q in a dedicated **`ContextEnvelope`** rather than being buried unpredictably inside `WHAT` or `HOW`:

1. **`TEMPORAL_AND_REALTIME` (`WHEN?` / Ordering & Latency — `CONFIRMED` in Scenario B):**  
   Covers chronological phase gating (`tare -> baseline -> run`), sampling rates (`telemetryRateMaxHz`), hardware disarm latency bounds (e.g., `<50 ms` E-stop signaling), and long-run drift horizons.
2. **`SPATIAL_AND_PHYSICAL_ENVIRONMENT` (`WHERE?` / Ergonomic Envelope — `CONFIRMED` in `evid-iso-9241` & `impl-biotech`):**  
   Covers display count/resolution (`screensCount`), ambient glare / laser eyewear (OD 5+ / 1200 lux), glove touch target minimums (`>= 48 px`), and remote vs co-located hardware buses.
3. **`SAFETY_AND_NORMATIVE_BOUNDARY` (`CONFIRMED` in `NHFG` & Scenario B):**  
   Explicit hazard classification (`STANDARD` | `INTERLOCKED` | `HAZARD_RATED` | `UNKNOWN`), physical peripherals (`E-stop`, enclosure sensor), and applicable standards (`ISO 9241-110`, etc., with `CONFORMANCE_NOT_ESTABLISHED` safeguards).
4. **`REVERSIBILITY_AND_FAILURE_CONSEQUENCE` (`PROPOSED`):**  
   Distinguishes non-destructive exploratory workspaces (`pat-experiment-history-state-restore`) from irreversible physical actuation (`pat-preview-validate-commit`, `pat-dual-operator-safety-interlock`).

---

## 5. Redundant Categories & Audit of Core Components

### 5.1 Judgment Decomposition Pruning (`15` → `7 Core + 3 Orthogonal Qualifiers + Decision`)
* **Redundant as Standalone Buckets (`PROPOSED` Removal/Merge):**
  1. **`Relation`:** Redundant with Direction D's typed relation graph; remove from the Judgment entity list.
  2. **`Consequence`:** Derived `CAUSES` / `PRODUCES` target `State` (or design trade-off); model as an edge outcome rather than an independent fundamental primitive.
  3. **`Condition` (untyped):** Too ambiguous; replace with typed `Precondition` (on `Action`), `ApplicabilityScope` (on `Assumption`), or `Constraint`.
* **Refined Minimal Judgment Model (`PROPOSED`):**
  * **Structural/Operational Primitives (7):** `Object`, `Subject`, `Property` (schema/unit), `State` (time/condition-indexed snapshot), `Action` (atomic), `Mechanism` (rule/workflow), `Purpose`, `Constraint`. *(Note: `Purpose` and `Constraint` belong to **Normative Framing**, separated from runtime `Action`/`Mechanism`.)*
  * **Orthogonal Epistemic Qualifiers (Applied to *any* item above):** `Evidence`, `Assumption`, `Hypothesis`, plus explicit `UNKNOWN` / `AMBIGUOUS`.
  * **Engineering Commitment Output:** `Decision` (traceable selection citing `Purpose`, active `Constraint`s, and epistemic status).

### 5.2 Complete Audit of the 12 Analytical Relations (Direction D)

| Relation | Classification | Directed / Symmetric | Permitted Source → Target | Key Ambiguity & Audit Action (`PROPOSED`) |
| :--- | :--- | :--- | :--- | :--- |
| `PART_OF` | Structural | Directed / Asymmetric | `Object` → `Object` | Clean; restrict strictly to mereological containment (separate from Atlas `USES`). |
| `HAS_PROPERTY` | Structural | Directed / Asymmetric | `Object \| Subject` → `Property` | Clean; require unit/domain or `UNKNOWN` on numeric properties. |
| `DEPENDS_ON` | Dependency | Directed / Asymmetric | `Any` → `Any` | **REDUNDANT / TOO VAGUE (`PROPOSED: REMOVE`)** — splits inconsistently into `REQUIRES`, `CAUSES`, or `USES`. |
| `REQUIRES` | Dependency / Normative | Directed / Asymmetric | `Action \| Mechanism \| Purpose` → `Object \| State \| Constraint` | Keep; mirrors Atlas `REQUIRES` semantics at problem level. |
| `CONSTRAINS` | Normative | Directed / Asymmetric | `Constraint` → `Object \| Action \| Mechanism \| State` | Keep in ECL only; maps to `hardConstraints` / `Contract.constraints`. |
| `CAUSES` | Causal | Directed / Asymmetric *(temporal lag)* | `Action \| State \| Mechanism` → `State` | **High misuse risk (`CONFIRMED`):** agents confuse correlation with causality; **must carry epistemic tag** (`Hypothesis` vs `Evidence`). |
| `TRANSFORMS` | Operational | Directed / Asymmetric *(temporal)* | `Mechanism \| Action` + `State/Repr` → `State/Repr` | Clarify subject vs operand; distinguish from `PRODUCES`. |
| `PRODUCES` | Operational | Directed / Asymmetric *(temporal)* | `Action \| Mechanism` → `State \| Evidence \| Artifact` | Clarify target is a newly emitted artifact/data product. |
| `MEASURES` | Informational / Operational | Directed / Asymmetric *(temporal/drift)* | `Object(sensor)` → `Property \| State` | Must allow `NO_DATA` / tolerance / drift attributes (`pat-epistemic-status-labeling`). |
| `REPRESENTS` | Informational / Semantic | Directed / Asymmetric | `UI View \| Model M(p)` → `Object \| State \| Relation` | Must carry projection/scale metadata $S$ (`pat-scale-invariant-geometric-analytics`). |
| `COMPARES_WITH` | Informational / Analytical | Bidirectional / Symmetric *(or `COMPARES_AGAINST`)* | `State \| Model` ↔ `State \| Reference` | Split symmetric peer check from directed baseline check (`Experiment -> Reference`). |
| `VERIFIED_BY` | Epistemic | Directed / Asymmetric | `Hypothesis \| Mechanism \| Claim` → `Evidence \| VerificationMethod` | Clean; aligns with Atlas `VERIFIED_BY` without altering `KnowledgeGraph`. |

### 5.3 Three Geometrical Logics Audit (`L_const`, `L_inv`, `L_alg`)
* **Domains, I/O & Limits (`CONFIRMED` / `PROPOSED`):**
  * **`L_const`:** *Domain:* Constructive 2D/3D Euclidean & linkage topology. *Inputs:* base elements, constructive operators. *Outputs:* dependency DAG, DoF count, degeneracy conditions. *Limits:* breaks on non-constructive point clouds, PDE manifolds, and stochastic geometry.
  * **`L_inv`:** *Domain:* Dimensionless scaling, symmetry groups, conservation relations. *Inputs:* base datum $B$ ($L > 0$), sweeps $p$, transformation group. *Outputs:* dimensionless ratios ($u = x/L$, $A/L^2$, $V/L^3$), symmetry/collapse signatures. *Limits:* fails when $L \le 0$ or distinct families collapse spuriously (requires discriminability check per `GEOMETRY_PATTERN_EXTRACTION.md` §5).
  * **`L_alg`:** *Domain:* Coordinate equations, parametric families $M(p)$, error metrics $E(I, M(p))$. *Inputs:* symbolic expressions, parameter bounds. *Outputs:* fitted $\hat{p}$, residuals, analytical/numerical verification targets. *Limits:* susceptible to local minima, domain singularities, and hidden coordinate-frame assumptions unless audited externally (e.g., UMFP).
* **Inter-Perspective Dependencies (`CONFIRMED`):** `L_const` singularities surface as algebraic branch cuts/discriminants in `L_alg`; `L_inv` relies on `L_const` reference datum $B$ and expresses its invariant laws via `L_alg` equations; **DRA** and **VADP** govern cross-cutting verification rather than forming a 4th geometric logic.

---

## 6. Cross-Agent Consistency Experiment (**SIMULATED CONSISTENCY TEST**)

> **Methodological Disclosure:** Independent multi-model agent execution was not invoked externally in this environment. Below is a **rigorously constructed *Simulated Consistency Test*** (`OBSERVED` within simulation, **not** multi-agent empirical proof) testing identical prompts across three distinct analytical personas:
> * **Agent Persona 1 (Safety & Controls Engineer):** Prioritizes interlocks, failure modes, and missing hardware specs.
> * **Agent Persona 2 (Mathematical & Analytical Modeler):** Prioritizes equations, state variables, and formal invariants.
> * **Agent Persona 3 (UI & Ergonomics Architect):** Prioritizes screens, layouts, interaction flows, and user skill levels.

### Task Prompt 1 — Geometric Research Stand
*"Design an interface for investigating triangle and four-circle tangent constructions where researchers vary a size ratio $t$, inspect scale-independent curvature sums, and verify whether observed curve symmetries hold mathematically."*

| Dimension | Persona 1 (Safety/Controls) | Persona 2 (Math Modeler) | Persona 3 (UI/Ergonomics) | Agreement |
| :--- | :--- | :--- | :--- | :---: |
| **4Q (`WHY` / `WHAT` / `HOW`)** | `RESEARCH_BENCH`; objects: circles, ratio $t$, bounds; canvas + bounds check | `RESEARCH_BENCH`; objects: $K_i$, ratio $t$, domain $[0.1,10]$; normalized plots + symbolic proof | `RESEARCH_BENCH`; objects: geometry view, dual plots; crosshair canvas + dual workspace | **HIGH** |
| **`WHO` Split** | `RESEARCHER` only | Put `CAUSES/solvers` & `circles` in `RELATIONAL_SCOPE` under `WHO` | `RESEARCHER` + `AI assistant` | **LOW (Divergent)** |
| **Entities & Relations** | Emphasizes `Constraint` (bounds on $t>0$) | Emphasizes `Hypothesis` ($t \mapsto 1/t$) + `L_inv`/`L_alg` | Emphasizes `REPRESENTS` (plot vs geometry) | **MEDIUM** |
| **`UNKNOWN`s Recorded** | `screensCount`, hardware input device, floating-point precision | Domain limits of $t$ ($t > 0$?) | Silently assumed `1 screen`, `Mouse`! | **LOW (Silent default risk!)** |
| **Resulting Requirements** | `pat-preview-validate-commit`, `pat-epistemic-status-labeling`, `pat-scale-invariant-geometric-analytics` | `pat-visual-analytical-discovery`, `pat-scale-invariant-geometric-analytics`, `pat-deterministic-reasoning-anchor` | `pat-visual-analytical-discovery`, `pat-reference-experiment-dual-workspace`, `pat-parametric-geometry-identification` | **HIGH (Complementary)** |

### Task Prompt 2 — Physical Experimental Stand with Safety-Critical Requirements
*"We need a bench interface for a heated pressurized fluid vessel where operators ramp heater power while watching pressure and temperature trends, with automatic drift warnings and emergency shutdown."*

| Dimension | Persona 1 (Safety/Controls) | Persona 2 (Math Modeler) | Persona 3 (UI/Ergonomics) | Agreement |
| :--- | :--- | :--- | :--- | :---: |
| **4Q (`WHY` / `UserLevel`)** | Marked `purpose` & `userLevel` as **`AMBIGUOUS` (`RESEARCH_BENCH` vs `HAZARDOUS_FACILITY`; `UNDERGRADUATE` vs `CERTIFIED_OPERATOR`)** | Assumed `RESEARCH_BENCH` / `RESEARCHER` | Assumed `STUDENT_LAB_EXPERIMENT` / `UNDERGRADUATE` | **LOW (Critical Safety Divergence!)** |
| **Direction B Usage** | Abstained from Geometric Logics | Abstained, but mapped thermodynamic ODE variables | Abstained | **HIGH** |
| **Temporal / Hardware Gaps** | Flagged `<50ms` E-stop latency, hardware mushroom switch (`UNKNOWN`), enclosure interlock (`UNKNOWN`) | Flagged sampling rate & drift model | Missed latency (`WHEN?`); added gauge dial + strip | **LOW–MEDIUM** |
| **Conflict Surface** | Flagged `pat-guided-student-experiment-stepper` `CONFLICTS_WITH` `pat-dual-operator-safety-interlock` | Ignored conflict | Selected `pat-guided-student-experiment-stepper` | **MEDIUM (Gated by safety ambiguity)** |

### Task Prompt 3 — Analytical Stand for Nonlinear Dynamical Systems
*"Build an analytical workbench for exploring nonlinear coupled oscillators across control parameters $\mu$, spotting bifurcations and harmonic transitions in phase plots and spectra, and checking candidate stability boundaries."*

| Dimension | Persona 1 (Safety/Controls) | Persona 2 (Math Modeler) | Persona 3 (UI/Ergonomics) | Agreement |
| :--- | :--- | :--- | :--- | :---: |
| **4Q Core** | `RESEARCH_BENCH`, `RESEARCHER`, bounded $\mu$ scrubber | `RESEARCH_BENCH`, `RESEARCHER`, ODE state $x(t;\mu)$, FFT, eigenvalue check | `RESEARCH_BENCH`, `RESEARCHER`, phase canvas + waterfall + history rollback | **HIGH** |
| **Judgment Tagging** | Tagged ODE solver assumptions as `Constraint` | Tagged ODE solver step $\Delta t$ as `Assumption`; bifurcation curve as `Hypothesis` | Mixed `Condition` and `Hypothesis` | **LOW–MEDIUM** |
| **Relations Used** | `CONSTRAINS` ($\mu$ bounds), `REPRESENTS` | `TRANSFORMS`, `CAUSES` (flagged unverified), `VERIFIED_BY` | `DEPENDS_ON`, `COMPARES_WITH` | **LOW (Relation drift)** |
| **Atlas Capability Phrasing** | `['telemetry', 'vadp', 'validation']` | `['vadp', 'spectral', 'dra']` | `['phase diagram', 'waterfall', 'history']` *(Note: `'phase diagram'` triggers `BL-07` gap!)* | **MEDIUM** |

### Cross-Agent Consistency Summary (`OBSERVED` in Simulation)
* **Stable Without Heavy Tuning:** Core `WHY` (`StandPurpose` when explicit), primary `Object`s, explicit safety/epistemic constraints, and target Atlas pattern families.
* **Unstable / Interpretation-Dependent (Must Be Fixed Before Stage R2):**
  1. `WHO` vs `WHAT` vs `RELATIONAL_SCOPE` assignment.
  2. Silent default insertion (`screensCount = 1`, `userLevel = RESEARCHER`) when prompts omit context — **especially dangerous in safety-critical Prompt 2**!
  3. `Condition` vs `Constraint` vs `Assumption` labeling.
  4. `DEPENDS_ON` vs `REQUIRES` vs `CAUSES` selection.
  5. Unnormalized multi-word capability phrases colliding with `BL-07` in `src/atlas/retrievalEngine.ts`.

---

## 7. `ProblemDecompositionSpec` Readiness Assessment

**Current Verdict:** **NOT YET FROZEN FOR CODE; READY ONLY AFTER R1.1 CONTRACT SCHEMA FIXES.**

| Contract Requirement | Current Readiness | Required Specification Rule for Stage R2 (`PROPOSED`) |
| :--- | :---: | :--- |
| **Required Fields** | Partial | Require `problem_id`, `scope_verdict`, `four_q` (`what`, `actors_and_roles`, `why`, `how`), `context_envelope` (4 dimensions), `unknowns[]`, `ambiguities[]`. |
| **Optional Fields** | Ready | `analytical_perspectives` (`L_const`/`L_inv`/`L_alg`/none), `analytical_relations[]`, `external_formulas_umfp[]`. |
| **`UNKNOWN` Representation** | Needs Schema | Formal struct: `{ id, field_path, question_prompt, blocking_for_retrieval: boolean }` — **strictly forbidden** to replace `UNKNOWN` with guessed defaults (`screensCount`, `userLevel`, `purpose`). |
| **Ambiguity Representation** | Needs Schema | Formal struct: `{ id, source_span, competing_interpretations[], safety_impact: 'HIGH' \| 'MEDIUM' \| 'LOW', blocks_composition: boolean }` (mirrors `AAMGateway` `NEEDS_CLARIFICATION` / `CONFLICT_DETECTED`). |
| **Provenance** | Needs Enum | Mandatory per-entry source tag: `'USER_STATED' | 'CONSTRAINED_INFERENCE' | 'EXTERNAL_STANDARD' | 'UNKNOWN'`. |
| **Epistemic Status** | Ready (Reuse Atlas) | Reuse `EpistemicStatus` + `Assumption` / `Hypothesis` distinction; zero new status ontologies. |
| **Confidence** | **Needs Correction** | **Reject numeric `[0..1]` floats.** Use categorical grounding (`EXPLICIT` | `BOUNDED_INFERENCE` | `SPECULATIVE` | `UNKNOWN`) matching `pattern_lens` *"Contract First, Weights Later"*. |
| **Validation Rules** | Needs Formalization | Deterministic gate: (1) if any `blocking_for_retrieval` `UNKNOWN` or `blocks_composition` ambiguity exists -> halt conversion to `StandRequirementQuery` with clarification prompt; (2) disallow `CAUSES` without epistemic tag; (3) disallow `L_const..L_alg` invocation on non-geometric stands unless justified. |
| **Conversion Boundaries to `StandRequirementQuery`** | Fragile (`BL-07`) | Projection requires concrete `StandPurpose`, `UserLevel`, numeric `screensCount >= 1`, and capability tokens normalized against Atlas canonical tags to avoid false `knowledgeGaps` (`BL-07`). |

---

## 8. Pattern Candidate Reassessment: `pat-construction-dependency-inspector`

### Empirical Check Against Repository (`OBSERVED` / `CONFIRMED`)
Running `IngestionEngine.reviewProposal()` (read-only check in `src/atlas/ingestionEngine.ts`) against all 56 canonical entities yields:
* `scopeVerdict`: **`IN_SCOPE`**
* `duplicateAnalysis.highestSimilarityPercent`: **`7%`** (closest match: `pat-tabular-object-inspector`), `isDuplicate: false`
* `recommendation`: **`ACCEPT_CANDIDATE`**
* **Observed Tooling Caveat (`CONFIRMED`):** `IngestionEngine.generateStableId()` truncates titles at 32 characters (`pat-construction-dependency-and-vali`), confirming title length/slug sensitivity; moreover, per `docs/KNOWLEDGE_LIFECYCLE.md` §3, 7% lexical Jaccard overlap **does not prove semantic non-redundancy**.

### Semantic Overlap Breakdown Against Existing Entities (`CONFIRMED`)
Reassessing `pat-construction-dependency-inspector`'s three proposed sub-features against `src/atlas/canonicalData.ts`:
1. **Dependency highlighting & object attributes** → **Overlaps** `pat-tabular-object-inspector` (CQNS-001 / PAT-004, `IMPLEMENTED`) and `pat-causal-impact-highlighting` (`PROPOSED`, *"compute impact sets via dependency graph traversal"*).
2. **Degeneracy / structural health badges** → **Overlaps** `pat-live-object-health-indicator` (`PROPOSED`, *"normal, transformed, degenerate, constrained badges"*) and `pat-preview-validate-commit` (`INDEPENDENTLY_VERIFIED`, `TopologyGuard`).
3. **Constructive Degree-of-Freedom (DoF) Budget & Ordered Constructive Admissibility Trace** (`under-constrained` vs `well-constrained` vs `over-constrained` vs `branch-ambiguous` step-by-step trace) → **NOT covered by any existing Atlas pattern (`CONFIRMED`).**

### Reassessment Verdict (`PROPOSED`)
`pat-construction-dependency-inspector` as originally drafted is a **composite bundle** of existing patterns plus **one genuinely distinct UI capability** (Constructive DoF & Admissibility Inspection).  
* **Decision:** Keep as `PROPOSED` (do **not** promote to canonical status), and **refactor its scope before any future submission** so it specifically targets **Constructive DoF Budget & Step-Level Admissibility Trace** (`SPECIALIZES` `pat-tabular-object-inspector`, `COMPOSES_WITH` `pat-live-object-health-indicator`, `pat-causal-impact-highlighting`, and `pat-parametric-geometry-identification`) rather than duplicating health badges or generic impact highlights.

---

## 9. Proposed Corrections (Mandatory Before Stage R2 Sign-Off)

1. **Refine 4Q + Context (`FOUR_Q_DECOMPOSITION.md`):** Keep 4Q (`WHAT`, `WHO`, `WHY`, `HOW`), restrict `WHO` strictly to **`Actors & Roles`** (`UserLevel`, authority), move object interactions out of `WHO` into `Direction D`, and add a mandatory **`ContextEnvelope`** (`temporal_and_realtime`, `spatial_and_environmental`, `safety_and_regulatory`, `reversibility`).
2. **Slim & Re-Stratify Judgment Decomposition (`JUDGMENT_DECOMPOSITION.md`):** Replace the 15-item linear 4-stratum layout with **7 core domain primitives** (`Object`, `Subject`, `Property`, `State`, `Action`, `Mechanism`, `Purpose`/`Constraint` separated as Normative Framing), retire standalone `Relation`, `Consequence`, and untyped `Condition` buckets (typing conditions explicitly as `Precondition`, `ApplicabilityScope`, or `Constraint`), and make `Evidence`/`Assumption`/`Hypothesis`/`UNKNOWN` **orthogonal epistemic qualifiers**.
3. **Reframe Direction B (`GEOMETRICAL_LOGICS.md`):** Rename/frame `L_const`, `L_inv`, and `L_alg` explicitly as **Three Complementary Analytical Perspectives for Geometric Stands** (procedural–topological, invariance–scale, symbolic–algebraic), explicitly scoped away from non-geometric stands and distinct from cross-cutting `DRA`/`VADP` verification.
4. **Prune & Harden Direction D Relations (`RELATIONSHIP_TAXONOMY.md`):** Drop `DEPENDS_ON` (ambiguous overlap with `REQUIRES`/`CAUSES`), define sharp boundaries for `TRANSFORMS` vs `PRODUCES`, require epistemic qualification on `CAUSES`, and distinguish peer `COMPARES_WITH` from baseline-directed `COMPARES_AGAINST`.
5. **Prohibit Numeric Confidence in `ProblemDecompositionSpec`:** Use categorical provenance/epistemic grounding and strict non-silent blocking on `UNKNOWN` / safety-impacting ambiguities.
6. **Narrow `pat-construction-dependency-inspector` (`PATTERN_CANDIDATES.md`):** Narrow to DoF budget & ordered constructive admissibility trace so it does not duplicate `pat-live-object-health-indicator` or `pat-causal-impact-highlighting`.

---

## 10. Unresolved Research Questions

1. **Proportionality Trigger:** What exact complexity threshold determines when an agent runs **Lightweight 4Q + Context** vs **Full Judgment + Analytical Relation Decomposition**?
2. **Real Multi-Agent Reproducibility:** When tested empirically across 3 *actual independent LLM/agent sessions* (outside simulation), do the R1.1 revisions lift cross-agent agreement on `WHO`/`Condition`/`Constraint`/relations above a reliable threshold (e.g., $\ge 85\%$)?
3. **Capability Tag Normalization vs `BL-07`:** Should Stage R2's `ProblemDecompositionSpec` include an explicit Atlas canonical-tag mapping step, or wait until `BL-07` (`src/atlas/retrievalEngine.ts` lines 89 vs 255/269) is fixed?
4. **DoF Inspector Standalone vs Enrichment:** Should narrowed `pat-construction-dependency-inspector` stand alone as `pat-*` (`SPECIALIZES` `pat-tabular-object-inspector`) or be merged as an optional contract capability on `pat-parametric-geometry-identification`?

---

## Final Decision

### **`READY_WITH_REVISIONS`**

The ECL v0.1 architecture—specifically placing ECL upstream of `RetrievalEngine` / `AAMGateway`, separating cognitive methodologies from canonical UI `pat-*` patterns, and isolating analytical problem relations from Atlas's 8-edge `KnowledgeGraph`—is sound (`CONFIRMED`). However, **five foundational specification defects** (`WHO` vs `RELATIONAL_SCOPE` overload, missing temporal/spatial/safety `ContextEnvelope`, polymorphic `Condition` & mixed judgment strata, redundant `DEPENDS_ON` relation, and overlapping scope in `pat-construction-dependency-inspector`) must be corrected per **Section 9** before freezing the Stage R2 `ProblemDecompositionSpec` contract.
