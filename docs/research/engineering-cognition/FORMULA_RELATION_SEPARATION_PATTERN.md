# Formula–Relation Separation Pattern (FRSP)

*Working Russian Title: Паттерн разделения формульных оснований и системных отношений*

**Document Identifier (Pre-Canonical Research):** `ecl-method-formula-relation-separation` *(Methodology — NOT a canonical `pat-*` or `prim-*` ID)*  
**Knowledge Type:** `Methodology` (Mathematical & Engineering Model Organization Method)  
**Maturity Status:** `PROPOSED` (`evidenceIds: []`; grounded in a single source project, unvalidated across independent domains)  
**Scope:** Pre-canonical stand-modeling and Engineering Cognition Layer (ECL) methodology for mathematical, physical, and research laboratory stands. Zero modifications to Atlas retrieval/graph runtime code (`src/atlas/graphEngine.ts`, `retrievalEngine.ts`, `pattern_lens/`); UI visualization patterns derived from `F/R` separation are documented in [../../research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md](../COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) (`pat-dual-model-structural-view`, `pat-assumption-contour-explorer` in `PROPOSED` canonical status).  
**Source Case Study:** [`a50kv109/Pythagoras-circles-Canon-Geometry-lab`](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab) *(reported architecture and selected artifacts; see Section 15 for inspection boundary)*  
**Related Documents:** [README.md](README.md), [RELATIONSHIP_TAXONOMY.md](RELATIONSHIP_TAXONOMY.md), [PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md), [ENGINEERING_REASONING_PIPELINE.md](ENGINEERING_REASONING_PIPELINE.md), [../COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md](../COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md), [../../PATTERN_DRA.md](../../PATTERN_DRA.md), [../../PATTERN_VADP.md](../../PATTERN_VADP.md), [../../GEOMETRY_PATTERN_EXTRACTION.md](../../GEOMETRY_PATTERN_EXTRACTION.md), [../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md), [../../ATLAS_PATTERN_PASSPORT_MINI.md](../../ATLAS_PATTERN_PASSPORT_MINI.md)

---

## 1. Problem Statement

Complex mathematical, physical, and analytical laboratory stands depend on multi-layered mathematical models. In practice, stand codebases and specification documents often store all equations inside one flat catalog, file, or prose list. Inside that single undifferentiated list, fundamentally different kinds of mathematical knowledge become mixed together:

- fundamental definitions and axioms;
- derived computation formulas for individual quantities;
- system-wide invariants and conservation identities;
- parametric couplings across multiple subsystems;
- scaling laws, dimensional reductions, and coordinate mappings;
- analytical model properties (extrema, symmetries, dualities, stability bounds).

When local computation rules and cross-entity system relations are stored without structural separation, both human engineers and AI agents suffer recurring failure modes:

1. **Retrieval Ambiguity:** An agent searching for "how radius $r$ is computed" receives global symmetry theorems alongside elementary definitions, or vice versa.
2. **Silent Duplication:** The same underlying coupling is re-derived inside multiple modules with inconsistent parameter names, domains, or assumptions.
3. **Lost Systemic Structure:** Invariants, parameter transformations, and cross-component constraints disappear inside imperative helper functions rather than remaining inspectable knowledge artifacts.
4. **Conflated Verification Claims:** Passing a unit test on one numerical evaluation function is mistakenly treated as proof of an overarching mathematical invariant.
5. **Opaque Result Provenance:** Neither the stand UI nor an assisting agent can trace *which* foundational formulas support a derived output and *which* systemic relation governs its behavior under parameter variation.

**How FRSP resolves this:** The **Formula–Relation Separation Pattern (FRSP)** organizes the mathematical model of a stand into two functionally distinct layers—**`F` (Formula Layer)** for standalone foundational/computational rules and **`R` (Relation Layer)** for multi-entity systemic couplings and structural properties—connected by an explicit, acyclic **Combined Dependency Graph (`G = (V, E)`)** with strict separation between mathematical proof status and software/numerical verification status.

---

## 2. Core Principle

> **Working Definition:** FRSP is an architectural methodology for designing mathematical and engineering stand models that separates **standalone computational foundations (`F`)** from **systemic relationships arising across multiple mathematical entities (`R`)**.

**Crucial Distinction — Functional Role, Not Algebraic Complexity:**  
The boundary between `F` and `R` is **not** determined by equation length, algebraic difficulty, or elementary-vs-advanced mathematics. It is determined strictly by the **epistemic and structural role** of the knowledge item inside the model:

- **`F` (Formula Layer) answers:** *"What is an individual mathematical entity or quantity, and how is it locally defined or computed from its inputs?"*
- **`R` (Relation Layer) answers:** *"How are multiple mathematical entities coupled together, and what systemic laws, invariants, symmetries, or constraints emerge from their joint behavior?"*

### Illustrative Contrasts

| Item | Algebraic Simplicity / Complexity | Correct FRSP Layer | Why |
| :--- | :--- | :---: | :--- |
| $c = \sqrt{a^2 + b^2}$, $S = pr$, $r = \frac{a+b-c}{2}$ | Elementary geometry | **`F`** | Defines and computes individual quantities of one right triangle from inputs. |
| Numerically intensive transcendental/integral solver for a single thermodynamic state property $h(T, p)$ | High computational complexity | **`F`** | Computes a single state quantity locally; does not express a cross-entity invariant or structural symmetry. |
| $\frac{A(K_a)}{A(K_c)} = \frac{1}{1+t^2}$ or $F_1(t) + F_2(t) = 1$ | Simple rational / additive expression | **`R`** | Expresses a normalized coupling / complementarity invariant across distinct geometric subsystems ($K_a, K_b, K_c$) as parameter $t$ varies. |
| Parameter inversion symmetry $t \leftrightarrow \frac{1}{t}$ | Concise symbolic swap | **`R`** | Describes a systemic duality governing multiple functions across the model's parameter space. |
| Ohm/Kirchhoff loop power conservation $\sum P_{\text{gen}} = \sum P_{\text{diss}}$ across an RLC bench | Simple summation identity | **`R`** | Governs global consistency across distinct circuit branches rather than computing one component value. |

---

## 3. Conceptual Model

```
+-------------------------------------------------------------------------+
|                    F — FORMULA LAYER (Foundations)                      |
|  Definitions · Fundamental Laws · Derived Quantities · Local Solvers    |
|  Example: F01 (c = sqrt(a^2+b^2)), F02 (S = pr), F03 (r = (a+b-c)/2)    |
+-------------------------------------------------------------------------+
                                    |
          Feeds participating       |  DERIVES / DEPENDS_ON /
          entities & definitions    |  PARAMETRIC_OF / FUNCTION_OF
                                    v
+-------------------------------------------------------------------------+
|                 R — RELATION LAYER (Systemic Structure)                 |
|  Joint Invariants · Parametric Couplings · Symmetries/Dualities ·       |
|  Scaling Operators · Extrema · Sensitivities · Frame Mappings           |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
|                  COMBINED F/R DEPENDENCY GRAPH  G = (V, E)              |
|  V = F U R  (+ links to Domain Objects, Code Modules & Test Artifacts)  |
|  Acyclic Lineage · Topological Order · Epistemic & Test Provenance      |
+-------------------------------------------------------------------------+
```

### 3.1 `F` Layer — Formula Layer
The `F` layer captures standalone mathematical foundations:
- formal definitions of mathematical/physical quantities;
- fundamental laws and constitutive equations;
- derived formulas for scalar or vector properties;
- local computation procedures and explicit domain/singularity bounds.

Each `F` passport specifies what the quantity means, what variables and units it takes, under which assumptions it holds, and where its local implementation and unit tests reside.

### 3.2 `R` Layer — Relation Layer
The `R` layer captures systemic relationships uniting multiple `F` entities, parameters, geometric/physical objects, or sub-models:
- conservation and complementarity invariants;
- normalized/parametric coupling ratios;
- functional cross-subsystem dependencies;
- dualities, reflections, and parameter-inversion symmetries;
- scaling laws and similarity reductions;
- extremal properties and critical points;
- parameter sensitivities and coordinate/representation frame mappings.

**Important Non-Requirement:** Not every `R` passport requires a dedicated executable runtime function. An `R` entry may represent an analytical theorem, conserved invariant, or falsifiable property verified across outputs produced by `F` implementations.

### 3.3 Combined Dependency Graph
The unified graph $G = (V, E)$, where $V = F \cup R$ (optionally annotated with references to stand objects, code implementations, and test records), provides a single navigable map linking foundational definitions to higher-order system properties and executable artifacts. See Section 8 for edge semantics and Atlas compatibility boundaries.

---

## 4. Formula Passport (`F`) Specification

The structure below is a **recommended conceptual schema** for documenting standalone formulas inside a mathematical stand project. It is **not** a mandatory Atlas `types.ts` schema and does not alter `BaseEntity` or `PatternEntity`.

| Field | Purpose & Content Guidance |
| :--- | :--- |
| `id` | Stable local identifier (e.g., `F01`, `F-THERMO-01`), scoped to the stand/model repository. |
| `name` | Concise domain name of the formula or derived quantity. |
| `mathematical_definition` | Prose + formal meaning of what the quantity represents and its physical/geometric role. |
| `symbolic_expression` | Exact canonical symbolic equation(s) (preserving notation unambiguous across the stand). |
| `variables` | Input/output symbols, roles (free parameter, derived variable, constant), types, and physical units (or explicit `dimensionless` / `UNKNOWN`). |
| `domain` | Valid parameter/input bounds, exclusions, and singularities (e.g., $a > 0, b > 0$; $L \neq 0$). |
| `assumptions` | Modeling preconditions (e.g., Euclidean plane, rigid body, steady laminar flow, ideal gas). |
| `dependencies` | Upstream `F-*` (or foundational axiom) IDs required to define or compute this formula. |
| `derivation` | Reference or concise analytical derivation establishing the formula from upstream definitions. |
| `implementation` | Pointer(s) to concrete code module/function implementing the calculation (or `NONE` if purely definitional). |
| `tests` | Pointer(s) to automated unit/numerical checks testing edge cases, domains, and reference values. |
| `mathematical_status` | Formal mathematical truth state (Section 7, Axis A — kept strictly separate from `verification_status`). |
| `verification_status` | Computational/empirical/implementation check state (Section 7, Axis B). |
| `references` | Literature citations, internal derivation notes, or external formula-passport links (e.g., UMFP). |

---

## 5. Relation Passport (`R`) Specification

A single `R` passport typically bridges **two or more** `F` passports, model parameters, objects, or subsystems. Like Formula Passports, this schema is a conceptual specification for stand repositories rather than a canonical Atlas `EntityType`.

| Field | Purpose & Content Guidance |
| :--- | :--- |
| `id` | Stable local identifier (e.g., `R01`, `R03a`, `R-THERMO-02`). |
| `name` | Concise statement of the systemic relationship or property. |
| `relation_type` | Classification from Section 6 (`JOINT_INVARIANT`, `DUALITY_RELATION`, etc., or justified domain extension). |
| `mathematical_statement` | Exact symbolic identity, inequality, mapping, extremum condition, or operator law. |
| `participating_entities` | List of participating `F` passports, parameters, objects, or subsystems unified by this relation. |
| `dependencies` | Upstream `F` and `R` IDs on which the validity or statement of this relation depends. |
| `parameters` | Governing control/sweep parameters (e.g., $t \in (0, \infty)$) and normalization basis. |
| `domain` | Exact domain of validity, boundary points, and singular regimes where the relation fails or degenerates. |
| `assumptions` | Explicit preconditions inherited from participating `F` entries or added by the relation itself. |
| `derivation_or_proof` | Analytical proof, algebraic reduction, or pointer to external CAS/formal derivation document. |
| `invariants` | Specific quantities, sums, ratios, or topological properties conserved under the relation. |
| `implementation` | Optional code pointer if computed/monitored at runtime (e.g., residual monitor); `NONE` / `ANALYTICAL_ONLY` if not implemented as a standalone function. |
| `tests` | Differential, property-based, boundary, or sweep checks asserting that `F` implementations obey `R` within declared tolerances. |
| `mathematical_status` | Formal mathematical truth state (Section 7, Axis A). |
| `verification_status` | Computational/experimental/test check state (Section 7, Axis B). |
| `references` | Citations, VADP visual feature triggers (`V-01..V-12`), or cross-frame notes. |

---

## 6. Relation Classes (Extensible Starter Taxonomy)

FRSP proposes an **open, non-exhaustive starter taxonomy** for categorizing `R` passports. Designers may introduce domain-justified classes (e.g., `CONSERVATION_LAW`, `STABILITY_BOUNDARY`, `ASYMPTOTIC_EQUIVALENCE`) when an analytical property cannot be expressed cleanly using the starter set.

| Starter Class | Mathematical Role | Typical Example | Overlap & Scope Boundary Notes |
| :--- | :--- | :--- | :--- |
| **`JOINT_INVARIANT`** | A quantity or algebraic combination uniting $\ge 2$ entities stays unchanged across admissible parameter variations. | $F_1(t) + F_2(t) = 1$, energy conservation, cross-ratio invariance | Superset of constant sums/products; prefer `CONSTANT_COEFFICIENT` only when highlighting a simple fixed proportionality ratio. |
| **`CONSTANT_COEFFICIENT`** | A direct proportionality or ratio between two entities evaluates to a strict domain-independent constant. | $A_1 / A_2 = k$, fixed geometric/stoichiometric factor | Mathematically a specialization of `JOINT_INVARIANT` and the constant limit of `PARAMETRIC_COEFFICIENT`; omit as a separate `R` passport if trivial (e.g., unit conversion factor $1000\,\text{mm}/\text{m}$). |
| **`PARAMETRIC_COEFFICIENT`** | A dimensionless coupling ratio or multiplier linking entities varies explicitly as a function of control parameter $p$. | $\frac{A(K_a)}{A(K_c)} = \frac{1}{1+t^2}$ | Specialized normalized ratio form of `FUNCTIONAL_RELATION`; useful when isolating scale-free coefficient families. |
| **`FUNCTIONAL_RELATION`** | Explicit or implicit functional mapping linking outputs/states of multiple `F` entities across parameters. | Coupled $y = g(F_1(p), F_2(p))$ | General functional coupling; use only when uniting multiple entities rather than duplicating a single `F` formula. |
| **`SCALING_OPERATOR`** | Transformation law describing how derived quantities rescale when characteristic reference scale $L$ scales by $\alpha$. | $x \mapsto \alpha x \implies A \mapsto \alpha^2 A$, $u = x/L$ | Governs *how transformations act*; whereas `JOINT_INVARIANT` records what remains preserved under that action (`pat-scale-invariant-geometric-analytics`). |
| **`SENSITIVITY_RELATION`** | Partial-derivative, Jacobian, or conditioning law measuring how perturbations in parameters propagate across coupled entities. | $\partial R / \partial t$, condition number bounds near singularities | Distinct dynamical/perturbation layer; essential for uncertainty bounds and numerical stability warnings. |
| **`DUALITY_RELATION`** | Discrete symmetry, involution, or bijective exchange mapping solutions/regimes onto dual counterparts. | $t \leftrightarrow 1/t$, $a \leftrightarrow b$, Legendre/Fourier duality | Distinct structural symmetry class (`V-01`); characterizes the involutive map rather than a constant scalar value. |
| **`EXTREMUM_RELATION`** | Variational, minimax, or stationary-point property relating coupled model outputs at critical parameter values. | Peak of $K_i(t)/K_c(t)$ at $t = 1$ | Distinct optimization/critical-point property (`V-04`); ties boundary behavior to coupled `F` quantities. |
| **`FRAME_MAPPING`** | Bijective or homomorphic translation between distinct parameterizations, coordinate frames, or model representations. | $(a,b,c) \leftrightarrow (c, t)$, Cartesian $\leftrightarrow$ normalized log-parameter space | Bridges distinct analytical viewpoints (`L_const` / `L_inv` / `L_alg` or coordinate bases) without conflating representations. |

**Anti-Bloat Rule:** Never create an `R` passport for a trivial intermediate algebraic step (e.g., $k = 2r$ or a unit multiplier). An `R` node is warranted only when the relation expresses non-trivial cross-entity structure needed for explanation, invariant checking, parameter exploration, or reuse.

---

## 7. Epistemic Separation: Mathematical Truth vs. Verification State

FRSP strictly forbids collapsing **mathematical proof status** and **computational/empirical verification status** into a single "verified" flag:

> **Core Epistemic Axiom:** A passing unit test proves only that a concrete implementation matched expected reference behavior on tested inputs. **Numerical grid agreement or passing software tests never proves a mathematical theorem.** Conversely, an analytically proven theorem does not guarantee that a specific software implementation is bug-free or free of floating-point overflow.

### 7.1 Two Orthogonal Status Dimensions

| Dimension A: `mathematical_status` | Meaning | Dimension B: `verification_status` | Meaning |
| :--- | :--- | :--- | :--- |
| **`PROVEN`** | Rigorously deduced from explicit axioms/assumptions with a complete, inspected proof. | **`NUMERICALLY_VERIFIED`** *(Aligns with Atlas `NUMERICALLY_SUPPORTED`)* | Tested numerically across dense sweeps/boundary grids without counterexample within declared tolerance; **never equivalent to proof**. |
| **`ANALYTICALLY_VERIFIED`** | Symbolically derived or confirmed algebraically/analytically under stated domain bounds (matches `VADP` §6). | **`EXPERIMENTALLY_VERIFIED`** | Corroborated by physical stand measurements / controlled laboratory runs with uncertainty bounds. |
| **`EXPERIMENTAL`** | Exploratory empirical/computational regularity observed without formal derivation *(use carefully; avoid confusing with Axis B `EXPERIMENTALLY_VERIFIED`)*. | **`IMPLEMENTATION_TESTED`** | Code module passes deterministic unit, regression, and domain-error tests (e.g., `NaN`/zero-denominator guards). |
| **`HYPOTHESIS`** | Candidate relation proposed from inspection or analogy (`DESIGN_HYPOTHESIS`), awaiting derivation and falsification. | **`UNVERIFIED`** | No computational, experimental, or implementation check executed yet. |
| **`UNVERIFIED`** | Recorded formula or relation whose mathematical validity has not yet been assessed. | | |
| **`DISPROVEN`** | Falsified by rigorous counterexample, contradiction, or domain violation (`REJECTED`). | | |

### 7.2 Terminology Reconciliation with Existing Atlas Contracts

Auditing FRSP's two-axis model against existing Atlas specifications reveals two minor terminological tensions that must be kept explicit rather than hidden:

1. **`NUMERICALLY_VERIFIED` vs. `NUMERICALLY_SUPPORTED` (`docs/PATTERN_VADP.md` §6):** VADP deliberately replaces "verified" with `NUMERICALLY_SUPPORTED` so finite sampling is never confused with symbolic proof. Within Atlas documentation, FRSP treats `NUMERICALLY_VERIFIED` strictly as an alias for **bounded numerical corroboration (`NUMERICALLY_SUPPORTED`)**, explicitly forbidden from upgrading `mathematical_status` from `HYPOTHESIS` to `PROVEN`/`ANALYTICALLY_VERIFIED`.
2. **`EXPERIMENTAL` (Axis A) vs. `EXPERIMENTALLY_VERIFIED` (Axis B):** When applying FRSP alongside ECL's 5-field `EpistemicTuple` (`docs/research/engineering-cognition/JUDGMENT_DECOMPOSITION.md`), map `EXPERIMENTAL` / `HYPOTHESIS` in Axis A to `stance: 'HYPOTHESIS'` (`verification_status: 'NOT_ASSESSED'`), `ANALYTICALLY_VERIFIED` / `PROVEN` to `verification_status: 'EXTERNALLY_VERIFIED'` (with explicit derivation provenance), and `IMPLEMENTATION_TESTED` to `SCENARIO_VERIFIED` (code behavior only).

---

## 8. Dependency Management & Combined Graph Semantics

### 8.1 Conceptual F/R Graph Edge Vocabulary
Inside a stand's local F/R model $G = (V, E)$, dependencies connect `F` nodes, `R` nodes, code modules, and test records:

| Conceptual Edge | Direction | Meaning in Local F/R Model | Atlas / ECL Compatibility Note |
| :--- | :--- | :--- | :--- |
| **`DERIVES`** | `Source (F\|R) -> Target (F\|R)` | Upstream foundation analytically derives downstream entity. | Inverse reading of ECL's `DERIVED_FROM` (`RELATIONSHIP_TAXONOMY.md`); **not** part of Atlas `RELATION_RULES`. |
| **`DEPENDS_ON`** | `Target (F\|R) -> Source (F\|R)` | Computational/logical prerequisite edge within `F`/`R`. | **Terminology Conflict:** ECL Stage R1.2 retired generic `DEPENDS_ON` in *problem decomposition* (`RELATIONSHIP_TAXONOMY.md` §2). Use strictly for mathematical prerequisite edges inside $G$, or prefer explicit `DERIVED_FROM`. |
| **`PARAMETRIC_OF`** | `Parameter -> F \| R` | Control parameter governs family behavior. | Local F/R model edge only; maps conceptually to ECL `HAS_PROPERTY` / `REPRESENTS`. |
| **`FUNCTION_OF`** | `F\|R -> Variable` | Explicit input-argument dependency. | Local signature link inside `F`/`R` specs. |
| **`INVARIANT_UNDER`** | `R -> Transformation` | `R` persists across scaling, inversion, or frame shift. | Local F/R property edge; complements `pat-scale-invariant-geometric-analytics`. |
| **`CONSTRAINS`** | `F\|R -> Variable \| F\|R` | Domain bound or invariant restricts admissible region. | Matches ECL `CONSTRAINS` (outside Atlas UI `RELATION_RULES`). |
| **`MAPS_TO`** | `Representation A -> B` | Frame or coordinate transformation (`FRAME_MAPPING`). | Aligns with ECL `TRANSFORMS` / `REPRESENTS`. |
| **`IMPLEMENTED_BY`** | `F\|R -> CodeArtifact` | Links local formula/monitor to executable function/file. | **Naming Distinction:** Atlas `RELATION_RULES` uses **`IMPLEMENTED_IN`** (`pat-*/cfg-* -> impl-*`). Keep `IMPLEMENTED_BY` strictly for stand-internal math-to-function traceability. |
| **`VERIFIED_BY`** | `F\|R -> Test \| ProofRef` | Links passport to proof note, numerical check, or test case. | Semantically compatible with Atlas/ECL `VERIFIED_BY`, provided proof records and unit tests remain distinct. |

### 8.2 Structural Invariants Managed on $G = (V, E)$
- **Full Traceability:** Every derived `F` and every systemic `R` resolves backward to foundational axioms/inputs and forward to its test/proof artifacts.
- **Cycle Detection (DAG Discipline):** Derivation and computational edges (`DERIVES`, `DEPENDS_ON`) must remain **strictly acyclic** so evaluation order is unambiguous. *(Note: Symmetric dualities or equivalent reformulations must not be encoded as mutual computational `DEPENDS_ON` cycles—represent equivalence via a shared `DUALITY_RELATION` or `FRAME_MAPPING` node pointing downward to both bases.)*
- **Topological Evaluation Order:** Computing $F$-values in topological order prevents stale intermediate state and ensures `R` invariant assertions inspect consistent snapshots.
- **Dangling Reference Audits:** Integrity tests must fail if any `dependencies`, `participating_entities`, `implementation`, or `tests` pointer targets a missing ID or deleted test symbol.
- **Math-to-Code Transition:** Changing a domain bound or assumption on an upstream `F` node automatically flags all downstream `R` passports, code functions, and tests for re-audit.

---

## 9. Applicability Conditions

FRSP provides clear architectural leverage when a stand or analytical model exhibits **most** of the following characteristics:

- Multiple interdependent formulas (`F`) whose outputs must remain mutually consistent.
- Non-trivial parametric models where parameters sweep across regimes (`VADP` workflows).
- Presence of conservation laws, dimensionless invariants, symmetries, or dualities (`R`).
- Need for scaling analysis or coordinate/frame transformations (`L_inv`, `L_alg`).
- Cross-subsystem couplings where an architectural change in one module constrains another.
- Requirement for rigorous provenance tracing (*why* an output behaves a certain way and *which* proof/test backs it).
- Collaboration with AI agents that inspect, verify, or extend the stand without corrupting mathematical structure.

---

## 10. Non-Applicability Conditions (When NOT to Use FRSP)

Applying FRSP unconditionally creates needless documentation overhead. **Do NOT create a separate `R` layer (or full `F`/`R` passport machinery) when:**

- The stand is a **pure UI/hardware ergonomics exercise** (layout, E-stop wiring, button sizing) with no coupled mathematical model.
- The stand acts as a **simple single-formula calculator** or embeds only **one or two independent formulas** (an `F`-only note or standard code docstrings suffice).
- No meaningful invariants, symmetries, dualities, or cross-entity couplings exist.
- Passport maintenance cost outweighs diagnostic, explanatory, or reuse benefit.
- Relationships are already captured unambiguously and atomically by an existing schema (e.g., a small 1-equation DAQ calibration curve).

---

## 11. AI Agent Usage Protocol

When an AI agent is tasked with understanding, verifying, modifying, or extending an analytical stand structured with FRSP, it **must not** begin by blindly reading or rewriting implementation files in arbitrary order. Instead, follow this 12-step protocol:

1. **Ingest User Task:** Capture the exact analytical, interface, or modeling goal (preserving verbatim constraints via `ECL` `request_identity` / `DRA` Stage 1).
2. **Identify Participating Entities:** Determine which physical/geometric entities, parameters, and target outputs are involved.
3. **Locate Relevant `F` Passports:** Retrieve the foundational and derived formulas governing those quantities.
4. **Locate Coupled `R` Passports:** Query `R` nodes referencing those `F` entities or shared parameters to uncover invariants, symmetries, extrema, or frame mappings.
5. **Traverse Combined Dependency Graph $G$:** Trace upstream axioms/inputs and downstream coupled constraints in topological order.
6. **Verify Domains & Assumptions:** Check parameter bounds, units, normalization bases, and edge singularities before computing or transforming expressions (optionally invoking external tools such as **UMFP** per `PATTERN_DRA.md` §5).
7. **Separate Proven Knowledge from Hypotheses:** Inspect `mathematical_status` and `verification_status` separately; flag `HYPOTHESIS` / `EXPERIMENTAL` / `UNVERIFIED` relations explicitly.
8. **Navigate to Target Implementation:** Follow `implementation` links from `F` (and optional runtime monitors on `R`) directly to the authoritative code functions.
9. **Inspect Bound Tests:** Follow `tests` links to see which numerical sweeps, boundary cases, and unit assertions actually execute today.
10. **Execute Needed Checks:** Run deterministic numerical checks, symbolic derivations (`DRA` Stage 5), or visual exploration (`VADP`) when investigating gaps or candidate relations.
11. **Enforce Epistemic Discipline:** **Never mark an `R` or `F` passport `PROVEN` or `ANALYTICALLY_VERIFIED` solely because software tests pass.** Record `IMPLEMENTATION_TESTED` / `NUMERICALLY_SUPPORTED` honestly.
12. **Perform Change-Impact Analysis:** Whenever modifying a formula, domain, or parameter definition, traverse downstream edges in $G$ to identify every affected `R` passport, UI view, and test suite requiring revision.

---

## 12. Implementation Guidance for Stand Designers

To introduce FRSP incrementally into a new analytical or engineering stand:

1. **Enumerate Core Entities:** List the primary mathematical/physical objects, state variables, and control parameters (`ECL` 4Q `WHAT` + `DomainContext`).
2. **Isolate Standalone Formulas:** Separate local definitions and computational equations from cross-entity laws.
3. **Author Minimal `F` Passports:** Record symbolic form, units, domain bounds, assumptions, and code/test links for core formulas.
4. **Identify Genuine Cross-Entity Structure:** Scan for invariants, scaling behavior, symmetries, extrema, and frame mappings (`VADP` / `L_inv`).
5. **Apply the `R`-Creation Filter:** Create an `R` passport **only** when a relationship unites multiple entities with independent analytical value for explanation, checking, or reuse. **Reject creating `R` nodes for trivial intermediate coefficients or algebraic scratch steps.**
6. **Assemble Combined Graph $G$:** Record `F -> F`, `F -> R`, and `R -> R` dependencies and verify topological ordering (zero cycles).
7. **Bind Code & Tests:** Point `F` passports to implementation modules and write differential/invariant tests verifying that `F` implementations honor `R` constraints.
8. **Audit Epistemic Labels:** Ensure mathematical proofs (`PROVEN` / `ANALYTICALLY_VERIFIED`) and test suites (`IMPLEMENTATION_TESTED` / `NUMERICALLY_SUPPORTED`) stay cleanly separated.
9. **Check Graph Consistency:** Automate dangling-ID, cycle, and doc-vs-code drift checks in CI.
10. **Provide Agent Navigation Entry:** Expose the F/R index and graph summary in the stand's local documentation so AI agents start from structured knowledge rather than guesswork.

---

## 13. Risks, Contradictions & Mitigations

| Risk / Failure Mode | Concrete Symptom | Mitigation |
| :--- | :--- | :--- |
| **Over-Passporting (Bureaucracy)** | Every minor helper variable or constant gets its own `F`/`R` passport, drowning real structure in noise. | Enforce Section 10 non-applicability rules and the `R`-creation filter (no `R` nodes for trivial coefficients). |
| **Artificial `R` Nodes** | Wrapping a single-entity computational equation inside `R` just to match a checklist. | Apply Section 2 functional role test: if it only defines/computes one entity locally, it stays in `F`. |
| **Duplicate Formulas Across `F` and `R`** | Storing the same formula as both a calculation in `F` and an identity in `R`. | Keep definitions/computation in `F`; let `R` reference `F` IDs and express only the relational law linking them. |
| **Dependency Cycles** | Mutually defining $A \leftrightarrow B$ via `DEPENDS_ON` or `DERIVES`, breaking topological order. | Enforce DAG validation in CI; model bidirectional algebraic equivalences as `FRAME_MAPPING` or `DUALITY_RELATION` over a shared base. |
| **False Invariants** | Treating a coincidence at isolated test points (e.g., $t=1$) as a global `JOINT_INVARIANT`. | Restrict scope by explicit `domain` bounds and test across asymmetric off-symmetry sweeps (`VADP` falsification). |
| **Proof-vs-Test Conflation** | Marking `mathematical_status: PROVEN` because `pytest`/`vitest` passed. | Enforce strict orthogonal A/B axes (Section 7) and peer-review checklists before upgrading Axis A. |
| **Doc–Code Drift** | Symbolic expressions or domain bounds in passports diverge silently from implementation functions. | Bind exact `implementation` + `tests` links and run automated differential checks between passport bounds and runtime code. |
| **Graph Overload for Agents** | Dense 100-node spaghetti graphs overwhelm context windows. | Group passports by subsystem/layer, maintain concise F/R summary indices, and keep edges strictly typed. |

---

## 14. Integration & Boundaries Within Atlas Engineering Patterns

FRSP is explicitly positioned as a **methodological companion** inside Atlas's pre-canonical research layer (`docs/research/engineering-cognition/`). It **does not modify** `src/atlas/types.ts`, `canonicalData.ts`, `graphEngine.ts`, `retrievalEngine.ts`, `pattern_lens/`, or `PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json`.

| Existing Atlas Concept / Doc | Responsibility Boundary | Relationship to FRSP |
| :--- | :--- | :--- |
| **`PATTERN_DRA.md` (`pat-deterministic-reasoning-anchor`)** | **When & how** an agent abstains from guesswork and routes formalizable fragments to external deterministic verification (`TOOL_VERIFIED_FACT` vs `AGENT_HYPOTHESIS`). | **Complementary:** DRA governs the agent's verification discipline; FRSP structures *which* `F` computations and `R` invariants exist to be checked under DRA. Neither replaces the other. |
| **`PATTERN_VADP.md` (`pat-visual-analytical-discovery`)** | **How** an operator/agent transitions from visual multi-curve observation (`V-01..V-12`) to testable hypotheses and formal verification. | **Complementary:** VADP visual feature classes (`V-01` Symmetry, `V-02` Complementarity, `V-04` Extrema, `V-05` Invariance, `V-11` Scaling) directly mirror `R` relation classes (`DUALITY_RELATION`, `JOINT_INVARIANT`, `EXTREMUM_RELATION`, `SCALING_OPERATOR`). VADP Stage 7 (*Knowledge Extraction*) can record confirmed discoveries as `F` and `R` passports. |
| **`GEOMETRY_PATTERN_EXTRACTION.md`** | Extracts UI/analytical geometry patterns (`pat-parametric-geometry-identification`, `pat-scale-invariant-geometric-analytics`, $F = R(B,p;S)$). | **Origin & Generalization:** FRSP generalizes the knowledge-organization lesson discovered alongside geometric stands into a domain-agnostic `Methodology` usable beyond geometry—while `GEOMETRY_PATTERN_EXTRACTION` keeps the stand-UI patterns (`pat-*`). |
| **`RELATIONSHIP_TAXONOMY.md` (ECL Direction D)** | Defines 12 pre-retrieval analytical problem relations (`CAUSES`, `DERIVED_FROM`, `CONSTRAINS`, `MEASURES`, `REPRESENTS`, `COMPARES_WITH`, `VERIFIED_BY`, etc.) across problem-decomposition concepts. | **Distinct Cognitive Layer:** ECL's 12 relations connect heterogeneous *stand-problem concepts* (`Object`, `Subject`, `Property`, `Action`, `State`) prior to UI retrieval. FRSP's $G = (F \cup R, E)$ operates inside a *stand's mathematical model*. Compatibility note: ECL retired `DEPENDS_ON`; FRSP documents this tension explicitly (Section 8.1). |
| **`ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md`** | Defines Mission A (Preliminary Planning) and Mission B (Cumulative Knowledge Acquisition) plus 5-stage cross-stand generalization (`OBSERVED -> ... -> CANONICAL`). | **Lifecycle Placement:** FRSP applies during **domain/model formalization** in Mission A (Step 3/6 task decomposition when a stand has coupled mathematics) and **knowledge extraction/structuring** in Mission B (capturing reusable `F`/`R` architecture from completed analytical stands). |
| **`ATLAS_PATTERN_PASSPORT_MINI.md` (`APPM v0.1`)** | Contract format for *reusable UI interface patterns* (`Pattern = Passport + Implementation + Evidence`). | **Structural Inspiration:** APPM standardizes *stand UI patterns* (`pat-*`); FRSP adapts the passport mindset (`Definition + Implementation + Evidence`) to *mathematical formulas and relations* inside analytical stands without competing with APPM. |
| **`pat-dual-model-structural-view` & `pat-assumption-contour-explorer`** | Stand UI visualization of `F | R | Results` bipartite ego-hypergraphs and external-solver assumption relaxation (`PROPOSED`, `evidenceIds: []`). | **UI Projection Target:** Renders FRSP's N-ary `R` relations as explicit `R-nodes` alongside geometry stages and inspects justification-backed invariant preservation without absorbing symbolic proving into the UI. |
| **External UMFP (`PATTERN_DRA.md` §5)** | Independent deterministic parser producing `FormulaPassport` (`RAW/NORMALIZED AST`, free/bound variables, number-domain provenance) for single expressions. | **Tool Synergy:** An external tool like UMFP can help populate and audit the `variables`, `domain`, and `symbolic_expression` fields of an `F` passport, while FRSP adds the higher-order `R` layer and $G = (F \cup R, E)$ graph absent from single-expression AST analysis. |

---

## 15. Source Case Study: Pythagoras Circles Canon Geometry Lab

* **Source Repository:** [`https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab`](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab)
* **Inspection Transparency Note:** The external repository could not be cloned or directly executed inside this offline workspace environment. Details recorded below reflect only the artifacts reported in the source architectural brief and cross-referenced with Atlas's existing illustrative case in `docs/PATTERN_VADP.md` §7.

### Reported Architectural Structure
In the source geometric stand studying inscribed/associated circles on a right triangle parameterized by leg ratio $t$:
- **`F01–F19` (Formula Passports):** Captured standalone geometric definitions and computational formulas (such as hypotenuse $c = \sqrt{a^2 + b^2}$, area-inradius relation $S = pr$, inradius $r = \frac{a+b-c}{2}$, and individual circle radii/curvatures/areas).
- **`R01–R14` (Relation Passports):** Captured multi-entity systemic couplings across those geometric objects, including:
  - Curvature/area ratio laws such as $\frac{A(K_a)}{A(K_c)} = \frac{1}{1+t^2}$ (`PARAMETRIC_COEFFICIENT`) and complementarity $F_1(t) + F_2(t) = 1$ (`JOINT_INVARIANT`, cf. `PATTERN_VADP.md` §7);
  - Inversion symmetry $t \leftrightarrow \frac{1}{t}$ (`DUALITY_RELATION`);
  - **`R03a` / `R03b`:** Decomposition of a single relation family into two distinct, non-conflated relation nodes so asymmetric branches or statements remain independently verifiable;
  - **`R14` (`FRAME_MAPPING`):** Explicit mapping connecting alternative parameterizations/coordinate frames without conflating base definitions (`F`) with representation transforms (`R`).
- **Combined Dependency Graph & Integrity Checks:** Maintained explicit directed dependencies across `F01–F19` and `R01–R14`, linking passports to computational modules and running automated integrity/dependency tests alongside mathematical derivations.

### Transfer Boundary (What Transfers vs. What Does Not)
- **Transferred to Atlas Methodology (`PROPOSED`):** The *architectural separation principle* (`F` computational foundations vs. `R` systemic couplings + acyclic $G = (F \cup R, E)$ + orthogonal proof/test separation).
- **NOT Transferred to Atlas:** Specific Euclidean triangle-circle formulas (`F01–F19`, `R01–R14`) are domain-specific geometric models belonging to that stand—they are **not** general interface patterns and are **not** registered as canonical Atlas entities.

---

## 16. Maturity Status & Validation Roadmap (`PROPOSED`)

* **Current Maturity:** **`PROPOSED`** (`LifecycleStatus` equivalent; maps conceptually to **`OBSERVED`** in the single-source sense of `ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md` §6.2).
* **Justification:** The F/R separation architecture has been demonstrated in **one** domain-specific project (planar Euclidean geometry). Under Atlas epistemic safeguards, **a single source implementation or case study never establishes universal cross-domain validity**.

### Required Validation Before Status Advancement
To evaluate upgrading FRSP beyond `PROPOSED` (without claiming universality prematurely), independent test applications are required in **at least one to two non-geometric domains**, such as:
1. **Physics / Mechanical Stand:** e.g., damped harmonic oscillator or wind-tunnel aerodynamic force balance (separating constitutive/sensor calibration formulas `F` from energy balance, dimensionless Reynolds/Strouhal scaling `SCALING_OPERATOR`, and resonance sensitivity `SENSITIVITY_RELATION`).
2. **Electrical / Control Circuit Stand:** e.g., RLC filter or power-electronics testbed (separating branch impedance formulas `F` from Kirchhoff conservation invariants, Bode phase-margin sensitivity, and dual-network transforms `DUALITY_RELATION`).

Only if those independent trials confirm reduced duplication, cleaner agent navigation, acceptable authoring overhead, and zero proof-vs-test conflation should FRSP be evaluated for promotion to `SPECIFIED` / `TESTED` status within ECL.
