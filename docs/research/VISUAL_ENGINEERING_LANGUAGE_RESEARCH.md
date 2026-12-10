# Visual Engineering Language (VEL) — Architectural Audit, Conceptual Prototypes & Ergonomic Methodology

**Status:** `PROPOSED` / `PRELIMINARY` *(Research & Design Methodology — NOT a separate Atlas runtime layer; experimental assertions remain `NOT_VERIFIED`)*  
**Scope:** Stand visual-ergonomic organization, control-rail readability, and AI-agent interface layout guidance for educational, research, and laboratory stands.  
**Related Documents:** [STAND_INTERFACE_DESIGN_PRINCIPLES.md](../STAND_INTERFACE_DESIGN_PRINCIPLES.md), [GEOMETRY_PATTERN_EXTRACTION.md](../GEOMETRY_PATTERN_EXTRACTION.md), [PATTERN_VADP.md](../PATTERN_VADP.md), [COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md](COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md)  
**Canonical Entities Refined / Added (`src/atlas/canonicalData.ts`):**
- Refined: `prim-split-console-layout` (`INDEPENDENTLY_VERIFIED`), `prim-stepper-scrubber` (`TESTED`), `prim-state-annunciator-matrix` (`INDEPENDENTLY_VERIFIED`), `pat-consistent-editor-anatomy` (`PROPOSED`)
- Added (`PROPOSED`, `evidenceIds: []`): `prim-inline-schematic-selector`, `pat-syntactic-parameter-contour-linking`

---

## 1. Core Architectural Verdict: Methodology, Not a Separate Layer

Visual Engineering Language (VEL) is **not** a fifth computational, verification, or runtime layer of Atlas. Its subject is **the visual and ergonomic organization of human interaction with an engineering model**: what the operator sees, how visual hierarchy maps to causal model dependencies, how parameters are grouped, and how states stay legible without clutter.

To prevent taxonomy inflation and duplicate `pat-*` / `prim-*` entries, VEL is consolidated across two existing Atlas mechanisms:
1. **Cross-cutting visual-ergonomic principles** integrated into [STAND_INTERFACE_DESIGN_PRINCIPLES.md](../STAND_INTERFACE_DESIGN_PRINCIPLES.md) and this methodology specification;
2. **Targeted refinements** to existing canonical primitives and patterns plus **only two** genuinely distinct canonical additions (`prim-inline-schematic-selector` and `pat-syntactic-parameter-contour-linking`).

---

## 2. Historical Source Epistemic Boundary (1970 Graphic Standards Review)

Part of VEL grew out of transferring visual discipline observed in 1970 technical-educational graphic systems (e.g., dense functional paneling, syntactic line grouping, and schematic mode glyphs). Under Atlas epistemic rules, cross-era transfer is tagged explicitly:

| Category | Epistemic Tag | Meaning |
| :--- | :--- | :--- |
| Visual structure visible in historical plates (grid alignment, hairline framing, grouped dials, schematic marks) | `OBSERVED` | Directly inspectable visual morphology in historical documentation. |
| Underlying editorial intent or cognitive goal attributed to historical designers | `INFERRED` | Interpreted design rationale, not directly proven by telemetry logs. |
| Claim that a 1970 print/panel convention improves modern interactive stand usability | `TRANSFER_HYPOTHESIS` | Requires modern interactive verification; historical origin confers zero empirical validity. |
| Unverified usability claims, reaction-time reductions, or error-rate improvements | `NOT_VERIFIED` | Must never be cited as `MEASURED` or `TESTED` evidence. |

---

## 3. Four-Level VEL Organization Model

Instead of mixing visual styling tokens with structural stand logic, VEL organizes UI ergonomics across four clean levels:

1. **Level A — Signal & Semantic Grounding:**
   Every visual mark must correspond to a real model parameter, state, coupling, or verification status (`F_in`, `R`, residual, or epistemic tag). Purely decorative lines or fabricated links are prohibited.
2. **Level B — Spatial Composition & Viewport Hygiene:**
   - **Viewport Guard Zone:** Peripheral HUDs, mode headers, or floating docks must never occlude interactive canvas geometry or critical telemetry readouts (`prim-split-console-layout`).
   - **Positional Stability & Fixed Header Status Slot:** Status badges and indicators occupy reserved non-shifting slots (`pat-consistent-editor-anatomy`), eliminating layout jitter during parameter sweeps.
   - **Cross-Plane Axis Alignment:** Comparative workspaces (`pat-reference-experiment-dual-workspace`, `pat-dual-model-structural-view`) align primary axes, scale rulers, and labels across planes.
3. **Level C — Micro-Interaction & Control Grammar:**
   - **Inline Schematic Mode Selection (`prim-inline-schematic-selector`):** Discrete mode choices pair 3–4-primitive SVG structural invariants with concise text and `aria-label` descriptions.
   - **Syntactic Parameter Contour Linking (`pat-syntactic-parameter-contour-linking`):** Couple-dependent parameters (`F_in`) and sequence contours inside compact rails without requiring heavy node-graph UIs—strictly bounded to verified model couplings and `<= 5–6` parameters per group.
   - **Track Critical-Point Markers & Explicit Step Multipliers (`prim-stepper-scrubber`):** Mark bifurcation/landmark ticks directly on the slider rail and provide visible `1x / 0.1x / 0.01x` multipliers instead of hidden `Shift+drag` chords.
4. **Level D — Quiet Baseline & Accessibility Safeguards:**
   - **Legible Quiet Baseline (`prim-state-annunciator-matrix`):** Reject literal low-opacity "dark filters" that reduce inactive controls below WCAG AA contrast. Inactive states stay muted yet legible (`>= 4.5:1` text/icon contrast), while active alerts draw visual focus via luminance contrast plus non-color shape/text cues.
   - **Spatial Reset Isolation:** Destructive reset/clear actions must be spatially separated from routine parameter controls (or require confirmation) to prevent misclicks.
   - **Stage vs. Console Luminance Contrast:** Visually distinguish the active experimental canvas/stage from the static control rail.

---

## 4. Consolidation Verdict on Proposed VEL Primitives & Patterns

| Candidate Studied | Consolidation Verdict | Rationale |
| :--- | :--- | :--- |
| `pat-vel-asymmetric-canvas-console` | **Merged (Rejected as duplicate)** | Covered by `prim-split-console-layout` + `pat-adjustable-split-workspace`; enriched `prim-split-console-layout` with viewport guard zones and luminance separation. |
| `prim-vel-coaxial-coarse-fine-control` | **Merged (Rejected as duplicate)** | Covered by `prim-stepper-scrubber`; enriched with visible critical-point markers and visible step-multiplier controls (`1x / 0.1x / 0.01x`). |
| `prim-vel-dark-filter-state-annunciator` | **Merged & Corrected (Rejected as duplicate)** | Dark-filter dimming risks accessibility failure; merged corrected **quiet legible baseline + non-color redundancy + reset isolation** rules into `prim-state-annunciator-matrix`. |
| `pat-vel-unified-module-grid` | **Merged (Rejected as duplicate)** | Covered by `pat-consistent-editor-anatomy` (`BL-PAT-010`); enriched with fixed status header slots and cross-plane axis alignment. |
| `prim-inline-schematic-selector` | **Added (`PROPOSED`)** | Distinct reusable primitive pairing 3–4-primitive SVG structural invariants with accessible text inside control rails. |
| `pat-syntactic-parameter-contour-linking` | **Added (`PROPOSED`)** | Distinct lightweight control-rail pattern for visual parameter coupling brackets and model-faithful projection contours without full node-graph UI overhead. |

---

## 5. Summary of Conceptual Stand Experiments (Pre-Empirical)

Six conceptual stand prototypes (`Exp 1`–`Exp 6`) examined VEL ergonomics across three geometric research scenarios (high-DoF linkage, $F = R(B,p;S)$ spectral-geometry comparison, and inverse drawing fit) compared side by side against baseline interfaces:

1. **Exp 1 — Syntactic Control Rail & Boundary Contouring:** Grouped `F_in` sliders with sequence contours (`pat-syntactic-parameter-contour-linking`) clarify execution order, though dense $>6$-parameter groups degrade readability.
2. **Exp 2 — Inline Schematic Mode Switcher:** Minimal 3–4-primitive SVG regime icons (`prim-inline-schematic-selector`) speed mode recognition in visual stands when paired with text labels.
3. **Exp 3 — Model-Faithful Projection Boundaries:** Drawing contour links strictly along verified `F -> R` dependencies prevents users from assuming false couplings.
4. **Exp 4 — Quiet Baseline & Critical-Point Rail Scrubbers:** Marking singular/bifurcation thresholds on `prim-stepper-scrubber` alongside `>= 4.5:1` legible `prim-state-annunciator-matrix` cells surfaces regime transitions early.
5. **Exp 5 — Cross-Plane Axis Alignment & Fixed Header Slots:** Enforcing common baselines across `pat-reference-experiment-dual-workspace` removes scan jitter.
6. **Exp 6 — Honest `F | R | Results` Structural Projection:** Exposing non-linear structural couplings directly beside the visual stage motivated deep investigation into [Dual Model Representation](COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) (`pat-dual-model-structural-view`).

### AI-Agent Selection Heuristics (`PRELIMINARY`)
- **Use `prim-inline-schematic-selector`** when discrete modes correspond to distinct geometric topologies, boundary regimes, or signal families that fit in 3–4 vector strokes.
- **Use `pat-syntactic-parameter-contour-linking`** when `2..5` control-rail parameters feed a shared invariant or multi-stage pipeline and a full `pat-typed-node-socket-graph` would overcrowd the rail.
- **Pair with `pat-dual-model-structural-view`** when parameter couplings exceed simple rail sequences and form N-ary `R` hyperedges requiring structural inspection.
- **Validation Status:** All comparative advantages above remain **`PROPOSED` / `NOT_VERIFIED` hypotheses** pending controlled user-trial measurements (`evid-*`).
