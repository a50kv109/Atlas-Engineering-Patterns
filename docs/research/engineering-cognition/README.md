# Engineering Cognition Layer (ECL) — Methodological Research Overview

**Initiative:** Atlas Engineering Patterns — Engineering Cognition Layer (ECL)  
**Version:** `v0.2.1-draft` (Stage R2.1 — Formal Contract Refinement: Machine Schema, Domain Registry Boundaries, BL-07 Policy & Cross-Agent Validation Protocol)  
**Status:** `PRELIMINARY` / `PROPOSED` (Research & Contract Design Mode — zero canonical or runtime modifications)  
**Baseline Audited:** Atlas Engineering Patterns (`56` canonical records, `114/114` TS assertions, `34/34` Python tests)  

---

## 1. Research Purpose & Motivation

**Atlas Engineering Patterns** provides a deterministic ontology (`prim-*`, `pat-*`, `cfg-*`, `impl-*`, `evid-*`), a Knowledge Graph (`src/atlas/graphEngine.ts`), a stand-interface composition engine (`src/atlas/retrievalEngine.ts`), a Python verification engine (`pattern_lens/`), an ingestion gatekeeper (`src/atlas/ingestionEngine.ts`), and normative human-factors guidance (`NHFG`).

However, inspecting the current architecture reveals a **pre-retrieval cognitive gap**:
- `RetrievalEngine.composeSolution(query: StandRequirementQuery)` and `pattern_lens` begin *only after* an agent or engineer has already formulated structured stand parameters (`purpose`, `userLevel`, `requiredCapabilities`, `screensCount`, `peripherals`, `hardConstraints`).
- Neither subsystem guides an AI agent on **how to decompose an unstructured engineering request**, resolve the **governing subject domain(s)** (`DomainContext` + `DomainKnowledgeProfile`), separate facts/assumptions/unknowns, or safely gate retrieval projection before querying Atlas.

The **Engineering Cognition Layer (ECL)** investigates structured, reusable methodological artifacts that bridge the gap between an unstructured engineering problem and deterministic Atlas stand composition—**serving as the pre-retrieval problem decomposition and domain-identification front end for Atlas's Preliminary Engineering Planning mission without turning Atlas into a general-purpose AI framework, universal mathematical solver, or unconstrained knowledge ontology.** See [../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md) and [../../ATLAS_MISSION_ALIGNMENT_AUDIT.md](../../ATLAS_MISSION_ALIGNMENT_AUDIT.md).

---

## 2. Safeguards & Strict Non-Goals

In full alignment with existing Atlas boundaries (`docs/ARCHITECTURE.md`, `docs/ONTOLOGY.md`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`):

1. **No Canonical Mutation:** Nothing in `docs/research/engineering-cognition/` modifies `src/atlas/canonicalData.ts` (`56` entities), `src/atlas/types.ts`, `src/atlas/graphEngine.ts`, `src/atlas/retrievalEngine.ts`, `pattern_lens/`, or existing `DRA`/`VADP` contracts.
2. **Epistemic Honesty:** All proposed methodologies, taxonomies, contracts, and pattern candidates carry `PROPOSED` status with zero fabricated empirical claims (`evidenceIds: []`).
3. **Scope Discipline:** Pure cognitive methodologies and domain models are classified as `Methodology`, `Taxonomy`, or `Contract`—never forced artificially into canonical `pat-*` UI pattern slots unless they solve a genuine, recurring stand-interface problem.

---

## 3. Research Documentation Map

| Document | Research Focus | Primary Output |
| :--- | :--- | :--- |
| [FOUR_Q_DECOMPOSITION.md](FOUR_Q_DECOMPOSITION.md) | **Direction A:** Minimal Two-Level 4Q + `ContextEnvelope` (`WHAT?`, `WHO?`, `WHY?`, `HOW?`) | Structured decomposition procedure, `WHO` vs `Subject` boundary, contextual `WHO = UNKNOWN` blocking, and `ContextEnvelope` |
| [GEOMETRICAL_LOGICS.md](GEOMETRICAL_LOGICS.md) | **Direction B:** Three Complementary Analytical Perspectives (`L_const`, `L_inv`, `L_alg`) | Heterogeneous analytical perspectives for geometric stands, closed-loop interaction, Atlas alignment, and boundary assessment |
| [JUDGMENT_DECOMPOSITION.md](JUDGMENT_DECOMPOSITION.md) | **Direction C:** Revised Decomposition of Engineering Judgments | 3-layer 9-concept domain taxonomy (Structural, Dynamic, Normative & Commitment) + orthogonal 5-field Epistemic Qualification tuple |
| [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md) | **Direction D:** Revised Analytical Relationship Taxonomy | 12 pre-retrieval problem relations (`DERIVED_FROM` typed via `derivation_kind`; `UNRESOLVED_DEPENDENCY` moved to Uncertainty Register) isolated from `RELATION_RULES` |
| [ENGINEERING_REASONING_PIPELINE.md](ENGINEERING_REASONING_PIPELINE.md) | **Direction E:** Domain-Aware 10-Stage Reasoning Pipeline | End-to-end cognitive flow placing Domain Context & Knowledge Profile ahead of specialized methods, `RetrievalEngine`, `DRA`, and `VADP` |
| [PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md) | **Classification & Candidates:** Knowledge Typing & 17-Field Specifications | Strict separation of `Methodology`/`Framework`/`Taxonomy`/`Contract` vs `pat-*` candidates + narrowed `pat-construction-dependency-inspector` APPM v0.1 draft |
| [VALIDATION_AND_OPEN_QUESTIONS.md](VALIDATION_AND_OPEN_QUESTIONS.md) | **Practical Validation:** Initial Scenarios, Risks & Roadmap | Initial Scenarios A–C, architectural risks, and staged R1–R4 roadmap |
| [CRITICAL_AUDIT_R1_1.md](CRITICAL_AUDIT_R1_1.md) | **Stage R1.1 Critical Audit:** Independent Methodological Review | Adversarial stress-test of ECL v0.1, simulated consistency analysis, and `READY_WITH_REVISIONS` verdict |
| [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md) | **Stage R1.2 Refined Model:** Methodological Corrections | Resolved 4Q + `ContextEnvelope`, 9-concept + orthogonal epistemic model, 6 edge-case stress tests, and `READY_FOR_R2` gate |
| [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md) | **Stage R2 Domain Architecture:** L0–L4 Competence & `DomainContext` | 4 classification axes, poly-hierarchical domain intersections, 10-facet `DomainKnowledgeProfile`, and domain safety gates |
| [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md) | **Stage R2 Conceptual Contract:** `ProblemDecompositionSpec v0.1` | Full field inventory, contextual `WHO`/safety projection rules, 8 scenarios (A–H), 14 architectural answers, and `CONTRACT_READY_WITH_REVISIONS` gate |
| [PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json](PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json) | **Stage R2.1 Machine Schema:** JSON Schema Draft 2020-12 | Machine-readable contract for `ProblemDecompositionSpec v0.1` (`additionalProperties: false`, epistemic tuples, `UNKNOWN`/`N/A`, gate truth tables) |
| [fixtures/README.md](fixtures/README.md) | **Stage R2.1 Test Fixtures:** Valid & Invalid JSON Suite | `4` valid + `7` invalid JSON fixtures testing structural JSON Schema rules vs. Layer B semantic engineering validation boundaries |
| [DOMAIN_KNOWLEDGE_REGISTRY_SPEC.md](DOMAIN_KNOWLEDGE_REGISTRY_SPEC.md) | **Stage R2.1 Registry Boundaries:** `DomainKnowledgeProfile` Governance | Six-layer registry architecture, provenance/version/applicability/authority metadata, lookup protocol, and anti-hallucination abstention rules |
| [BL07_CAPABILITY_NORMALIZATION_POLICY.md](BL07_CAPABILITY_NORMALIZATION_POLICY.md) | **Stage R2.1 Retrieval Normalization:** `BL-07` Capability Policy | Pre-retrieval tag normalization preserving raw phrases, provenance, 6 mapping statuses, ambiguity, and out-of-scope boundaries |
| [CROSS_AGENT_VALIDATION_PROTOCOL.md](CROSS_AGENT_VALIDATION_PROTOCOL.md) | **Stage R2.1 Empirical Protocol:** Cross-Agent Multi-LLM Test Design | 10-task frozen corpus (`TASK-A..J`), $\ge 3$ independent LLMs protocol, semantic agreement metrics, and pass thresholds (`NOT_YET_EXECUTED`) |
| [STAGE_R2_1_COMPLETION_AUDIT.md](STAGE_R2_1_COMPLETION_AUDIT.md) | **Stage R2.1 Completion Audit:** Independent Verification Gate | Audits schema draft & validator limits, `11` fixtures, canonical `BL-07` tags, registry separation, and `R2_1_COMPLETE_WITH_LIMITATIONS` verdict |
| [STAGE_R2_2_INDEPENDENT_VALIDATION_REPORT.md](STAGE_R2_2_INDEPENDENT_VALIDATION_REPORT.md) | **Stage R2.2 Independent Validation:** `Ajv2020` & Cross-Agent Audit | Standards-compliant `Ajv2020 8.20.0` Draft 2020-12 validation of `11` fixtures, Layer B cross-refs, `0/3` LLM runtime disclosure, and **`R2_2_COMPLETE_WITH_LIMITATIONS`** verdict |
| [FORMULA_RELATION_SEPARATION_PATTERN.md](FORMULA_RELATION_SEPARATION_PATTERN.md) | **Methodological Extension (`PROPOSED`):** Formula–Relation Separation Pattern (FRSP) | Optional stand-modeling methodology separating standalone computational formulas (`F`) from systemic cross-entity relations (`R`), dependency graph $G = (F \cup R, E)$, and proof-vs-verification separation |

---

## 4. High-Level Architectural Fit

```
[Unstructured Engineering Request]
               |
               v
+-----------------------------------------------------------------------+
|  L0–L3: ENGINEERING COGNITION LAYER (ECL — Pre-Retrieval Contract)    |
|  - L0 Universal: 4Q (WHAT/WHO/WHY/HOW), 9 Concepts, Epistemic Tuple   |
|  - L1 Domain Context: 4 Axes, Poly-Hierarchy & Domain Intersections   |
|  - L2 Domain Reasoning: 10-Facet DomainKnowledgeProfile & Relations   |
|  - L3 Stand Requirements: ContextEnvelope, Register, Safe Projection  |
+-----------------------------------------------------------------------+
               |  Retrieval Projection (ALLOWED / WITH_WARNINGS / PARTIAL / BLOCKED->null)
               v
+-----------------------------------------------------------------------+
|  L4: ATLAS CORE & PATTERN LENS (Existing Deterministic Composition)   |
|  - KnowledgeGraph (56 entities, 8 relation rules)                     |
|  - RetrievalEngine / pattern_lens + NHFG Normative Layer              |
+-----------------------------------------------------------------------+
               |  Runtime Reasoning & Visual Investigation Inside Stand
               v
+-----------------------------------------------------------------------+
|  DRA (pat-deterministic-reasoning-anchor) & VADP (pat-visual-...)     |
|  - Tool-verified facts vs interpretations vs hypotheses; external     |
|    tools (e.g., UMFP FormulaPassport, domain solvers)                 |
+-----------------------------------------------------------------------+
               |  Mission A: Preliminary Plan & Capability Fit (PROPOSED)
               v
+-----------------------------------------------------------------------+
|  PRELIMINARY PLANNING & CAPABILITY HANDOFF (Documentation Proposal)   |
|  - Task Fit: CAN_EXECUTE / NEEDS_INPUT / NEEDS_EXTERNAL_EXPERTISE     |
|  - Human/Specialist Review -> Mission B Knowledge Acquisition Loop    |
+-----------------------------------------------------------------------+
```
