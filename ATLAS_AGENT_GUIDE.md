# Atlas Engineering Patterns — External AI Agent Quick Guide

> **Purpose:** Self-contained entry guide for external AI agents (including Google AI Studio sessions **without** full repository import). Use this file—paired with `public/atlas-knowledge-index.json` or `npm run deliver`—to discover Atlas capabilities, extract only task-relevant specs, respect applicability boundaries, and preserve strict epistemic honesty.

---

## 0. Discovery & 4-Step Workflow (No Automatic AI Studio Hookup)

> **Important Environment Fact:** Google AI Studio does **not** connect to Atlas automatically on a blank template. To access Atlas, either **(A)** the user pastes/attaches `ATLAS_AGENT_GUIDE.md` + `public/atlas-knowledge-index.json` (or an exported `--bundle-dir` folder), **(B)** the agent fetches raw files via URL if network access is enabled, or **(C)** inside a cloned/imported workspace the agent runs local CLI commands.

Follow the 3-level knowledge delivery loop rather than dumping all `60` entities into context:

1. **Level 1 — Discover Index (`What exists?`):** Inspect `public/atlas-knowledge-index.json` (machine-readable index of all `60` entities + acronyms + contracts) or [`docs/CATALOG.md`](docs/CATALOG.md).
2. **Level 2 — Retrieve Task-Filtered Selection (`What fits this stand?`):** Query with natural-language task goals (no pattern IDs needed):
   ```bash
   npm run deliver -- --stand "My Stand" --query "describe domain, views, interactions, and verification/hardware constraints"
   ```
   Or export a multi-file package directory (`atlas_context_package.md`, `atlas_context_package.json`, plus full `specs/*.md`):
   ```bash
   npm run deliver -- --stand "My Stand" --query "..." --bundle-dir ./atlas_bundle
   ```
3. **Level 3 — Fetch Full Entity Specifications (`Details & Limits?`):** Read `atlas_bundle/specs/<id>.md` or run:
   ```bash
   npm run deliver -- --id pat-dual-model-structural-view
   ```
4. **Apply, Adapt, or Reject Honestly:** Use only patterns whose `whenToApply` fits and whose `whenNotToApply` / hard constraints are satisfied. Atlas offers architectural experience—final stand design remains yours.

---

## 1. What Atlas Is (and Is NOT)

- **What Atlas IS:** A curated knowledge library of **`60` canonical entities** (`37` patterns, `9` UI primitives, `6` configurations, `4` implementations, `4` evidence records) grounded in `src/atlas/canonicalData.ts` for interactive scientific, geometric, educational, telemetry, and laboratory stand interfaces.
- **What Atlas IS NOT:**
  - Not a runtime React/UI component package (`npm install atlas` does not exist) — patterns are architectural blueprints and I/O contracts.
  - Not a domain computation engine (Atlas does **not** implement music theory, CAD geometry kernels, Web Audio synthesis, physics solvers, or symbolic theorem provers).
  - Not a safety or ergonomic certification authority (ISO 9241-110 NHFG links and safety patterns never substitute for hardware safety certification).

---

## 2. Acronym & Concept Decoder

| Acronym / Term | Full Name | Practical Meaning for Stand Design | Primary Spec |
| --- | --- | --- | --- |
| **VADP** | Visual Analytical Discovery Pattern | 7-stage visual inquiry loop (`V-01..V-12` regularities -> explicit hypothesis -> external verification). Never treat a plot/visual alignment as proof. | [`docs/PATTERN_VADP.md`](docs/PATTERN_VADP.md) |
| **DRA** | Deterministic Reasoning Anchor | 7-stage agent/system reasoning discipline separating deterministic tool facts from model interpretation and speculative hypothesis. | [`docs/PATTERN_DRA.md`](docs/PATTERN_DRA.md) |
| **FRSP** | Formula–Relation Separation Pattern | **Pre-canonical methodology** (`docs/research/*`) separating local scalar computations (`F`) from multi-entity systemic couplings (`R`) in an acyclic graph. | [`docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md`](docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md) |
| **ECL** | Engineering Cognition Layer | **Pre-canonical** framing layer (`4Q`, 4-axis `DomainContext`, non-silent `UNKNOWN` fields) before querying Atlas patterns. | [`docs/research/engineering-cognition/README.md`](docs/research/engineering-cognition/README.md) |
| **NHFG** | Normative & Human Factors Guidance | Traceable ISO 9241-110 guidance attached to matched patterns, always carrying `CONFORMANCE_NOT_ESTABLISHED`. | [`docs/NHFG_RETRIEVAL_INTEGRATION.md`](docs/NHFG_RETRIEVAL_INTEGRATION.md) |
| **APPM** | Atlas Pattern Passport Mini | Portable JSON/MD passport separating Pattern Contract, Implementation, and Empirical Evidence. | [`docs/ATLAS_PATTERN_PASSPORT_MINI.md`](docs/ATLAS_PATTERN_PASSPORT_MINI.md) |
| **SemanticId** | Authoritative Entity Key | Single stable domain ID (e.g. `pitch-class-4`, `vertex-A`) synchronizing selection/hover across all views without circular loops. | [`docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`](docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) |
| **F \| R \| Results** | Bipartite Structural Projection | Dual-view panel rendering formulas (`F`), n-ary relations/invariants (`R`), and computed residuals alongside geometric space. | [`docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`](docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) |

---

## 3. Canonical vs. Proposed vs. Pre-Canonical Distinction

Always report epistemic maturity accurately instead of treating every document in Atlas as equally verified:

1. **Verified Canonical (`INDEPENDENTLY_VERIFIED` / `MEASURED` / `TESTED` / `IMPLEMENTED` with `evid-*`):** Backed by empirical audit/trial records in `canonicalData.ts` (e.g., `pat-epistemic-status-labeling`, `pat-preview-validate-commit`, `pat-calibrated-telemetry-console`, `prim-split-console-layout`).
2. **Unverified Canonical (`SPECIFIED` / `PROPOSED` with `evidenceIds: []`):** Formally cataloged inside `canonicalData.ts`, but architectural hypotheses lacking `evid-*` records (e.g., `pat-dual-model-structural-view`, `pat-unified-semantic-selection`, `pat-assumption-contour-explorer`, `pat-visual-analytical-discovery`, `prim-inline-schematic-selector`). Do **not** cite them as empirically proven!
3. **Pre-Canonical Research (`docs/research/*`):** Methodologies such as `ECL` and `FRSP` documented for engineering framing and not yet elevated to `canonicalData.ts` entities.

---

## 4. Quick Task-to-Pattern Decision Matrix

Select **only** the rows matching your stand—never force hazardous or inverse-optical patterns into unrelated stands:

| Stand Need | Candidate Pattern / Primitive IDs | Status & Evidence | When NOT to Apply |
| --- | --- | --- | --- |
| **Multi-projection sync from 1 core** (e.g., chromatic circle + piano + staff; 2D canvas + table) | `pat-unified-semantic-selection`, `pat-cross-editor-selection-sync`, `prim-split-console-layout`, `prim-crosshair-canvas` | `PROPOSED` / `IMPLEMENTED` / `INDEPENDENTLY_VERIFIED` (`prim-split-console-layout`) | Do not wire bidirectional view-to-view emitters without a monotonic revision / single-core guard. |
| **Structural F/R view beside geometry** (math core + bipartite dependency graph + Structural Diff) | `pat-dual-model-structural-view`, `pat-reference-experiment-dual-workspace`, `pat-causal-impact-highlighting` | `pat-dual-model-structural-view`: `PROPOSED` (`evidenceIds: []`); `pat-reference-experiment-dual-workspace`: `IMPLEMENTED` (`evid-cqns-001`) | Do not render uncompressed whole-graph hairballs; enforce 1st-order ego-graph filtering on large models. |
| **Progressive / conditional UI & mode selectors** (collapse secondary views, icon+text mode controls) | `pat-syntactic-parameter-contour-linking`, `prim-inline-schematic-selector`, `pat-on-demand-object-discovery`, `prim-stepper-scrubber` | `PROPOSED` / `IMPLEMENTED` / `TESTED` (`prim-stepper-scrubber`) | Never encode semantic states by color alone (`>= 3:1` graphical contrast); keep conditional panels collapsed unless active. |
| **Verification, invariants & assumption relaxation** (solver checks, DoF shifts, proof status) | `pat-assumption-contour-explorer`, `pat-deterministic-reasoning-anchor`, `pat-epistemic-status-labeling`, `pat-preview-validate-commit`, `prim-state-annunciator-matrix` | `epistemic-status` & `preview-validate-commit`: `INDEPENDENTLY_VERIFIED`; `assumption-contour`: `PROPOSED` | UI never acts as theorem prover; emit explicit `UNKNOWN_SOLVER_LIMIT` instead of claiming proof from `|Delta| ~= 0`. |
| **Inverse curve fitting / dimensionless scaling** (fit optical drawing $M(p)$, normalized spectra) | `pat-parametric-geometry-identification`, `pat-scale-invariant-geometric-analytics` | `SPECIFIED` / `PROPOSED` (`evidenceIds: []`) | Do **not** pull onto standard educational geometry stands unless inverse fitting or scale normalization is explicitly needed. |
| **Live hardware DAQ / telemetry / FFT** (sensors, waveforms, missing packets) | `pat-calibrated-telemetry-console`, `pat-high-rate-signal-inspection`, `pat-graceful-hardware-drift-alerting`, `prim-time-series-strip` | `INDEPENDENTLY_VERIFIED` / `TESTED` / `IMPLEMENTED` (`evid-iso-9241`, `evid-aero-lab`) | Missing data MUST render as explicit `NO_DATA`—never coerce `null -> 0.0`. Keep DAQ buffers outside React render loops. |
| **Hazardous energetic equipment** (HV pulse, lasers, interlocks) | `pat-dual-operator-safety-interlock`, `prim-emergency-estop-banner` | `INDEPENDENTLY_VERIFIED` (`evid-high-voltage-safety-audit-2024`) | **Never** apply hazardous hardware interlocks to benign educational, music, or software-only stands. |

---

## 5. Two Reference Runtime Contracts (Not Canonical Patterns)

External domain engines (**Web Audio synth, arpeggiator timers, DAQ streams, CAS solvers**) and multi-projection views need explicit runtime contracts. These are architectural **reference snippets** compatible with `pat-unified-semantic-selection` and `pat-dual-model-structural-view`:

### A. Loop-Free Multi-View Synchronization (`SemanticSelectionEvent`)
Keep domain state and derived properties in **one pure TypeScript core**. Views are read-only projections dispatching tagged events:

```ts
export interface SemanticSelectionEvent<TSemanticId extends string = string> {
  semanticId: TSemanticId | null;
  channel: 'HOVER' | 'SELECT' | 'MUTATE' | 'PLAYBACK_STEP';
  sourceViewId: string;
  revision: number; // Monotonic counter prevents circular feedback loops
}
// Recommended precedence: effectiveFocusId = activePlaybackId ?? selectedId ?? hoveredId;
```

### B. External Process Lifecycle Isolation (`ExternalStandProcessController`)
Keep `AudioContext`, `setInterval`/`requestAnimationFrame` schedulers, WebSockets, and Web Workers **outside** React components:

```ts
export interface ExternalStandProcessController {
  readonly status: 'IDLE' | 'RUNNING' | 'STOPPED' | 'ERROR';
  startOrTrigger(params: unknown): void;
  stopAll(): void;  // Cancel scheduled timers & silence active voices/streams immediately
  dispose(): void;  // Guarantee clean release on unmount or mode switch
}
```

---

## 6. Retrieval & Epistemic Honesty Rules (Mandatory)

1. **Keyword / Concept Match Does NOT Prove Applicability:** Returning a pattern from `npm run deliver` or matching keywords in `atlas-knowledge-index.json` only surfaces *candidates* (`HEURISTIC RETRIEVAL NOTICE`). Always inspect `whenToApply`, `whenNotToApply`, `minScreens`, `targetLevels`, and graph `CONFLICTS_WITH` before adopting.
2. **Distinguish Verified vs. Proposed:** Never present `PROPOSED` or `SPECIFIED` entities (`evidenceIds: []`) as empirically proven.
3. **Preserve Domain Boundaries & Unknowns:** Domain math, music theory, physics, and Web Audio synthesis stay outside Atlas UI components. Missing telemetry stays `NO_DATA` (never `0`), unverified numerical coincidences stay `HYPOTHESIS`, and undecidable solver constraints stay `UNKNOWN_SOLVER_LIMIT`.
