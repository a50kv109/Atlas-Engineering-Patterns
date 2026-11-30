# `DomainKnowledgeProfile` Registry Specification (Stage R2.1)

**Stage:** `R2.1 — Formal Contract Refinement (Machine Validation, Domain Registry Boundaries & Capability Normalization)`  
**Status:** `PROPOSED` / `PRELIMINARY` (Formal Architecture & Governance Specification Only)  
**Operating Mode:** Documentation & Contract Specification Only (zero runtime TypeScript/Python implementation; zero unverified domain claims populated as facts; zero modifications to `src/atlas/canonicalData.ts`, `KnowledgeGraph`, `RetrievalEngine`, `NHFG`, or `pattern_lens`)  
**Companion Specifications:** [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md), [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md), [PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json](PROBLEM_DECOMPOSITION_SCHEMA_V0_1.json)  
**Epistemic Labels Used:** `CONFIRMED` | `OBSERVED` | `PROPOSED` | `HYPOTHESIS` | `UNKNOWN`

---

## 1. Purpose & Core Governance Principle (`PROPOSED`)

In [DOMAIN_CONTEXT_MODEL.md](DOMAIN_CONTEXT_MODEL.md), `DomainContext` requires each active subject domain to declare coverage across **10 knowledge facets** (`DomainKnowledgeProfile`). Without a strict registry boundary, an AI agent can classify a task into `"Thermodynamics"` or `"High-Voltage Pulse Power"` and then **hallucinate domain limits, equations, or regulatory codes directly out of parametric model weights**.

The **Domain Knowledge Registry (`DKR`)** solves this by separating **taxonomic classification** from **curated, provenance-backed domain knowledge**:

> **Core Governance Invariant (`PROPOSED`):**
> **Domain classification is NOT proof of domain knowledge, and domain knowledge availability is NOT proof of agent competence or regulatory compliance.**  
> An agent may use specialized domain laws, bounds, invariants, or verification rules **only** if they resolve to curated, applicability-checked records in the Registry (or explicit user-supplied authoritative inputs); otherwise it **must abstain** and emit an `INSUFFICIENT_DOMAIN_KNOWLEDGE` entry in `uncertainty_and_conflict_register`.

---

## 2. Six Strictly Separated Registry Layers (`PROPOSED`)

To prevent conflating labels, taxonomies, source citations, verified rules, and missing gaps, the Registry separates six distinct artifact types:

| # | Artifact Type | ID Prefix / Key | What It Represents | What It MUST NOT Represent |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Domain Identifier (`DomainIdentifierRecord`)** | `dom-*` | Canonical stable identifier, human title, Axis A/B placement, and deprecation aliases (e.g., `dom-classical-mechanics`, `dom-heat-transfer`). | Must **not** embed physical laws, safety limits, or `compliance_status`. |
| **2** | **Domain Hierarchy & Intersections (`DomainHierarchyEdge`)** | `drel-*` | Typed poly-hierarchical edges using strictly the 4 ECL domain relation types (`hierarchical_containment`, `interdisciplinary_intersection`, `methodological_dependency`, `application_binding`). | Must **not** leak into Atlas `KnowledgeGraph` `RELATION_RULES` (`8` UI relations). |
| **3** | **Domain Knowledge Profile (`DomainKnowledgeProfile`)** | `dkp-*` | Versioned manifest organizing a `dom-*` identifier across the **10 knowledge facets**, tracking completeness (`AVAILABLE | PARTIAL | UNAVAILABLE`) and referencing curated assertions. | Must **not** store raw unattributed prose bullets or override source applicability bounds. |
| **4** | **Knowledge Source (`KnowledgeSourceRecord`)** | `ksrc-*` | Bibliographic, standard, or institutional reference metadata (`edition`, `year`, `source_authority_tier`, `official_uri_or_doi`, `atlas_verified_date`), patterned after Atlas `NHFG` `SourceRecord`. | Must **not** fabricate standard editions, URLs, or certification claims (`UNVERIFIED_CITATION` / `UNKNOWN` if unverified). |
| **5** | **Validated Domain Assertion (`DomainAssertionRecord`)** | `das-*` | Atomic domain concept, law/theorem, invariant, accepted method, physical bound, uncertainty rule, or safety/evidence criterion—each carrying full provenance, version, applicability, verification status, and authority metadata. | Must **not** hold unverified LLM-invented constants, unreferenced safety numbers, or claims detached from regime boundaries. |
| **6** | **Unresolved Knowledge Requirement (`UnresolvedKnowledgeGapRecord`)** | `dkg-*` | Explicit registry-side or runtime-lookup record documenting a missing domain, missing facet, missing operational regime, or missing safety authority. | Must **not** be silently filled by defaults or generic heuristic guesses. |

---

## 3. Mandatory Record Metadata Contract (`PROPOSED`)

Every `DomainAssertionRecord` (`das-*`) and `DomainKnowledgeProfile` (`dkp-*`) stored in the Registry **must** declare five mandatory governance fields (aligned with `NHFG_DATA_MODEL.md` verification discipline):

| Mandatory Field | Allowed Values / Structure | Governance & Anti-Fabrication Rule |
| :--- | :--- | :--- |
| **1. `provenance`** | `{ source_id: KnowledgeSourceId, section_or_equation_ref: string, curated_by: 'HUMAN_CURATOR' \| 'DOMAIN_EXPERT_PANEL', curated_at: ISO-8601 }` | LLM-generated assertions from model weights are **rejected** from registry admission unless authored/verified by human curation citing an existing `ksrc-*`. |
| **2. `version`** | `{ semver: string, effective_from: ISO-8601, supersedes?: string \| null, status: 'ACTIVE' \| 'DEPRECATED' \| 'SUPERSEDED' }` | Deprecated assertions remain readable for audit reproducibility (`ProblemDecompositionSpec` provenance) and are never silently deleted. |
| **3. `applicability`** | `{ valid_domains: DomainId[], valid_application_domains: ApplicationDomain[], valid_regimes: string[], explicit_exclusions: string[], hazard_tiers_covered: HazardTier[] }` | Prevents cross-regime misuse (e.g., applying a small-angle linear pendulum equation outside $\theta \ll 1$, or applying classroom assumptions to `HAZARD_RATED` autoclaves). |
| **4. `verification_status`** | `'SOURCE_CONFIRMED' \| 'EXPERT_REVIEWED' \| 'SCENARIO_VERIFIED' \| 'EMPIRICALLY_VERIFIED' \| 'PROVISIONAL' \| 'UNVERIFIED' \| 'FALSIFIED'` | Mirrors `NHFG` epistemic honesty: `SOURCE_CONFIRMED` confirms citation fidelity only—it does **not** claim hardware certification or empirical validation. |
| **5. `source_authority`** | `{ authority_tier: 'STATUTORY_OR_STANDARD_BODY' \| 'PEER_REVIEWED_TEXTBOOK_OR_HANDBOOK' \| 'INSTITUTIONAL_LAB_SOP' \| 'PRELIMINARY_INTERNAL_NOTE', normative_force: 'MANDATORY_IF_APPLICABLE' \| 'REFERENCE_LAW' \| 'HEURISTIC_GUIDE' }` | Distinguishes binding safety standards from academic textbook models and preliminary internal notes. |

### Registry Structural Skeleton (Metadata Schema Exemplar — Zero Unverified Physics Populated)
```json
{
  "assertion_id": "das-example-skeleton-only",
  "domain_id": "dom-classical-mechanics",
  "facet": "laws_theorems",
  "statement": "<Curated mathematical/physical statement or explicit UNKNOWN boundary>",
  "provenance": {
    "source_id": "ksrc-curated-handbook-ref",
    "section_or_equation_ref": "UNKNOWN_UNTIL_CURATED",
    "curated_by": "HUMAN_CURATOR",
    "curated_at": "2026-11-30"
  },
  "version": {
    "semver": "0.1.0",
    "effective_from": "2026-11-30",
    "supersedes": null,
    "status": "ACTIVE"
  },
  "applicability": {
    "valid_domains": ["dom-classical-mechanics"],
    "valid_application_domains": ["EDUCATIONAL_STAND", "STUDENT_LAB_BENCH"],
    "valid_regimes": ["Must declare explicit mathematical/physical regime before activation"],
    "explicit_exclusions": ["Relativistic speeds", "Quantum scale"],
    "hazard_tiers_covered": ["NONE", "STANDARD"]
  },
  "verification_status": "PROVISIONAL",
  "source_authority": {
    "authority_tier": "PEER_REVIEWED_TEXTBOOK_OR_HANDBOOK",
    "normative_force": "REFERENCE_LAW"
  }
}
```
*(Per Stage R2.1 restrictions, this specification defines the schema and boundaries without populating unverified physics thresholds or standards.)*

---

## 4. Storage, Curation & Authority Boundaries (`PROPOSED`)

To prevent Stage R3 agents from treating free-form LLM completions as domain truth:

1. **Read-Only Curated Store for Runtime Agents:** During `ProblemDecompositionSpec` construction (Stages 3–8), runtime agents have **read-only lookup access** to versioned, human-curated registry packs (e.g., future `data/domain_registry/` JSON/YAML packs in Stage R3+ if approved).
2. **No Runtime Registry Write-Back:** An agent analyzing a user prompt **cannot** insert new `DomainAssertionRecord` entries into the Registry on the fly. Uncovered domain rules discovered or hypothesized during a session stay strictly inside the session's `ProblemDecompositionSpec` (`grounding: 'SPECULATIVE'` or `uncertainty_and_conflict_register`), never mutating the curated Registry.
3. **Separate Safety Authority Boundary:** Even when a `DomainKnowledgeProfile` covers physics laws (`laws_theorems`), **Axis D regulatory standards (`safety_profile`) are never auto-populated from generic physics**. A `HAZARD_RATED` stand still requires explicit `ksrc-*` regulatory authority citations or `UNKNOWN` disclosure.
4. **Domain Classification $\neq$ Agent Competence:** Having a `dom-*` ID in `DomainContext.primary_domain` and even retrieving a `DomainKnowledgeProfile` **does not prove the reasoning LLM executed the mathematics or safety engineering correctly**. Actual correctness still requires external deterministic verification (`DRA`, `UMFP`, symbolic/numerical solvers, and human engineering review).

---

## 5. Agent Lookup & Abstention Protocol (`PROPOSED`)

### 5.1 Agent Request Contract (`DomainKnowledgeQuery`)
When Pipeline Stage 4 (`DOMAIN_HIERARCHY_AND_INTERSECTION_RESOLUTION`) or Stage 6 queries the Registry, it submits a structured lookup:
```json
{
  "query_id": "dkq-001",
  "primary_domain_id": "dom-thermodynamics",
  "secondary_domain_ids": ["dom-measurement-science"],
  "subdomain_ids": ["dom-heat-transfer"],
  "application_domain": "RESEARCH_LABORATORY",
  "hazard_tier": "INTERLOCKED",
  "requested_facets": [
    "laws_theorems",
    "domain_constraints",
    "validation_verification_methods",
    "measurement_uncertainty",
    "safety_profile"
  ],
  "operating_regime_tags": ["heated-fluid-loop", "thermocouple-daq"]
}
```

### 5.2 Registry Response Contract (`DomainKnowledgeResponse`)
The Registry returns a strictly typed response distinguishing available facts from coverage gaps:

| Response Field | Type | Semantics |
| :--- | :--- | :--- |
| `registry_version` | `string` | Immutable snapshot tag of the consulted Registry. |
| `resolved_domains` | `DomainIdentifierRecord[]` | Matched `dom-*` metadata; unmatched IDs appear in `unrecognized_domain_ids[]`. |
| `hierarchy_and_intersections` | `DomainHierarchyEdge[]` | Known `hierarchical_containment` / `interdisciplinary_intersection` / `methodological_dependency` / `application_binding` edges. |
| `facet_results` | `Record<FacetName, FacetLookupResult>` | Per-facet status (`AVAILABLE | PARTIAL | UNAVAILABLE | OUT_OF_REGIME | NOT_APPLICABLE`) + matching `DomainAssertionRecord[]`. |
| `missing_or_unverified_facets` | `UnresolvedKnowledgeGapRecord[]` | Explicit gaps with `gap_reason` (`DOMAIN_NOT_IN_REGISTRY | FACET_UNPOPULATED | OUT_OF_VALID_REGIME | PROVISIONAL_ONLY | MISSING_SAFETY_AUTHORITY`). |
| `abstention_required` | `boolean` | `true` whenever any safety-critical facet (`safety_profile`) or requested method/validation facet is `UNAVAILABLE` or `OUT_OF_REGIME`. |

### 5.3 Representation of Unavailable Knowledge inside `ProblemDecompositionSpec`
When `DomainKnowledgeResponse` reports `UNAVAILABLE`, `PARTIAL`, or `OUT_OF_REGIME`:
1. `domain_context.domain_knowledge_requirements[]` records the exact `facet_coverage` (`UNAVAILABLE` / `PARTIAL` / `UNKNOWN`) and `registry_profile_id: null` (if no profile exists).
2. Each missing critical facet **must** generate an entry in `uncertainty_and_conflict_register` with:
   - `problem_type: "INSUFFICIENT_DOMAIN_KNOWLEDGE"`
   - `impact`: `"SAFETY_CRITICAL"` (if `safety_profile` or `hazard_tier` in `{'INTERLOCKED', 'HAZARD_RATED'}` is missing) or `"DOMAIN_CORRECTNESS"`
   - `blocking_severity`: `"BLOCK_ALL_RETRIEVAL"` for missing safety thresholds/standards; `"BLOCK_SPECIALIZED_OR_ROLE_GATED"` when general telemetry UI layout is separable from specialized physics control.
3. The agent **must abstain** from inventing equations, tolerance thresholds, or regulatory standard numbers, emitting `required_resolution_action` specifying exactly which authoritative source or engineering parameter is needed.
