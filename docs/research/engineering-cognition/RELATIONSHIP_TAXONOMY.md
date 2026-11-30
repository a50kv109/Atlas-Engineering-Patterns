# Research Direction D: Relationship and Dependency Analysis

**Status:** `PROPOSED` / `PRELIMINARY` (`Taxonomy` + Ontology Compatibility Analysis — Updated for **Stage R2**)  
**Scope:** Analytical problem-decomposition relationships vs. canonical Atlas `KnowledgeGraph` relations (`RELATION_RULES`).  
**Related Documents:** `docs/ONTOLOGY.md`, `src/atlas/graphEngine.ts`, [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md), [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md), [JUDGMENT_DECOMPOSITION.md](JUDGMENT_DECOMPOSITION.md)

---

## 1. Architectural Separation Principle

Atlas's canonical graph (`src/atlas/graphEngine.ts`) defines **8 strictly typed `RelationType` edges** (`USES`, `COMPOSES_WITH`, `REQUIRES`, `ALTERNATIVE_TO`, `SPECIALIZES`, `CONFLICTS_WITH`, `IMPLEMENTED_IN`, `VERIFIED_BY`) connecting the **5 canonical entity classes** (`prim-*`, `pat-*`, `cfg-*`, `impl-*`, `evid-*`).

The **12 analytical relationships** finalized in Stage R2 serve a **different cognitive plane**: they connect decomposed *problem elements* (sensors, physical variables, mathematical constraints, human subjects, visual views) during pre-design analysis—not canonical UI registry nodes. *(Cross-domain relations between domains themselves sit separately in `DomainContext.domain_intersections[]`.)*

> **Safeguard Rule:** None of the analytical relationships below are added to `RelationType` in `src/atlas/graphEngine.ts`. Canonical graph semantics remain completely unchanged.

---

## 2. Classification of the 12 Retained Analytical Relationships

*(Stage R1.2–R2 Dispositions: Generic `DEPENDS_ON` remains retired. In Stage R2, **`UNRESOLVED_DEPENDENCY` was removed from relation types** because it denotes an epistemic/uncertainty state about an incomplete dependency rather than a relation between entities—it now lives inside `UncertaintyAndConflictRegister`. Meanwhile, **`DERIVED_FROM`** carries a mandatory `derivation_kind: 'MATHEMATICAL' | 'FUNCTIONAL' | 'NORMATIVE_LAW_DERIVATION'` attribute, while data/signal mutations stay in `TRANSFORMS`.)*

| Relation | Semantic Category | Semantic Role & Domain Bounds | Directed? | Symmetric? | Epistemic & Validation Rules |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `PART_OF` | **Structural** | Mereological containment (`Object -> Object`, never UI `USES`) | Yes | No | Static topology |
| `HAS_PROPERTY` | **Structural** | Attaches measurable attribute/domain (`Object \| Subject -> Property`) | Yes | No | Numeric property requires unit or `UNKNOWN` |
| `REQUIRES` | **Normative Prerequisite** | Hard admissibility prerequisite (`Action \| Mechanism \| Purpose -> Object \| State \| Constraint`) | Yes | No | Never used for pure mathematical formulas |
| `CONSTRAINS` | **Normative Boundary** | Prohibitive/invariant boundary (`Constraint -> Object \| Action \| Mechanism \| State`) | Yes | No | `Constraint` cites `origin_context_ref` or `origin_law_ref` without duplication |
| `CAUSES` | **Causal** | Physical/behavioral cause-effect (`Action \| State \| Mechanism -> State`) | Yes | No | **Temporal lag + mandatory epistemic tuple** (correlation alone cannot emit `ASSERTED_FACT`) |
| `TRANSFORMS` | **Operational** | Maps input state/representation into modified output state (`Mechanism \| Action + State -> State`) | Yes | No | Temporal pre-transform -> post-transform state (e.g., FFT, filtering) |
| `PRODUCES` | **Operational** | Emits derived output, artifact, log, or reading (`Action \| Mechanism -> Object \| State`) | Yes | No | Action/process completion |
| `DERIVED_FROM` | **Mathematical / Functional / Law Justification** | Declarative determination (`Property \| State \| Constraint -> Property \| State \| DomainLawRef`) | Yes | No | Requires `derivation_kind: 'MATHEMATICAL' \| 'FUNCTIONAL' \| 'NORMATIVE_LAW_DERIVATION'`; never raw signal transformation |
| `MEASURES` | **Informational** | Sensor/probe observes physical target (`Object(sensor) -> Property \| State`) | Yes | No | Must allow `NO_DATA`, sampling interval, and uncertainty/drift metadata |
| `REPRESENTS` | **Informational** | UI view or model $M(p)$ represents underlying entity/state (`UI View \| Model -> Object \| State \| Relation`) | Yes | No | Must disclose active scale/normalization basis $S$ |
| `COMPARES_WITH` | **Comparative** | Pairs two states, curves, or models (`State \| Model <-> State \| Reference`) | Bidirectional | Peer symmetric *(or baseline-directed)* | Requires `comparison_role: 'peer' \| 'against_locked_baseline'` |
| `VERIFIED_BY` | **Epistemic** | Links claim, hypothesis, or mechanism to domain-appropriate verification method/record | Yes | No | Preserves proof $\neq$ empirical measurement $\neq$ calibration $\neq$ acceptance test |

---

## 3. Compatibility Analysis Against Existing Atlas Ontology (`RELATION_RULES`)

Evaluating the 12 analytical relations against `src/atlas/graphEngine.ts` (`RELATION_RULES`):

| ECL Analytical Relation | Overlap with Existing Atlas `RelationType` | Recommended Architectural Placement |
| :--- | :--- | :--- |
| **`VERIFIED_BY`** | **Exact Match** (`-> evidence` in `RELATION_RULES`) | **Reuse existing Atlas `VERIFIED_BY`** for canonical records; in ECL problem specs, link claims to domain-appropriate `VerificationMethod` / `EvidenceEntity` / `TOOL_VERIFIED_FACT`. |
| **`REQUIRES`** | **Direct Match** (`pattern\|configuration -> primitive\|pattern` in `RELATION_RULES`) | **Reuse existing Atlas `REQUIRES`** for UI component dependencies; keep hardware/domain prerequisites in `ProblemDecompositionSpec.domain_concepts` / `context_envelope`. |
| **`PART_OF`** | Partially covered by `USES` (`configuration -> pattern`, `pattern -> primitive`) | **Keep in ECL problem decomposition only.** Adding `PART_OF` to `KnowledgeGraph` would duplicate `USES`. |
| **`DERIVED_FROM`** | **No counterpart in `RELATION_RULES`** (covers mathematical/functional definitions and domain-law constraint derivations) | **Keep in ECL problem decomposition only.** Suspect/unknown couplings move to `uncertainty_and_conflict_register` (`UNRESOLVED_DEPENDENCY`). |
| **`CONSTRAINS`** | Modeled via `CONFLICTS_WITH`, `PatternEntity.applicability`, `Contract.constraints`, and `NHFG RequirementRecord` | **Keep in ECL / Contract layer.** Do not add to `KnowledgeGraph`. |
| **`COMPARES_WITH`** | Modeled functionally by `pat-reference-experiment-dual-workspace`, `ALTERNATIVE_TO` (for patterns), and VADP comparative overlays | **Keep in ECL analytical spec.** Never conflate `ALTERNATIVE_TO` (*design swap*) with `COMPARES_WITH` (*analytical differential*). |
| **`CAUSES`, `TRANSFORMS`, `PRODUCES`, `MEASURES`, `REPRESENTS`, `HAS_PROPERTY`** | **No counterpart in `RELATION_RULES`** (because `KnowledgeGraph` models *UI architectural composition*, not physical/mathematical domain graphs) | **Keep strictly in `ProblemDecompositionSpec`** and stand-specific runtime/VADP models. |

---

## 4. Key Risks Prevented by This Compatibility Boundary

1. **Ontology Pollution Prevention:** Adding `CAUSES`, `DERIVED_FROM`, or `MEASURES` into `src/atlas/graphEngine.ts` would force Atlas to validate physical plant causality inside a UI component catalog (`docs/ARCHITECTURE.md` §1).
2. **Epistemic State Isolation (`UNRESOLVED_DEPENDENCY`):** Moving `UNRESOLVED_DEPENDENCY` out of the 12 semantic relations into `UncertaintyAndConflictRegister` prevents mixing entity relationships with incomplete knowledge states.
3. **Semantic Precision (`ALTERNATIVE_TO` vs `COMPARES_WITH` & `TRANSFORMS` vs `DERIVED_FROM`):** Distinguishing declarative derivation (`DERIVED_FROM`) from temporal signal processing (`TRANSFORMS`) and peer/baseline comparison (`COMPARES_WITH`) eliminates cross-domain modeling ambiguity.
