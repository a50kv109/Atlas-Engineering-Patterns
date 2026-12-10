# Atlas Engineering Patterns — Dual Mission, Preliminary Planning & Cumulative Knowledge Lifecycle

**Status:** `PRELIMINARY` *(Mission Alignment Specification — distinguishes `SOURCE-CONFIRMED` existing Atlas mechanisms from `PROPOSED` conceptual extensions)*  
**Last Updated:** `2026-12-10`  
**Operating Boundary:** Architectural & Knowledge-Lifecycle Specification (`src/atlas/` retrieval/graph runtime mechanics remain unchanged across `60` canonical records in `canonicalData.ts`; ECL remains pre-canonical)  
**Related Specifications:** [README.md](../README.md), [ARCHITECTURE.md](ARCHITECTURE.md), [ONTOLOGY.md](ONTOLOGY.md), [KNOWLEDGE_LIFECYCLE.md](KNOWLEDGE_LIFECYCLE.md), [Engineering Cognition Layer (ECL)](research/engineering-cognition/README.md), [DOMAIN_CONTEXT_MODEL.md](research/engineering-cognition/DOMAIN_CONTEXT_MODEL.md), [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](research/engineering-cognition/PROBLEM_DECOMPOSITION_SPEC_V0_1.md), [FORMULA_RELATION_SEPARATION_PATTERN.md](research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md) (`PROPOSED`), [VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md](research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md) (`PROPOSED`), [COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md](research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) (`PROPOSED`)

---

## 1. Dual Mission of Atlas Engineering Patterns

Atlas Engineering Patterns serves **two coupled engineering missions** across educational, research, and laboratory stand development:

### Mission A — Preliminary Engineering Planning (`PROPOSED` End-to-End Framing + `SOURCE-CONFIRMED` Composition Core)
Transform an initial human or agent request for an engineering stand—even when incomplete, ambiguous, or missing hardware/numerical parameters—into a **structured, transparent preliminary engineering plan**. This plan organizes subsystems, candidate UI/control patterns, task order, dependencies, explicit assumptions, missing information, and capability boundaries (`CAN_EXECUTE`, `NEEDS_INPUT`, `NEEDS_EXTERNAL_EXPERTISE`) so engineers and specialized agents know what can proceed now and what requires clarification or specialist review.

### Mission B — Cumulative Engineering Knowledge Acquisition (`SOURCE-CONFIRMED` Core + `PROPOSED` Maturity Alignment)
Continuously accumulate, structure, verify, and refine reusable engineering knowledge from completed stand builds, experimental runs, failure logs, and authoritative literature. Rather than treating every new stand as a one-off project, Atlas separates stand-specific configurations and codebases (`cfg-*`, `impl-*`) from generalized building blocks (`prim-*`, `pat-*`) and empirical evidence (`evid-*`) so verified lessons transfer safely across laboratories without over-claiming universality.

```
   +-----------------------------------------------------------------------+
   |  MISSION A: PRELIMINARY ENGINEERING PLANNING                          |
   |  Initial Request -> ECL Decomposition & Domain Context ->             |
   |  Atlas Retrieval -> Preliminary Plan + Capability & Gap Escalations   |
   +-----------------------------------------------------------------------+
             |                                               ^
             | Drives stand build,                           | Feeds reusable
             | trials, & gap discovery                       | patterns & profiles
             v                                               |
   +-----------------------------------------------------------------------+
   |  MISSION B: CUMULATIVE KNOWLEDGE ACQUISITION                          |
   |  Completed Stands / Experiments / Literature -> Scope & Duplicate     |
   |  Screening -> cfg/impl Separation -> evid-* Backing -> Peer Review    |
   +-----------------------------------------------------------------------+
```

---

## 2. Mission A — Ten-Step Preliminary Engineering Planning Workflow

Preliminary planning bridges early engineering intent and executable detailed design. It follows ten explicit steps:

| Step | Planning Activity | Primary Subsystem / Artifact | Output / Decision |
| :---: | :--- | :--- | :--- |
| **1** | **Interpret the initial request** | ECL `request_identity` | Preserves verbatim `original_request` alongside agent `normalized_summary` without silent rewriting. |
| **2** | **Decompose the engineering problem** | ECL `four_q_model`, `domain_concepts` (9), `analytical_relations` (12) | Separates passive objects/properties/states (`WHAT`), accountable subjects (`WHO`), objectives (`WHY`), and mechanisms/actions (`HOW`). |
| **3** | **Identify major subsystems & components** | ECL `domain_concepts` + Atlas `domainCategory` | Partitions stand scope into workspace layout, telemetry presentation, controls/actuation, safety interlocks, guidance, and multi-screen coordination. |
| **4** | **Retrieve relevant principles, primitives, patterns & configs** | ECL `retrieval_projection` $\to$ Atlas `RetrievalEngine` / `pattern_lens` / `NHFG` | Identifies applicable `prim-*`, `pat-*`, `cfg-*`, and `NHFG` ergonomic principles, or logs `knowledgeGaps` when canonical coverage is absent. |
| **5** | **Propose candidate architectures & configurations** | Atlas `ComposedStandSolution` (`blueprint`, `tradeOffs`, `activeConflicts`) | Presents compatible candidate layout/control architectures with explicit advantages, disadvantages, and mutual conflict exclusions. |
| **6** | **Outline a preliminary sequence of tasks** | ECL Stage 8 (`METHOD_SELECTION`) + Planning Handoff | Orders pre-work: clarification of missing parameters $\to$ domain verification $\to$ calibration/interlock design $\to$ UI assembly $\to$ hardware/user testing. |
| **7** | **Identify dependencies, prerequisites & resource needs** | `REQUIRES`, `CONSTRAINS`, `ContextEnvelope`, `peripherals[]` | Enumerates required screens, physical peripherals (hardware E-stop, DAQ bus), domain profiles, and operational preconditions. |
| **8** | **Assess agent & team capabilities** | Capability Assessment (§5 below) | Classifies each planned work item as `CAN_EXECUTE`, `NEEDS_INPUT`, or `NEEDS_EXTERNAL_EXPERTISE`. |
| **9** | **Surface missing info, external consultations & human approvals** | ECL `uncertainty_and_conflict_register` + Atlas `lossLog` / `knowledgeGaps` | Lists concrete clarification prompts, domain specialist reviews, and safety approvals before detailed execution. |
| **10** | **Produce a structured planning handoff document** | Preliminary Planning Handoff (`PROPOSED`, §4) | Delivers a single auditable handoff separating confirmed facts, bounded assumptions, `UNKNOWN` gaps, and actionable next steps. |

### 2.1 Planning Under Incomplete Information (`CONFIRMED` Principle + `PROPOSED` Planning Rule)
Real engineering requests almost never arrive with every technical parameter settled. **Incomplete information does NOT forbid preliminary planning—provided incomplete slots are never silently fabricated:**
* **Permitted during preliminary planning:** Decomposing the stand, classifying candidate domains (`DomainContext`), identifying structural subsystems, surfacing candidate non-hazardous patterns (`RETRIEVAL_ALLOWED_WITH_WARNINGS` or `PARTIAL_RETRIEVAL_ONLY` via `capability_probe_tags`), outlining task sequence, and listing exact `UNKNOWN` parameters (`screens_count`, `sampling_rate_hz`, `estop_latency_ms`, `userLevel`).
* **Strictly prohibited:** Coercing `UNKNOWN` into default numbers (`screensCount = 1`, `0.0`, guessed E-stop latencies), promoting `SPECULATIVE` assumptions into `hardConstraints`, claiming regulatory compliance from a domain label, or projecting UI layouts for `HAZARD_RATED` / safety-gated actuation when `SAFETY_CRITICAL` prerequisites are `OPEN` (`RETRIEVAL_BLOCKED`).

---

## 3. Mission B — Seven-Step Cumulative Engineering Knowledge Acquisition Cycle

Knowledge in Atlas grows through disciplined extraction rather than ad-hoc appending:

1. **Source Intake:** Capture lessons from completed laboratory stands, operational failure logs, longitudinal student/operator trials, experimental prototypes, or authoritative literature/standards (`NHFG` sources).
2. **Scope & Boundary Screening:** Filter submissions through `IngestionEngine` (`docs/KNOWLEDGE_LIFECYCLE.md` Stage 1) to ensure only stand interface, telemetry, control, safety-interlock, or domain-context profiles enter—rejecting unrelated general software or physics-solver bloat.
3. **Instance vs. Abstraction Separation (Non-Promotion Rule):** Separate the specific physical/software deployment (`cfg-*`, `impl-*`) from candidate reusable mechanisms (`pat-*`, `prim-*`). **A single working stand implementation (`impl-*`) or configuration (`cfg-*`) NEVER proves universal applicability of a pattern (`pat-*`) or primitive (`prim-*`).** *(When extracting reusable knowledge from analytical or mathematical stands with coupled equations, designers may optionally apply the `PROPOSED` [Formula–Relation Separation Pattern (FRSP)](research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md) to separate local computation formulas from systemic invariants before documentation or formal checking.)*
4. **Duplicate, Alternative & Conflict Screening:** Screen candidate tokens against existing records (`FLAG_DUPLICATE`), establish `ALTERNATIVE_TO` / `SPECIALIZES` trade-offs, and explicitly record `CONFLICTS_WITH` incompatibilities (e.g., novice steppers vs. dual-operator HV interlocks).
5. **Evidence & Counter-Example Attachment:** Link empirical studies, reaction-time/error measurements, failure reports, or formal verification outputs (`evid-*`) via `VERIFIED_BY`, preserving negative bounds (`knownLimitations`, `untestedBoundaries`) alongside successes.
6. **Human Peer Review & Canonical Merge:** Treat interactive UI ingestion as a client-side sandbox only; promote validated records into `src/atlas/canonicalData.ts` (or curated domain packs) strictly through version-controlled human peer review.
7. **Continuous Lifecycle Revision:** Advance status (`SPECIFIED` $\to$ `IMPLEMENTED` $\to$ `TESTED` $\to$ `MEASURED` / `INDEPENDENTLY_VERIFIED`) as cross-stand evidence accumulates, or mark `DEPRECATED` when superseded or falsified.

---

## 4. End-to-End Conceptual Pipeline & ECL vs. Atlas Responsibility Split

The repository aligns pre-retrieval cognition (`ECL`) and deterministic retrieval/composition (`Atlas Core` + `Pattern Lens`) inside one sequential pipeline:

```
[1. Initial Request]
        |
        v
[2. ECL Problem Decomposition]         <-- Owned by ECL (L0: 4Q, 9 Concepts, 12 Relations, Epistemic Tuple)
        |
        v
[3. Domain & Context Identification]   <-- Owned by ECL (L1-L3: 4-Axis DomainContext, ContextEnvelope, Register)
        |                                  (Gates safety & blocks unsafe projection -> null)
        v
[4. Atlas Knowledge Retrieval]         <-- Owned by Atlas Core & Pattern Lens (L4: KnowledgeGraph, RetrievalEngine,
        |                                  pattern_lens, NHFG; strictly unchanged)
        v
[5. Preliminary Engineering Plan]      <-- Proposed Joint Handoff (Subsystems, ComposedStandSolution, Task Order,
        |                                  Dependencies, Explicit Assumptions & Unknowns)
        v
[6. Capability & Information Gap       <-- Proposed Joint Assessment (CAN_EXECUTE / NEEDS_INPUT /
    Assessment]                            NEEDS_EXTERNAL_EXPERTISE + Register/knowledgeGaps)
        |
        v
[7. Human / Specialist / Agent Review] <-- Mandatory External Gate (Clarifications, Domain Sign-Off, Build,
                                           and Mission B Feedback back into Knowledge Acquisition)
```

### Responsibility Boundary Table
| Concern | Owned By ECL (Pre-Retrieval) | Owned By Atlas Core / Pattern Lens | Owned By Human / External Specialist |
| :--- | :--- | :--- | :--- |
| **Unstructured prompt parsing & 4Q framing** | **Primary** (`request_identity`, `four_q_model`) | Out of scope | Supplies clarifications |
| **Scientific, subject, application & regulatory classification** | **Primary** (`DomainContext` Axes A–D, intersections) | `StandPurpose`, `UserLevel`, `NHFG` ergonomics | Approves domain applicability & legal compliance |
| **Epistemic qualification & missing-data ledger** | **Primary** (`EpistemicTuple`, `uncertainty_and_conflict_register`) | `epistemicProvenance`, `lossLog`, `UNKNOWN` inventory | Resolves `OPEN` items & validates assumptions |
| **Deterministic pattern composition & conflict checking** | Emits safe `retrieval_projection` only | **Primary** (`RetrievalEngine`, `KnowledgeGraph`, `pattern_lens`) | Approves final stand architecture |
| **Capability fit & engineering sign-off** | Supplies `domain_knowledge_requirements` | Supplies `knowledgeGaps` & `evidenceStatus` | **Final authority** on hardware safety & execution |

### Proposed Preliminary Engineering Plan Output Schema (`PROPOSED` Contract Gap)
> **Architectural Honesty Note:** `ProblemDecompositionSpec v0.1` (`PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json`) covers Steps 1–3 (`retrieval_projection`), and `ComposedStandSolution` (`src/atlas/types.ts`) covers Atlas UI composition (Step 4). A unified downstream `PreliminaryPlan` handoff wrapper (Steps 5–6) is **`PROPOSED` in documentation only** and is not yet implemented in TypeScript schemas or JSON Schema.

When assembled conceptually, a Preliminary Engineering Plan handoff clearly separates:
1. **`interpreted_goal`**: Verbatim request + normalized summary (`EXPLICIT` vs `BOUNDED_INFERENCE`).
2. **`domain_and_context`**: 4-axis `DomainContext`, `domain_resolution_status`, and 5-dimension `ContextEnvelope`.
3. **`subsystems_and_components`**: Partitioned hardware/UI/analytical subsystems and 9-concept `domain_concepts`.
4. **`retrieved_patterns_and_primitives`**: Eligible `pat-*`, `prim-*`, `NHFG` guidance, and `evidenceStatus`.
5. **`candidate_configurations`**: Compatible `cfg-*` / `blueprint` options, trade-offs, and `CONFLICTS_WITH` exclusions.
6. **`preliminary_task_sequence`**: Ordered engineering tasks (clarification $\to$ domain verification $\to$ design $\to$ build $\to$ test).
7. **`dependencies_and_resources`**: `REQUIRES`/`CONSTRAINS` links, display/DAQ peripherals, and external tools (e.g., UMFP, CAD/ODE kernels).
8. **`capability_assessment`**: Per-task `(A) requirements`, `(B) agent availability`, and `(C) CAN_EXECUTE | NEEDS_INPUT | NEEDS_EXTERNAL_EXPERTISE` verdict (§5).
9. **`assumptions_and_unknowns`**: Explicit `ASSUMPTION` statements, `UNKNOWN` parameters, and non-silent `Register` entries.
10. **`required_human_and_specialist_escalations`**: Concrete questions, domain reviews, and hardware safety approvals needed before execution.

---

## 5. Task-Level Capability Assessment Framework (`PROPOSED`)

Before an agent or team acts on any task inside a preliminary plan, Atlas/ECL separates **three distinct dimensions**:

1. **(A) Task Requirements:** Subject domains (`DomainContext`), required 10-facet `DomainKnowledgeProfile` coverage, hardware peripherals, hazard tier, precision/calibration rules, and verification norm (proof vs. simulation vs. empirical trial).
2. **(B) Agent Available Knowledge, Tools & Permissions:** Curated canonical entities/packs actually present, verified external tools connected (e.g., symbolic parser, DAQ testbench), and permitted authority boundaries.
3. **(C) Task-Specific Fit Classification:** Evaluated per task—**never collapsed into a single numeric competence score** and **never inferred solely from a domain name** (*domain classification $\neq$ agent competence*):

| Task Fit Status | Exact Meaning | Allowed Action | Mandatory Output Obligations |
| :--- | :--- | :--- | :--- |
| **`CAN_EXECUTE`** | Task requirements are within verified canonical/profile coverage, required inputs are present, and no safety/authority gate is violated. | Execute deterministic composition, schema checks, or bounded software generation. | Cite exact canonical IDs, constraints, and `evidenceStatus` / limitations. |
| **`NEEDS_INPUT`** | The agent understands the structural/domain pattern space, *but* mandatory user or physical parameters (`screensCount`, `userLevel`, `sampling_rate_hz`, `estop_latency_ms`) are `UNKNOWN` or `AMBIGUOUS`. | Continue universal decomposition and optional non-gated capability discovery (`WARN_ONLY`); pause affected configuration projection. | Emit exact `required_resolution_action` questions; zero silent defaults. |
| **`NEEDS_EXTERNAL_EXPERTISE`** | The task exceeds verified domain knowledge (`INSUFFICIENT_DOMAIN_KNOWLEDGE`), requires hardware safety certification (`SIL`/`PL`/pressure codes), physical experimentation, or formal mathematical proof outside connected tools. | **Abstain** from specialized parameter synthesis or compliance claims (`RETRIEVAL_BLOCKED` / `PARTIAL_RETRIEVAL_ONLY`). | Name the required specialist discipline, missing evidence/standard, and external verification boundary. |

---

## 6. Knowledge Model Integration & Proposed Maturity Progression Analysis

### 6.1 Roles of the Five Canonical Entity Classes Across Both Missions
| Class | Prefix | Role in Mission A (Preliminary Planning) | Role in Mission B (Knowledge Acquisition) | Key Boundary |
| :--- | :--- | :--- | :--- | :--- |
| **Primitive** | `prim-*` | Atomic UI/interaction building blocks mapped to layout zones. | Extracted when a low-level widget/mechanism recurs independently across stands. | Self-contained; no complex domain business logic. |
| **Pattern** | `pat-*` | Reusable design solutions matched to user level, purpose, screens, and constraints. | Generalized only after recurring interface problems and trade-offs are articulated. | Never auto-validated by a single prototype. |
| **Configuration** | `cfg-*` | Reference stand assemblies illustrating compatible `pat-*` + `prim-*` recipes. | Captures concrete multi-subsystem stand compositions for specific stand types. | Stand-specific; references patterns rather than duplicating them. |
| **Implementation** | `impl-*` | Demonstrates target tech stacks (`Web SPA`, `Qt/C++`, embedded) and hardware constraints. | Records actual running hardware/DAQ codebases and hardware-specific realities. | **One working `impl-*` never proves universal pattern generality.** |
| **Evidence** | `evid-*` | Distinguishes empirically backed recommendations from `PROPOSED`/`SPECIFIED` gaps. | Anchors trials, ergonomic metrics, audits, and failure logs via `VERIFIED_BY`. | Requires concrete units, sample/method disclosure, and citations. |

### 6.2 Compatibility Evaluation: Proposed Maturity Model vs. Existing Atlas Types (`PROPOSED`)
To support Mission B cumulative generalization without altering `src/atlas/types.ts`, a conceptual **5-stage cross-stand knowledge maturity progression** is proposed in documentation and evaluated against existing Atlas mechanisms:

| Proposed Maturity Stage *(Doc Proposal Only)* | Engineering Meaning | Relation to Existing `LifecycleStatus` (`src/atlas/types.ts`) | Relation to `EvidenceEntity` (`evid-*`) & ECL `EpistemicTuple` |
| :--- | :--- | :--- | :--- |
| **`OBSERVED`** | Phenomenon, problem, or workaround noted in one stand, lab run, or literature report. | Maps to early **`PROPOSED`** or field failure log before formalization. | `stance: HYPOTHESIS` or `ASSUMPTION`; `evid-*` absent or single `FAILURE_LOG` note; `verification_status: NOT_ASSESSED` or `UNVERIFIED`. |
| **`REPRODUCED`** | Same behavior or interface solution observed/run on $> 1$ trial or secondary setup under stated conditions. | Spans **`IMPLEMENTED`** / early **`TESTED`** across repeated runs. | Requires explicit context bounds (`ContextEnvelope`); `evid-*` begins tracking repeatability metrics (`SCENARIO_VERIFIED` / early trials). |
| **`VALIDATED`** | Controlled trials, ergonomic benchmarks, or external audits measure error rates, latency, or correctness against criteria. | Aligns with **`TESTED`**, **`MEASURED`**, and **`INDEPENDENTLY_VERIFIED`**. | Linked `evid-*` (`EMPIRICAL_TEST`, `ERGONOMIC_STUDY`, `OPERATOR_AUDIT`) via `VERIFIED_BY`; `EpistemicTuple` carries `EMPIRICALLY_VERIFIED` / `EXTERNALLY_VERIFIED`. |
| **`GENERALIZED`** | Applicability boundaries, trade-offs, and failure modes verified across distinct stands, domains, or `UserLevel` tiers. | **Gap in `LifecycleStatus`:** existing enum tracks single-entity state (`MEASURED`/`INDEPENDENTLY_VERIFIED`), not cross-stand breadth. | Requires multiple `cfg-*`/`impl-*` instantiations + explicit `CONFLICTS_WITH` / `applicability` bounds; cannot be inferred from 1 `impl-*`. |
| **`CANONICAL`** | Stable baseline specification in peer-reviewed canonical storage with clear provenance, trade-offs, and non-goals. | Corresponds to peer-reviewed inclusion in `canonicalData.ts` **combined with** `MEASURED`/`INDEPENDENTLY_VERIFIED` backing (note: new `PROPOSED`/`SPECIFIED` items in `canonicalData.ts` are *structurally canonical* in storage while remaining *epistemically provisional*!). | Full `VERIFIED_BY` lineage; deprecation path preserved (`DEPRECATED` if later falsified or superseded). |

**Key Architectural Conclusion:** Existing `LifecycleStatus` (`PROPOSED`, `SPECIFIED`, `IMPLEMENTED`, `TESTED`, `MEASURED`, `INDEPENDENTLY_VERIFIED`, `DEPRECATED`) tracks **per-record engineering maturity**, whereas the proposed `OBSERVED -> REPRODUCED -> VALIDATED -> GENERALIZED -> CANONICAL` scale tracks **cross-stand epistemic generalization**. Keeping them conceptually distinct—and keeping the 5-stage scale strictly as a **documentation proposal**—avoids schema breakage while making clear why a single `IMPLEMENTED` record is not `GENERALIZED` and why a newly ingested `PROPOSED` record in `canonicalData.ts` is not empirically `VALIDATED`.

---

## 7. Role of Domain Awareness, Strict Scope Boundaries & Explicit Non-Goals

### 7.1 Role of Domain Awareness (`DomainContext`)
All four separated axes in [DOMAIN_CONTEXT_MODEL.md](research/engineering-cognition/DOMAIN_CONTEXT_MODEL.md) govern preliminary planning without polluting Atlas `KnowledgeGraph`:
* **Axis A (`scientific_disciplines`)** and **Axis B (`primary_domain` / `secondary_domains`)**: Prevent cross-discipline term conflation (e.g., *stability* in geometry vs. mechanics vs. control theory), select valid methods, and govern cross-domain intersections.
* **Axis C (`application_domain`)**: Aligns stand pedagogy vs. research vs. industrial usage (`EDUCATIONAL_STAND` $\to$ `UserLevel` / `StandPurpose` eligibility).
* **Axis D (`regulatory_context`)**: Tracks hazard tiers (`NONE` .. `HAZARD_RATED`) and explicit standard citations (`compliance_status` stays `UNVERIFIED`/`UNKNOWN` unless independently verified).

### 7.2 Explicit Scope Boundaries & Non-Goals (`CONFIRMED` Safeguards)
Atlas Engineering Patterns and the Engineering Cognition Layer are **explicitly NOT**:
1. **NOT a universal engineering expert system:** Atlas does not contain complete physics, chemistry, thermodynamics, or structural-mechanics solvers; missing `DomainKnowledgeProfile` data triggers explicit abstention (`INSUFFICIENT_DOMAIN_KNOWLEDGE`).
2. **NOT a replacement for domain specialists or responsible engineers:** Preliminary plans and capability gaps exist specifically to coordinate human engineers and specialists, not replace engineering judgment.
3. **NOT a regulatory certification or functional-safety authority:** Interface patterns (`prim-emergency-estop-banner`, `pat-dual-operator-safety-interlock`) participate alongside certified hardware safety relays; software never certifies ISO 13849-1, IEC 62061, or pressure-vessel compliance.
4. **NOT a guarantee of pattern correctness or universal applicability:** Every retrieved pattern carries explicit `lifecycleStatus`, `evidenceStatus`, `tradeOffs`, and `knownLimitations`; `PROPOSED` or `HEURISTIC_MATCH_ONLY` outputs remain unverified until validated in context.
