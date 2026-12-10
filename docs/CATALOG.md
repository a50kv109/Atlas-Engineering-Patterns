# Atlas Engineering Patterns — Generated Canonical Catalog

> **AUTO-GENERATED FROM `src/atlas/canonicalData.ts`** — Do not edit manually. Regenerate via `npm run generate:index`.

- **Schema Version:** `atlas-knowledge-index/0.1`
- **Source of Truth:** `src/atlas/canonicalData.ts`
- **Canonical SHA-256 Digest:** `8060d995b2f8481034d2265605f2edaa1fde7c94bd1610d9eecabf2a643d8fc7`
- **Entity Counts:** **60 total** (`9` primitives, `37` patterns, `6` configurations, `4` implementations, `4` evidence records)

---

## Acronym Glossary

| Acronym | Full Name | Role | Reference |
| --- | --- | --- | --- |
| **VADP** | Visual Analytical Discovery Pattern | 7-stage visual investigation cycle (V-01..V-12 regularities -> explicit hypothesis -> external verification) without confusing plots with proof. | [`docs/PATTERN_VADP.md`](../docs/PATTERN_VADP.md) |
| **DRA** | Deterministic Reasoning Anchor | 7-stage agent reasoning pattern separating external deterministic tool facts from agent interpretation and hypothesis. | [`docs/PATTERN_DRA.md`](../docs/PATTERN_DRA.md) |
| **FRSP** | Formula–Relation Separation Pattern | Pre-canonical methodology separating standalone local computations (F) from multi-entity systemic couplings (R) in an acyclic F/R dependency graph. | [`docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md`](../docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md) |
| **ECL** | Engineering Cognition Layer | Pre-retrieval problem framing (4Q, 4-axis DomainContext, ContextEnvelope, non-silent UNKNOWN tracking) feeding RetrievalEngine safely. | [`docs/research/engineering-cognition/README.md`](../docs/research/engineering-cognition/README.md) |
| **NHFG** | Normative & Human Factors Guidance | Traceable ISO 9241-110 ergonomic guidance attached to matched patterns with explicit CONFORMANCE_NOT_ESTABLISHED disclaimers. | [`docs/NHFG_RETRIEVAL_INTEGRATION.md`](../docs/NHFG_RETRIEVAL_INTEGRATION.md) |
| **APPM** | Atlas Pattern Passport Mini | Portable contract format separating Pattern Passport + Implementation + Evidence. | [`docs/ATLAS_PATTERN_PASSPORT_MINI.md`](../docs/ATLAS_PATTERN_PASSPORT_MINI.md) |

---

## Patterns (37)

| ID | Title | Category | Status | Verified? | Summary | Specs |
| --- | --- | --- | --- | --- | --- | --- |
| `pat-calibrated-telemetry-console` | Calibrated Multi-Sensor Telemetry Console | `telemetry` | `INDEPENDENTLY_VERIFIED` | YES (evid-iso-9241-ergonomics-study-2023, evid-aero-lab-student-trials-report) | Unified time-synchronized monitoring console combining scrolling wave strips with immediate threshold dials. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-guided-student-experiment-stepper` | Guided Multi-Phase Student Experiment Workflow | `guidance` | `MEASURED` | YES (evid-aero-lab-student-trials-report) | State-gated laboratory protocol stepper enforcing calibration prerequisites before energetic operation. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-high-rate-signal-inspection` | High-Rate Synchronized Signal & FFT Inspection | `telemetry` | `TESTED` | YES (evid-iso-9241-ergonomics-study-2023) | Dual oscilloscope and spectral waterfall interface with trigger controls and differential cursor probes. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-dual-operator-safety-interlock` | Dual-Operator Software/Hardware Safety Interlock | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-high-voltage-safety-audit-2024) | Two-person or two-stage deadman verification architecture for hazardous laboratory stands. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-multi-screen-overview-detailed-drilldown` | Multi-Screen Synced Overview & Drilldown Console | `multi-screen` | `TESTED` | YES (evid-iso-9241-ergonomics-study-2023) | Dual-monitor workspace decoupling broad plant/stand schematic from deep telemetry manipulation. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-graceful-hardware-drift-alerting` | Graceful Hardware Drift & Zero-Offset Alerting | `telemetry` | `IMPLEMENTED` | YES (evid-iso-9241-ergonomics-study-2023) | Non-disruptive telemetry ribbon reporting sensor calibration drift without breaking active test runs. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-adjustable-split-workspace` | Adjustable Split Workspace (CQNS-001 / PAT-001) | `layout` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Draggable layout splitter separating primary work canvas and analytical telemetry panel with quick reset. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-floating-context-palette` | Floating Contextual Tool Palette (CQNS-001 / PAT-002) | `controls` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Overlay toolbar repositionable across predefined anchor docking points with dynamic tool badges. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-experiment-history-state-restore` | Experiment History with State Restoration (CQNS-001 / PAT-003) | `guidance` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Sequential snapshot timeline enabling instant rollback to previous experimental states and visual views. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-tabular-object-inspector` | Data Table with Object Inspector (CQNS-001 / PAT-004) | `telemetry` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Summary parameter matrix linked to focused inspector detailing individual object characteristics and relations. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-reference-experiment-dual-workspace` | Reference and Experiment Dual Workspaces (CQNS-001 / PAT-005) | `layout` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Side-by-side decoupled workspaces: a locked reference baseline and an active mutable experimental area. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-dual-state-representation` | Dual State Representation (CQNS-001 / PAT-006) | `telemetry` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Dual-format state display: interactive diagnostic view for operators and portable structured passport for export/integration. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-decoupled-view-transform` | Separate View Rotation from Model State (CQNS-001 / PAT-007) | `controls` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Decoupled viewport camera orientation that preserves intrinsic geometric coordinates during inspection. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-epistemic-status-labeling` | Explicit Fact, Interpretation, and Hypothesis Labels (CQNS-001 / PAT-008) | `guidance` | `INDEPENDENTLY_VERIFIED` | YES (evid-cqns-001-interface-analysis) | Visual badges and metadata explicitly distinguishing confirmed facts, computed interpretations, and speculative hypotheses. | `src/atlas/canonicalData.ts`, `docs/NHFG_RETRIEVAL_INTEGRATION.md`, `docs/PATTERN_DRA.md`, `docs/ONTOLOGY.md` |
| `pat-on-demand-object-discovery` | On-Demand Object Discovery & Proximity Snapping (CQNS-001 / PAT-009) | `controls` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Transient proximity preview of potential objects and snap targets before explicit commit. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-preview-validate-commit` | Preview, Validate, Commit Constraint Guard (CQNS-001 / PAT-010) | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-cqns-001-interface-analysis) | Three-stage mutation guard validating proposed changes against invariants before final commitment. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-unified-semantic-selection` | Unified Semantic Selection | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Synchronous bidirectional SemanticId selection and hover coordination across scene, tables, and structural graphs. | `src/atlas/canonicalData.ts`, `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/ONTOLOGY.md` |
| `pat-causal-impact-highlighting` | Causal Impact Highlighting | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Visual distinction between changed elements (Delta) and elements preserving system invariants. | `src/atlas/canonicalData.ts`, `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `docs/ONTOLOGY.md` |
| `pat-agent-gateway-ledger` | Agent Gateway with Evidence Ledger | `guidance` | `PROPOSED` | NO (`PROPOSED`) | Structured interface for AI agent proposals with independent ledger of verification and audit trail. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-live-object-health-indicator` | Live Object Health Indicators | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Compact UI badges indicating structural integrity and operational state of geometric model objects. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-hierarchical-workspace-composition` | Hierarchical Workspace Composition (BL-PAT-001) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Recursive subdivision of workspaces into manageable nested areas. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-pluggable-editor-in-stable-area` | Pluggable Editor in Stable Area (BL-PAT-002) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Area-based layout where any editor can be switched into any area. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-task-oriented-workspace-profiles` | Task-Oriented Workspace Profiles (BL-PAT-003) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Predefined layout profiles for specific workflows. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-contextual-direct-manipulation-gizmos` | Direct Manipulation with Contextual Gizmos (BL-PAT-004) | `controls` | `PROPOSED` | NO (`PROPOSED`) | In-viewport interaction tools based on selected context. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-cross-editor-selection-sync` | Cross-Editor Selection Synchronization (BL-PAT-005) | `telemetry` | `IMPLEMENTED` | NO (`IMPLEMENTED`) | Selection persistence across different editor views. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-data-properties-tool-separation` | Separate Tools from Data Properties (BL-PAT-006) | `controls` | `PROPOSED` | NO (`PROPOSED`) | Division between interaction tools and object data properties. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-typed-node-socket-graph` | Typed Node-and-Socket Graph (BL-PAT-007) | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Directed graph interface with type-safe socket connections. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-reversible-area-maximization` | Reversible Area Maximization (BL-PAT-008) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Quick full-screen view for specific editors. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-searchable-operator-invocation` | Searchable Operator Invocation (BL-PAT-009) | `controls` | `PROPOSED` | NO (`PROPOSED`) | Quick-search mechanism for triggering system operations. | `src/atlas/canonicalData.ts`, `docs/ONTOLOGY.md` |
| `pat-consistent-editor-anatomy` | Consistent Editor Anatomy (BL-PAT-010) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Standardized layout structure across different editors. | `src/atlas/canonicalData.ts`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md`, `docs/ONTOLOGY.md` |
| `pat-deterministic-reasoning-anchor` | Deterministic Reasoning Anchor (DRA) | `guidance` | `SPECIFIED` | NO (`SPECIFIED`) | Agent reasoning pattern where the agent autonomously identifies a formalizable problem fragment, decides whether external deterministic verification is warranted, projects it into a tool, and separates tool-verified facts from agent interpretation and hypothesis. | `src/atlas/canonicalData.ts`, `docs/PATTERN_DRA.md`, `docs/ONTOLOGY.md` |
| `pat-parametric-geometry-identification` | Parametric Geometry Identification (Inverse Model Alignment) | `telemetry` | `SPECIFIED` | NO (`SPECIFIED`) | Identifies unknown 2D/3D stand drawings I via controllable model M(p), geometric features, and error minimization min_p E(I, M(p)). | `src/atlas/canonicalData.ts`, `docs/GEOMETRY_PATTERN_EXTRACTION.md`, `docs/ONTOLOGY.md` |
| `pat-scale-invariant-geometric-analytics` | Scale-Separable Analytical Representation (Scale-Invariant Geometric Analytics) | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Separates base reference B, variable perturbations p, physical units, dimensionless normalization, and display axis scale S under F = R(B, p; S). | `src/atlas/canonicalData.ts`, `docs/GEOMETRY_PATTERN_EXTRACTION.md`, `docs/ONTOLOGY.md` |
| `pat-visual-analytical-discovery` | Visual Analytical Discovery Pattern (VADP) | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Interactive parametric visualization and 7-stage hypothesis-verification workflow for discovering and validating regularities in parameterized systems. | `src/atlas/canonicalData.ts`, `docs/PATTERN_VADP.md`, `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `docs/ONTOLOGY.md` |
| `pat-syntactic-parameter-contour-linking` | Syntactic Parameter Contour Linking | `controls` | `PROPOSED` | NO (`PROPOSED`) | Visual syntactic grouping of coupled stand parameters, computation sequences, and model-faithful projection contours directly inside control rails. | `src/atlas/canonicalData.ts`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/ONTOLOGY.md` |
| `pat-dual-model-structural-view` | Dual Geometric & Structural-Semantic Model View | `telemetry` | `PROPOSED` | NO (`PROPOSED`) | Simultaneous rendering of one stand model as an interactive geometric stage and a bipartite F/R structural hypergraph synchronized by SemanticId. | `src/atlas/canonicalData.ts`, `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md`, `docs/ONTOLOGY.md` |
| `pat-assumption-contour-explorer` | Interactive Assumption & Constraint-Relaxation Explorer | `guidance` | `PROPOSED` | NO (`PROPOSED`) | Stand UI pattern for toggling active assumptions/constraints and inspecting solver-backed DoF shifts and 5-state invariant transitions. | `src/atlas/canonicalData.ts`, `docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md`, `docs/PATTERN_DRA.md`, `docs/ONTOLOGY.md` |

## UI Primitives (9)

| ID | Title | Category | Status | Verified? | Summary | Specs |
| --- | --- | --- | --- | --- | --- | --- |
| `prim-time-series-strip` | Scrolling Time-Series Strip | `telemetry` | `INDEPENDENTLY_VERIFIED` | YES (evid-iso-9241-ergonomics-study-2023) | Hardware-synchronized live waveform display with sliding window, baseline grid, and freeze-buffer. | `src/atlas/canonicalData.ts` |
| `prim-calibrated-gauge-dial` | Calibrated Polar Gauge Dial | `telemetry` | `TESTED` | YES (evid-iso-9241-ergonomics-study-2023) | Radial instrument needle display with segmented safe/warning/critical color bands and large tabular readout. | `src/atlas/canonicalData.ts` |
| `prim-emergency-estop-banner` | Interlocked Emergency E-Stop Banner | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-high-voltage-safety-audit-2024) | Pinned top safety banner with dual-confirmation hardware disarm state and latched auditory/visual warning. | `src/atlas/canonicalData.ts` |
| `prim-stepper-scrubber` | Bounded Numeric Stepper & Scrubber | `controls` | `TESTED` | YES (evid-aero-lab-student-trials-report) | Dual-speed rotary/linear parameter adjustment with hardware boundary clamping and direct keypad entry. | `src/atlas/canonicalData.ts`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md` |
| `prim-crosshair-canvas` | Coordinate Crosshair Inspection Canvas | `telemetry` | `IMPLEMENTED` | YES (evid-iso-9241-ergonomics-study-2023) | Interactive 2D spatial canvas with hairline coordinate crosshairs, probe markers, and delta readouts. | `src/atlas/canonicalData.ts` |
| `prim-state-annunciator-matrix` | State Annunciator & Interlock Matrix | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-high-voltage-safety-audit-2024) | Industrial-grade grid of discrete status cells with latched alarm acknowledgement and trip tracing. | `src/atlas/canonicalData.ts`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md` |
| `prim-split-console-layout` | Asymmetric Split Console Layout | `layout` | `INDEPENDENTLY_VERIFIED` | YES (evid-iso-9241-ergonomics-study-2023) | Ergonomic 3-zone layout with viewport guard zones: left parameter control rail, center visual inspection stage, bottom telemetry tray. | `src/atlas/canonicalData.ts`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md` |
| `prim-multichannel-waterfall` | Multi-Channel Spectrographic Waterfall | `telemetry` | `IMPLEMENTED` | YES (evid-iso-9241-ergonomics-study-2023) | Color-indexed rolling spectral waterfall for vibrational, acoustic, and RF telemetry. | `src/atlas/canonicalData.ts` |
| `prim-inline-schematic-selector` | Inline Schematic Mode Selector | `controls` | `PROPOSED` | NO (`PROPOSED`) | Discrete stand mode selector pairing minimal 3-4-primitive SVG structural schematics with concise text and accessible labels. | `src/atlas/canonicalData.ts`, `docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md` |

## Reference Configurations (6)

| ID | Title | Category | Status | Verified? | Summary | Specs |
| --- | --- | --- | --- | --- | --- | --- |
| `cfg-aerodynamics-wind-tunnel-edustand` | Subsonic Wind Tunnel Educational Interface | `layout` | `INDEPENDENTLY_VERIFIED` | YES (evid-aero-lab-student-trials-report, evid-iso-9241-ergonomics-study-2023) | Validated configuration for educational wind tunnels: guided angle-of-attack sweep, Pitot telemetry, lift/drag polar canvas. | `src/atlas/canonicalData.ts` |
| `cfg-geometry-research-lab-view` | Research Lab View (Geometry Reasoning Stand) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Configuration for geometry research and observation. | `src/atlas/canonicalData.ts` |
| `cfg-geometry-school-classroom-view` | School Classroom View (Geometry Reasoning Stand) | `layout` | `PROPOSED` | NO (`PROPOSED`) | Configuration for educational geometry construction. | `src/atlas/canonicalData.ts` |
| `cfg-bioreactor-fermentation-research` | Research Chemostat Bioreactor Console | `telemetry` | `TESTED` | YES (evid-iso-9241-ergonomics-study-2023) | Validated configuration for continuous fermentation: DO2/pH regulation, peristaltic pump scrubbers, and 24h drift tracking. | `src/atlas/canonicalData.ts` |
| `cfg-high-voltage-pulse-lab` | High-Voltage Pulse Generator Hazardous Testbed | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-high-voltage-safety-audit-2024) | Dual-operator interlocked configuration for pulsed discharge stands with microsecond transient oscilloscope inspection. | `src/atlas/canonicalData.ts` |
| `cfg-cqns-001-geometric-research-stand` | CQNS-001 Geometric Research Stand Interface | `layout` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Validated interface configuration for interactive geometric modeling, comparative dual workspaces, and invariant-guarded analysis. | `src/atlas/canonicalData.ts` |

## Implementations (4)

| ID | Title | Category | Status | Verified? | Summary | Specs |
| --- | --- | --- | --- | --- | --- | --- |
| `impl-aerolab-v2-web-console` | AeroLab Web Console (React 19 + Canvas 2D) | `layout` | `TESTED` | YES (evid-aero-lab-student-trials-report) | Production web SPA fronting wind tunnel DAQ over binary WebSockets with zero-latency buffer. | `src/atlas/canonicalData.ts` |
| `impl-biotech-lab-touch-rig` | BioTouch Embedded QML Rig Controller | `controls` | `IMPLEMENTED` | YES (evid-iso-9241-ergonomics-study-2023) | Native touch interface running on embedded Raspberry Pi CM4 + official 7-inch touch panel. | `src/atlas/canonicalData.ts` |
| `impl-pulse-power-rig-qt` | PulseSafe Interlocked C++ / Qt 6 Console | `safety` | `INDEPENDENTLY_VERIFIED` | YES (evid-high-voltage-safety-audit-2024) | Hard real-time dual-monitor safety interlock software running on ruggedized industrial PC. | `src/atlas/canonicalData.ts` |
| `impl-cqns-001-stand-interface` | CQNS-001 Geometric Research Stand Console | `layout` | `IMPLEMENTED` | YES (evid-cqns-001-interface-analysis) | Production research console implementing TopologyGuard validation, history rollback, and dual workspaces. | `src/atlas/canonicalData.ts` |

## Evidence Records (4)

| ID | Title | Category | Status | Verified? | Summary | Specs |
| --- | --- | --- | --- | --- | --- | --- |
| `evid-iso-9241-ergonomics-study-2023` | Ergonomic Evaluation of High-Contrast Lab Consoles (ISO 9241-110) | `telemetry` | `INDEPENDENTLY_VERIFIED` | YES (INDEPENDENTLY_VERIFIED) | Empirical measurement of visual acquisition latency under varying ambient laboratory lux levels. | `src/atlas/canonicalData.ts` |
| `evid-aero-lab-student-trials-report` | Undergraduate Laboratory Workflow Efficacy Trial | `guidance` | `MEASURED` | YES (MEASURED) | Comparative 3-semester trial of guided experiment workflows versus unconstrained control panels. | `src/atlas/canonicalData.ts` |
| `evid-high-voltage-safety-audit-2024` | Hazardous Pulsed Stand Safety & Interlock Operational Audit | `safety` | `INDEPENDENTLY_VERIFIED` | YES (INDEPENDENTLY_VERIFIED) | Operational verification audit covering 3,400 discharges with dual-operator verification protocols. | `src/atlas/canonicalData.ts` |
| `evid-cqns-001-interface-analysis` | CQNS-001 Stand Interface Architecture & Ergonomics Audit | `guidance` | `INDEPENDENTLY_VERIFIED` | YES (INDEPENDENTLY_VERIFIED) | Empirical analysis of workspace splitting, state restoration, and epistemic labeling in CQNS-001. | `src/atlas/canonicalData.ts` |

---

## Epistemic Discipline Reminder

- `PROPOSED` and `SPECIFIED` entities with `evidenceIds: []` are design hypotheses/specifications — **not** empirically verified findings.
- For task-filtered recommendations with `When NOT to Apply`, contracts, and conflict filtering, run:
  - `npm run deliver -- --query "<describe your engineering stand>"`
- For full untruncated entity passport + evidence + NHFG traceability, run:
  - `npm run deliver -- --id <entity-id>`
