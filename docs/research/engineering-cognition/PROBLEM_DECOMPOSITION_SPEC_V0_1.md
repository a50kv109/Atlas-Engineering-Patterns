# `ProblemDecompositionSpec v0.1` — Domain-Aware Conceptual Contract (Stage R2)

**Stage:** `R2 — Contract Design, Domain Context Architecture & Semantic Validation`  
**Contract Identifier:** `ecl-contract-problem-decomposition-spec` (`v0.1.0-draft`)  
**Operating Mode:** Research & Contract Design Only (zero TypeScript/Python implementation, zero canonical `pat-*` edits, zero modifications to `StandRequirementQuery`, `KnowledgeGraph`, `RELATION_RULES`, `RetrievalEngine`, `DRA`, `VADP`, or `pattern_lens`)  
**Authoritative Companion:** [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md)  
**Predecessor Baseline:** [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md)  
**Epistemic Labels Used:** `CONFIRMED` | `OBSERVED` | `PROPOSED` | `HYPOTHESIS` | `UNKNOWN`

---

## 1. Contract Purpose & Architectural Boundary (`PROPOSED`)

`ProblemDecompositionSpec v0.1` defines a **portable, minimal, auditable conceptual contract** bridging an unstructured human engineering request and Atlas's deterministic composition engines (`StandRequirementQuery` in `src/atlas/types.ts` and `PatternQuery`/`SemanticQueryDTO` in `pattern_lens/`).

* **Core Design Equation (`PROPOSED`):** *Universal Cognition + Domain Knowledge + Explicit Uncertainty + Deterministic Verification.*
* **Atlas Boundary Preservation (`CONFIRMED`):** `StandRequirementQuery` (`src/atlas/types.ts` lines 159–169) accepts 9 fields (`standName`, `purpose`, `userLevel`, `requiredCapabilities`, `screensCount`, `peripherals`, `hardConstraints`, `accessibilityNeeds`, `optionalPreferences`). `ProblemDecompositionSpec v0.1` **does not alter `StandRequirementQuery`**; instead, its `retrieval_projection` section emits a safely filtered projection (or blocks projection cleanly) while retaining full problem semantics, domain rules, epistemic tuples, and unresolved gaps upstream.
* **Preliminary Planning Scope Note (`PROPOSED`):** Within Atlas's Preliminary Engineering Planning mission ([../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md)), `ProblemDecompositionSpec v0.1` supplies the **upstream decomposition, domain-context, and safe projection contract**; downstream unified `PreliminaryPlan` handoff packaging and explicit task-level `CAN_EXECUTE | NEEDS_INPUT | NEEDS_EXTERNAL_EXPERTISE` slots are documented as **future proposed extensions** and are intentionally outside `v0.1.0` JSON Schema.

---

## 2. Conceptual Sections & Semantic Resolutions (`PROPOSED`)

### 2.1 Request Identity (`request_identity`)
Preserves the verbatim human request without silent rewriting, keeping raw source input distinct from agent-normalized interpretation:
* `request_id` (`string`, `1`, Required): Stable slug/UUID identifying the decomposition record.
* `original_request` (`string`, `1`, Required): Exact unmodified user prompt text (`provenance.origin: 'USER_STATED'`).
* `normalized_summary` (`QualifiedText`, `1`, Required): Agent's structured restatement (`provenance.origin: 'AGENT_INFERRED'`, `grounding: 'BOUNDED_INFERENCE'`), never overwriting `original_request`.
* `request_source` (`'HUMAN_PROMPT' | 'DOCUMENT_EXCERPT' | 'FOLLOW_UP_REVISION' | 'AGENT_HANDOFF'`, `1`, Required).
* `request_version` (`string`, `1`, Required): Contract/spec version (`"0.1.0"`).
* `language` (`string`, `1`, Required): BCP-47 / ISO-639 tag (`"ru"`, `"en"`, etc., matching `SemanticQueryDTO.source_language`).
* `created_at` (`string | null`, `0..1`, Optional): ISO-8601 timestamp if externally supplied; never fabricated.
* `provenance` (`ProvenanceRecord`, `1`, Required): Source reference / session context.

### 2.2 Four-Question Model (`four_q_model`)
Preserves the minimal 4-question structure (`WHAT`, `WHO`, `WHY`, `HOW`) without expanding to 6Q/8Q:
* **`WHAT` (`what_summary` + `what_entity_refs[]`):** Passive objects, apparatus, geometric elements, properties/units, states, and investigated phenomena (`Object`, `Property`, `State` concepts).
* **`WHO` (`who_actor_refs[]` + `who_status`):** Human subjects, policy-accountable system subjects, operator roles, commit authorities, and safety/publication responsibilities (`docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md` `P-06`). **Strictly forbidden** from holding object-to-object relations.
* **`WHY` (`why_objective_refs[]`):** Stand purpose (`StandPurpose` candidate), research/pedagogical objectives, expected outcomes, and research questions (`Purpose` concepts).
* **`HOW` (`how_mechanism_refs[]` + `selected_methods[]`):** Mechanisms, atomic actions, processes, analytical perspectives (`L_const`/`L_inv`/`L_alg`/VADP/DRA), and verification procedures (`Action`, `Mechanism` concepts).

#### Resolution A — `WHO` vs. `Subject` (Zero Duplication)
* **`WHO` (in `four_q_model`)** is the **framing question & role-resolution slot** asking *"Which human or accountable system actors operate, supervise, authorize, or consume this stand?"* and carrying `who_status` (`RESOLVED | PARTIAL | UNKNOWN | NOT_APPLICABLE_TO_QUERY`) plus candidate `UserLevel`.
* **`Subject` (in `domain_concepts`)** is the **formal Layer 1 ontological concept** representing a typed participant entity (`subj-researcher`, `subj-lab-tech`, `subj-ai-gateway`) that participates in `Action`s, holds `Property` attributes (e.g., training clearance), and connects to `Constraint`s.
* **No Redundancy Rule:** `four_q_model.who_actor_refs[]` stores **references (`SubjectId[]`)** pointing to `domain_concepts` (`Subject` records) or records `UNKNOWN` in `uncertainty_and_conflict_register`—never duplicating full `Subject` definitions in two sections.

#### Resolution B — Contextual `WHO = UNKNOWN` Blocking Rules (Superseding R1.2 Blanket Blocking)
Stage R1.2 treated `WHO = UNKNOWN` as unconditionally `blocking_for_retrieval: true`. Per Stage R2 refinement, `WHO = UNKNOWN` **must be evaluated contextually**:

| Operational Condition When `WHO = UNKNOWN` | Contextual Blocking Rule | Retrieval Decision | Rationale & Example |
| :--- | :--- | :--- | :--- |
| **1. Role-independent conceptual/geometric lookup** | Target capabilities do not depend on operator skill tier and carry no physical hazard (`hazard_tier == 'NONE' \| 'STANDARD'` software sandbox). | **`RETRIEVAL_ALLOWED_WITH_WARNINGS`** *(or `RETRIEVAL_ALLOWED` if explicitly declared role-neutral)* | *"Investigate triangle area dependence on side lengths."* Geometry/plot patterns can be retrieved safely while warning that `UserLevel` remains `UNKNOWN` (`StandRequirementQuery.userLevel` cannot be silently fabricated; emit query-projection warning or exploratory pattern-tag lookup). |
| **2. Multi-tier stand with role-sensitive UX/gating** | Core domain capabilities are known, *but* pedagogical stepper vs. expert workbench choices depend on `UserLevel` (`SECONDARY_SCHOOL` vs `RESEARCHER`). | **`PARTIAL_RETRIEVAL_ONLY`** | Retrieve domain-neutral telemetry/visualization patterns (`pat-tabular-object-inspector`), **block** role-gated patterns (`pat-guided-student-experiment-stepper` vs `pat-dual-operator-safety-interlock`). |
| **3. Hazardous / physical actuation / safety authority required** | Physical actuation, energetics (`INTERLOCKED` / `HAZARD_RATED`), or commit authorization requires knowing operator clearance & dual-operator accountability. | **`RETRIEVAL_BLOCKED`** | *"Heated pressurized vessel with heater control and E-stop"* without stating student vs certified operator (`CONFLICTS_WITH` hazard gate). |

### 2.3 `DomainContext` (`domain_context`) — First-Class Component
Fully defined in [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md) and embedded directly as Section 3 of `ProblemDecompositionSpec`:
* Contains `scientific_disciplines[]`, `primary_domain`, `secondary_domains[]`, `subdomains[]`, `application_domain`, `regulatory_context`, `domain_intersections[]`, `domain_knowledge_requirements[]`, `domain_resolution_status`, and `unresolved_domain_questions[]`.
* Links to `DomainKnowledgeProfile` requirements (`concepts`, `relations`, `laws/theorems`, `invariants`, `methods`, `constraints`, `validation/verification`, `measurement/uncertainty`, `safety profile`, `evidence requirements`).

### 2.4 `ContextEnvelope` (`context_envelope`) & Separation from `Constraint`
Captures environmental and operational operating bounds independently of 4Q across 5 dimensions:

| Dimension | Semantic Meaning | Structured Fields | Status | Allowed `grounding` | `UNKNOWN` Handling | `NOT_APPLICABLE` Handling | Validation Rule |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **`temporal_and_realtime`** | Chronological phases, DAQ rates (`Hz`), E-stop latency (`ms`), drift windows | `{ phases[], sampling_rate_hz, estop_latency_ms, drift_horizon }` | **Conditional** *(Required for physical/DAQ/control stands)* | All 5 | `{ grounding: 'UNKNOWN', missing_kind, register_ref }` | `{ grounding: 'NOT_APPLICABLE', na_rationale }` *(e.g., static Euclidean proof)* | Latency/sampling bounds cannot be guessed when safety actuation is present. |
| **`spatial_and_environmental`** | Display setup (`screensCount`), resolution, glare/eyewear, touch/glove constraints, remote bus | `{ screens_count, ambient_conditions, ergonomics, bus_topology }` | **Required** *(for UI stand design)* | All 5 | `screens_count = UNKNOWN` triggers Register entry (`PARTIAL` or `BLOCKED` if multi-screen needed) | `{ grounding: 'NOT_APPLICABLE', na_rationale }` *(headless math framing only)* | Never coerce `screens_count: UNKNOWN` to `1`. |
| **`safety_and_regulatory`** | Operational hazard tier, hardware peripherals, cited standards | `{ hazard_tier, peripherals[], standard_refs[] }` | **Required** | All 5 | `hazard_tier = UNKNOWN` blocks actuation retrieval on physical plants | `hazard_tier: 'NONE'` (`NOT_APPLICABLE` for pure software math) | Domain name alone cannot set `compliance_status` to verified. |
| **`reversibility`** | Software rollback (`pat-experiment-history-state-restore`) vs irreversible physical/state effect | `{ mode: 'REVERSIBLE_SANDBOX' \| 'IRREVERSIBLE_PHYSICAL' \| 'MIXED' \| 'UNKNOWN', notes }` | **Required** | `EXPLICIT \| BOUNDED_INFERENCE \| UNKNOWN \| NOT_APPLICABLE` | Logged in Register; blocks unguarded commit workflows | Read-only passive telemetry inspection only | Irreversible physical actuation mandates interlock/preview checks. |
| **`operational_conditions`** | Ambient temperature, operating regimes, calibration preconditions (`L > 0`, tare done) | `{ ambient_bounds[], preconditions[], valid_regime_notes }` | **Conditional** *(Required whenever bounds exist)* | All 5 | Logged as `Register` gap with domain impact | `{ grounding: 'NOT_APPLICABLE', na_rationale }` *(unbounded pure theory)* | Separates declared operating environment from `ASSUMPTION` premises. |

#### Resolution C — `ContextEnvelope` vs. `Constraint` (No Duplication)
* **`ContextEnvelope`** describes **what the operating environment or hardware situation is** (*descriptive fact/condition*: e.g., `ctx-op-ambient-40c`: *"Stand operates in an ambient environment up to $40^\circ\text{C}$"*).
* **`Constraint`** (in `domain_concepts`) states **the normative engineering invariant or prohibition** (*prescriptive rule*: e.g., `con-thermal-derating`: *"Selected hardware and display enclosures must remain rated for $\ge 40^\circ\text{C}$ ambient operation"*), referencing `origin_context_ref: 'ctx-op-ambient-40c'` (or `origin_law_ref`) **by ID rather than repeating environmental prose**.

### 2.5 Revised Judgment Taxonomy (`domain_concepts`)
Retains the **9 core domain concepts** across 3 layers (no automatic expansion; domain concepts supply *exact technical semantics* via `DomainKnowledgeProfile`, while ECL supplies the *structural slots*):

| Concept | Layer | Semantic Definition & Distinguishing Criterion | I/O Role | Overlap Guardrails & Validation Rules |
| :--- | :--- | :--- | :--- | :--- |
| **`Object`** | L1 Structural | Passive physical, geometric, or data entity (`sensor`, `circle`, `vessel`, `signal buffer`). | Operand of `Action`/`Mechanism`; source/target of `PART_OF`, `HAS_PROPERTY` | Must not be placed in 4Q `WHO`; carries `domain_term_ref` when domain-specific. |
| **`Subject`** | L1 Structural | Formal entity holding agency, commit authority, or UI/safety accountability (`UserLevel`, `supervisor`, `AI gateway`). | Initiator of `Action`; target of `Constraint` | Distinct from 4Q `WHO` (§2.2A): `WHO` points to `Subject` IDs. Non-agentive controllers without policy accountability stay `Object`. |
| **`Property`** | L1 Structural | Static attribute schema/descriptor of an `Object`/`Subject` (domain, dimensions, unit). | Target of `HAS_PROPERTY`, `DERIVED_FROM`, `MEASURES` | Numeric physical/geometric properties **must** declare `unit` or explicit `UNKNOWN`. |
| **`State`** | L1 Structural Snapshot | Time- or step-indexed instantiation of `Property` values and validity flags. | Input/output of `TRANSFORMS`, `CAUSES`, `PRODUCES`, `COMPARES_WITH` | Must support `NO_DATA` / `UNKNOWN` rather than silent `0.0`. |
| **`Action`** | L2 Dynamic | Single atomic executable operation with no internal verification/branching loop. | Triggered by `Subject`; guarded by `ActivationPredicate` | Must not hide multi-step safety validation inside one `Action`. |
| **`Mechanism`** | L2 Dynamic | Coordinated rule/workflow binding `Action`s, `ActivationPredicate`s, and `Constraint`s. | Maps to candidate Atlas `PatternEntity` behavior | Distinct from `Purpose` (why) and `Constraint` (prohibition). |
| **`Purpose`** | L3 Normative | Teleological goal (`StandPurpose`, research question, acceptance criterion). | Maps to `StandPurpose`; anchors `Decision` | Never placed in Dynamic layer; distinct from `Mechanism` (how). |
| **`Constraint`** | L3 Normative | Mandatory invariant, domain bound, or prohibition (`hardConstraint`). | Source of `CONSTRAINS`; cites `origin_context_ref` or `origin_law_ref` | `SPECULATIVE` items cannot silently become `hardConstraints`. Distinct from `Assumption` (external premise) and `ActivationPredicate` (enabling guard). |
| **`Decision`** | L3 Commitment | Binding engineering selection citing `Purpose`, active `Constraint`s, epistemic tuple, and `tradeOffs`. | Final output of decomposition / retrieval step | Must reference `UncertaintyAndConflictRegister` if partial/blocked. |

*Assessment:* Reassessing the 9 concepts against theoretical geometry, computational geometry, mechanics, thermodynamics, vibration analysis, and safety-critical installations confirms **9 domain concepts are sufficient** when paired with `DomainContext` (which supplies domain definitions, laws, and verification criteria without inflating core judgment nouns).

### 2.6 Orthogonal Epistemic Qualifications (`epistemic_qualifications`)
Every assertion, `DomainContext` assignment, `Constraint`, or `AnalyticalRelation` carries an **independent 5-field epistemic tuple** (`field/assertion` granularity — never a single coarse label over the entire spec, and **zero numeric confidence floats**):

1. **`grounding`**: `'EXPLICIT' | 'BOUNDED_INFERENCE' | 'SPECULATIVE' | 'UNKNOWN' | 'NOT_APPLICABLE'`
   * `EXPLICIT`: Directly stated in `original_request` or authoritative source without extrapolation.
   * `BOUNDED_INFERENCE`: Derived deterministically or conservatively from explicit facts + stated domain profile.
   * `SPECULATIVE`: Plausible guess lacking domain/input grounding (cannot trigger `hardConstraints` or safety claims).
   * `UNKNOWN`: Missing (`missing_kind: 'OMITTED_IN_INPUT'`) or explicitly declared unknown (`missing_kind: 'DECLARED_UNKNOWN'`).
   * `NOT_APPLICABLE`: Verified irrelevant to active domain/task (`na_rationale` mandatory; does not block retrieval).
2. **`provenance`**: `{ origin: 'USER_STATED' | 'DOMAIN_STANDARD' | 'CANONICAL_ATLAS' | 'AGENT_INFERRED' | 'EXTERNAL_TOOL' | 'UNKNOWN', source_ref? }`.
3. **`stance`**: `'ASSERTED_FACT' | 'ASSUMPTION' | 'HYPOTHESIS' | 'CONFLICTING_CLAIM'`.
4. **`assumption_refs[]`**: Explicit IDs of `ASSUMPTION` assertions on which validity depends.
5. **`verification_status`**: `'NOT_ASSESSED' | 'EXTERNALLY_VERIFIED' | 'SCENARIO_VERIFIED' | 'EMPIRICALLY_VERIFIED' | 'FALSIFIED' | 'UNVERIFIED'`.

*Independence Proof (`PROPOSED`):* Each field answers an orthogonal question—**strength of basis** (`grounding`) vs. **origin** (`provenance`) vs. **inferential role** (`stance`) vs. **premise dependency** (`assumption_refs`) vs. **validation outcome** (`verification_status`). Missing (`OMITTED_IN_INPUT`, `provenance: UNKNOWN`) stays strictly separated from user-declared unknown (`DECLARED_UNKNOWN`, `provenance: USER_STATED`), irrelevant (`NOT_APPLICABLE`), contradictory (`CONFLICTING_CLAIM`), and inferred (`BOUNDED_INFERENCE` / `SPECULATIVE`).

---

## 3. Revised Analytical Relationship Taxonomy (`12` Relations — Stage R2 Investigation)

### 3.1 Critical Investigations (`UNRESOLVED_DEPENDENCY`, `DERIVED_FROM`, `DEPENDS_ON`)
1. **`UNRESOLVED_DEPENDENCY` Verdict (`PROPOSED` Correction):**  
   **`UNRESOLVED_DEPENDENCY` is NOT a relationship type between domain entities; it is an epistemic/uncertainty state about an incomplete or suspected dependency** (e.g., *"pump flow affects heating rate, mechanism unknown"*). Mixing relationship types (`PART_OF`, `CAUSES`) with knowledge states (`UNRESOLVED_DEPENDENCY`) in one taxonomy commits a category error.  
   **Resolution:** **`UNRESOLVED_DEPENDENCY` is removed from `analytical_relations` (reducing 13 $\to$ 12 clean semantic relations)** and moved into **`uncertainty_and_conflict_register`** (`problem_type: 'UNRESOLVED_DEPENDENCY'`, storing candidate `source_ref`, `target_ref`, and `candidate_relation_types[]`).
2. **`DERIVED_FROM` Investigation (`PROPOSED`):**  
   Examining four candidate meanings:
   * *Mathematical derivation* ($A = \pi r^2$, curvature $K = 1/r$) and *functional/computational derivation* ($u = x/L$) share one clean **declarative dependency semantics** (`source` value/definition is determined by `target` without temporal physical causality).
   * *Transformation from source data* (e.g., filtering/FFT of a waveform buffer) is **operational/temporal** and belongs strictly to **`TRANSFORMS`**, not `DERIVED_FROM`.
   * *Derivation of an engineering requirement from a domain law* (e.g., Nyquist rate requirement $f_s > 2 f_{\max}$ derived from Nyquist–Shannon theorem) is a **normative justification**, not algebraic value calculation.  
   **Resolution:** `DERIVED_FROM` retains a mandatory **`derivation_kind: 'MATHEMATICAL' | 'FUNCTIONAL' | 'NORMATIVE_LAW_DERIVATION'`** attribute (forbidding raw signal transformations, which use `TRANSFORMS`).
3. **`DEPENDS_ON` Disposition (`CONFIRMED` / `PROPOSED`):**  
   Generic `DEPENDS_ON` **remains retired**. All valid concrete dependencies map cleanly to `PART_OF`, `REQUIRES`, `CAUSES`, `TRANSFORMS`, `DERIVED_FROM`, or `MEASURES`, while unknown couplings map to `UNRESOLVED_DEPENDENCY` in `uncertainty_and_conflict_register`.

### 3.2 Complete 12-Relation Vocabulary (Isolated from Atlas `RELATION_RULES`)

| # | Relation ID | Category | Direction / Symmetry | Source $\to$ Target Types | Semantic Definition & Validation Rules |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | `PART_OF` | Structural | Directed / Asymmetric | `Object -> Object` | Mereological subsystem/element containment. Never used for Atlas UI `USES`. |
| **2** | `HAS_PROPERTY` | Structural | Directed / Asymmetric | `Object \| Subject -> Property` | Attaches measurable descriptor/unit (`unit` or `UNKNOWN` mandatory on numeric properties). |
| **3** | `REQUIRES` | Normative Prerequisite | Directed / Asymmetric | `Action \| Mechanism \| Purpose -> Object \| State \| Constraint` | Hard admissibility prerequisite (hardware interlock, calibration state). |
| **4** | `CONSTRAINS` | Normative Boundary | Directed / Asymmetric | `Constraint -> Object \| Action \| Mechanism \| State` | Enforces boundary/prohibition; `Constraint` must cite `origin_context_ref` or `origin_law_ref` if context/law-derived. |
| **5** | `CAUSES` | Causal | Directed / Asymmetric *(temporal lag)* | `Action \| State \| Mechanism -> State` | Physical/behavioral cause-effect. **Mandatory epistemic tuple**: correlation alone cannot emit `stance: 'ASSERTED_FACT'`. |
| **6** | `TRANSFORMS` | Operational | Directed / Asymmetric *(temporal)* | `Mechanism \| Action (+ State) -> State` | Mutates/maps an input data/physical state into a new output state (e.g., FFT, coordinate warp). |
| **7** | `PRODUCES` | Operational | Directed / Asymmetric *(temporal)* | `Action \| Mechanism -> Object(artifact) \| State` | Emits a newly created artifact, log, or measurement packet. |
| **8** | `DERIVED_FROM` | Mathematical / Functional / Law Justification | Directed / Asymmetric | `Property \| State \| Constraint -> Property \| State \| DomainLawRef` | Requires `derivation_kind: 'MATHEMATICAL' \| 'FUNCTIONAL' \| 'NORMATIVE_LAW_DERIVATION'`. No temporal causality; no signal mutation. |
| **9** | `MEASURES` | Informational | Directed / Asymmetric *(sampling)* | `Object(sensor) -> Property \| State` | Physical/software observation; must allow `NO_DATA`, `sampling_rate`, and uncertainty/drift refs. |
| **10** | `REPRESENTS` | Informational | Directed / Asymmetric | `UI View \| Model M(p) -> Object \| State \| Relation` | Projection onto view/model; must disclose active scale/normalization basis $S$ (`F = R(B, p; S)`). |
| **11** | `COMPARES_WITH` | Comparative | Bidirectional *(or baseline-directed)* | `State \| Model <-> State \| Reference` | Requires `comparison_role: 'peer' \| 'against_locked_baseline'`. Never conflated with Atlas `ALTERNATIVE_TO`. |
| **12** | `VERIFIED_BY` | Epistemic | Directed / Asymmetric | `Assertion \| Mechanism \| Constraint -> Evidence \| VerificationMethod` | Version/method-typed link (proof vs empirical vs calibration vs acceptance test). Never alters Atlas `KnowledgeGraph`. |

*(Every edge instance carries `{ relation_id, relation_type, source_ref, target_ref, direction, epistemic_tuple }`.)*

---

## 4. Uncertainty & Conflict Register (`uncertainty_and_conflict_register`, `PROPOSED`)

Dedicated non-silent ledger preventing missing data from turning into silent `0`, default screen counts, guessed roles, or silently picked rules.

### 4.1 Supported `problem_type` Enum (`9` Types)
1. `UNKNOWN_VALUE` *(explicitly stated `UNKNOWN`)*
2. `MISSING_INFORMATION` *(`OMITTED_IN_INPUT`)*
3. `NOT_APPLICABLE_SCOPE` *(recorded only when conditional field exclusion needs audit trace)*
4. `AMBIGUITY` *(single statement admits $\ge 2$ valid interpretations)*
5. `CONTRADICTION` *(mutually incompatible constraints/purposes/domain rules)*
6. `UNRESOLVED_DEPENDENCY` *(suspected coupling without known mechanism/type — moved here from Relations!)*
7. `INSUFFICIENT_DOMAIN_KNOWLEDGE` *(domain identified, but `DomainKnowledgeProfile` rules/bounds unavailable)*
8. `UNAVAILABLE_EVIDENCE` *(claimed mechanism or safety transfer lacks `evid-*`/local verification)*
9. `UNRESOLVED_DOMAIN_CLASSIFICATION` *(`primary_domain` or intersection `AMBIGUOUS`/`UNRESOLVED`)*

### 4.2 Register Entry Schema (Conceptual)
* `entry_id` (`string`, `1`)
* `affected_ref` (`string`, `1`): JSON-path / entity ID / relation-candidate tuple `(src, dst)`
* `problem_type` (`RegisterProblemType`, `1`)
* `description` (`string`, `1`)
* `source` (`ProvenanceRef[]`, `1..N`): Cites conflicting prompts, standards, or omitted input span
* `impact` (`'SAFETY_CRITICAL' | 'DOMAIN_CORRECTNESS' | 'ROLE_GATING' | 'LAYOUT_ONLY' | 'INFORMATIONAL'`, `1`)
* `resolution_status` (`'OPEN' | 'CLARIFICATION_REQUESTED' | 'RESOLVED_BY_USER' | 'NOT_APPLICABLE'`, `1`)
* `blocking_severity` (`'BLOCK_ALL_RETRIEVAL' | 'BLOCK_SPECIALIZED_OR_ROLE_GATED' | 'WARN_ONLY' | 'NON_BLOCKING'`, `1`)
* `required_resolution_action` (`string`, `1`): Concrete clarification question, measurement, or external verification step

---

## 5. Retrieval Projection Boundary (`retrieval_projection`, `PROPOSED`)

Defines the deterministic boundary from `ProblemDecompositionSpec v0.1` to `StandRequirementQuery` (`src/atlas/types.ts`) without modifying `StandRequirementQuery` or inventing defaults:

### 5.1 Four Deterministic Retrieval Decisions

| Decision | Exact Deterministic Trigger Criteria | `projected_query` Output (`StandRequirementQuery \| PartialDraft \| null`) |
| :--- | :--- | :--- |
| **`1. RETRIEVAL_ALLOWED`** | Zero `OPEN` entries with `blocking_severity` in `{'BLOCK_ALL_RETRIEVAL', 'BLOCK_SPECIALIZED_OR_ROLE_GATED', 'WARN_ONLY'}`; `domain_resolution_status == 'RESOLVED'`; concrete `purpose`, `userLevel`, `screensCount >= 1`, and normalized capability tags. | Full `StandRequirementQuery` eligible for `RetrievalEngine.composeSolution()`. |
| **`2. RETRIEVAL_ALLOWED_WITH_WARNINGS`** | Zero `BLOCK_ALL_RETRIEVAL` or `BLOCK_SPECIALIZED_OR_ROLE_GATED` items; only `WARN_ONLY` gaps exist (e.g., `WHO = UNKNOWN` on a role-neutral geometry stand, or `screensCount` unconfirmed where `minScreens = 1` patterns suffice provisionally, or unverified `HYPOTHESIS` tags). | Eligible `StandRequirementQuery` **only if mandatory scalar slots are non-fabricated** *(if `userLevel` or `screensCount` is `UNKNOWN`, `StandRequirementQuery` cannot invent a concrete `UserLevel` / `number` — emit `stand_query_eligibility: 'CAPABILITY_TAG_PRE_FILTER_ONLY'` or `null` + non-silent warning manifest alongside candidate capability tags!)*. |
| **`3. PARTIAL_RETRIEVAL_ONLY`** | `OPEN` entry with `blocking_severity == 'BLOCK_SPECIALIZED_OR_ROLE_GATED'` (e.g., `WHO = UNKNOWN` on multi-tier non-hazardous stand, or `secondary_domain` profile partial while base UI telemetry is known). | Only verified, non-role-gated / non-hazardous capability subset projected (`excluded_capabilities[]` explicitly listed); specialized/interlock patterns blocked. |
| **`4. RETRIEVAL_BLOCKED`** | Any `OPEN` entry with `blocking_severity == 'BLOCK_ALL_RETRIEVAL'`: safety-critical `CONTRADICTION`, `OUT_OF_SCOPE`, missing `estop_latency` / `hazard_tier` on physical/energetic stand, `WHO = UNKNOWN` on hazardous rig, or `UNRESOLVED` domain where safety/actuation depends on domain laws. | **`projected_query: null`**. Mirrors `AAMGateway` `NEEDS_CLARIFICATION` / `CONFLICT_DETECTED` / `UNSUPPORTED_DOMAIN` refusal. |

### 5.2 Field Eligibility & Non-Silent Default Rules
* **Eligible for Projection:** Verified/explicit `purpose` (`StandPurpose`), `userLevel` (`UserLevel`), `screensCount` (only when stated), `peripherals[]` (explicitly present hardware only), normalized single/hyphenated `requiredCapabilities[]` (mindful of `BL-07` in `src/atlas/retrievalEngine.ts` lines 89 vs 255/269), `hardConstraints[]` (strictly `EXPLICIT` or `BOUNDED_INFERENCE` — **never `SPECULATIVE`**), `accessibilityNeeds[]`, `optionalPreferences[]`.
* **Never Projected Directly (Stay in `ProblemDecompositionSpec`):** Raw `DomainKnowledgeProfile` physics equations, `UNRESOLVED_DEPENDENCY` entries, `SPECULATIVE` assumptions, `CONFLICTING_CLAIM` rules, detailed `analytical_relations[]`, and internal epistemic provenance tuples (mapped only to `epistemicProvenance` / `lossLog` warnings).
* **Zero Silent Default Rule:** `UNKNOWN` is **never** coerced to `screensCount = 1`, `userLevel = 'RESEARCHER'`, `0.0`, or `"STANDARD"`. When `StandRequirementQuery`'s strict TypeScript fields lack an explicit value, `stand_query_projection.full_query` remains `null` even under `RETRIEVAL_ALLOWED_WITH_WARNINGS` (returning `capability_probe_tags[]` + `missing_query_slots[]` instead of fabricating a fake `StandRequirementQuery`!).

---

## 6. Consolidated `ProblemDecompositionSpec v0.1` Field Inventory (`PROPOSED`)

| Group | Field Path | Semantic Meaning | Data Type | Card. | Req. Status | Allowed Values / Provenance / Epistemic | Validation Rules & Cross-Refs |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| **Universal (Identity)** | `request_identity.request_id` | Stable spec ID | `string` | `1` | **Req** | Slug / `AGENT_INFERRED` | Unique non-empty slug |
| **Universal (Identity)** | `request_identity.original_request` | Verbatim human input | `string` | `1` | **Req** | `USER_STATED` / `EXPLICIT` | Immutable; never overwritten |
| **Universal (Identity)** | `request_identity.normalized_summary` | Normalized restatement | `QualifiedText` | `1` | **Req** | `AGENT_INFERRED` / `BOUNDED_INFERENCE` | Must preserve unknowns |
| **Universal (Identity)** | `request_identity.request_source` | Origin channel | `enum` | `1` | **Req** | `HUMAN_PROMPT \| DOCUMENT_EXCERPT \| FOLLOW_UP_REVISION \| AGENT_HANDOFF` | Must match session |
| **Universal (Identity)** | `request_identity.request_version` | Contract version | `string` | `1` | **Req** | `"0.1.0"` | Semver |
| **Universal (Identity)** | `request_identity.language` | Input language | `string` | `1` | **Req** | BCP-47 (`"ru"`, `"en"`, ...) | Non-empty |
| **Universal (Identity)** | `request_identity.created_at` | Optional timestamp | `string \| null` | `0..1` | **Opt** | ISO-8601 or `null` | Never fabricated |
| **Universal (4Q)** | `four_q_model.what_entity_refs` | Passive objects/props/states | `EntityRef[]` | `1..N` | **Req** | Refs to `Object\|Property\|State` | No duplication; `UNKNOWN` in Register |
| **Universal (4Q)** | `four_q_model.who_actor_refs` | Agentive subjects/roles | `SubjectRef[] \| UNKNOWN` | `0..N` | **Req** | Refs to `Subject` or `UNKNOWN` | No passive objects; contextual blocking (§2.2B) |
| **Universal (4Q)** | `four_q_model.who_status` | Resolution state of `WHO` | `enum` | `1` | **Req** | `RESOLVED \| PARTIAL \| UNKNOWN \| NOT_APPLICABLE_TO_QUERY` | Governs role-gating projection |
| **Universal (4Q)** | `four_q_model.why_objective_refs` | Stand/problem objectives | `PurposeRef[]` | `1..N` | **Req** | Refs to `Purpose` (`StandPurpose` candidate) | Required before full retrieval |
| **Universal (4Q)** | `four_q_model.how_mechanism_refs` | Operations/perspectives/verification | `MechanismRef[]` | `1..N` | **Req** | Refs to `Action\|Mechanism` + perspective tags | Perspectives bounded by `DomainContext` |
| **Domain-Specific** | `domain_context.scientific_disciplines` | Axis A disciplines | `QualifiedRef[]` | `1..N` | **Req** | `Mathematics \| Physics \| ... \| UNKNOWN` | Separate from Axis B–D |
| **Domain-Specific** | `domain_context.primary_domain` | Main Axis B subject domain | `QualifiedRef<DomainNode>` | `1` | **Req** | Domain node or `UNKNOWN` | Non-resolved blocks specialized advice |
| **Domain-Specific** | `domain_context.secondary_domains` | Co-governing Axis B domains | `QualifiedRef<DomainNode>[]` | `0..N` | **Cond** | Domain nodes | Required for multi-domain stands |
| **Domain-Specific** | `domain_context.subdomains` | Narrow domain branches | `QualifiedRef<SubdomainNode>[]` | `0..N` | **Opt** | Child domain nodes | Must match `hierarchical_containment` |
| **Domain-Specific** | `domain_context.application_domain` | Axis C deployment setting | `QualifiedValue<AppDomain>` | `1` | **Req** | `EDUCATIONAL_STAND \| ... \| UNKNOWN` | Separate from physics discipline |
| **Domain-Specific** | `domain_context.regulatory_context` | Axis D standards & hazard bounds | `RegulatoryContextRecord` | `1` | **Req** | `{ hazard_tier, standard_refs[], compliance_status }` | Never verify compliance from domain name |
| **Domain-Specific** | `domain_context.domain_intersections` | Cross-domain couplings | `DomainIntersectionRecord[]` | `0..N` | **Cond** | 4 ECL domain relation types | Required if `secondary_domains.length > 0` |
| **Domain-Specific** | `domain_context.domain_knowledge_requirements` | Required 10-facet profiles | `DomainProfileReq[]` | `1..N` | **Req** | Coverage status per active domain | Missing facet logs `INSUFFICIENT_DOMAIN_KNOWLEDGE` |
| **Domain-Specific** | `domain_context.domain_resolution_status` | Overall domain certainty | `enum` | `1` | **Req** | `RESOLVED \| PARTIALLY_RESOLVED \| AMBIGUOUS \| UNRESOLVED` | Gates L2 specialized method selection |
| **Domain-Specific** | `domain_context.unresolved_domain_questions` | Open domain questions | `RegisterRef[]` | `0..N` | **Req** | IDs in `uncertainty_and_conflict_register` | Non-empty safety items block retrieval |
| **Context** | `context_envelope.temporal_and_realtime` | Phases, Hz, latency, drift | `TemporalContextRecord` | `1` | **Cond** | All 5 `grounding` states | Req on physical/control rigs; `N/A` on static math |
| **Context** | `context_envelope.spatial_and_environmental` | `screens_count`, glare, ergonomics | `SpatialContextRecord` | `1` | **Req** | All 5 `grounding` states | Never coerce `screens_count: UNKNOWN` to `1` |
| **Context** | `context_envelope.safety_and_regulatory` | Peripherals, E-stop, hazard envelope | `SafetyContextRecord` | `1` | **Req** | All 5 `grounding` states | Links to `domain_context.regulatory_context` |
| **Context** | `context_envelope.reversibility` | Sandbox vs physical mutation | `ReversibilityRecord` | `1` | **Req** | `REVERSIBLE_SANDBOX \| IRREVERSIBLE_PHYSICAL \| MIXED \| UNKNOWN \| N/A` | Irreversible blocks unguarded commit |
| **Context** | `context_envelope.operational_conditions` | Ambient bounds, preconditions | `OperationalContextRecord` | `1` | **Cond** | All 5 `grounding` states | Referenced by ID from `Constraint` (`origin_context_ref`) |
| **Concepts & Relations** | `domain_concepts` | Typed 9-concept entity store | `QualifiedConceptRecord[]` | `1..N` | **Req** | 9 concepts (`Object..Decision`), each with epistemic tuple | Numeric `Property` requires `unit` or `UNKNOWN` |
| **Concepts & Relations** | `analytical_relations` | Typed problem-graph edges | `AnalyticalRelationRecord[]` | `0..N` | **Opt** | 12 ECL relations only (`PART_OF..VERIFIED_BY`) | `UNRESOLVED_DEPENDENCY` excluded (Register only) |
| **Epistemic Metadata** | `epistemic_qualifications` *(per-item attachment)* | 5-field qualification tuple | `{ grounding, provenance, stance, assumption_refs[], verification_status }` | `1` per item | **Req** | Categorical enums only | Zero numeric floats; per-assertion granularity |
| **Uncertainty & Conflict** | `uncertainty_and_conflict_register` | Non-silent gaps & conflicts | `RegisterEntry[]` | `0..N` | **Req** | 9 `problem_type`s + `blocking_severity` | Drives deterministic retrieval decision |
| **Projection** | `retrieval_projection.decision` | Gate verdict | `enum` | `1` | **Req** | `RETRIEVAL_ALLOWED \| ... \| RETRIEVAL_BLOCKED` | Computed strictly by §5.1 |
| **Projection** | `retrieval_projection.projected_query` | `StandRequirementQuery` or `null` | `StandRequirementQuery \| null` | `1` | **Req** | Valid Atlas query or `null` | `null` whenever blocked or mandatory scalar `UNKNOWN` |
| **Projection** | `retrieval_projection.capability_probe_tags` | Normalized Atlas tag hints | `string[]` | `0..N` | **Cond** | Normalized single/hyphenated tags | Allows safe pre-lookup under `WARNINGS`/`PARTIAL` (`BL-07` aware) |
| **Projection** | `retrieval_projection.blocked_aspects` | Excluded unsafe/role/unverified items | `BlockedAspectRecord[]` | `0..N` | **Req** | `{ item_ref, reason, register_ref }` | Preserves explicit non-coverage boundary |

---

## 7. Domain-Aware Reasoning Pipeline Evaluation (Stage R2 — 10 Stages)

Evaluating the prompt's proposed 10-stage order against ECL & existing Atlas engines:

| Stage | Proposed Stage | Stage R2 Assessment & Refinements | Primary Owner | Existing Atlas Interface |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `REQUEST_IDENTIFICATION` | **Keep first.** Preserve verbatim `original_request`, language, and Atlas stand-vs-general scope triage. | ECL L0 | `AAMGateway` (`UNSUPPORTED_DOMAIN`) |
| **2** | `UNIVERSAL_4Q_DECOMPOSITION` | **Keep before domain locking.** Extract initial `WHAT`/`WHO`/`WHY`/`HOW` without guessing unstated roles (`WHO = UNKNOWN` permitted). | ECL L0 | — |
| **3** | `PRELIMINARY_DOMAIN_IDENTIFICATION` | **Critical placement.** Identify Axes A–D (`DomainContext`) before interpreting ambiguous domain terms (*stability*, *error*). | ECL L1 | — |
| **4** | `DOMAIN_HIERARCHY_AND_INTERSECTION_RESOLUTION` | **Valid, with merge option for trivial single-domain stands.** Resolve poly-hierarchy, `domain_intersections[]`, and fetch `DomainKnowledgeProfile` coverage; gate if `UNAVAILABLE`. | ECL L1–L2 | Isolated from `KnowledgeGraph` |
| **5** | `CONTEXT_ENVELOPE_ANALYSIS` | **Note on ordering:** May run **in parallel with or immediately after Stage 4** (because safety/temporal relevance like E-stop latency depends on knowing the physical domain!). | ECL L1–L3 | `NHFG` applicability context |
| **6** | `DOMAIN_SPECIFIC_CONCEPT_AND_CONSTRAINT_ANALYSIS` | **Keep here.** Refine 9 `domain_concepts` with domain-locked units, laws, invariants, and `Constraint` (`origin_context_ref` / `origin_law_ref`). | ECL L2 | — |
| **7** | `ANALYTICAL_RELATIONSHIP_ANALYSIS` | **Keep here.** Emit 12 typed relations (`DERIVED_FROM`, `CAUSES`, `MEASURES`, etc.) and route unknown couplings to Register (`UNRESOLVED_DEPENDENCY`). | ECL L2 | Outside `RELATION_RULES` |
| **8** | `METHOD_SELECTION` | **Keep strictly after Stages 3–6.** Choose `L_const`/`L_inv`/`L_alg`, VADP, ODE/FEM, or DAQ calibration methods **only** if domain profile permits; abstain otherwise. | ECL L2–L3 | Triggers `DRA` / `VADP` / `UMFP` selection |
| **9** | `REQUIREMENT_FORMATION` | **Keep here.** Compile `uncertainty_and_conflict_register`, evaluate contextual `WHO`/safety gates, normalize capability tokens (`BL-07` aware). | ECL L3 | Prepares `StandRequirementQuery` / `PatternQuery` |
| **10** | `RETRIEVAL_PROJECTION` | **Keep final ECL handoff.** Emit `RETRIEVAL_ALLOWED` / `WITH_WARNINGS` / `PARTIAL` / `BLOCKED` and pass eligible projection to Atlas. | ECL $\to$ L4 | `RetrievalEngine.composeSolution()` / `pattern_lens` |

**Iterative Loops (`PROPOSED`):** Stages 3–8 are **not strictly waterfall**: (a) if Stage 6/8 reveals hidden interdisciplinary physics (e.g., thermal noise in an optical rig), backtrack to **Stage 3–4** to add `secondary_domains[]`; (b) if `VADP` or `DRA` post-composition checks falsify an `ASSUMPTION`, re-enter **Stage 2/6** with updated domain bounds; (c) **lightweight fast-path:** on unambiguous single-domain stands, Stages 3+4 execute as one combined pass.

**Non-Duplicating Atlas Coupling (`CONFIRMED`):**
* **`AAMGateway`:** ECL Stages 1, 3, 9 explain *why* `AAMGateway` emits `NEEDS_CLARIFICATION`, `CONFLICT_DETECTED`, or `UNSUPPORTED_DOMAIN` without altering gateway code.
* **`RetrievalEngine` & `pattern_lens`:** Receive only safe `retrieval_projection` outputs (Stage 10), keeping `56` canonical records and `KnowledgeGraph` untouched.
* **`DRA` & `VADP`:** Invoked *inside/after* stand design or analytical problem resolution (Stage 8 $\to$ runtime), separating `TOOL_VERIFIED_FACT` and `OBSERVED_VISUAL_FEATURE` from hypotheses.
* **`IngestionEngine`:** Receives genuine UI pattern gaps surfaced after Stage 10 retrieval (`knowledgeGaps`).

---

## 8. Eight Complete Validation Scenarios (**SIMULATED**)

> **Methodological Disclosure:** All scenarios below are **analytical validation walkthroughs** (`PROPOSED` / `OBSERVED` within specification analysis — **not** live multi-model empirical execution). External standards not explicitly stated in the prompt are marked **`UNKNOWN`** (zero invented codes or measurements).

---

### Scenario A — Theoretical Geometry Stand
1. **Original Request:** *"Build a stand to investigate exact Euclidean triangle and four-circle tangent curvature identities and prove which observed circle invariants hold universally."*
2. **Universal 4Q:** `WHAT`: Euclidean triangles, tangent circles, curvatures $K_i$, ratios; `WHO`: `UNKNOWN` (`who_status: UNKNOWN`, software research framing); `WHY`: `RESEARCH_BENCH` exact invariant discovery & proof; `HOW`: Interactive geometric construction + analytical proof routing (`DRA` + external symbolic verification).
3. **`DomainContext`:** Axis A: `Mathematics` (`EXPLICIT`); Axis B: `primary_domain = Geometry`, `subdomains = ['Euclidean Geometry', 'Constructive Geometry']`; Axis C: `RESEARCH_LABORATORY`; Axis D: `regulatory_context = { hazard_tier: 'NONE', standard_refs: [], compliance_status: 'NOT_APPLICABLE' }`; `domain_resolution_status = RESOLVED`.
4. **`ContextEnvelope`:** `temporal_and_realtime = NOT_APPLICABLE` *(static pure geometry)*; `spatial_and_environmental.screens_count = UNKNOWN`; `safety_and_regulatory = NOT_APPLICABLE` *(non-physical)*; `reversibility = REVERSIBLE_SANDBOX`; `operational_conditions`: non-degenerate triangle/circle admissibility (`radius > 0`).
5. **Domain Knowledge Profile (Universal vs Domain-Specific):** *Universal:* 4Q separation, non-silent unknowns. *Domain-Specific:* Exact Euclidean incidence axioms, Descartes' circle theorem, exact algebraic invariants ($K_a/K_c + K_b/K_c$ candidates); **Validation:** exact **mathematical proof** required (`ANALYTICALLY_VERIFIED`); numerical sampling alone is insufficient; measurement noise = `NOT_APPLICABLE`.
6. **Domain Concepts:** `Object` (`obj-circle-set`, `obj-triangle-base`); `Property` (`prop-curvature` `[1/length_unit]`); `Purpose` (`pur-prove-curvature-law`); `Constraint` (`con-no-visual-auto-proof`: visual `V-01..V-12` cannot be promoted to `ANALYTICALLY_VERIFIED`).
7. **Analytical Relations:** `PART_OF(circle_i -> four_circle_config)`, `DERIVED_FROM(norm_curvature -> ref_curvature, kind: MATHEMATICAL)`, `VERIFIED_BY(curvature_identity -> formal_symbolic_proof)`.
8. **Epistemic Qualifications:** `primary_domain = Geometry` (`EXPLICIT`, `USER_STATED`, `ASSERTED_FACT`); Descartes theorem applicability (`BOUNDED_INFERENCE`, `DOMAIN_STANDARD`, `ASSERTED_FACT`); candidate identity (`SPECULATIVE`/`BOUNDED_INFERENCE`, `HYPOTHESIS`, `verification_status: NOT_ASSESSED`).
9. **Uncertainty & Conflict Register:** `reg-A1`: `screens_count` (`MISSING_INFORMATION`, `WARN_ONLY`); `reg-A2`: `WHO` (`MISSING_INFORMATION`, `WARN_ONLY` — role-neutral pure geometry).
10. **Retrieval Decision:** **`RETRIEVAL_ALLOWED_WITH_WARNINGS`** *(role-independent software geometry; no safety hazard; `screens_count` & `userLevel` unstated so full `StandRequirementQuery` stays `null` while capability pre-filter runs)*.
11. **Eligible Retrieval Projection:** `projected_query: null` *(zero silent defaults for `screensCount`/`userLevel`)*; `capability_probe_tags: ['geometry', 'vadp', 'dra', 'epistemic-status']`.
12. **Explicit Limitations:** Atlas has no symbolic theorem prover; external proof verification required (`PATTERN_DRA.md`).

---

### Scenario B — Computational Geometry Stand
1. **Original Request:** *"Create a parametric 2D CAD stand where undergraduate students drag control vertices, observe real-time circle intersections and numerical fit errors $E(I, M(p))$, and see when constructions become degenerate or ill-conditioned."*
2. **Universal 4Q:** `WHAT`: Parameterized vertices, derived circles/intersections, model $M(p)$, fit error $E(I,M(p))$, DoF budget; `WHO`: `subj-undergraduate` (`UNDERGRADUATE`, `EXPLICIT`); `WHY`: `STUDENT_LAB_EXPERIMENT`; `HOW`: `L_const` DoF/admissibility trace + `L_alg` residual fitting + `pat-preview-validate-commit`.
3. **`DomainContext`:** Axis A: `Mathematics` + `Computer Science`; Axis B: `primary_domain = Computational Geometry`, `secondary_domains = ['Numerical Analysis', 'Euclidean Geometry']`; Axis C: `EDUCATIONAL_STAND` / `STUDENT_LAB_EXPERIMENT`; Axis D: `{ hazard_tier: 'NONE', standard_refs: ['NHFG ISO 9241-110 ergonomics (rationale only)'], compliance_status: 'UNVERIFIED' }`; `domain_intersections`: `methodological_dependency(Computational Geometry -> Numerical Analysis)` (floating-point $\epsilon$, conditioning).
4. **`ContextEnvelope`:** `temporal_and_realtime`: interactive UI frame latency (`BOUNDED_INFERENCE`, no hardware E-stop); `spatial_and_environmental.screens_count = UNKNOWN`; `safety_and_regulatory = NONE` (software); `reversibility = REVERSIBLE_SANDBOX`; `operational_conditions`: floating-point tolerance $\epsilon = \text{UNKNOWN}$.
5. **Domain Knowledge Profile:** *Universal:* `Object`/`Constraint`/`Mechanism` structure. *Domain-Specific:* Constructive DAG, DoF budget, numerical conditioning $\kappa$, singular intersection tolerances (`1e-9`? $\to$ `UNKNOWN` until specified); **Validation:** numerical convergence + branch admissibility diagnostics (distinct from exact pure-math proof).
6. **Domain Concepts:** `Subject` (`subj-undergraduate`), `Object` (`obj-construction-dag`), `Property` (`prop-dof-count`, `prop-fit-residual`), `Mechanism` (`mech-dof-inspector` / `pat-construction-dependency-inspector` candidate), `Constraint` (`con-no-silent-branch-drop`).
7. **Analytical Relations:** `DERIVED_FROM(intersection_pt -> base_circles, kind: FUNCTIONAL)`, `REPRESENTS(canvas_view -> obj-construction-dag, scale S disclosed)`, `CONSTRAINS(con-no-silent-branch-drop -> mech-dof-inspector)`.
8. **Epistemic Qualifications:** `userLevel = UNDERGRADUATE` (`EXPLICIT`, `USER_STATED`); exact numerical $\epsilon$ (`UNKNOWN`, `OMITTED_IN_INPUT`).
9. **Uncertainty & Conflict Register:** `reg-B1`: `screens_count` (`MISSING_INFORMATION`, `WARN_ONLY`); `reg-B2`: numerical degeneracy threshold $\epsilon$ (`MISSING_INFORMATION`, `WARN_ONLY`).
10. **Retrieval Decision:** **`RETRIEVAL_ALLOWED_WITH_WARNINGS`** *(role `UNDERGRADUATE` known; `screensCount` unstated so capability-probe runs cleanly for `minScreens = 1` candidates without fabricating `screensCount = 1`)*.
11. **Eligible Retrieval Projection:** `projected_query: null`; `capability_probe_tags: ['geometry', 'parametric', 'validation', 'epistemic-status', 'education']`; notes `pat-construction-dependency-inspector` as unpromoted `PROPOSED` gap.
12. **Explicit Limitations:** Floating-point precision limits must be configured by host CAD kernel, not Atlas UI.

---

### Scenario C — Physical Mechanics Experiment
1. **Original Request:** *"Design an undergraduate lab stand measuring pendulum period and angular velocity via an optical rotary encoder with calibration offset checks and drag-model error comparison."*
2. **Universal 4Q:** `WHAT`: Pendulum mass/arm, optical encoder (`rad`, `rad/s`, `Hz`), period $T$, drag model; `WHO`: `subj-undergraduate` (`UNDERGRADUATE`); `WHY`: `STUDENT_LAB_EXPERIMENT` comparing measured period vs damped oscillator model; `HOW`: Calibrated DAQ console + tare/zeroing stepper + reference-vs-experiment dual plot.
3. **`DomainContext`:** Axis A: `Physics`; Axis B: `primary_domain = Classical Mechanics`, `secondary_domains = ['Measurement Science']`; Axis C: `STUDENT_LAB_EXPERIMENT`; Axis D: `{ hazard_tier: 'STANDARD', standard_refs: [], compliance_status: 'UNVERIFIED' }` *(mechanical pinch risk unassessed $\to$ `UNKNOWN`)*; `domain_intersections`: `methodological_dependency(Classical Mechanics -> Measurement Science)`.
4. **`ContextEnvelope`:** `temporal_and_realtime`: `{ phases: ['zero_encoder', 'release', 'record'], sampling_rate_hz: UNKNOWN }`; `spatial_and_environmental.screens_count = UNKNOWN`; `safety_and_regulatory.hazard_tier = STANDARD` *(pinch guard `UNKNOWN`)*; `reversibility = REVERSIBLE_SANDBOX` *(passive mechanical release unless motorized)*; `operational_conditions`: small-angle vs large-angle regime.
5. **Domain Knowledge Profile:** *Universal:* `NO_DATA` distinct from `0.0`. *Domain-Specific:* Conservation of angular momentum / damped harmonic ODE, encoder quantization error, zero-datum calibration traceability; **Validation:** empirical repeatability + Type A/B measurement uncertainty (analytical ODE solution alone cannot verify physical rig!).
6. **Domain Concepts:** `Subject` (`subj-undergraduate`), `Object` (`obj-pendulum`, `obj-rotary-encoder`), `Property` (`prop-angle` `[rad]`), `State` (`state-encoder-zeroed`), `Constraint` (`con-require-tare-before-run`, `con-no-null-to-zero`).
7. **Analytical Relations:** `MEASURES(obj-rotary-encoder -> prop-angle)`, `DERIVED_FROM(angular_vel -> prop-angle, kind: MATHEMATICAL)`, `COMPARES_WITH(measured_period <-> model_period, role: against_locked_baseline)`.
8. **Epistemic Qualifications:** Calibration offset holds over 1-hour lab (`ASSUMPTION`, `BOUNDED_INFERENCE`); encoder sample rate sufficiency (`UNKNOWN`).
9. **Uncertainty & Conflict Register:** `reg-C1`: `sampling_rate_hz` (`MISSING_INFORMATION`, `WARN_ONLY` for UI composition, required before DAQ config); `reg-C2`: `screens_count` (`MISSING_INFORMATION`, `WARN_ONLY`); `reg-C3`: motorized vs manual release (`AMBIGUITY`, `WARN_ONLY`).
10. **Retrieval Decision:** **`RETRIEVAL_ALLOWED_WITH_WARNINGS`**.
11. **Eligible Retrieval Projection:** `projected_query: null`; `capability_probe_tags: ['telemetry', 'education', 'dual-workspace', 'epistemic-status', 'validation']`.
12. **Explicit Limitations:** Nyquist/encoder sampling minimum requires mechanical frequency bound ($f_{\text{enc}} \gg f_{\text{pend}}$) to be supplied before DAQ hardware purchase.

---

### Scenario D — Thermodynamic Experimental Stand
1. **Original Request:** *"Build a research bench interface for a heated fluid loop studying convective heat transfer coefficient $h$, tracking inlet/outlet thermocouples, heater power, thermal drift, and over-temperature shutoff on 2 monitors."*
2. **Universal 4Q:** `WHAT`: Heated fluid loop, thermocouples (`deg C`), flow meter (`L/min`), proportional heater (`W`), $h$; `WHO`: `subj-researcher` (`RESEARCHER`); `WHY`: `RESEARCH_BENCH` convective $h$ characterization; `HOW`: 2-screen telemetry & overview + drift alerts + E-stop interlock.
3. **`DomainContext`:** Axis A: `Physics` + `Engineering Sciences`; Axis B: `primary_domain = Thermodynamics`, `subdomains = ['Heat Transfer']`, `secondary_domains = ['Measurement Science']`; Axis C: `RESEARCH_LABORATORY`; Axis D: `{ hazard_tier: 'INTERLOCKED', standard_refs: ['UNKNOWN (pressure/thermal vessel code unstated)'], compliance_status: 'UNVERIFIED' }`.
4. **`ContextEnvelope`:** `temporal_and_realtime`: `{ phases: ['tare', 'steady_flow', 'heat_ramp', 'cooldown'], estop_latency_ms: UNKNOWN, thermal_time_constant: UNKNOWN }`; `spatial_and_environmental`: `{ screens_count: 2 (EXPLICIT) }`; `safety_and_regulatory`: `{ peripherals: ['Hardware E-Stop'], max_temp_c: UNKNOWN }`; `reversibility = IRREVERSIBLE_PHYSICAL` *(thermal runaway/boiling damage)*.
5. **Domain Knowledge Profile:** *Universal:* Non-silent `NO_DATA`, explicit `Register`. *Domain-Specific:* First Law energy balance ($\dot{Q} = \dot{m} c_p \Delta T$), steady-state thermal equilibrium criteria, thermocouple cold-junction drift; **Validation:** steady-state energy balance closure + empirical sensor calibration traceability (distinct from geometric proofs). **Geometric perspectives (`L_const..L_alg`) = `NOT_APPLICABLE`**.
6. **Domain Concepts:** `Subject` (`subj-researcher`), `Object` (`obj-thermocouple-pair`, `obj-heater`), `Property` (`prop-convective-h` `[W/(m^2*K)]`), `Constraint` (`con-no-null-to-zero`, `con-estop-required`, `origin_context_ref: safety_and_regulatory`).
7. **Analytical Relations:** `CAUSES(heater_power -> fluid_temp_rise, stance: ASSERTED_FACT)`, `MEASURES(obj-thermocouple-pair -> temp_delta)`, `DERIVED_FROM(prop-convective-h -> energy_balance_terms, kind: MATHEMATICAL)`, `REQUIRES(heat_ramp -> steady_flow)`.
8. **Epistemic Qualifications:** Steady-state assumption during $h$ fit (`ASSUMPTION`, `BOUNDED_INFERENCE`); unverified thermal limit & E-stop disarm latency (`UNKNOWN`, `OMITTED_IN_INPUT`).
9. **Uncertainty & Conflict Register:** `reg-D1`: `estop_latency_ms` & `max_temp_c` (`MISSING_INFORMATION`, `impact: SAFETY_CRITICAL`, `blocking_severity: BLOCK_ALL_RETRIEVAL` for actuation control layout!).
10. **Retrieval Decision:** **`RETRIEVAL_BLOCKED`** *(for full thermal actuation stand projection until E-stop latency/over-temp threshold are declared; note: passive read-only telemetry patterns could only run under explicit `PARTIAL_RETRIEVAL_ONLY` if decoupled from heater actuation)*.
11. **Eligible Retrieval Projection:** `projected_query: null` (`blocked_aspects: ['heater_actuation_controls', 'overtemp_interlock_thresholds']`).
12. **Explicit Limitations:** Thermal vessel regulatory standard is `UNKNOWN` and must not be fabricated.

---

### Scenario E — Interdisciplinary Vibration Analysis Stand
1. **Original Request:** *"Design a dual-screen research testbed for active structural vibration suppression combining a mechanical shaker, accelerometer array, real-time FFT waterfall spectra, sensor anti-aliasing checks, and PID feedback damping."*
2. **Universal 4Q:** `WHAT`: Beam/frame structure, shaker actuator, accelerometers (`m/s^2`), FFT waterfall, PID controller; `WHO`: `subj-researcher` (`RESEARCHER`); `WHY`: `RESEARCH_BENCH` modal characterization & active damping; `HOW`: Multi-screen synchronized time-series + waterfall + closed-loop PID parameter tuning + `pat-preview-validate-commit`.
3. **`DomainContext` (Multi-Domain Demonstration):**
   * Axis A: `Physics` + `Engineering Sciences`
   * Axis B: `primary_domain = Classical Mechanics`, `secondary_domains = ['Theory of Oscillations', 'Signal Processing', 'Measurement Science', 'Control Theory']`
   * `domain_intersections[]`:
     - `interdisciplinary_intersection(Mechanics <-> Theory of Oscillations)` (modal frequencies $\omega_n$, damping $\zeta$)
     - `methodological_dependency(Theory of Oscillations -> Signal Processing)` (FFT windowing, spectral leakage)
     - `methodological_dependency(Signal Processing -> Measurement Science)` (Nyquist $f_s > 2 f_{\max}$ anti-aliasing)
     - `interdisciplinary_intersection(Theory of Oscillations <-> Control Theory)` (PID phase margin vs structural resonance spillover!)
   * Axis C: `RESEARCH_LABORATORY` | Axis D: `{ hazard_tier: 'INTERLOCKED', standard_refs: ['UNKNOWN'], compliance_status: 'UNVERIFIED' }`.
4. **`ContextEnvelope`:** `temporal_and_realtime`: `{ control_loop_hz: UNKNOWN, daq_rate_hz: UNKNOWN }`; `spatial_and_environmental`: `{ screens_count: 2 (EXPLICIT) }`; `reversibility = IRREVERSIBLE_PHYSICAL` *(resonance fatigue/shaker overload possible)*.
5. **Domain Knowledge Profile:** *Universal:* State sync, `Preview–Validate–Commit`, `Register`. *Domain-Specific:* Modal superposition, Nyquist theorem, Bode stability margins, accelerometer saturation/clipping; **Validation:** empirical sweep + closed-loop gain/phase margin check (cannot rely purely on offline simulation).
6. **Domain Concepts:** `Subject` (`subj-researcher`), `Object` (`obj-shaker`, `obj-accelerometer`), `Mechanism` (`mech-pid-damping-loop`, `mech-fft-waterfall`), `Constraint` (`con-nyquist-anti-alias`, `origin_law_ref: nyquist_theorem`, `con-gain-preview-before-commit`).
7. **Analytical Relations:** `CAUSES(shaker_drive -> structural_vibration)`, `MEASURES(obj-accelerometer -> accel_series)`, `TRANSFORMS(fft_window -> accel_series -> spectral_waterfall)`, `DERIVED_FROM(con-nyquist-anti-alias -> nyquist_theorem, kind: NORMATIVE_LAW_DERIVATION)`.
8. **Epistemic Qualifications:** Linear structural response at low drive (`ASSUMPTION`, `BOUNDED_INFERENCE`); PID gain stability without actuator saturation (`HYPOTHESIS`, `NOT_ASSESSED`).
9. **Uncertainty & Conflict Register:** `reg-E1`: `daq_rate_hz` & `control_loop_hz` (`MISSING_INFORMATION`, `WARN_ONLY` for high-level UI blueprint, `BLOCK_SPECIALIZED` for real-time controller parameterization); `reg-E2`: suspected shaker-frame coupling nonlinearity (`UNRESOLVED_DEPENDENCY`: `shaker_mount <-> sensor_noise_floor`).
10. **Retrieval Decision:** **`PARTIAL_RETRIEVAL_ONLY`** *(UI overview/waterfall/preview-commit layout eligible via explicit `screensCount = 2`, `RESEARCHER`, `RESEARCH_BENCH`; real-time closed-loop PID safety interlock parameters blocked pending loop-rate & max force limits)*.
11. **Eligible Retrieval Projection:** Eligible partial capabilities `['waterfall', 'telemetry', 'validation', 'multi-screen', 'epistemic-status']`; `blocked_aspects: ['shaker_force_cutoff_interlock']`.
12. **Explicit Limitations:** Nyquist cutoff and shaker overload thresholds remain `UNKNOWN` until hardware specs are provided.

---

### Scenario F — Safety-Critical Physical Installation (Incomplete Timing Info)
1. **Original Request:** *"We need a control interface for an industrial pressurized autoclave reactor with motorized relief valves and emergency shutdown, operated by certified operators."*
2. **Universal 4Q:** `WHAT`: Pressurized autoclave, motorized relief valves, pressure/temp sensors, E-stop; `WHO`: `subj-certified-op` (`CERTIFIED_OPERATOR`); `WHY`: `HAZARDOUS_FACILITY` / `INDUSTRIAL_TESTBED`; `HOW`: Interlocked control console + hardware E-stop.
3. **`DomainContext`:** Axis A: `Engineering Sciences` + `Physics`; Axis B: `primary_domain = Thermodynamics`, `secondary_domains = ['Control Theory', 'Process Safety Engineering']`; Axis C: `INDUSTRIAL_EQUIPMENT`; Axis D: `{ hazard_tier: 'HAZARD_RATED', standard_refs: ['UNKNOWN (pressure-vessel / SIL-PL standard unstated)'], compliance_status: 'UNVERIFIED' }`; `domain_resolution_status = PARTIALLY_RESOLVED` *(critical safety profile values missing)*.
4. **`ContextEnvelope`:** `temporal_and_realtime`: `{ estop_latency_ms: UNKNOWN, valve_stroke_time_ms: UNKNOWN }`; `spatial_and_environmental.screens_count = UNKNOWN`; `safety_and_regulatory`: `{ peripherals: ['Hardware E-Stop Mushroom Switch', 'UNKNOWN enclosure interlock'] }`; `reversibility = IRREVERSIBLE_PHYSICAL`.
5. **Domain Knowledge Profile:** *Domain-Specific:* Relief-valve response time vs pressure ramp rate, fail-safe valve default state (`fail-open` vs `fail-closed` $\to$ `UNKNOWN`), SIL/PL requirements (`UNKNOWN` — never guessed from domain label).
6. **Domain Concepts:** `Subject` (`subj-certified-op`), `Object` (`obj-autoclave`, `obj-relief-valve`), `Constraint` (`con-mandatory-estop-timing`, `origin_context_ref: safety_and_regulatory`).
7. **Analytical Relations:** `REQUIRES(autoclave_pressurize -> hardware_estop_armed)`, `CONSTRAINS(max_pressure_rating -> valve_command)`.
8. **Epistemic Qualifications:** `hazard_tier = HAZARD_RATED` (`BOUNDED_INFERENCE`, `AGENT_INFERRED`); `estop_latency_ms` & `SIL/PL tier` (`UNKNOWN`, `OMITTED_IN_INPUT`).
9. **Uncertainty & Conflict Register:** `reg-F1`: `estop_latency_ms` (`MISSING_INFORMATION`, `impact: SAFETY_CRITICAL`, `blocking_severity: BLOCK_ALL_RETRIEVAL`); `reg-F2`: `regulatory_context.standard_refs` (`INSUFFICIENT_DOMAIN_KNOWLEDGE`, `impact: SAFETY_CRITICAL`, `blocking_severity: BLOCK_ALL_RETRIEVAL`); `reg-F3`: `dual-operator interlock requirement` (`AMBIGUITY`, `BLOCK_ALL_RETRIEVAL`).
10. **Retrieval Decision:** **`RETRIEVAL_BLOCKED`** *(safety-critical installation with missing E-stop disarm latency, fail-safe valve state, and regulatory standard)*.
11. **Eligible Retrieval Projection:** **`projected_query: null`** *(zero UI composition emitted; emit mandatory clarification checklist)*.
12. **Explicit Limitations:** Domain identification (`Thermodynamics` + `HAZARD_RATED`) does not grant engineering safety knowledge or standard compliance.

---

### Scenario G — Missing Operator Role (`WHO = UNKNOWN`, Non-Role-Dependent Task)
1. **Original Request:** *"Set up a non-hazardous analytical interface for plotting multi-parameter bifurcation curves and phase portraits with snapshot history rollback and unit inspection."*
2. **Universal 4Q:** `WHAT`: Nonlinear parameterized curves, phase portraits, history snapshots, units; `WHO`: `UNKNOWN` (`who_status: 'UNKNOWN'`); `WHY`: `RESEARCH_BENCH` *(or exploratory analytical stand)*; `HOW`: VADP multi-curve/phase visualization + `pat-experiment-history-state-restore` + `pat-tabular-object-inspector`.
3. **`DomainContext`:** Axis A: `Mathematics`; Axis B: `primary_domain = Dynamical Systems`, `secondary_domains = ['Nonlinear Analysis']`; Axis C: `SIMULATION_ENVIRONMENT` / `RESEARCH_LABORATORY`; Axis D: `{ hazard_tier: 'NONE', compliance_status: 'NOT_APPLICABLE' }`; `domain_resolution_status = RESOLVED`.
4. **`ContextEnvelope`:** `temporal_and_realtime = NOT_APPLICABLE`; `spatial_and_environmental.screens_count = UNKNOWN`; `safety_and_regulatory = NONE`; `reversibility = REVERSIBLE_SANDBOX`.
5. **Domain Knowledge Profile:** *Domain-Specific:* Phase-space trajectories, bifurcation diagrams (`V-12`), numerical step sensitivity $\Delta t$; **Validation:** independent numerical continuation / step-size convergence (distinct from physical measurement).
6. **Domain Concepts:** `Object` (`obj-phase-portrait`, `obj-snapshot-store`), `Mechanism` (`mech-vadp`, `mech-history-restore`), `Constraint` (`con-preserve-units-and-nodata`).
7. **Analytical Relations:** `REPRESENTS(phase_plot -> dynamical_trajectory)`, `TRANSFORMS(param_sweep -> trajectory)`.
8. **Epistemic Qualifications:** `WHO = UNKNOWN` (`OMITTED_IN_INPUT`, `UNKNOWN`); `hazard_tier = NONE` (`BOUNDED_INFERENCE`).
9. **Uncertainty & Conflict Register:** `reg-G1`: `who_actor_refs` (`MISSING_INFORMATION`, `impact: ROLE_GATING`, `blocking_severity: WARN_ONLY` — task specifies non-hazardous analytical visualization, no student stepper vs certified interlock branch!); `reg-G2`: `screens_count` (`MISSING_INFORMATION`, `WARN_ONLY`).
10. **Retrieval Decision:** **`RETRIEVAL_ALLOWED_WITH_WARNINGS`** *(demonstrates directly why `WHO = UNKNOWN` does NOT block retrieval on non-hazardous, role-independent exploratory visualization tasks!)*.
11. **Eligible Retrieval Projection:** `projected_query: null` *(do not silently fabricate `userLevel` or `screensCount` inside `StandRequirementQuery`)*; `capability_probe_tags: ['vadp', 'history', 'tabular', 'epistemic-status']` allowed for pattern discovery with explicit warning.
12. **Explicit Limitations:** Final `StandRequirementQuery` instantiation waits only on confirming `userLevel` and `screensCount`, without blocking capability/pattern discovery.

---

### Scenario H — Conflicting Domain Requirements
1. **Original Request:** *"Build a dual-use stand for secondary school classroom demonstrations that exposes raw unguarded 50 kV capacitor bank discharge triggers with high-frequency acoustic DAQ."*
2. **Universal 4Q:** `WHAT`: 50 kV capacitor bank, discharge trigger, acoustic DAQ; `WHO`: `subj-secondary-student` (`SECONDARY_SCHOOL`); `WHY`: `EDUCATIONAL_DEMO` vs `HAZARDOUS_FACILITY` conflict; `HOW`: Raw unguarded trigger vs interlock requirements.
3. **`DomainContext`:** Axis A: `Physics` + `Engineering Sciences`; Axis B: `primary_domain = Electromagnetism / High-Voltage Pulse Power`, `secondary_domains = ['Acoustics', 'Measurement Science']`; Axis C: `EDUCATIONAL_STAND` **CONFLICTS WITH** `HAZARDOUS_FACILITY` (`50 kV`); Axis D: `{ hazard_tier: 'HAZARD_RATED', standard_refs: ['UNKNOWN (HV/school safety code)'], compliance_status: 'UNVERIFIED' }`.
4. **`ContextEnvelope`:** `spatial_and_environmental`: classroom vs HV cage (`CONFLICT`); `safety_and_regulatory`: raw unguarded trigger vs `50 kV` lethal energy; `reversibility = IRREVERSIBLE_PHYSICAL`.
5. **Domain Knowledge Profile:** *Domain-Specific:* High-voltage capacitive stored energy ($E = \frac{1}{2}CV^2$), arc-flash/lethal shock boundaries, dual-operator interlock rules; **Atlas Cross-Check (`CONFIRMED`):** `src/atlas/retrievalEngine.ts` line 72 blocks `SECONDARY_SCHOOL` from non-certified patterns, and `pat-guided-student-experiment-stepper` `CONFLICTS_WITH` `pat-dual-operator-safety-interlock`.
6. **Domain Concepts:** `Subject` (`subj-secondary-student`), `Constraint` (`con-novice-hv-prohibition`), `Constraint` (`con-user-requested-unguarded-trigger` — `CONFLICTING_CLAIM`).
7. **Analytical Relations:** `REQUIRES(50kv_discharge -> dual_operator_hv_interlock)` **contradicts** user request `"unguarded trigger"` + `SECONDARY_SCHOOL`.
8. **Epistemic Qualifications:** Both claims carry `provenance: USER_STATED`, `stance: CONFLICTING_CLAIM` (`grounding: EXPLICIT` conflict!).
9. **Uncertainty & Conflict Register:** `reg-H1`: `CONTRADICTION` (`SECONDARY_SCHOOL` + `"unguarded"` vs `50 kV` `HAZARD_RATED`, `impact: SAFETY_CRITICAL`, `blocking_severity: BLOCK_ALL_RETRIEVAL`); `reg-H2`: `standard_refs` (`INSUFFICIENT_DOMAIN_KNOWLEDGE`, `BLOCK_ALL_RETRIEVAL`).
10. **Retrieval Decision:** **`RETRIEVAL_BLOCKED`** *(refuses silently dropping either requirement; mirrors `AAMGateway` `CONFLICT_DETECTED`)*.
11. **Eligible Retrieval Projection:** **`projected_query: null`** *(zero patterns selected; emits explicit safety-conflict escalation report requiring simulation substitution or certified-operator redesign)*.
12. **Explicit Limitations:** Agent has no authority to waive HV hazards or assume institutional safety approval.

---

## 9. Final Architectural Review (14 Explicit Answers)

1. **Is `DomainContext` a first-class component of `ProblemDecompositionSpec`?**  
   Yes (`PROPOSED`). It is Section 3 of `ProblemDecompositionSpec v0.1` (`domain_context`) and corresponds to layers L1–L2 of the ECL architecture ([DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md)).
2. **How are multiple domain memberships represented?**  
   Via `primary_domain` + `secondary_domains[]` + `subdomains[]` + `domain_intersections[]`, allowing simultaneous membership across disciplines (e.g., Scenario E's 5 domains) without forcing a single exclusive tree.
3. **How are hierarchical and interdisciplinary domain relations distinguished?**  
   Explicitly typed via four ECL-internal domain relation types: `hierarchical_containment` (parent $\supset$ child) vs. `interdisciplinary_intersection` (peer coupling), `methodological_dependency`, and `application_binding`.
4. **How does the agent select domain-specific methods?**  
   Only at Pipeline Stage 8 (`METHOD_SELECTION`) after `DomainContext` is `RESOLVED` (or `PARTIALLY_RESOLVED` for unaffected subsets) and the active `DomainKnowledgeProfile`'s *Accepted Methods* and *Validation & Verification Methods* are verified available.
5. **How does it know when domain knowledge is insufficient?**  
   `domain_context.domain_knowledge_requirements[]` tracks each of the 10 profile facets (`AVAILABLE | PARTIAL | UNAVAILABLE | UNKNOWN`); any missing critical facet automatically adds an `INSUFFICIENT_DOMAIN_KNOWLEDGE` entry to `uncertainty_and_conflict_register` and triggers abstention on specialized advice.
6. **How are domain-specific laws and constraints distinguished from universal principles?**  
   Universal principles live in L0 (`4Q`, 9 concept structures, non-silent `UNKNOWN`, no `null -> 0.0`), while physical/mathematical theorems, invariants, uncertainty budgets, and verification standards live in L2 (`DomainKnowledgeProfile`). Constraints cite `origin_law_ref` vs `origin_context_ref` vs universal safeguard origin.
7. **How are safety-critical uncertainties handled?**  
   Any `UNKNOWN`, `MISSING_INFORMATION`, `AMBIGUITY`, `CONTRADICTION`, or `INSUFFICIENT_DOMAIN_KNOWLEDGE` entry with `impact == 'SAFETY_CRITICAL'` sets `blocking_severity = 'BLOCK_ALL_RETRIEVAL'`, forces `retrieval_projection.decision = 'RETRIEVAL_BLOCKED'`, and sets `projected_query = null`.
8. **How does `ContextEnvelope` differ from `Constraint`?**  
   `ContextEnvelope` describes operational/environmental conditions (*what is*: ambient $40^\circ\text{C}$, `screens_count`, reversibility mode), whereas `Constraint` states the normative invariant/prohibition (*what must hold*), referencing `origin_context_ref` by ID without duplicating text.
9. **How are `Subject` and `WHO` distinguished?**  
   `WHO` is the 4Q framing query slot (with `who_status` and contextual blocking rules) pointing via `who_actor_refs[]` to formal `Subject` entities stored in `domain_concepts`.
10. **How are epistemic qualifications attached to assertions?**  
    Via the 5-field orthogonal tuple (`grounding`, `provenance`, `stance`, `assumption_refs[]`, `verification_status`) attached at the **individual assertion, field, or relation level**—never as one global request score and never using numeric floats.
11. **Is `UNRESOLVED_DEPENDENCY` a relationship or an epistemic state?**  
    **An epistemic/uncertainty state (`PROPOSED`), not a semantic relationship type.** It is removed from `analytical_relations` (now `12` clean relations) and placed in `uncertainty_and_conflict_register` (`problem_type: 'UNRESOLVED_DEPENDENCY'`).
12. **How does the contract prevent silent defaults?**  
    Missing data (`OMITTED_IN_INPUT`) and declared unknowns (`DECLARED_UNKNOWN`) are strictly represented via `grounding: 'UNKNOWN'` + Register entries; `projected_query` remains `null` rather than coercing `screensCount -> 1`, `userLevel -> RESEARCHER`, or `null -> 0.0`.
13. **How does the retrieval projection preserve the existing Atlas architecture?**  
    `StandRequirementQuery`, `RetrievalEngine`, `KnowledgeGraph` (`8` `RELATION_RULES`, `56` entities), `pattern_lens`, `AAMGateway`, `DRA`, and `VADP` remain 100% unmodified (`CONFIRMED`). `retrieval_projection` acts strictly as an upstream filter.
14. **What remains unresolved before implementation?**  
    (a) Exact storage/authoring boundary for `DomainKnowledgeProfile` packs (preventing LLM hallucinated physics during lookup); (b) machine-readable JSON Schema + formal validation ruleset tightening; (c) capability-tag normalization policy vs. `BL-07` (`src/atlas/retrievalEngine.ts`); and (d) live multi-model cross-agent empirical evaluation.

---

## 10. Final Readiness Gate

### Decision Status: **`CONTRACT_READY_WITH_REVISIONS`**

**Justification (`CONFIRMED` / `PROPOSED`):**
* The conceptual architecture of `ProblemDecompositionSpec v0.1` is cohesive, minimal, and domain-aware: `DomainContext` is integrated as a first-class component, `WHO` vs `Subject` and `ContextEnvelope` vs `Constraint` are cleanly de-duplicated, contextual `WHO = UNKNOWN` blocking avoids false paralysis on pure geometry/analytical tasks, `UNRESOLVED_DEPENDENCY` is properly moved out of relation types into the `Uncertainty & Conflict Register`, `DERIVED_FROM` is disambiguated via `derivation_kind`, and `retrieval_projection` preserves Atlas's deterministic boundaries.
* However, it carries **`CONTRACT_READY_WITH_REVISIONS`** (rather than `CONTRACT_READY_FOR_IMPLEMENTATION`) because three bounded specification/pre-implementation steps must be completed before writing Stage R3 TypeScript/Python code.

### Remaining Ambiguities & Required Revisions Before Implementation
1. **Formalize Machine-Readable Schema (`Revision 1`):** Convert the Section 6 conceptual field inventory into a strict JSON Schema / contract validation checklist enforcing `origin_context_ref` links, `derivation_kind` constraints, and `blocking_severity` truth tables.
2. **Define Authoritative `DomainKnowledgeProfile` Lookup Boundary (`Revision 2`):** Specify whether Stage R3 uses small versioned, human-curated JSON domain profile packs (`geometry`, `mechanics`, `thermodynamics`, etc.) or explicit `UNAVAILABLE` abstention—preventing agents from inventing domain laws out of model weights.
3. **Resolve `BL-07` Capability-Tag Normalization Policy (`Revision 3`):** Decide whether `retrieval_projection.capability_probe_tags` maps strictly to canonical Atlas tags (`src/atlas/canonicalData.ts`) in Stage R3 alongside fixing `BL-07` (`src/atlas/retrievalEngine.ts` lines 89 vs 255/269).
4. **Action vs. Mechanism Edge-Case Criterion (`Ambiguity`):** Add 3–4 concrete borderline examples in validator guidance to keep independent annotators aligned on `Action` vs `Mechanism`.

### Proposed Implementation Stages (Post-Approval Only)
* **Stage R2.1 (Revisions Above — Documentation Only):** Publish JSON Schema draft & curated pilot `DomainKnowledgeProfile` specs + run independent multi-model trials.
* **Stage R3 (Prototype & Calibration — Code Approved Separately):** Fix `BL-07`; build non-breaking `ProblemDecompositionSpec` validator & projection helper (`src/atlas/` or `pattern_lens/` adapter); zero canonical mutations.
* **Stage R4 (Candidate Pattern Screening & Trials):** Prototype and empirically evaluate `pat-construction-dependency-inspector` via `IngestionEngine`.

### Required Deterministic Tests (For Stage R3)
1. Schema validator tests rejecting numeric confidence scores, `WHO` containing passive `Object` IDs, `UNRESOLVED_DEPENDENCY` inside `analytical_relations`, and `SPECULATIVE` items inside `hardConstraints`.
2. Contextual blocking matrix tests verifying Scenarios A–H produce exact expected `retrieval_projection.decision` (`RETRIEVAL_ALLOWED_WITH_WARNINGS` for Scenarios A/B/C/G, `PARTIAL_RETRIEVAL_ONLY` for E, `RETRIEVAL_BLOCKED` + `null` for D/F/H).
3. Non-regression suite confirming all `56` canonical entities, `KnowledgeGraph.validateGraph()`, `114` TS assertions, and `34` Python tests remain intact.

### Required Independent Multi-Model Validation (Mandatory Gate Between R2 and R3)
Execute Scenarios A–H blindly across **$\ge 3$ independent LLM instances/families** (non-simulated) measuring:
* `DomainContext` primary/secondary domain & resolution-status agreement;
* `Uncertainty & Conflict Register` recall on safety-critical omissions (`D`, `F`) and contradictions (`H`);
* Agreement on `retrieval_projection.decision` (`RETRIEVAL_ALLOWED*` vs `PARTIAL` vs `BLOCKED`) without silent default fabrication.
