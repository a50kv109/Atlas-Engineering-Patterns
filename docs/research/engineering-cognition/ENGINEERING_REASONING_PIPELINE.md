# Research Direction E: Domain-Aware Engineering Reasoning Pipeline (Stage R2)

**Status:** `PROPOSED` / `PRELIMINARY` (`Framework` / Methodological Workflow — Updated for **Stage R2**)  
**Scope:** Pre-retrieval domain-aware cognition, Atlas composition orchestration, and post-composition verification handoff.  
**Related Documents:** [README.md](README.md), [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md), [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md), [FOUR_Q_DECOMPOSITION.md](FOUR_Q_DECOMPOSITION.md), `docs/PATTERN_DRA.md`, `docs/PATTERN_VADP.md`, `docs/RETRIEVAL_AND_COMPOSITION.md`, `pattern_lens/aam_gateway.py`

---

## 1. Purpose & Non-Duplication Design

The **Domain-Aware Engineering Reasoning Pipeline** links raw engineering problem intake to Atlas's deterministic composition (`RetrievalEngine` / `pattern_lens`), runtime reasoning safeguards (`DRA` / `VADP`), and canonical ingestion (`IngestionEngine`).

Its primary design rules are **domain gating ahead of specialization** and **zero responsibility overlap**:
- **ECL L0–L3 (Stages 1–10 below)** **precedes** Atlas composition: it turns an unstructured human request into a bounded, domain-aware, provenance-tagged `ProblemDecompositionSpec v0.1` and emits a deterministic `retrieval_projection` (`RETRIEVAL_ALLOWED`, `RETRIEVAL_ALLOWED_WITH_WARNINGS`, `PARTIAL_RETRIEVAL_ONLY`, or `RETRIEVAL_BLOCKED`).
- **Atlas Core & Pattern Lens (Downstream of Stage 10)** executes **deterministic architectural composition** and hard-constraint filtering (already implemented).
- **DRA & VADP** govern **runtime deterministic anchoring and visual discovery** once a formalizable fragment or active stand investigation loop executes.
- **Ingestion & Peer Review** governs **knowledge extraction and human-approved promotion** of genuine missing `pat-*` / `prim-*` candidates.

---

## 2. Ten-Stage Domain-Aware Pipeline Specification (ECL L0–L3)

*(Evaluated in [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) §7; Stages 3–4 may combine on simple single-domain stands, and Stage 5 may co-execute with Stage 4 once physical vs. pure-math domain boundaries are known.)*

| Stage | Layer | Primary Operation | Primary Artifact / Output | Epistemic & Safety Gate |
| :---: | :--- | :--- | :--- | :--- |
| **1. `REQUEST_IDENTIFICATION`** | **L0** | Preserve verbatim `original_request`, language, request source, and Atlas stand-interface scope triage. | `request_identity` + Scope Verdict | Reject/re-route out-of-scope requests (`UNSUPPORTED_DOMAIN`); never rewrite intent silently. |
| **2. `UNIVERSAL_4Q_DECOMPOSITION`** | **L0** | Extract initial `WHAT`, strictly agentive `WHO` (`who_status`), `WHY`, and `HOW`. | Initial `four_q_model` | Permit `WHO = UNKNOWN` with contextual evaluation rather than blanket blocking or inventing actors. |
| **3. `PRELIMINARY_DOMAIN_IDENTIFICATION`** | **L1** | Identify all 4 separated axes (`scientific_disciplines`, `primary_domain`, `secondary_domains`, `application_domain`, `regulatory_context`). | Preliminary `domain_context` | Never treat a generic domain label as verified safety compliance or complete domain knowledge. |
| **4. `DOMAIN_HIERARCHY_AND_INTERSECTION_RESOLUTION`** | **L1–L2** | Resolve subdomains, poly-hierarchical `domain_intersections[]` (4 ECL domain relation types), and `DomainKnowledgeProfile` coverage. | Resolved `domain_context` + Profile checks | Flag `INSUFFICIENT_DOMAIN_KNOWLEDGE` or `UNRESOLVED_DOMAIN_CLASSIFICATION` in Register; abstain from specialized advice if unresolved. |
| **5. `CONTEXT_ENVELOPE_ANALYSIS`** | **L1–L3** | Populate 5 contextual dimensions (`temporal_and_realtime`, `spatial_and_environmental`, `safety_and_regulatory`, `reversibility`, `operational_conditions`). | `context_envelope` | Distinguish `UNKNOWN` (`OMITTED_IN_INPUT` / `DECLARED_UNKNOWN`) from `NOT_APPLICABLE`; never default `screens_count = 1` or latency. |
| **6. `DOMAIN_SPECIFIC_CONCEPT_AND_CONSTRAINT_ANALYSIS`** | **L2** | Populate the 9 `domain_concepts` with domain-locked units, laws/invariants, and normative `Constraint`s (`origin_context_ref` / `origin_law_ref`). | `domain_concepts` | Keep descriptive `ContextEnvelope` distinct from prescriptive `Constraint`; forbid `SPECULATIVE` `hardConstraints`. |
| **7. `ANALYTICAL_RELATIONSHIP_ANALYSIS`** | **L2** | Emit the 12 typed ECL analytical relations (`DERIVED_FROM` with `derivation_kind`, `CAUSES`, `MEASURES`, etc.) and route unknown couplings to Register. | `analytical_relations` + Register (`UNRESOLVED_DEPENDENCY`) | Keep strictly outside Atlas `KnowledgeGraph` (`RELATION_RULES`); never force unknown correlation into `ASSERTED_FACT` `CAUSES`. |
| **8. `METHOD_SELECTION`** | **L2–L3** | Select `L_const`/`L_inv`/`L_alg`, VADP, ODE/FEM, or empirical calibration protocols bounded by `DomainKnowledgeProfile` verification norms. | Selected Methods & Verification Plan | Abstain from geometric perspectives on non-geometric stands; keep proof $\neq$ numerical check $\neq$ empirical measurement. |
| **9. `REQUIREMENT_FORMATION`** | **L3** | Finalize `uncertainty_and_conflict_register`, compute contextual `WHO`/safety blocking rules, and normalize capability tags (`BL-07` aware). | `uncertainty_and_conflict_register` + Gate | Surface `CONTRADICTION` (`CONFLICTING_CLAIM`) and safety omissions (`BLOCK_ALL_RETRIEVAL`). |
| **10. `RETRIEVAL_PROJECTION`** | **L3 $\to$ L4** | Emit deterministic `retrieval_projection` (`RETRIEVAL_ALLOWED`, `WITH_WARNINGS`, `PARTIAL_RETRIEVAL_ONLY`, or `RETRIEVAL_BLOCKED`). | `StandRequirementQuery` / probe tags / `null` | Pass only verified/eligible fields to `RetrievalEngine` / `pattern_lens`; emit `null` when blocked or mandatory scalars are `UNKNOWN`. |

---

## 3. How ECL Interacts with Existing Atlas Components

### 3.1 Relationship to `RetrievalEngine` (`src/atlas/retrievalEngine.ts`) & `pattern_lens`
* `RetrievalEngine.composeSolution()` and `pattern_lens` remain **unchanged** (`CONFIRMED`). They operate downstream of Stage 10 using only `retrieval_projection` outputs, preserving all `56` canonical entities and `KnowledgeGraph`'s 8 `RELATION_RULES`.

### 3.2 Relationship to `pat-deterministic-reasoning-anchor` (DRA)
* **Precedence:** ECL Stages 1–10 operate **before** runtime DRA execution on stand problems.
* **Complementary Division:** ECL structures *which domain laws, assumptions, and unknowns govern the problem*; DRA (`docs/PATTERN_DRA.md`) anchors formalizable runtime fragments in external deterministic tools (`TOOL_VERIFIED_FACT` vs `AGENT_INTERPRETATION` vs `AGENT_HYPOTHESIS`).

### 3.3 Relationship to `pat-visual-analytical-discovery` (VADP)
* **Double Coupling:** Stage 8 recognizes when visual multi-representation exploration (`pat-visual-analytical-discovery`) is warranted; inside VADP Stage 1 (`SYSTEM_DECOMPOSITION`), a stand session can reuse 4Q + Domain Knowledge Profile markers without altering VADP's 7-stage contract (`docs/PATTERN_VADP.md`).

### 3.4 Relationship to `pattern_lens/aam_gateway.py`
* `AAMGateway` enforces strict semantic refusal statuses (`NEEDS_CLARIFICATION`, `CONFLICT_DETECTED`, `UNSUPPORTED_DOMAIN`, `AAM_ERROR`). ECL Stages 1, 4, 9, and 10 supply the explicit methodological & domain-aware audit trail behind those exact refusal states.

### 3.5 Relationship to `IngestionEngine` & External UMFP
* Genuine UI `knowledgeGaps` discovered downstream of Stage 10 route to `IngestionEngine` (`src/atlas/ingestionEngine.ts`); symbolic formula AST/domain checks route externally to **UMFP** under DRA §5 (`docs/PATTERN_DRA.md`).

---

## 4. Iterative Backtracking Loops (`PROPOSED`)

1. **Domain Discovery Loop (Stage 6/8 $\to$ Stage 3–4):** When concept/method analysis reveals a coupled domain (e.g., thermal noise or Nyquist anti-aliasing in a mechanical stand), re-enter Stage 3–4 to add `secondary_domains[]` and `domain_intersections[]`.
2. **Clarification Loop (Stage 10 $\to$ Stage 2/4/5):** When `RETRIEVAL_BLOCKED` or `PARTIAL_RETRIEVAL_ONLY` fires, return `required_resolution_action` prompts and resume cleanly upon user answer.
3. **Post-Verification Discovery Loop (`DRA`/`VADP` $\to$ Stage 3/6):** If empirical trials or external verification falsify an `ASSUMPTION`, re-enter Stage 3 or Stage 6 with updated domain bounds.

---

## 5. Position Within Atlas's Dual Mission (`PROPOSED`)

In [../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md), this 10-stage ECL pipeline executes the upstream **Problem Decomposition** and **Domain & Context Identification** phases of **Mission A (Preliminary Engineering Planning)**—even when technical parameters are incomplete—feeding downstream Atlas retrieval, candidate configuration synthesis, task-level capability assessment (`CAN_EXECUTE | NEEDS_INPUT | NEEDS_EXTERNAL_EXPERTISE`), and human/specialist review. Verified lessons, configurations, and empirical evidence (`evid-*`) from executed stands feed back into **Mission B (Cumulative Knowledge Acquisition)** via `IngestionEngine` and peer review.
