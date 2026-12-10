# Index of Project Documentation

**Status:** `PRELIMINARY`  
**Last Updated:** 2026-12-10  
**Scope:** Navigation hub for all technical documentation, architectural specifications, implementation reports, and integration audits in the repository.

---

## Category 1: Architecture
* [ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md) — Dual Mission (Preliminary Engineering Planning & Cumulative Knowledge Acquisition), ECL/Atlas responsibility split, task capability assessment (`CAN_EXECUTE` / `NEEDS_INPUT` / `NEEDS_EXTERNAL_EXPERTISE`), and proposed maturity alignment (`PRELIMINARY`: `SOURCE-CONFIRMED` core + `PROPOSED` extensions)
* [ARCHITECTURE.md](ARCHITECTURE.md) — Core system architecture and layered design (`SOURCE-CONFIRMED`)
* [STAND_INTERFACE_DESIGN_PRINCIPLES.md](STAND_INTERFACE_DESIGN_PRINCIPLES.md) — Stand Interface Design Principles: Dual workspace, multi-window layout, core-research separation, research session provenance, and interactive publication workflow (`PRELIMINARY`)
* [PATTERN_DRA.md](PATTERN_DRA.md) — Deterministic Reasoning Anchor (DRA) 7-stage agent reasoning specification (`SOURCE-CONFIRMED`)
* [PATTERN_VADP.md](PATTERN_VADP.md) — Visual Analytical Discovery Pattern (VADP) 7-stage visual hypothesis & verification specification (`PROPOSED`)
* [GEOMETRY_PATTERN_EXTRACTION.md](GEOMETRY_PATTERN_EXTRACTION.md) — Geometry Pattern Extraction principles for 2D/3D stand interfaces (`PRELIMINARY`: `SPECIFIED` + `PROPOSED` hypothesis)
* [CROSS_REPOSITORY_AUDIT.md](CROSS_REPOSITORY_AUDIT.md) — Cross-repository audit findings and stability reports (`SOURCE-CONFIRMED`)
* [ROADMAP.md](ROADMAP.md) — Long-term project roadmap and publication milestones (`PRELIMINARY`)
* [TESTING.md](TESTING.md) — Testing philosophy and execution guidelines (`SOURCE-CONFIRMED`)

## Category 2: Contracts and Data Models
* [ATLAS_AGENT_GUIDE.md](../ATLAS_AGENT_GUIDE.md) — Compact self-contained AI agent entry guide, acronym decoder (`VADP`, `DRA`, `FRSP`, `ECL`, `NHFG`, `APPM`), task-to-pattern decision table, and reusable runtime sync/lifecycle contracts (`IMPLEMENTED`)
* [CATALOG.md](CATALOG.md) — Deterministic 60-entity canonical catalog auto-generated from `src/atlas/canonicalData.ts` (`npm run generate:index`) with SHA-256 integrity digest (`GENERATED`)
* [KNOWLEDGE_DELIVERY_GUIDE.md](KNOWLEDGE_DELIVERY_GUIDE.md) — Architecture, Google AI Studio workflows, 4 integration channels, CLI packager contract, and worked scenario comparisons (`IMPLEMENTED`)
* [ONTOLOGY.md](ONTOLOGY.md) — 5 canonical entity classes and graph relationship rules (`SOURCE-CONFIRMED`)
* [KNOWLEDGE_LIFECYCLE.md](KNOWLEDGE_LIFECYCLE.md) — Lifecycle status definitions (`PROPOSED` to `VERIFIED`) (`SOURCE-CONFIRMED`)
* [RETRIEVAL_AND_COMPOSITION.md](RETRIEVAL_AND_COMPOSITION.md) — Retrieval and composition engine design (`SOURCE-CONFIRMED`)

## Category 3: Pattern Lens
* [PATTERN_LENS_IMPLEMENTATION_REPORT.md](PATTERN_LENS_IMPLEMENTATION_REPORT.md) — Implementation report for PATTERN LENS v0.1 core engine (`TESTED` - 20/20 unit tests passed)

## Category 4: AAM and Language Kernels
* [ATLAS_PATTERN_PASSPORT_PILOT.md](ATLAS_PATTERN_PASSPORT_PILOT.md) — Pilot passport mapping for Atlas patterns (`PRELIMINARY`)
* [ATLAS_PATTERN_PASSPORT_MINI.md](ATLAS_PATTERN_PASSPORT_MINI.md) — Mini passport specification (`PRELIMINARY`)
* [ATLAS_PATTERN_PASSPORT_CSP_MAPPING.md](ATLAS_PATTERN_PASSPORT_CSP_MAPPING.md) — CSP mapping documentation (`PRELIMINARY`)

## Category 5: Integration and Semantic Normalization
* [LANGUAGE_KERNEL_INTEGRATION_AUDIT.md](LANGUAGE_KERNEL_INTEGRATION_AUDIT.md) — Preliminary integration contract audit between PATTERN LENS and AAM-V2 (`SPECIFICATION` / `NOT VERIFIED` for gateway execution)

## Category 6: Constraints and Epistemic Safeguards
* [NHFG_DATA_MODEL.md](NHFG_DATA_MODEL.md) — Normative and human factors guidance data model (`SOURCE-CONFIRMED`)
* [NHFG_RETRIEVAL_INTEGRATION.md](NHFG_RETRIEVAL_INTEGRATION.md) — NHFG retrieval integration and anti-conflation safeguards (`SOURCE-CONFIRMED`)
* [NHFG_BASELINE_AUDIT.md](NHFG_BASELINE_AUDIT.md) — NHFG baseline audit report (`SOURCE-CONFIRMED`)

## Category 7: Testing and Audit Reports
* [ATLAS_INDEPENDENT_CAPABILITY_ASSESSMENT.md](ATLAS_INDEPENDENT_CAPABILITY_ASSESSMENT.md) — Independent technical capability discovery and assessment across `src/atlas/`, `pattern_lens/`, `NHFG`, and `docs/`, separating `CONFIRMED_IMPLEMENTED`, `PARTIALLY_IMPLEMENTED`, `DOCUMENTED_ONLY`, `INFERRED_FROM_ARCHITECTURE`, and `NOT_SUPPORTED` capabilities (`AUDIT`)
* [ENGINEERING_KNOWLEDGE_CONSOLIDATION_REPORT.md](../ENGINEERING_KNOWLEDGE_CONSOLIDATION_REPORT.md) — Comprehensive audit and repository integration report consolidating VEL visual ergonomics, Dual Model F/R hypergraph views, cognitive representation selection, constraint relaxation UI contracts, and visual-knowledge transfer (`60` canonical entities; zero test regressions)
* [ATLAS_KNOWLEDGE_DELIVERY_REPORT.md](../ATLAS_KNOWLEDGE_DELIVERY_REPORT.md) — Final engineering report on the external AI agent knowledge delivery mechanism (`public/atlas-knowledge-index.json`, `docs/CATALOG.md`, `ATLAS_AGENT_GUIDE.md`, CLI packager, and 2-scenario verification) (`IMPLEMENTED` / `TESTED`)
* [ATLAS_MISSION_ALIGNMENT_AUDIT.md](ATLAS_MISSION_ALIGNMENT_AUDIT.md) — Atlas / ECL Purpose & Mission Alignment Audit (`MISSION_ALIGNMENT_COMPLETE_WITH_GAPS`) (`PRELIMINARY` / `AUDIT`)
* [POST_AUDIT_BASELINE_V1.md](POST_AUDIT_BASELINE_V1.md) — Post-Audit Baseline v1: GitHub synchronization check, documentation & canonical integrity, and AI-agent usability review (`SOURCE-CONFIRMED`)
* [REPOSITORY_AUDIT_REPORT.md](REPOSITORY_AUDIT_REPORT.md) — Comprehensive repository audit report, findings classification, and corrections log (`SOURCE-CONFIRMED`)
* [NHFG_IMPLEMENTATION_REPORT.md](NHFG_IMPLEMENTATION_REPORT.md) — NHFG implementation report (`SOURCE-CONFIRMED`)
* [NHFG_UI_SPECIFICATION.md](NHFG_UI_SPECIFICATION.md) — NHFG UI specification (`SOURCE-CONFIRMED`)

## Category 8: Roadmap and Project Status
* [PROJECT_STATUS.md](PROJECT_STATUS.md) — Current implementation baseline, preliminary integration designs, and open questions (`PRELIMINARY`)
* [ROADMAP.md](ROADMAP.md) — Project roadmap (`PRELIMINARY`)

## Category 9: Related Research & External Mathematical Tools
* [Universal Mathematical Formula Passport (UMFP)](https://github.com/a50kv109/universal-Mathematical-formula-Passport) — Independent deterministic TypeScript tool (`0.1.x` research release) for structured analysis of mathematical expressions (`RAW AST` / `NORMALIZED AST`, structural constructs, free/bound variables, number-domain provenance, constraints, and expression comparison). External complementary resource for AI agents; not part of Atlas canonical entities or runtime (`EXTERNAL RESOURCE`).

## Category 10: Research Initiatives (Pre-Canonical / Preliminary)
* [Engineering Cognition Layer (ECL) — Overview](research/engineering-cognition/README.md) — Pre-retrieval problem framing research initiative (`4Q`, `DomainContext`, `ContextEnvelope`, 9-Concept + Orthogonal Epistemic Model, 12 Analytical Relations, Domain-Aware 10-Stage Pipeline) (`PRELIMINARY` / `PROPOSED`; zero canonical changes)
* [ECL Stage R1.1 Independent Methodological Audit](research/engineering-cognition/CRITICAL_AUDIT_R1_1.md) — Critical review of ECL v0.1, simulated cross-agent consistency analysis, `ProblemDecompositionSpec` readiness, and `READY_WITH_REVISIONS` decision (`PRELIMINARY` / `RESEARCH`)
* [ECL v0.1.2 Refined Model (Stage R1.2)](research/engineering-cognition/ECL_REFINED_MODEL_R1_2.md) — Methodological corrections prior to contract specification (`ContextEnvelope`, orthogonal epistemic tuple, narrowed `pat-construction-dependency-inspector`, 6 simulated stress tests, and `READY_FOR_R2` gate) (`PRELIMINARY` / `RESEARCH`)
* [ECL Domain Context Model (Stage R2)](research/engineering-cognition/DOMAIN_CONTEXT_MODEL.md) — L0–L4 competence architecture, 4 classification axes, poly-hierarchical domain intersections, 10-facet `DomainKnowledgeProfile`, and domain safety gates (`PRELIMINARY` / `PROPOSED`)
* [ProblemDecompositionSpec v0.1 Conceptual Contract (Stage R2)](research/engineering-cognition/PROBLEM_DECOMPOSITION_SPEC_V0_1.md) — Formal domain-aware conceptual contract, field inventory, contextual `WHO`/safety projection rules, 8 validation scenarios (A–H), 14 architectural review answers, and `CONTRACT_READY_WITH_REVISIONS` gate (`PRELIMINARY` / `PROPOSED`)
* [ProblemDecompositionSpec v0.1 JSON Schema & Fixtures (Stage R2.1)](research/engineering-cognition/PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json) — Machine-readable JSON Schema Draft 2020-12 and [valid/invalid test fixtures](research/engineering-cognition/fixtures/README.md) distinguishing structural schema rules from semantic engineering validation (`PRELIMINARY` / `PROPOSED`)
* [DomainKnowledgeProfile Registry Specification (Stage R2.1)](research/engineering-cognition/DOMAIN_KNOWLEDGE_REGISTRY_SPEC.md) — Curated domain registry governance, provenance/version/applicability/authority metadata, and agent lookup/abstention contract (`PRELIMINARY` / `PROPOSED`)
* [BL-07 Capability-Tag Normalization Policy (Stage R2.1)](research/engineering-cognition/BL07_CAPABILITY_NORMALIZATION_POLICY.md) — Pre-retrieval normalization policy preserving raw wording, canonical tags, mapping provenance, ambiguity, and out-of-scope handling without modifying runtime code (`PRELIMINARY` / `PROPOSED`)
* [Cross-Agent Empirical Validation Protocol (Stage R2.1)](research/engineering-cognition/CROSS_AGENT_VALIDATION_PROTOCOL.md) — Reproducible $\ge 3$ independent LLM empirical protocol, 10-task corpus, semantic comparison metrics, and R3 gating thresholds (`NOT_YET_EXECUTED`, `PRELIMINARY` / `PROPOSED`)
* [Stage R2.1 Completion Audit](research/engineering-cognition/STAGE_R2_1_COMPLETION_AUDIT.md) — Independent audit of Draft 2020-12 schema/validator boundaries, `11` fixtures, canonical `BL-07` tags, registry governance, and `R2_1_COMPLETE_WITH_LIMITATIONS` verdict (`PRELIMINARY` / `RESEARCH`)
* [Stage R2.2 Independent Validation Report](research/engineering-cognition/STAGE_R2_2_INDEPENDENT_VALIDATION_REPORT.md) — `Ajv2020 8.20.0` Draft 2020-12 schema & fixture validation, Layer B semantic audit, `0/3` external LLM environment disclosure, and **`R2_2_COMPLETE_WITH_LIMITATIONS`** verdict (`PRELIMINARY` / `RESEARCH`)
* [Formula–Relation Separation Pattern (FRSP)](research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md) — Proposed methodology (`ecl-method-formula-relation-separation`) separating standalone computational formula foundations (`F`) from multi-entity systemic relations (`R`) across an acyclic F/R dependency graph with orthogonal mathematical-proof vs. verification-check tracking (`PROPOSED` / `PRELIMINARY`; zero runtime changes)
* [Visual Engineering Language (VEL) — Architectural Audit & Ergonomic Methodology](research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md) — Consolidated visual-ergonomic methodology (4 levels A–D, 1970 documentary epistemic boundary, WCAG/a11y fixes, 6 conceptual stand experiments, and duplicate triage yielding `prim-inline-schematic-selector` and `pat-syntactic-parameter-contour-linking`) (`PROPOSED` / `PRELIMINARY`; `NOT_VERIFIED`)
* [Cognitive Representation Selection, Dual Model Representation & Assumption-Contour Exploration](research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md) — Consolidated methodology for single-semantic-core polymorphic projections (extending VADP Stage 3), lossless bipartite `F | R | Results` hypergraphs (`pat-dual-model-structural-view`), sound solver-backed assumption-relaxation exploration (`pat-assumption-contour-explorer`), and filtered visual-knowledge ergonomics (`PROPOSED` / `PRELIMINARY`; `NOT_VERIFIED`)
