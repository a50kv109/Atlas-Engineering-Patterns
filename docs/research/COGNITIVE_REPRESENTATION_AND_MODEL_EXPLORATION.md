# Cognitive Representation Selection, Dual Model Representation & Assumption-Contour Exploration

**Status:** `PROPOSED` / `PRELIMINARY` *(Research & Architectural Methodology; experimental claims remain `NOT_VERIFIED`)*  
**Scope:** Multi-projection stand design over a single authoritative semantic core, lossless `F/R` hypergraph synchronization, sound constraint-relaxation UI contracts, and transferred visual-knowledge ergonomics.  
**Related Documents:** [PATTERN_VADP.md](../PATTERN_VADP.md), [PATTERN_DRA.md](../PATTERN_DRA.md), [GEOMETRY_PATTERN_EXTRACTION.md](../GEOMETRY_PATTERN_EXTRACTION.md), [STAND_INTERFACE_DESIGN_PRINCIPLES.md](../STAND_INTERFACE_DESIGN_PRINCIPLES.md), [FORMULA_RELATION_SEPARATION_PATTERN.md](engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md), [VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md](VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md)  
**Canonical Entities Added / Refined (`src/atlas/canonicalData.ts`):**
- Added (`PROPOSED`, `evidenceIds: []`): `pat-dual-model-structural-view`, `pat-assumption-contour-explorer`
- Refined (`PROPOSED`, `evidenceIds: []`): `pat-unified-semantic-selection`, `pat-causal-impact-highlighting`

---

## 1. Cognitive Representation Selection (Polymorphic Single Semantic Core)

### 1.1 Architectural Principle: Methodology Over Duplication
Rather than hard-coding one fixed screen widget for every analytical task—or creating competing canonical patterns for each view format—stand interfaces should treat **Cognitive Representation Selection** as an architectural selection rule extending **VADP Stage 3 (`VISUAL_ANALYTICS`)**:

> **One Authoritative Semantic Core** (objects, parameters, `F` formulas, `R` relations, domain bounds, epistemic tags) projects dynamically into whichever **cognitive representation** best matches the operator's current investigative task.

### 1.2 Five Cognitive Projections & Atlas Composition Map

| Cognitive Representation | Primary Cognitive Question Answered | Best Task / Scenario | Primary Atlas Canonical Composition |
| :--- | :--- | :--- | :--- |
| **1. Step-by-Step Procedure / Checklist** | *"In what safe order must setup, tare, and checks occur?"* | Student lab protocols, hazardous arming, sequential geometric construction | `pat-guided-student-experiment-stepper`, `pat-preview-validate-commit`, `prim-state-annunciator-matrix` |
| **2. Parameter / Variant Matrix** | *"How do runs, configurations, or assumptions compare across attributes?"* | Cross-case comparison, invariant reclassification across active assumption sets | `pat-tabular-object-inspector`, `pat-reference-experiment-dual-workspace`, `pat-assumption-contour-explorer` |
| **3. Spatial / Geometric Stage & Multi-Curve Plot** | *"How do shapes, trajectories, spectra, or residuals behave continuously?"* | Continuous parameter sweeps, symmetry/extremum discovery (`V-01..V-12`), inverse fit | `prim-crosshair-canvas`, `prim-time-series-strip`, `pat-visual-analytical-discovery`, `pat-parametric-geometry-identification`, `pat-scale-invariant-geometric-analytics` |
| **4. Structural `F | R | Results` Ego Hypergraph** | *"Which entities, formulas, and invariants couple together non-linearly?"* | Tracing multi-entity `R` laws, impact neighborhoods, and admissibility constraints | `pat-dual-model-structural-view`, `pat-unified-semantic-selection`, `pat-causal-impact-highlighting` |
| **5. Logical Derivation & Cross-Audit Ledger** | *"What is mathematically proven vs numerically checked vs unknown?"* | Auditing symbolic domain singularities, axiom relaxation proofs, solver limits | `pat-deterministic-reasoning-anchor`, `pat-epistemic-status-labeling`, `pat-assumption-contour-explorer` |

### 1.3 AI-Agent Selection Policy
When an AI agent plans a stand interface (`Mission A`):
1. Identify the dominant cognitive bottleneck from ECL/VADP (`sequence`, `cross-variant matrix`, `continuous visual exploration`, `non-linear F/R coupling`, or `formal proof audit`).
2. Select **primary + complementary** projections from the table above over **one shared semantic model**—never duplicating state across disconnected widgets.
3. Explicitly exclude unsupported projections (e.g., do not inject full hypergraph views onto novice secondary-school single-variable demos where `pat-guided-student-experiment-stepper` suffices).

---

## 2. Dual Model Representation (`pat-dual-model-structural-view`)

### 2.1 Critical Disambiguation in Atlas Terminology
Atlas uses three distinct "dual" concepts that must **never** be conflated:
1. **`pat-dual-state-representation`** *(UI vs. Portable Serialization)*: Synchronizes human-facing diagnostic panels with a machine-readable JSON/PGS export passport.
2. **`pat-reference-experiment-dual-workspace`** *(Two Model States: Baseline vs. Perturbation)*: Compares a locked reference configuration (`R1`/`R2`) side by side against a mutable experimental state (`R3`).
3. **`pat-dual-model-structural-view`** *(Two Projections of ONE Model)*: Displays **one authoritative stand model** simultaneously as (a) an interactive **Spatial/Geometric Stage** and (b) an honest **Structural-Semantic `F | R | Results` Hypergraph** view.

### 2.2 Lossless Bipartite `F/R` Hypergraph & 1st-Order Ego-Graph
Many systemic `R` relations (e.g., $F_1(t) + F_2(t) = 1$, triangle-circle concurrency, energy conservation across branches) are **N-ary** ($k \ge 3$ participating entities). Flattening N-ary relations into binary point-to-point edges destroys structure and misleads operators.
- **Bipartite Representation:** Represent domain/formula entities (`Entity` / `F` nodes) and systemic couplings (`R-nodes`) as distinct node classes in a bipartite hypergraph (`R-node` connects to all participating entities with typed roles).
- **Semantic Role Separation:** Visually distinguish `Relation` (structural link), `Dependency` (directional derivation `F -> R`), `Constraint` (domain restriction), `Invariant` (preserved identity), and `Admissibility` (validity/degeneracy boundary).
- **1st-Order Ego-Graph Filtering:** Default the structural pane to the **1st-order neighborhood** around the currently focused `SemanticId` (with optional expand-on-demand), preventing unreadable "hairball" graphs as stands scale.

### 2.3 Bidirectional `SemanticId` Sync & Four Orthogonal State Coordinates
- **Loop-Free `SemanticId` Synchronization (`pat-unified-semantic-selection`):** Both views share one `SemanticId` bus with explicit channels (`Hover`, `Select`, `Mutate`) routed through a single authoritative state store so selections never trigger recursive update storms.
- **Four Orthogonal Coordinates (Never Collapsed):**
  1. *Interaction State:* `hovered`, `selected`, `pinned`, `collapsed`
  2. *Model Topology State:* `active`, `relaxed`, `degenerate`, `out_of_domain`
  3. *Computation / Numerical State:* `fresh`, `stale`, `residual_delta`, `NO_DATA`
  4. *Epistemic Verification State:* `FACT / ANALYTICALLY_VERIFIED`, `NUMERICALLY_SUPPORTED`, `HYPOTHESIS`, `UNKNOWN`
- **Multi-Plane `Structural Diff`:** When composed with `pat-reference-experiment-dual-workspace` (e.g., comparing baseline plane vs. `activePlane R3`), highlight mutated elements (`Delta`) separately from preserved laws (`Invariant`) via `pat-causal-impact-highlighting`.

---

## 3. Constraint Relaxation & Sound Re-Evaluation (`pat-assumption-contour-explorer`)

### 3.1 Parameter Shift vs. Structural Axiom Relaxation
Interactive exploration stands must distinguish two fundamentally different operations:
- **Continuous Parameter Variation:** Moving a parameter $p$ within fixed rules (e.g., aspect ratio $t \in [0.2, 5.0]$).
- **Assumption / Axiom Relaxation:** Toggling structural premises on or off (e.g., relaxing `right_angles = 90°` turns a Square into a Rhombus $\Delta\text{DoF} = +1$; relaxing `equal_adjacent_sides` turns a Square into a Rectangle $\Delta\text{DoF} = +1$).

### 3.2 Strict Solver vs. Stand UI Responsibility Boundary
In compliance with `PATTERN_DRA.md` (`pat-deterministic-reasoning-anchor`), Atlas UI components **never implement symbolic theorem provers or CAS engines internally**:
- **Owned by External Solver / ATMS + FRSP Model:** Maintains explicit **justification sets** (multi-path derivation support, preventing naive toggle bugs where disabling one premise falsely flags an invariant broken even though another active premise still implies it), computes **$\Delta\text{DoF}$**, and classifies every tracked invariant or property.
- **Owned by Stand UI (`pat-assumption-contour-explorer`):** Renders the Assumption Contour toggles, displays the $\Delta\text{DoF}$ shift, isolates the numeric parameter state from the active contour, and surfaces the solver's **5-way invariant status classification** with clear provenance.

### 3.3 Five-State Invariant Reclassification & Epistemic Discipline

| Invariant State | Exact Engineering Meaning | Allowed UI Framing |
| :--- | :--- | :--- |
| **`STILL_GUARANTEED`** | Active justification set remains valid after relaxation (e.g., perpendicular diagonals when relaxing Square $\to$ Rhombus). | Confirmed invariant under current contour + derivation link. |
| **`IMPLIED_REDUNDANT`** | Toggled constraint was dropped as a direct premise, *but* remaining constraints still entail it (multi-path ATMS derivation). | Mark as derived/redundant rather than silently deleting or marking lost. |
| **`NO_LONGER_GUARANTEED`** | No active justification path guarantees the property, even if a specific numerical sample still happens to satisfy $|\Delta| \approx 0$ (e.g., Square $\to$ Rectangle breaks diagonal perpendicularity generally, even at $a = b$). | Warn immediately; **forbid promoting numerical coincidence $|\Delta| \approx 0$ to `STILL_GUARANTEED`**. |
| **`CONTRADICTED`** | Active assumption contour is inconsistent or produces a constructive singularity/contradiction. | Block commit or display explicit conflict via `pat-preview-validate-commit`. |
| **`UNKNOWN_SOLVER_LIMIT`** | External solver/CAS reached a decidability, timeout, or domain-coverage boundary. | Honest `UNKNOWN_SOLVER_LIMIT` badge; never coerce to true or false. |

---

## 4. Transferred Visual-Knowledge Ergonomics (Filtered Evaluation)

Evaluating visual-knowledge workspace mechanisms (such as structured interactive synthesis environments) against Atlas's strict laboratory-stand scope yields clear **Adopt vs. Reject** boundaries:

### Adopted as Methodological Principles (Integrated into [STAND_INTERFACE_DESIGN_PRINCIPLES.md](../STAND_INTERFACE_DESIGN_PRINCIPLES.md) & New Patterns)
1. **Toggleable Active Scope / Assumption Contours:** Inspecting consequences under explicit active vs. suppressed sources/premises (`pat-assumption-contour-explorer`).
2. **Comparative Matrix with Direct Click-to-Model Navigation:** Tabular summary rows jump and focus the exact element in the visual canvas/hypergraph (`pat-tabular-object-inspector` + `pat-unified-semantic-selection`).
3. **Ephemeral Scratchpad vs. Verified Findings Separation:** Draft operator notes and `DESIGN_HYPOTHESIS` explorations remain visually distinct from saved, verified conclusions (`pat-epistemic-status-labeling`).
4. **Progressive Expand / Collapse Navigation:** Defaulting dense dependency structures to 1st-order ego-graphs with reversible drilldown (`pat-dual-model-structural-view`).
5. **Click-to-Source Provenance:** Every derived metric or invariant links directly to its originating `F`/`R` passport, parameter snapshot, or external verification record.

### Explicitly Rejected as Out-of-Scope / Harmful to Atlas
- Generative raster infographics, synthetic audio/podcast summaries, slide-deck generation, chat-first interfaces replacing direct visual/numeric stands, and opaque scalar AI confidence scores (already prohibited by `PROBLEM_DECOMPOSITION_SPEC_V0_1.md` and `pattern_lens`).

---

## 5. Verification Status (`NOT_VERIFIED`)
Both `pat-dual-model-structural-view` and `pat-assumption-contour-explorer` carry `lifecycleStatus: 'PROPOSED'` and `evidenceIds: []`. Empirical stand trials measuring comprehension speed, false-invariant detection under constraint relaxation, and multi-view latency remain open prerequisites before promotion to `TESTED` / `MEASURED`.
