# Research Direction B: Three Complementary Analytical Perspectives for Geometric Stands *(formerly "Three Geometrical Logics")*

**Status:** `PROPOSED` / `PRELIMINARY` (`Taxonomy` / Analytical Perspectives — Updated for **ECL v0.1.2 / Stage R1.2**)  
**Scope:** Domain-level analytical perspectives for geometric, kinematic, and spatial stand interfaces.  
**Related Documents:** `docs/GEOMETRY_PATTERN_EXTRACTION.md`, `docs/PATTERN_VADP.md`, `docs/PATTERN_DRA.md`, [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md), [PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md)

---

## 1. Position Within Atlas Architecture

Per Atlas architectural boundaries (`docs/ARCHITECTURE.md`, `docs/GEOMETRY_PATTERN_EXTRACTION.md`), Atlas **must not** become a symbolic geometry prover, CAD kernel, or universal mathematics engine.

Accordingly, `L_const`, `L_inv`, and `L_alg` are formulated here **not as competing formal mathematical logics** and **not as three formal deductive systems of the same logical type**, nor as executable solvers. They are **three heterogeneous, complementary analytical perspectives** (constructive structure/admissibility, dimensional/invariant symmetry, and algebraic/parametric equations) that help an engineering agent decide what a geometric stand interface must expose, measure, compare, calculate, and verify.

---

## 2. The Three Complementary Perspectives

```
              +-----------------------------------+
              |   L1: CONSTRUCTION LOGIC          |
              |   Objects, incidence, sequence,   |
              |   degrees of freedom, degeneracy  |
              +-----------------------------------+
                 ^                             \
  Re-constructs  |                              \  Exposes structural
  from equations |                               \ ratios & invariants
                 |                                v
+---------------------------------+    +---------------------------------+
|   L3: ALGEBRAIC RELATIONSHIP    |<---|   L2: CONSTANTS & INVARIANTS    |
|   Equations, M(p), transforms,  |    |   Ratios, scale independence,   |
|   parametric residuals, bounds  |    |   symmetry, conservation laws   |
+---------------------------------+    +---------------------------------+
```

### 2.1 Logic 1 — Construction Logic (`L_const`)
* **Guiding Question:** *How is the geometric structure generated, constrained, and kept topologically valid?*
* **Analytical Scope:**
  - Base vs. derived geometric objects (points, lines, circles, linkages, meshes).
  - Incidence and intersection dependencies (directed construction DAG).
  - Valid construction sequence and remaining degrees of freedom (DoF).
  - Validity/degeneracy boundaries (collinearity, zero radius, self-intersection).
* **Interface Decisions Driven by `L_const`:**
  - *Construct:* Interactive canvas tools (`prim-crosshair-canvas`), proximity snap previews (`pat-on-demand-object-discovery`), construction step history (`pat-experiment-history-state-restore`).
  - *Guard:* Pre-commit topology validation (`pat-preview-validate-commit` / `TopologyGuard`), structural degeneracy badges (`pat-live-object-health-indicator`), causal impact highlights (`pat-causal-impact-highlighting`).

### 2.2 Logic 2 — Constants and Invariants Logic (`L_inv`)
* **Guiding Question:** *Which ratios, symmetries, conservation identities, and scale-independent properties govern the structure?*
* **Analytical Scope:**
  - Dimensionless ratios ($u = x/L$, $\tilde{A} = A/L^2$, $\tilde{V} = V/L^3$) and curvature/angle invariants.
  - Symmetries (reflection, inversion $t \mapsto 1/t$, rotational invariance).
  - Separation between base reference configuration ($B$), variable perturbations ($p$), and display ruler/axis scale ($S$).
  - Conservation of dimensional vs. dimensionless quantities (`NO_DATA` / `UNDEFINED_BASIS` when $L \le 0$).
* **Interface Decisions Driven by `L_inv`:**
  - *Compare & Normalize:* `pat-scale-invariant-geometric-analytics` ($F = R(B, p; S)$), `pat-reference-experiment-dual-workspace`, `pat-decoupled-view-transform`.
  - *Discover Visually:* VADP feature classes `V-01` (Symmetry), `V-02` (Complementarity), `V-05` (Invariance), `V-11` (Scaling & Self-Similarity).

### 2.3 Logic 3 — Algebraic Relationship Logic (`L_alg`)
* **Guiding Question:** *How are geometric dependencies expressed, parameterized, transformed, and verified analytically?*
* **Analytical Scope:**
  - Explicit equations, implicit constraints, and parametric families $M(p)$.
  - Alignment error / discrepancy functions $E(I, M(p))$ and optimization residuals.
  - Functional mappings across parameter sweeps ($F_1(p), F_2(p), \dots$) and boundary limits.
  - Structural formula anatomy (free vs. bound variables, number-domain constraints) inspected via external **UMFP** (`FormulaPassport`).
* **Interface Decisions Driven by `L_alg`:**
  - *Calculate & Fit:* `pat-parametric-geometry-identification`, bounded parameter controls (`prim-stepper-scrubber`), portable structured state (`pat-dual-state-representation`), tabular parameter inspection (`pat-tabular-object-inspector`).
  - *Verify:* Routing candidate equations to external deterministic verification via `pat-deterministic-reasoning-anchor` (DRA) and VADP Stage 6 (`FORMAL_VERIFICATION`).

---

## 3. Operational Decision Matrix for Engineering Agents

When designing or analyzing a geometric stand, an agent uses the three logics to populate concrete interface capabilities:

| Agent Decision | `L_const` (Construction) | `L_inv` (Constants & Invariants) | `L_alg` (Algebraic Relations) |
| :--- | :--- | :--- | :--- |
| **What should be constructed?** | Minimal independent primitives + dependency DAG | Symmetric / normalized reference configurations ($B$) | Geometric realizations of parametric model family $M(p)$ |
| **What should be measured?** | Incidence satisfaction, DoF count, degeneracy flags | Dimensionless ratios, scale-invariant signatures $G$, reference length $L$ | Parameter vectors $\hat{p}$, alignment error $E(I, M(p))$, curve values |
| **What should be compared?** | Valid vs. degenerate construction states (`TopologyGuard`) | Multi-scale similar objects (`Normalized` vs `Absolute` modes) | Observed data vs. $M(p)$ predictions; symbolic vs. numeric values |
| **What should be calculated?** | Intersection loci, topological impact sets | Normalized coordinates ($x/L, A/L^2$), symmetry residuals | Least-squares/residual fit, roots, extrema, UMFP domain checks |
| **What should be verified?** | Construction admissibility & non-degeneracy preconditions | True scale invariance vs. over-normalization across distinct families | Analytical proof / independent high-precision evaluation outside renderer |

---

## 4. Relationship to Existing Atlas Geometric Patterns

The Three Geometrical Logics **do not duplicate** `pat-parametric-geometry-identification` or `pat-scale-invariant-geometric-analytics`. Instead, they explain the **conceptual basis** behind existing patterns and reveal one concrete unaddressed gap:

- `pat-parametric-geometry-identification` primarily operationalizes **`L_alg` + `L_const` coupling** ($I \to M(p) \to \min_p E(I, M(p))$).
- `pat-scale-invariant-geometric-analytics` primarily operationalizes **`L_inv`** ($F = R(B, p; S)$).
- **Revealed Gap:** While Atlas has `pat-tabular-object-inspector` (generic attribute inspection), `pat-live-object-health-indicator` (status badges), `pat-causal-impact-highlighting` (post-edit change highlight), and `pat-preview-validate-commit` (general mutation guard), it lacks a dedicated pattern strictly covering **Degrees-of-Freedom (DoF) budgets, constructive admissibility diagnostics, and step-by-step construction dependency traces** (`L_const`) on geometric/kinematic stands (recorded with this narrowed scope as candidate `pat-construction-dependency-inspector` in [PATTERN_CANDIDATES.md](PATTERN_CANDIDATES.md)).

---

## 5. Completeness, Boundaries & Open Questions

Testing the 3-logic hypothesis against broader engineering domains reveals clear limits:

1. **Is there a 4th logic — Proof / Verification Logic?**  
   *Assessment:* Verification is **not** a separate 4th geometric ontology; rather, it is a cross-cutting epistemic discipline spanning all three perspectives (`L_const` validity checks, `L_inv` invariance/discriminability tests, `L_alg` analytical/numerical verification). In Atlas, this cross-cutting role already belongs to **`pat-deterministic-reasoning-anchor` (DRA)** and **VADP Stage 6 (`FORMAL_VERIFICATION`)**. Adding a "4th Verification Logic" would duplicate DRA.
2. **Discrete, Topological, and Differential Extensions:**  
   Pure Euclidean construction/ratio/algebra fits 2D/3D planar and linkage stands well, but needs explicit extension when stands involve:
   - **Differential/Variational Geometry:** Curvature flows, geodesics, phase-space manifolds (where `L_alg` expands into ODE/PDE constraints).
   - **Stochastic / Sensor-Noisy Geometry:** Point clouds and optical metrology with uncertainty ellipsoids (where `L_inv` and `L_alg` require error-propagation intervals).
3. **Non-Geometric Stands:**  
   As demonstrated in Scenario B ([VALIDATION_AND_OPEN_QUESTIONS.md](VALIDATION_AND_OPEN_QUESTIONS.md)), physical thermodynamic/fluid/HV stands are **outside** the Three Geometrical Logics except where spatial sensor alignment or phase-plane plots appear. Agents must selectively invoke Direction B only when geometric/spatial structure is present.
