# Research Direction A: Two-Level Structured Concept Decomposition (4Q + `ContextEnvelope`)

**Status:** `PROPOSED` / `PRELIMINARY` (`Methodology` + `Contract` — Updated for **ECL v0.1.2 / Stage R1.2**)  
**Scope:** Pre-design problem framing for educational, research, and laboratory stand engineering.  
**Related Documents:** [README.md](README.md), [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md), [JUDGMENT_DECOMPOSITION.md](JUDGMENT_DECOMPOSITION.md), [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md), [ENGINEERING_REASONING_PIPELINE.md](ENGINEERING_REASONING_PIPELINE.md), `docs/RETRIEVAL_AND_COMPOSITION.md`

---

## 1. Core Hypothesis

An engineering agent should not map an unstructured user prompt directly to UI widgets or canonical `pat-*` IDs. Initial problem statements routinely conflate physical objects, human/system roles, research goals, contextual envelopes, and implementation choices.

The **Two-Level 4Q Concept Decomposition** preserves a **minimal 4-question core** (`WHAT`, `WHO`, `WHY`, `HOW`—never inflated to 6Q or 8Q) separating **what exists** (Level I: Structural–Identification) from **why it exists and how it operates** (Level II: Functional–Operational), paired with a dedicated 5-dimension **`ContextEnvelope`**:

```
+-------------------------------------------------------------------+
| LEVEL I — STRUCTURAL & IDENTIFICATION (Entities & Actors)         |
|   1. WHAT? — Passive objects, apparatus, properties, units, states|
|   2. WHO?  — Human or system subjects with agency/accountability  |
+-------------------------------------------------------------------+
                                 |
                                 v
+-------------------------------------------------------------------+
| LEVEL II — FUNCTIONAL & OPERATIONAL (Purpose & execution)         |
|   3. WHY?  — Stand purpose, problem goal, success criteria        |
|   4. HOW?  — Mechanisms, operations, methods, verification modes  |
+-------------------------------------------------------------------+
                                 +
+-------------------------------------------------------------------+
| COMPANION CONTEXT ENVELOPE (5 Explicit Dimensions)                |
|   temporal_and_realtime | spatial_and_environmental |             |
|   safety_and_regulatory | reversibility | operational_conditions  |
+-------------------------------------------------------------------+
```

*(Note: Structural, causal, and mathematical relations between `WHAT?` objects are modeled independently in Direction D — [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md), **not** inside `WHO?`.)*

---

## 2. Detailed Structure of the Four Questions & `ContextEnvelope`

### 2.1 Level I — Structural & Identification

#### 1. `WHAT?` — Ontological Identification
* **Focus:** What object, phenomenon, apparatus, or conceptual system is under consideration?
* **Required Outputs:**
  - Target system class and domain boundary (geometric construction, physical rig, multi-variable analytical bench).
  - Constituent passive objects, observables, independent parameters, dependent variables, physical/dimensionless units, and operating states.
  - Explicit separation of **known parameters**, **missing parameters (`UNKNOWN`)**, and **out-of-scope concerns**.

#### 2. `WHO?` — Human or System Subjects (Strictly Agentive)
* **Focus:** Who acts, operates, supervises, holds commit authority, or bears safety/publication accountability?
* **Critical Methodological Distinctions (Stage R1.2 & Stage R2):**
  - `WHO?` is restricted **strictly to human or policy-accountable system subjects** (`SECONDARY_SCHOOL`, `UNDERGRADUATE`, `RESEARCHER`, `CERTIFIED_OPERATOR`, lab supervisors, safety interlock authorities, AI proposal gateways, and external publication authors per `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md` `P-06`).
  - **Removal of `RELATIONAL_SCOPE`:** Object-to-object relationships belong strictly in the **Analytical Relationship layer** ([RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md)), **never** inside `WHO?`.
  - **`WHO` vs. `Subject` (`domain_concepts`):** `WHO` is the 4Q framing question slot (`who_status` + `who_actor_refs[]`) that references formal `Subject` entities in `domain_concepts` without duplicating entity records.
  - **Contextual Blocking When `WHO = UNKNOWN`:** Non-agentive prompts (e.g., pure geometric or non-hazardous analytical queries) must still record `WHO = UNKNOWN` rather than inventing actors, **but do not automatically block all retrieval**. Contextual blocking ([PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) §2.2) yields `RETRIEVAL_ALLOWED_WITH_WARNINGS` for role-independent non-hazardous capability lookup, `PARTIAL_RETRIEVAL_ONLY` when role-gated patterns exist, and `RETRIEVAL_BLOCKED` when safety/physical actuation requires operator accountability.

### 2.2 Level II — Functional & Operational

#### 3. `WHY?` — Teleological Grounding
* **Focus:** For what research, pedagogical, industrial, or safety purpose does the stand or task exist?
* **Required Outputs:**
  - Alignment with Atlas `StandPurpose` (`EDUCATIONAL_DEMO`, `STUDENT_LAB_EXPERIMENT`, `RESEARCH_BENCH`, `INDUSTRIAL_TESTBED`, `HAZARDOUS_FACILITY`).
  - Specific knowledge question, hypothesis, or control objective to be resolved.
  - Measurable acceptance/success criteria (distinguished clearly from speculative goals).

#### 4. `HOW?` — Operational Mechanism & Verification
* **Focus:** Through which mechanisms, operations, analytical perspectives, and verification procedures is the objective achieved?
* **Required Outputs:**
  - Candidate operations (`Action`), coordinated workflow rules (`Mechanism`), and analytical perspectives (e.g., `L_const`/`L_inv`/`L_alg`, VADP, DRA, external UMFP).
  - Explicit distinction between **how an operation executes** and **how correctness is verified** (deterministic check, analytical proof, empirical trial).

### 2.3 Companion `ContextEnvelope` (5 Dimensions)
Rather than inflating 4Q into 6Q/8Q, contextual constraints sit in `ContextEnvelope`, where every dimension preserves provenance and separates `UNKNOWN` from `NOT_APPLICABLE`:
1. **`temporal_and_realtime`**: Phase sequences, DAQ sampling rates (`Hz`), E-stop latency (`ms`), drift horizons (*conditionally mandatory* for physical/control rigs; `NOT_APPLICABLE` for static geometry).
2. **`spatial_and_environmental`**: `screensCount`, display resolution, lighting/glare/eyewear, glove targets (*mandatory* for stand UI; `screensCount = UNKNOWN` blocks retrieval rather than silently defaulting to `1`).
3. **`safety_and_regulatory`**: Hazard tier (`STANDARD` / `INTERLOCKED` / `HAZARD_RATED`), physical peripherals (`E-stop`, enclosure interlocks), `NHFG` applicability (*mandatory*).
4. **`reversibility`**: Lossless software rollback (`pat-experiment-history-state-restore`) vs irreversible physical/energetic actuation (`pat-preview-validate-commit`) (*mandatory*).
5. **`operational_conditions`**: Operating regimes, calibration preconditions (`L > 0`, tare complete), valid domain limits (*conditionally mandatory*).

---

## 3. Projection from 4Q + `ContextEnvelope` to Atlas & Pattern Lens Inputs

A practical strength of 4Q + `ContextEnvelope` is that it prepares inputs for Atlas's existing deterministic engines (`StandRequirementQuery` in `src/atlas/types.ts` and `PatternQuery` in `pattern_lens/models.py`) without altering their schemas:

| Source Slot | Target Field in `StandRequirementQuery` / Atlas Context | Pre-Retrieval Guardrail |
| :--- | :--- | :--- |
| **`WHAT?`** | `standName`, `requiredCapabilities[]`, `peripherals[]` | Normalizes domain terms; prevents capability hallucination; records missing peripherals as `UNKNOWN` rather than assuming present. |
| **`WHO?`** | `userLevel`, authority notes (`pat-agent-gateway-ledger`, `pat-dual-operator-safety-interlock`), external provenance (`P-06`) | Prevents novice learners (`SECONDARY_SCHOOL`) from receiving hazardous unconstrained controls; applies **contextual blocking** (`WARN_ONLY` on role-neutral software lookup vs `BLOCKED` on hazardous/interlocked stands) without fabricating `UserLevel`. |
| **`WHY?`** | `purpose` (`StandPurpose`), `optionalPreferences[]`, verification intent | Prevents mixing exploratory `RESEARCH_BENCH` freedom with gated `STUDENT_LAB_EXPERIMENT` protocols unless justified. |
| **`HOW?`** | Analytical perspective hints (`DRA`, `VADP`, `Geometry`), verification intent | Bounded by `DomainContext` (`DOMAIN_CONTEXT_MODEL.md`); abstains from specialized methods when domain is unresolved. |
| **`ContextEnvelope`** | `screensCount`, `peripherals[]`, `hardConstraints[]`, `accessibilityNeeds[]` | Enforces explicit `UNKNOWN` tracking on `screensCount`, missing E-stop latency on hazardous stands, and safety conflicts (`CONFLICTS_WITH`); `Constraint`s reference context IDs without duplicating text. |

---

## 4. Answers to the Five Research Questions (Direction A)

1. **Can 4Q serve as a universal preliminary decomposition procedure for engineering requests?**  
   Yes, as a **minimal first-pass framing skeleton** (`Stage 2` of the Engineering Reasoning Pipeline), paired with `DomainContext` (L1–L2) and `ContextEnvelope` for domain laws, temporal, spatial, safety, reversibility, and operating conditions.
2. **What information should each question produce?**  
   Typed, epistemically qualified references—never bare prose summaries. Each slot outputs references tagged with categorical `grounding` (`EXPLICIT`, `BOUNDED_INFERENCE`, `SPECULATIVE`, `UNKNOWN`, `NOT_APPLICABLE`), `provenance`, and `stance` ([PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) §2.6).
3. **Can the result be represented as a structured engineering specification?**  
   Yes—via `ProblemDecompositionSpec v0.1` ([PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md)), which evaluates contextual projection eligibility (`RETRIEVAL_ALLOWED`, `RETRIEVAL_ALLOWED_WITH_WARNINGS`, `PARTIAL_RETRIEVAL_ONLY`, `RETRIEVAL_BLOCKED`).
4. **How should missing information and ambiguity be recorded?**  
   Following Atlas and `pattern_lens` non-silent defaults (`docs/ATLAS_PATTERN_PASSPORT_MINI.md` §4, `pattern_lens/constraints.py`), missing slots (`OMITTED_IN_INPUT`), declared unknowns (`DECLARED_UNKNOWN`), ambiguities, contradictions, and unresolved dependencies are logged in `uncertainty_and_conflict_register` with explicit `blocking_severity`, mirroring `AAMGateway`'s `NEEDS_CLARIFICATION` and `CONFLICT_DETECTED` refusal semantics.
5. **Can different agents independently use 4Q and arrive at compatible problem descriptions?**  
   *Hypothesis (`UNVERIFIED` empirically across multiple live LLMs):* 4Q converges only when paired with `DomainContext`, the controlled judgment & relation vocabulary (Directions C & D), `ContextEnvelope`, and Atlas enums (`StandPurpose`, `UserLevel`). Formal multi-model cross-agent empirical trials remain a mandatory gate between Stage R2 and Stage R3.

---

## 5. Identified Limitations & Necessary Extensions

4Q is intentionally minimalist and has five concrete boundaries where companion layers handle what 4Q itself does not:

1. **Temporal / Latency / Safety Bounds:** 4Q does not carry a `WHEN?` slot; `ContextEnvelope.temporal_and_realtime`, `safety_and_regulatory`, and `reversibility` capture phase gating, latency bounds, and hazard tiers without expanding 4Q to 6Q/8Q.
2. **Epistemic Status & Premise Tracking:** Asking "What?" does not separate facts from hypotheses; Direction C's orthogonal Epistemic Qualification tuple ([JUDGMENT_DECOMPOSITION.md](JUDGMENT_DECOMPOSITION.md)) and `DRA`/`NHFG` supply this discipline.
3. **Quantitative Feasibility & Domain Validity:** 4Q identifies parameters (`WHAT?`) and methods (`HOW?`), but cannot check dimensional consistency or `L > 0` scale validity—that requires `VADP`, geometry invariants, or external formula inspection (UMFP).
4. **Purely Non-Agentive Problem Statements:** When no human/system actor is stated, `WHO?` must record `UNKNOWN` rather than inventing anthropomorphic actors or stuffing geometric relations into `WHO?`.
5. **Single-Pass Risk:** Complex research tasks reveal new `WHAT?` variables only after running `HOW?` (e.g., VADP Stage 3 visual exploration). Thus 4Q permits **explicit iterative re-entry**.
