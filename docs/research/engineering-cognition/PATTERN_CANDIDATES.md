# Knowledge Classification & Candidate Specifications (ECL v0.1.2)

**Status:** `PROPOSED` / `PRELIMINARY` (Zero canonical additions made; updated for **Stage R1.2**)  
**Related Documents:** [README.md](README.md), [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md), `docs/KNOWLEDGE_LIFECYCLE.md`, `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md`, `docs/ATLAS_PATTERN_PASSPORT_MINI.md`

---

## 1. Classification Against the 10 Atlas Knowledge Types

Not every useful engineering idea belongs in `CANONICAL_PATTERNS` (`pat-*`). Assigning ECL concepts strictly by intended responsibility prevents ontology bloat and duplicate patterns:

| Proposed ECL Artifact | Knowledge Type | Intended Responsibility | Belongs in `CANONICAL_PATTERNS` (`pat-*`)? |
| :--- | :--- | :--- | :---: |
| **Engineering Cognition Layer (ECL)** | **Framework** | Coordinates 4Q, `DomainContext` (L1–L2), `ContextEnvelope`, Judgment Decomposition, Analytical Perspectives, and the 10-stage Reasoning Pipeline ahead of Atlas retrieval. | **No** (Methodological meta-layer) |
| **Two-Level 4Q Concept Decomposition (`ecl-method-4q-decomposition`)** | **Methodology** | Organizes pre-design problem framing (`WHAT`/`WHO`/`WHY`/`HOW`) alongside `ContextEnvelope` before selecting stand interfaces. | **No** (Pure reasoning process; see UI-scoped `pat-structured-experiment-framing-panel` below if surfaced in UI) |
| **ECL Domain Context Model (`ecl-model-domain-context`)** | **Framework / Model** | Models 4 classification axes, poly-hierarchical `DomainContext`, 10-facet `DomainKnowledgeProfile`, and domain safety gates ([DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md)). | **No** (Domain-knowledge architecture) |
| **Three Analytical Perspectives for Geometric Stands (`ecl-taxonomy-geom-logics`)** | **Taxonomy** | Classifies complementary geometric analytical perspectives (`L_const`, `L_inv`, `L_alg`) and their interface implications. | **No** (Analytical perspective taxonomy) |
| **9-Concept + Orthogonal Epistemic Judgment Model (`ecl-taxonomy-judgment-stratum`)** | **Taxonomy** | Partitions domain concepts across Structural, Dynamic, and Normative/Commitment layers with an orthogonal 5-field Epistemic Qualification tuple. | **No** (Conceptual classification vocabulary) |
| **ECL Analytical Relation Set (`ecl-taxonomy-analytical-relations`)** | **Taxonomy** | Defines 12 pre-retrieval problem relations (`CAUSES`, `DERIVED_FROM`, `MEASURES`, etc.) isolated from `RELATION_RULES` (`UNRESOLVED_DEPENDENCY` resides in Register). | **No** (Pre-retrieval problem graph vocabulary) |
| **Problem Decomposition Spec (`ecl-contract-problem-decomposition-spec`)** | **Contract** | Formal conceptual contract projecting 4Q + `DomainContext` + `ContextEnvelope` + constraints into `StandRequirementQuery` (via 4 deterministic retrieval decisions). | **No** (Schema contract) |
| **Pre-Design Completeness Gate (`ecl-checklist-pre-design-completeness`)** | **Checklist** | Repeatable readiness check verifying non-silent `UNKNOWN`s, unit declarations, and scope boundaries prior to retrieval. | **No** (Review checklist) |
| **Construction Dependency Inspector (`pat-construction-dependency-inspector`)** | **Pattern** (`pat-*` Candidate) | Recurring **stand-interface** solution strictly scoped to **DoF budget, constructive admissibility, and step-by-step construction dependency traces** (`L_const`). | **Yes (Candidate #1 — Highest UI Priority)** |
| **Structured Experiment & Stand Framing Panel (`pat-structured-experiment-framing-panel`)** | **Pattern** (`pat-*` Candidate) | Reusable **stand-interface** workspace panel guiding operators/students through 4Q framing into VADP Stage 1 or stand setup manifests. | **Yes (Candidate #2)** |
| **Symbolic–Numeric–Visual Cross-Audit View (`pat-symbolic-numeric-cross-audit-view`)** | **Pattern** (`pat-*` Candidate) | Reusable **stand-interface** pattern pairing `L_alg` formula bounds/UMFP notices with `L_inv` normalized plots and numerical residual checks. | **Yes (Candidate #3)** |

> **Architectural Verdict on `pat-structured-concept-decomposition`:** Earlier brainstorming suggested naming 4Q itself `pat-structured-concept-decomposition`. After auditing `docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md` (§7) and `src/atlas/ingestionEngine.ts`, pure agent pre-design reasoning is a **`Methodology`** (`ecl-method-4q-decomposition`), **not** a canonical `pat-*` UI pattern. Only a concrete human-machine interface panel backed by `prim-*` primitives qualifies as a `pat-*` candidate (`pat-structured-experiment-framing-panel`).

---

## 2. Prioritized Candidate Specifications (17-Field Structure)

### Candidate A (Methodology — Priority #1 to Develop First): `ecl-method-4q-decomposition`

1. **Name:** Two-Level 4Q Structured Concept Decomposition (+ `ContextEnvelope`)
2. **Unique Proposed Identifier:** `ecl-method-4q-decomposition`
3. **Knowledge Type:** `Methodology` (paired with `ecl-contract-problem-decomposition-spec` and `ecl-checklist-pre-design-completeness`)
4. **Problem Statement:** AI agents and engineers frequently jump directly from unstructured natural-language requests to UI layout or component guesses, conflating physical objects, operator roles, goals, and unverified assumptions, and silently defaulting missing hardware or safety parameters.
5. **Purpose:** Provide a deterministic, repeatable pre-design framing step that structures any stand-engineering request prior to querying `RetrievalEngine` or `pattern_lens`.
6. **Core Principle:** Separate **Level I — Structural & Identification** (`WHAT?` passive objects/units/states + strictly agentive `WHO?` human/system subjects) from **Level II — Functional & Operational** (`WHY?` purpose/goals + `HOW?` mechanisms/verification), bounded by a 5-dimension `ContextEnvelope`, recording gaps explicitly as `UNKNOWN`.
7. **Conceptual Structure:** Two levels × four slots (`WHAT`, `WHO`, `WHY`, `HOW`) + 5-dimension `ContextEnvelope` (`temporal_and_realtime`, `spatial_and_environmental`, `safety_and_regulatory`, `reversibility`, `operational_conditions`) + categorical epistemic tuple (`grounding`, `provenance`, `stance`, `assumption_refs`, `verification_status`).
8. **Inputs:** Unstructured engineering/stand request, optional domain documents or formulas, Atlas target enum dictionary (`StandPurpose`, `UserLevel`).
9. **Outputs:** `ProblemDecompositionSpec` (JSON/YAML) + deterministic projection draft for `StandRequirementQuery` (or `null` if blocked) + clarification questions for `UNKNOWN` slots.
10. **Operational Procedure:** (1) Triage Atlas scope -> (2) Populate Level I `WHAT?` & agentive `WHO?` -> (3) Populate Level II `WHY?` & `HOW?` + `ContextEnvelope` -> (4) Tag every field's epistemic tuple -> (5) Run completeness checklist (`ecl-checklist-pre-design-completeness`) -> (6) Project to `StandRequirementQuery` or emit `NEEDS_CLARIFICATION`.
11. **Applicability:** Geometric research stands, physical laboratory rigs, educational demos, multi-variable analytical stands, and pre-VADP Stage 1 framing.
12. **Limitations:** Does not execute mathematical proofs or substitute for `NHFG` / `SIL`/`PL` safety engineering.
13. **Relationships to Existing Atlas Entities:** Feeds `RetrievalEngine` (`src/atlas/retrievalEngine.ts`), aligns with `AAMGateway` refusal semantics (`pattern_lens/aam_gateway.py`), precedes `pat-deterministic-reasoning-anchor`, and informs VADP Stage 1 (`pat-visual-analytical-discovery`).
14. **Possible Conflicts or Overlaps:** Must not be registered in `CANONICAL_PATTERNS` as a duplicate UI pattern; must not replace `StandRequirementQuery` or DRA's 7-stage contract.
15. **Verification Criteria:** Empirical multi-model inter-agent consistency trials (planned between Stage R2 and Stage R3) confirming compatible `StandRequirementQuery` enums and identical blocking `UNKNOWN` disclosures on benchmark prompts; zero silent default leakage.
16. **Lifecycle Status:** `PROPOSED` (`evidenceIds: []`)
17. **Open Questions:** What minimal JSON schema suffices for `ProblemDecompositionSpec` without forcing excessive prompt boilerplate on simple single-sensor queries?

---

### Candidate B (`pat-*` Candidate #1 — Highest UI Pattern Priority): `pat-construction-dependency-inspector`

1. **Name:** Construction Dependency Inspector (`L_const` DoF, Admissibility & Step Trace)
2. **Unique Proposed Identifier:** `pat-construction-dependency-inspector`
3. **Knowledge Type:** `Pattern` (Stand Interface Pattern candidate — narrowed in Stage R1.2)
4. **Problem Statement:** In 2D/3D geometric, kinematic, and parametric CAD stands, operators manipulate base points or parameters without visibility into the remaining **Degrees-of-Freedom (DoF) budget**, **constructive admissibility branches**, or the **step-by-step construction lineage** causing degeneracy (e.g., parallel intersection, zero denominator radius).
5. **Purpose:** Expose a focused inspector strictly for constructive DoF accounting, admissibility/branch diagnostics, and ordered construction lineage (`L_const`)—without duplicating generic table views (`pat-tabular-object-inspector`), compact health badges (`pat-live-object-health-indicator`), or post-edit change highlights (`pat-causal-impact-highlighting`).
6. **Core Principle:** Render the ordered constructive sequence, live DoF budget (`under-constrained` / `well-constrained` / `over-constrained`), and admissibility branch status alongside the visual stage so operators pinpoint *which ancestor step* consumes DoF or induces degeneracy.
7. **Conceptual Structure:** Step-by-Step Construction Dependency Trace -> Live DoF Budget Counter -> Constructive Admissibility & Branch Diagnostic (`VALID` | `DEGENERATE` | `SINGULAR` | `AMBIGUOUS_BRANCH`).
8. **Inputs:** `ConstructionDependencyGraph`, `DoFBudgetSummary`, `AdmissibilityBranchEvents`, `SelectedObjectId`.
9. **Outputs:** `OrderedConstructionTrace`, `DegreeOfFreedomBudget`, `AdmissibilityDiagnosticReport`.
10. **Operational Procedure:** (1) Trace ordered ancestor/descendant construction steps for focus object -> (2) Account for free parameters vs active constraints (`DoF`) -> (3) Diagnose constructive admissibility branches -> (4) Report failing ancestor step without silently deleting user geometry.
11. **Applicability:** `RESEARCH_BENCH`, `STUDENT_LAB_EXPERIMENT`, `EDUCATIONAL_DEMO` (`UNDERGRADUATE`, `RESEARCHER`, `minScreens >= 1`).
12. **Limitations:** Assumes explicit constructive/parametric model representation; unsuitable for unstructured raw point clouds or pure physical signal oscilloscopes.
13. **Relationships to Existing Atlas Entities:** `SPECIALIZES` `pat-tabular-object-inspector`; `USES` `prim-crosshair-canvas`, `prim-state-annunciator-matrix`; `COMPOSES_WITH` `pat-parametric-geometry-identification`, `pat-live-object-health-indicator`, `pat-preview-validate-commit`.
14. **Possible Conflicts or Overlaps:** Distinct from `pat-tabular-object-inspector` (generic attribute table), `pat-live-object-health-indicator` (compact health badges without causal step trace), `pat-causal-impact-highlighting` (post-edit change highlight without DoF accounting), and `pat-assumption-contour-explorer` (interactive relaxation of axioms/constraints with 5-state invariant classification rather than constructive step lineage). Stage R4 prototyping must verify whether DoF budget + constructive trace warrants standalone registration vs integration into `pat-parametric-geometry-identification`.
15. **Verification Criteria:** Operator/unit scenario tests confirming rapid root-cause isolation of degenerate triangle/circle constructions and zero silent branch-flip masking.
16. **Lifecycle Status:** `PROPOSED` (`evidenceIds: []`)
17. **Open Questions:** Should this remain a standalone `pat-*` (`SPECIALIZES` `pat-tabular-object-inspector`) or be absorbed into `pat-parametric-geometry-identification` during Stage R4 stand prototyping?

#### Draft APPM v0.1 Passport (`pat-construction-dependency-inspector`)

```yaml
pattern_passport:
  schema: "atlas-pattern-passport/0.1"
  identity:
    id: "pat-construction-dependency-inspector"
    name: "Construction Dependency Inspector"
    version: "0.1.2"
    status: "draft"
    category: "telemetry"
  intent:
    problem: "Operators on geometric and kinematic stands lack visibility into Degrees-of-Freedom budgets, constructive admissibility branches, and which ancestor step causes degeneracy."
    expected_outcome: "Selected elements reveal their step-by-step construction lineage, live DoF budget, and constructive admissibility diagnostics."
  context:
    applicable_when:
      - "2D/3D parametric geometry benches and planar linkage rigs"
      - "Educational geometry stands teaching constructive admissibility and DoF accounting"
    not_applicable_when:
      - "Pure waveform/FFT stands without constructive geometry DAGs"
      - "Generic attribute tables or health badges already handled by pat-tabular-object-inspector / pat-live-object-health-indicator"
    prerequisites:
      - "Host stand maintains an explicit ordered construction dependency trace and DoF constraint counts"
  contract:
    inputs:
      - name: "construction_dag"
        type: "ConstructionDependencyGraph"
        description: "Ordered construction steps, incidence links, and DoF parameter constraints"
        required: true
      - name: "selected_entity_id"
        type: "string | null"
        description: "Currently focused geometric element"
        required: false
    behavior:
      - "Compute and display remaining Degrees-of-Freedom (under/well/over-constrained)."
      - "Trace the exact ordered ancestor step introducing DEGENERATE or AMBIGUOUS_BRANCH admissibility without silently dropping geometry."
    outputs:
      - name: "dependency_diagnostic_view"
        type: "ConstructionDiagnosticSummary"
        description: "Step-by-step lineage trace, DoF budget, and admissibility status"
    constraints:
      - "Must not mutate underlying construction parameters during inspection."
  compatibility:
    declared:
      stand_purposes: ["RESEARCH_BENCH", "STUDENT_LAB_EXPERIMENT", "EDUCATIONAL_DEMO"]
      operator_levels: ["UNDERGRADUATE", "RESEARCHER"]
      hardware:
        min_screens: 1
        required_peripherals: []
      dependencies:
        patterns: ["pat-tabular-object-inspector", "pat-parametric-geometry-identification", "pat-live-object-health-indicator", "pat-preview-validate-commit"]
        primitives: ["prim-crosshair-canvas", "prim-state-annunciator-matrix"]
      conflicts: []
  rationale:
    design_reasoning: "Operationalizes L_const DoF budget, constructive admissibility, and step trace without duplicating generic tables, health badges, or CAD kernels."
    tradeoffs:
      advantages:
        - "Pinpoints root-cause ancestor steps for geometric degeneracy and over-constraining"
      disadvantages:
        - "Requires host stand to expose ordered constructive dependency metadata and DoF counts"
  verification:
    overall_status: "not_assessed"
    claims: []
    gaps:
      - "Stage R4 prototyping needed to decide standalone pat-* vs enrichment inside pat-parametric-geometry-identification."
      - "No stand trial evidence recorded."
  provenance:
    author: "Atlas Engineering Cognition Layer Research (ECL v0.1.2)"
    origin: "ECL Direction B (Construction Perspective), Stage R1.2 Narrowing & Scenario A"
    created: "2026-11-30"
    updated: "2026-11-30"
```

---

### Candidate C (`pat-*` Candidate #2): `pat-structured-experiment-framing-panel`

1. **Name:** Guided 4Q Experiment & Stand Framing Panel
2. **Unique Proposed Identifier:** `pat-structured-experiment-framing-panel`
3. **Knowledge Type:** `Pattern` (Stand Interface Pattern candidate)
4. **Problem Statement:** Students and researchers opening an analytical or VADP research stand frequently begin tweaking sliders or plotting arbitrary variables without declaring base reference assumptions, unknown inputs, units, or verification goals.
5. **Purpose:** Provide an optional, lightweight stand-UI framing drawer structured around Level I (`WHAT`, agentive `WHO`), analytical relations, and Level II (`WHY`, `HOW`) that feeds VADP Stage 1 (`SYSTEM_DECOMPOSITION`) and `pat-dual-state-representation` passports.
6. **Core Principle:** Gate or scaffold exploratory sessions with explicit structured slots (`Objects/Units`, `Analytical Relations`, `Assumptions`, `Hypothesis`, `Verification Method`, `Unknowns`) without blocking expert manual mode.
7. **Conceptual Structure:** Level I Structural Card + `ContextEnvelope` Summary + Level II Operational Card + Explicit `UNKNOWN` / `Assumption` Ledger synced to session export.
8. **Inputs:** `StandSessionContext`, `UserEnteredVariables`, `DomainUnitRegistry`.
9. **Outputs:** `FramedExperimentManifest`, `UnresolvedAssumptionsList`.
10. **Operational Procedure:** (1) Capture objects, parameters, units (`WHAT`) and operator role (`WHO`) -> (2) Declare reference datum & analytical links (`DERIVED_FROM`, `COMPARES_WITH`) -> (3) Declare hypothesis & success test (`WHY`) -> (4) Bind visualization/verification mode (`HOW`) -> (5) Export alongside session data.
11. **Applicability:** `STUDENT_LAB_EXPERIMENT`, `RESEARCH_BENCH`, `EDUCATIONAL_DEMO` (`SECONDARY_SCHOOL`, `UNDERGRADUATE`, `RESEARCHER`, `minScreens >= 1`).
12. **Limitations:** Adds workflow overhead if forced on rapid hardware diagnostics; must remain bypassable or collapsible for `CERTIFIED_OPERATOR` / `RESEARCHER`.
13. **Relationships to Existing Atlas Entities:** `USES` `prim-split-console-layout`, `prim-state-annunciator-matrix`; `COMPOSES_WITH` `pat-visual-analytical-discovery`, `pat-guided-student-experiment-stepper`, `pat-epistemic-status-labeling`, `pat-dual-state-representation`.
14. **Possible Conflicts or Overlaps:** Potential overlap with `pat-guided-student-experiment-stepper` (curriculum step gating) and `pat-agent-gateway-ledger`. Must differentiate *scientific framing* (`4Q` session header) from *hardware actuation gating*.
15. **Verification Criteria:** Pedagogical/researcher usability check measuring reduction in un-united parameters and unlabeled assumptions in exported session logs.
16. **Lifecycle Status:** `PROPOSED` (`evidenceIds: []`)
17. **Open Questions:** Is this better realized as a UI configuration of `pat-visual-analytical-discovery` Stage 1 + `pat-dual-state-representation` rather than a new canonical `pat-*` card?

---

### Candidate D (`pat-*` Candidate #3): `pat-symbolic-numeric-cross-audit-view`

1. **Name:** Symbolic–Numeric–Visual Cross-Audit View
2. **Unique Proposed Identifier:** `pat-symbolic-numeric-cross-audit-view`
3. **Knowledge Type:** `Pattern` (Stand Interface Pattern candidate)
4. **Problem Statement:** In analytical stands (VADP Stage 6 / `L_alg`), visual curve fit or floating-point sampling can hide domain singularities, branch cuts, or invalid scale assumptions unless symbolic boundaries and numeric checks are displayed side by side with strict epistemic badges.
5. **Purpose:** Display candidate analytical expressions (`L_alg` / external UMFP metadata), numerical sample residuals (`L_inv` / `COMPUTATIONAL_OBSERVATION`), and formal verification status side by side without collapsing numerical corroboration into symbolic proof.
6. **Core Principle:** Enforce visual and tabular separation across three columns: **Declared Formula & Domain Bounds** (e.g., UMFP `FormulaPassport` notices), **Numerical Sweep & Residual Profile**, and **Epistemic Verdict (`ANALYTICALLY_VERIFIED` vs `NUMERICALLY_SUPPORTED` vs `REJECTED`)**.
7. **Conceptual Structure:** Formula Boundary Card -> Synchronized Residual/Error Plot -> Cross-Audit Epistemic Ledger.
8. **Inputs:** `CandidateFormulaSpec`, `FormulaDomainNotices` (optional external UMFP), `NumericalSampleResiduals`, `VerificationMethodRecord`.
9. **Outputs:** `CrossAuditComparisonView`, `EpistemicVerificationStatus`.
10. **Operational Procedure:** (1) Display formula domain & `UNKNOWN` restrictions -> (2) Plot numeric discrepancy across parameter sweep -> (3) Highlight domain boundaries / singularities (`NO_DATA` / `UNDEFINED_BASIS`) -> (4) Label result `NUMERICALLY_SUPPORTED` unless external symbolic proof confirms `ANALYTICALLY_VERIFIED`.
11. **Applicability:** `RESEARCH_BENCH`, `STUDENT_LAB_EXPERIMENT` (`UNDERGRADUATE`, `RESEARCHER`).
12. **Limitations:** Does not implement a CAS or proof assistant inside the UI; relies on external verification tools per `PATTERN_DRA.md` §5.
13. **Relationships to Existing Atlas Entities:** `USES` `prim-time-series-strip`, `prim-state-annunciator-matrix`; `COMPOSES_WITH` `pat-visual-analytical-discovery`, `pat-deterministic-reasoning-anchor`, `pat-epistemic-status-labeling`, `pat-scale-invariant-geometric-analytics`.
14. **Possible Conflicts or Overlaps:** Overlaps closely with `pat-visual-analytical-discovery` Stage 5–6 requirements (`docs/PATTERN_VADP.md` §5–6) and interfaces cleanly with `pat-assumption-contour-explorer` and `pat-dual-model-structural-view`. Should only be proposed separately if standalone formula-vs-numeric audit dashboards recur independently of VADP.
15. **Verification Criteria:** Automated test confirming numeric agreement on finite grid never emits `ANALYTICALLY_VERIFIED` status without symbolic proof attestation.
16. **Lifecycle Status:** `PROPOSED` (`evidenceIds: []`)
17. **Open Questions:** Should this live as an extension of VADP Stage 6 UI guidance rather than a separate canonical pattern?

---

### Candidate E (Schema Contract): `ecl-contract-problem-decomposition-spec`

1. **Name:** ECL Problem Decomposition Specification (`ProblemDecompositionSpec`)
2. **Unique Proposed Identifier:** `ecl-contract-problem-decomposition-spec`
3. **Knowledge Type:** `Contract`
4. **Problem Statement:** Without a typed intermediate artifact between unstructured text and `StandRequirementQuery`, different AI agents invent incompatible JSON shapes or silently drop ambiguities.
5. **Purpose:** Define a minimal, auditable conceptual contract ([PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md)) capturing `request_identity`, 4Q outputs, first-class `domain_context`, `context_envelope`, 9 `domain_concepts`, 12 `analytical_relations`, orthogonal epistemic tuples, `uncertainty_and_conflict_register`, and deterministic `retrieval_projection`.
6. **Core Principle:** Explicit non-silent representation using categorical `grounding` states (`EXPLICIT`, `BOUNDED_INFERENCE`, `SPECULATIVE`, `UNKNOWN`, `NOT_APPLICABLE` — zero numeric confidence weights) plus domain-aware gating.
7. **Conceptual Structure:** `request_identity` -> `four_q_model` -> `domain_context` -> `context_envelope` -> `domain_concepts` + `analytical_relations` (12 relations) -> `epistemic_qualifications` -> `uncertainty_and_conflict_register` -> `retrieval_projection` (`RETRIEVAL_ALLOWED` | `RETRIEVAL_ALLOWED_WITH_WARNINGS` | `PARTIAL_RETRIEVAL_ONLY` | `RETRIEVAL_BLOCKED`).
8. **Inputs:** 4Q + `DomainContext` + `ContextEnvelope` + Judgment Decomposition + Perspective selection outputs.
9. **Outputs:** Validated `ProblemDecompositionSpec v0.1` ready for `RetrievalEngine` (`projected_query` / `capability_probe_tags`) or `AAMGateway` clarification halt (`null`).
10. **Operational Procedure:** Populate 4Q, `DomainContext`, and `ContextEnvelope` -> run completeness & domain safety gates -> evaluate contextual blocking -> emit retrieval decision (`RETRIEVAL_ALLOWED*`, `PARTIAL`, or `BLOCKED` with `projected_query: null`).
11. **Applicability:** Any AI agent or pre-design tooling preparing Atlas stand-composition queries.
12. **Limitations:** Pure intermediate conceptual specification (`CONTRACT_READY_WITH_REVISIONS`); requires machine-readable JSON Schema pass and curated `DomainKnowledgeProfile` lookup boundary prior to Stage R3 coding.
13. **Relationships to Existing Atlas Entities:** Maps directly to `StandRequirementQuery` (`src/atlas/types.ts`), `SemanticQueryDTO` (`pattern_lens/aam_gateway.py`), and `LossItem` (`lossLog`).
14. **Possible Conflicts or Overlaps:** Must not duplicate `APPM v0.1` (which describes *patterns*, whereas `ProblemDecompositionSpec` describes *user stand problems*).
15. **Verification Criteria:** Schema validation tests + independent multi-model trials across Scenarios A–H verifying contextual blocking, `DomainContext` gating, and zero silent defaults.
16. **Lifecycle Status:** `PROPOSED` (`evidenceIds: []`)
17. **Open Questions:** Should `ProblemDecompositionSpec` eventually become an optional pre-pass helper in `src/atlas/` or remain external agent guidance?
