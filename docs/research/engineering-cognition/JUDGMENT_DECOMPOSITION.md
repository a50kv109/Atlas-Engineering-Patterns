# Research Direction C: Decomposition of Engineering Judgments

**Status:** `PROPOSED` / `PRELIMINARY` (`Taxonomy` — Updated for **ECL v0.1.2 / Stage R1.2**)  
**Scope:** Structured vocabulary and orthogonal epistemic qualification for decomposing engineering claims and requirements before Atlas retrieval.  
**Related Documents:** [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md), [FOUR_Q_DECOMPOSITION.md](FOUR_Q_DECOMPOSITION.md), [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md), `docs/PATTERN_DRA.md`, `docs/NHFG_DATA_MODEL.md`

---

## 1. Problem Statement

Engineering requests mix physical facts, human roles, desired goals, operational constraints, unverified assumptions, and final decisions inside a single sentence (e.g., *"Students need a dual-screen oscilloscope stand that automatically proves resonance frequency using a Kalman filter"*). If an AI agent treats that sentence as one flat requirement string, `RetrievalEngine` performs brittle substring matching (`HEURISTIC_MATCH_ONLY`) and misses hidden safety conflicts, missing evidence, or implicit assumptions.

Following Stage R1.1 audit critique, ECL v0.1.2 replaces the initial 15-category flat list with **9 core domain concepts partitioned across three layers**, plus an **orthogonal 5-field Epistemic Qualification Model** (removing `Evidence`, `Assumption`, and `Hypothesis` from mutually exclusive noun buckets).

---

## 2. Three-Layer Domain Model + Orthogonal Epistemic Axis

```
+-------------------------------------------------------------------------+
| LAYER 1 — STRUCTURAL (What exists & snapshots)                          |
|   Object | Subject | Property | State                                   |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| LAYER 2 — DYNAMIC (What executes & coordinates)                         |
|   Action (atomic) | Mechanism (coordinated rule/workflow)               |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| LAYER 3 — NORMATIVE & ENGINEERING COMMITMENT (Why, bounds & choice)     |
|   Purpose | Constraint | Decision                                       |
+-------------------------------------------------------------------------+

          === QUALIFIED ORTHOGONALLY BY EPISTEMIC TUPLE ===
  grounding | provenance | stance | assumption_refs[] | verification_status
```

---

## 3. The 9 Core Domain Concepts & Disposition of Retired v0.1 Terms

### 3.1 Core Domain Concepts (`9` Total)

| Concept | Layer | Precise Definition & Scope Boundary |
| :--- | :--- | :--- |
| **`Object`** | Layer 1 (Structural) | Passive physical, geometric, or data entity being observed, constructed, or acted upon (sensor, airfoil, triangle, signal buffer). |
| **`Subject`** | Layer 1 (Structural) | Agentive entity exercising intent, control, interpretation, or authorization (`UserLevel`, operator, safety authority, AI gateway). *(Distinct from 4Q `WHO`, which points to `Subject` IDs or logs contextual `UNKNOWN`.)* |
| **`Property`** | Layer 1 (Structural) | Intrinsic or measured static descriptor/schema of an `Object`/`Subject` with explicit domain and engineering unit (voltage `V`, length `mm`, `supportsTouch`). |
| **`State`** | Layer 1 (Structural Snapshot) | Instantiated snapshot of `Property` values and relation statuses at a declared time/step (must support `NO_DATA` / `UNKNOWN`). |
| **`Action`** | Layer 2 (Dynamic) | Single atomic operation performed by a `Subject` or runtime on an `Object` without internal verification branching (adjust slider, trigger capture). |
| **`Mechanism`** | Layer 2 (Dynamic) | Coordinated rule or workflow binding `Action`s, `ActivationPredicate`s, and `Constraint`s (corresponds to Atlas pattern-level behavior, e.g., *Preview–Validate–Commit*). |
| **`Purpose`** | Layer 3 (Normative & Commitment) | Teleological objective explaining *why* a stand, pattern, or action exists (`StandPurpose`, research/pedagogical goal). *(Moved out of "Dynamic" in R1.2.)* |
| **`Constraint`** | Layer 3 (Normative & Commitment) | Mandatory invariant or prohibition (`never coerce null to 0.0`, `minScreens >= 2`); may cite `origin_context_ref` (`ContextEnvelope`) or `origin_law_ref` (`DomainKnowledgeProfile`) without duplicating prose. |
| **`Decision`** | Layer 3 (Normative & Commitment) | Traceable commitment selecting a configuration, pattern, or parameter update citing `Purpose`, `Constraint`s, epistemic status, and `tradeOffs`. |

### 3.2 Disposition of Removed / Reclassified v0.1 Categories (`6` Retired from Core Nouns)

| v0.1 Term | R1.2–R2 Disposition | Replacement Mechanism |
| :--- | :--- | :--- |
| **`Relation`** | **Removed from Judgment Noun List** | Modeled exclusively by the **12-relation Analytical Relationship Taxonomy** ([RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md))—prevents meta-duplication. |
| **`Consequence`** | **Retired as Standalone Category** | Represented cleanly as target `State` of `CAUSES` / `PRODUCES` edges or as `tradeOffs` on `Decision`. |
| **`Condition`** | **Decomposed (No Untyped `Condition`)** | Split into 3 unambiguous bindings: (a) `ActivationPredicate` (`State` guard on `Action`/`Mechanism`), (b) `ContextEnvelope.operational_conditions` / `ApplicabilityScope`, or (c) `Constraint` (hard prohibition). |
| **`Assumption`** | **Moved to Orthogonal Stance** | `stance: 'ASSUMPTION'` + dependency pointer `assumption_refs[]`. |
| **`Hypothesis`** | **Moved to Orthogonal Stance** | `stance: 'HYPOTHESIS'` awaiting verification/falsification. |
| **`Evidence`** | **Moved to Orthogonal Qualification** | `verification_status` + `provenance.source_ref` (`VERIFIED_BY` → `evid-*` / `VerificationRecord` / `TOOL_VERIFIED_FACT`). |

---

## 4. Orthogonal Epistemic Qualification Model (`5` Non-Overlapping Fields)

Rather than forcing claims into mutually exclusive buckets (`Evidence` OR `Assumption` OR `Hypothesis`), **any domain assertion or relationship** carries an epistemic tuple without field duplication:

1. **`grounding`** *(strength of basis in current context)*: `'EXPLICIT' | 'BOUNDED_INFERENCE' | 'SPECULATIVE' | 'UNKNOWN' | 'NOT_APPLICABLE'` (arbitrary numeric confidence floats like `0.82` are **strictly prohibited**).
2. **`provenance`** *(origin of the claim)*: `{ origin: 'USER_STATED' | 'DOMAIN_STANDARD' | 'CANONICAL_ATLAS' | 'AGENT_INFERRED' | 'EXTERNAL_TOOL' | 'UNKNOWN', source_ref? }`.
3. **`stance`** *(inferential role in target rig)*: `'ASSERTED_FACT' | 'ASSUMPTION' | 'HYPOTHESIS' | 'CONFLICTING_CLAIM'`.
4. **`assumption_refs[]`**: Explicit IDs of provisional `ASSUMPTION` assertions on which validity depends (e.g., transferability from aerospace wind tunnels to a heated pressure vessel).
5. **`verification_status`**: `'NOT_ASSESSED' | 'EXTERNALLY_VERIFIED' | 'SCENARIO_VERIFIED' | 'EMPIRICALLY_VERIFIED' | 'FALSIFIED' | 'UNVERIFIED'`.

---

## 5. Alignment with Existing Atlas Epistemic Contracts

| ECL Epistemic Tuple | `types.ts` (`EpistemicStatus`) | `PATTERN_DRA.md` | `PATTERN_VADP.md` | `NHFG_DATA_MODEL.md` (`EpistemicCategory`) |
| :--- | :--- | :--- | :--- | :--- |
| `verification_status: EXTERNALLY_VERIFIED \| EMPIRICALLY_VERIFIED` | `OBSERVED_EVIDENCE` | `TOOL_VERIFIED_FACT` | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_SUPPORTED` | `VERIFIED_RESULT` / `SOURCE_CONFIRMED` |
| `stance: ASSUMPTION` (`BOUNDED_INFERENCE`) | `INFERRED` / `UNKNOWN` | `AGENT_INTERPRETATION` | Disclosed model assumptions (Stage 2) | `ENGINEERING_INTERPRETATION` |
| `stance: HYPOTHESIS` | `INFERRED` / `UNKNOWN` | `AGENT_HYPOTHESIS` | `OBSERVED_VISUAL_FEATURE` / `DESIGN_HYPOTHESIS` | `DESIGN_HYPOTHESIS` |
| `grounding: UNKNOWN` / `stance: CONFLICTING_CLAIM` | `UNKNOWN` / `CONFLICT` | `HEURISTIC_MATCH_ONLY` (`lossLog`) | `UNKNOWN` / `REJECTED` | `UNVERIFIED_OR_UNKNOWN` |

---

## 6. Minimal Necessary Bindings Across Layers

To keep decomposed specs lightweight and consistent:
1. `Subject` initiates `Action` (guarded by `ActivationPredicate` / bounded by `Constraint`).
2. `Action` / `Mechanism` operates on `Object`, transforming or producing a target `State`.
3. `Mechanism` serves `Purpose` within `ContextEnvelope`.
4. `Object` / `Subject` carries `Property` (`unit` mandatory or `UNKNOWN`).
5. Any claim, parameter, or causal edge carries the orthogonal Epistemic Qualification tuple (binding `assumption_refs[]` and `verification_status`).
6. `Decision` cites `Purpose`, active `Constraint`s, epistemic status, and disclosed `tradeOffs` / unresolved gaps.
