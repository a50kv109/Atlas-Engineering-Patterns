# ECL Domain Context Model (`DomainContext` — Stage R2)

**Status:** `PROPOSED` / `PRELIMINARY` (`Methodology` + `Conceptual Model` — Stage R2)  
**Operating Mode:** Research & Contract Design Only (zero modifications to `src/atlas/canonicalData.ts`, `KnowledgeGraph`, `RELATION_RULES`, `RetrievalEngine`, `DRA`/`VADP`, or `pattern_lens`)  
**Related Documents:** [README.md](README.md), [PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md), [ECL_REFINED_MODEL_R1_2.md](ECL_REFINED_MODEL_R1_2.md), [ENGINEERING_REASONING_PIPELINE.md](ENGINEERING_REASONING_PIPELINE.md)  
**Epistemic Labels Used:** `CONFIRMED` | `OBSERVED` | `PROPOSED` | `HYPOTHESIS` | `UNKNOWN`

---

## 1. Architectural Motivation & Layered Competence Model (`PROPOSED`)

Universal engineering decomposition (`4Q`, 9 domain concepts, epistemic tuples) is **necessary but insufficient**. Identical engineering terms carry fundamentally different mathematical meanings, verification requirements, and failure consequences across disciplines:
* **"Stability":** parameter-perturbation continuity in constructive geometry vs. static/dynamic equilibrium in mechanics vs. pole-location/Lyapunov stability in control theory vs. measurement-drift stationarity in a thermal experiment.
* **"Error / Uncertainty":** exact symbolic equality in theoretical geometry vs. floating-point conditioning in computational geometry vs. Type A/B sensor uncertainty in experimental physics vs. hardware safety tolerances in industrial equipment.

To prevent universal rules from silently overriding domain-specific laws, ECL introduces **`DomainContext`** inside a five-tier architectural competence model:

```
+-----------------------------------------------------------------------------+
| L0. UNIVERSAL COGNITION (ECL Core)                                          |
|     4Q (WHAT/WHO/WHY/HOW), 9-Concept Judgment Taxonomy, Epistemic Tuple,    |
|     Uncertainty & Conflict Register, Analytical Relations                   |
+-----------------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------------+
| L1. DOMAIN CONTEXT (DomainContext — This Document)                          |
|     4 Classification Axes (Discipline, Subject Domain, Application,         |
|     Regulatory/Safety), Multi-Domain Membership & Cross-Domain Relations    |
+-----------------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------------+
| L2. DOMAIN REASONING (Domain Knowledge Profile)                             |
|     Domain Concepts, Laws/Theorems, Invariants, Accepted Methods,           |
|     Uncertainty & Calibration Rules, Domain Verification & Safety Profile   |
+-----------------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------------+
| L3. STAND REQUIREMENTS (ProblemDecompositionSpec -> Retrieval Projection)   |
|     Stand-specific functional requirements, ContextEnvelope, Constraints,   |
|     Contextual Blocking & Safe Projection into StandRequirementQuery        |
+-----------------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------------+
| L4. ATLAS COMPOSITION (Existing Deterministic Engines — UNCHANGED)          |
|     RetrievalEngine / pattern_lens / KnowledgeGraph (56 entities, 8 rules)  |
+-----------------------------------------------------------------------------+
```

**Foundational Invariant (`PROPOSED`):** An agent must resolve the governing `DomainContext` (L1) and check `DomainKnowledgeProfile` coverage (L2) **before** selecting specialized methods, interpreting domain terms, or issuing domain-specific engineering recommendations.

---

## 2. Separation of Four Classification Dimensions (`PROPOSED`)

ECL strictly separates four non-interchangeable dimensions. A stand's educational purpose does not determine its physics discipline, and a scientific domain label never establishes regulatory safety compliance.

| Axis | Dimension | What It Classifies | Representative Examples | Anti-Conflation Rule |
| :--- | :--- | :--- | :--- | :--- |
| **A** | **Scientific Discipline** | Broad foundational branch of science/formal inquiry | `Mathematics`, `Physics`, `Chemistry`, `Biology`, `Computer Science`, `Engineering Sciences` | Never substitutes for specialized subfield laws (e.g., knowing `"Physics"` does not supply ASME boiler limits). |
| **B** | **Specialized Subject Domain** | Specific body of theory, laws, invariants, and methods | `Euclidean Geometry`, `Computational Geometry`, `Classical Mechanics`, `Theory of Oscillations`, `Thermodynamics`, `Heat Transfer`, `Control Theory`, `Signal Processing`, `Measurement Science` | A single stand may belong to **multiple** subject domains simultaneously. |
| **C** | **Application Domain** | Institutional, pedagogical, or operational deployment setting | `Educational Stand`, `Student Lab Bench`, `Research Laboratory`, `Experimental Installation`, `Industrial Equipment`, `Simulation Environment` | Maps toward Atlas `StandPurpose` (`EDUCATIONAL_DEMO` .. `HAZARDOUS_FACILITY`) without altering physical laws. |
| **D** | **Regulatory & Safety Context** | Applicable standards, hazard tiers, legal/certification regimes | `ISO 9241-110` (ergonomics via NHFG), pressure-vessel codes (`UNKNOWN` unless stated), high-voltage interlock rules, `HAZARD_RATED` restrictions | **Safety-critical requirements must never be inferred solely from a generic domain label**; unverified standards stay `UNKNOWN`. |

---

## 3. Multi-Hierarchical & Poly-Hierarchical Domain Model (`PROPOSED`)

Engineering stands rarely fit inside a single mutually exclusive tree. A vibration-analysis rig simultaneously involves **Mechanics**, **Theory of Oscillations**, **Signal Processing**, **Measurement Science**, and **Control Theory**.

### 3.1 Supported Structural Capabilities
ECL models domains as a **typed poly-hierarchy + cross-domain intersection graph** (isolated strictly inside ECL, **never** added to Atlas `KnowledgeGraph` `RELATION_RULES`):
1. **Parent / Child Containment:** e.g., `Mathematics -> Geometry -> Constructive Geometry -> Parametric Constructions`; `Physics -> Thermodynamics -> Heat Transfer -> Experimental Thermal Rigs`.
2. **Multiple Domain Membership:** One `primary_domain` plus zero or more `secondary_domains[]` and `subdomains[]`.
3. **Cross-Domain Intersections (`domain_intersections[]`):** Explicit couplings where concepts or methods of Domain X constrain or transform Domain Y.
4. **Unresolved / Ambiguous Classification:** `domain_resolution_status` preserves ambiguity rather than forcing premature tree placement.

### 3.2 Four Typed Cross-Domain Relationships (ECL-Internal)
Instead of overloading Atlas's 8 UI relations (`USES`, `REQUIRES`, etc.), ECL distinguishes four domain-level relations inside `DomainContext`:

| Domain Relation Type | Meaning | Example |
| :--- | :--- | :--- |
| **`hierarchical_containment`** | Subdomain specialization (`child` inherits laws/invariants of `parent` unless overridden by boundary assumptions) | `Computational Geometry` $\subset$ `Geometry` $\subset$ `Mathematics` |
| **`interdisciplinary_intersection`** | Two peer domains jointly govern a shared phenomenon or stand subsystem | `Mechanics` $\cap$ `Signal Processing` (modal natural frequencies extracted via FFT) |
| **`methodological_dependency`** | Domain A supplies analytical, numerical, or metrological tooling needed to evaluate Domain B | `Theory of Oscillations` depends methodologically on `Measurement Science` (anti-aliasing, sampling theorem) |
| **`application_binding`** | Binds subject domain(s) to an `application_domain` and `regulatory_context`, adding operational/safety gates | `Thermodynamics` + `Student Lab Bench` triggers novice thermal/pressure interlock scrutiny |

---

## 4. `DomainContext` Conceptual Component Specification (`PROPOSED`)

`DomainContext` is a **first-class mandatory section** of `ProblemDecompositionSpec v0.1` ([PROBLEM_DECOMPOSITION_SPEC_V0_1.md](PROBLEM_DECOMPOSITION_SPEC_V0_1.md)).

| Field Identifier | Semantic Meaning | Data Type | Cardinality | Status | Allowed Values / Provenance | Epistemic & Validation Rules |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `scientific_disciplines` | Broad parent disciplines (Axis A) | `QualifiedRef<DisciplineTag>[]` | `1..N` | **Required** | `USER_STATED \| AGENT_INFERRED \| DOMAIN_STANDARD \| UNKNOWN` | Must not be silently omitted; `AGENT_INFERRED` tags remain provisional (`BOUNDED_INFERENCE`). |
| `primary_domain` | Main governing specialized subject domain (Axis B) | `QualifiedRef<DomainNode>` | `1` | **Required** | Validated `DomainNode` or `{ id: 'UNKNOWN', missing_kind }` | If `UNKNOWN` or `AMBIGUOUS`, blocks specialized domain recommendations (`domain_resolution_status != RESOLVED`). |
| `secondary_domains` | Additional subject domains co-governing the stand | `QualifiedRef<DomainNode>[]` | `0..N` | **Conditional** *(Required if multi-domain signals/actuation/metrology exist)* | Array of `DomainNode` refs with provenance | Prevents false single-domain reduction on interdisciplinary stands. |
| `subdomains` | Narrow specialized branches under primary/secondary domains | `QualifiedRef<SubdomainNode>[]` | `0..N` | **Optional** | e.g., `parametric-constructions`, `heat-transfer` | Must link to parent in `hierarchical_containment`. |
| `application_domain` | Institutional/operational deployment context (Axis C) | `QualifiedValue<ApplicationDomain>` | `1` | **Required** | `EDUCATIONAL_STAND \| RESEARCH_LABORATORY \| EXPERIMENTAL_INSTALLATION \| INDUSTRIAL_EQUIPMENT \| SIMULATION_ENVIRONMENT \| UNKNOWN` | Separate from Axis B; feeds Atlas `StandPurpose` eligibility without overriding physical laws. |
| `regulatory_context` | Applicable standards, hazard class, inspection/certification bounds (Axis D) | `RegulatoryContextRecord` | `1` | **Required** | Explicit cited standard refs, `hazard_tier`, `compliance_status: 'UNVERIFIED' \| 'NOT_APPLICABLE' \| 'UNKNOWN'` | **Never** mark compliant/certified from domain name alone; unstated standards record `UNKNOWN`. |
| `domain_intersections` | Explicit couplings across active domains | `DomainIntersectionRecord[]` | `0..N` | **Conditional** *(Required whenever `secondary_domains.length > 0`)* | `{ source_domain, target_domain, relation_type, shared_variables[], conflict_risk }` | Uses the 4 ECL domain relation types (§3.2). |
| `domain_knowledge_requirements` | Structured inventory of domain rules/methods/evidence required to solve/verify the stand | `DomainKnowledgeProfileRef[]` | `1..N` | **Required** | Maps each active domain to its 10-slot `DomainKnowledgeProfile` coverage status (`AVAILABLE \| PARTIAL \| UNAVAILABLE \| UNKNOWN`) | Missing critical profile items trigger `Register` entry (`INSUFFICIENT_DOMAIN_KNOWLEDGE`). |
| `domain_resolution_status` | Overall certainty of domain identification | `DomainResolutionEnum` | `1` | **Required** | `'RESOLVED' \| 'PARTIALLY_RESOLVED' \| 'AMBIGUOUS' \| 'UNRESOLVED'` | Computed deterministically from `primary_domain`, `secondary_domains`, and `unresolved_domain_questions`. |
| `unresolved_domain_questions` | Open classification or rule questions blocking specialized design | `UncertaintyRef[]` | `0..N` | **Required** *(may be `[]`)* | References IDs in `UncertaintyAndConflictRegister` | Non-empty blocking items forbid specialized recommendations (§6). |

**Agent Attribution Invariant (`PROPOSED`):** A domain classification proposed by an agent (`provenance.origin: 'AGENT_INFERRED'`, `grounding: 'BOUNDED_INFERENCE'`) **cannot** be auto-promoted to `EXPLICIT` / `CONFIRMED` without user confirmation or authoritative source citation.

---

## 5. Domain Knowledge Profile (`DomainKnowledgeProfile`, `PROPOSED`)

A domain inside ECL is **not a bare string label**. For each active domain in `DomainContext`, the agent must consult or explicitly mark `UNKNOWN`/`UNAVAILABLE` across **10 required knowledge facets**:

| # | Profile Facet | What It Supplies | Universal Principle vs. Domain-Specific Rule Boundary |
| :---: | :--- | :--- | :--- |
| **1** | **Domain Concepts & Definitions** | Technical terms with domain-locked meanings (e.g., *stability*, *curvature*, *Mach number*, *damping ratio $\zeta$*) | Universal 9-concept types (`Object`, `Property`, `State`) supply *structure*; Domain Profile supplies *exact technical semantics*. |
| **2** | **Domain-Specific Relations** | Canonical couplings specific to the field (e.g., geometric tangency, thermodynamic state equation, transfer-function feedback) | Expressed via ECL's typed analytical relations without leaking into Atlas `RELATION_RULES`. |
| **3** | **Laws, Theorems & Principles** | Governing equations and theorems (e.g., Descartes' circle theorem, First Law of Thermodynamics, Nyquist sampling theorem) | Universal logic checks consistency; Domain Profile states *which physical/mathematical laws apply*. |
| **4** | **Invariants** | Quantities or structural properties conserved under valid transformations (e.g., scale ratio $x/L$, energy balance, topological orientation) | Universal checks conservation syntax; Domain Profile defines *what is conserved and under what regime*. |
| **5** | **Accepted Methods** | Legitimate modeling/experimental methods (`L_const` ruler-compass vs FEM/ODE solver vs PID loop tuning vs lock-in measurement) | Universal `HOW` holds method slots; Domain Profile bounds *valid method selection*. |
| **6** | **Domain-Specific Constraints** | Field bounds (`L > 0`, $T < T_{\max}$, Nyquist $f_s > 2 f_{\max}$, numerical conditioning $\kappa(J) < \tau$) | Universal `Constraint` schema enforces non-violation; Domain Profile supplies *physical/mathematical bounds*. |
| **7** | **Validation & Verification Methods** | How claims are proved or tested in that discipline | **Crucial Non-Equivalence:** Mathematical proof $\neq$ numerical convergence check $\neq$ sensor calibration $\neq$ empirical measurement $\neq$ engineering acceptance test. |
| **8** | **Measurement & Uncertainty Requirements** | Units, resolution, calibration traceability, noise/drift budget, floating-point $\epsilon$ vs sensor Type A/B uncertainty | Theoretical geometry requires *exact* bounds (`NOT_APPLICABLE` for DAQ noise); physical experiments *require* calibration + uncertainty propagation. |
| **9** | **Safety Profile** | Domain-specific hazards (stored thermal/pressure energy, laser class, kinetic pinch, HV capacitance) and required mitigations | **Never** inferred from generic label alone; missing hazard thresholds block hardware actuation recommendations. |
| **10** | **Evidence Requirements** | What counts as sufficient proof (`ANALYTICALLY_VERIFIED` proof vs `EMPIRICALLY_VERIFIED` lab run vs `CONFORMANCE_CLAIMED` audit) | Prevents substituting visual similarity (`V-01..V-12`) or simulation runs for empirical hardware evidence (`evid-*`). |

---

## 6. Domain Resolution & Safety Gate (`PROPOSED`)

When resolving `DomainContext`, the agent executes deterministic gating rules across seven operational situations:

| Situation | `domain_resolution_status` | Universal Decomposition Allowed? | Specialized Domain Recommendations Allowed? | Retrieval Projection & Safety Gate Action |
| :--- | :--- | :---: | :---: | :--- |
| **1. Primary domain known & profile available** | `RESOLVED` | Yes | Yes *(within verified profile scope)* | Proceed to Domain Reasoning (L2) and Requirement Formation (L3). |
| **2. Multiple domains involved (interdisciplinary)** | `RESOLVED` or `PARTIALLY_RESOLVED` | Yes | Only after resolving `domain_intersections[]` | Check cross-domain interfaces (e.g., sampling rate vs natural frequency); surface any rule conflict in `Register`. |
| **3. Domain is ambiguous** *(e.g., "explore triangle invariants" — pure proof vs numerical CAD?)* | `AMBIGUOUS` | Yes *(4Q + ContextEnvelope)* | **No** *(for divergent methods)* | Log `DOMAIN_AMBIGUITY` in Register; allow generic structural retrieval only or `NEEDS_CLARIFICATION`. |
| **4. Domain is `UNKNOWN`** | `UNRESOLVED` | Yes *(universal 4Q only)* | **No** | Emit `RETRIEVAL_BLOCKED` for specialized stands or restrict to domain-neutral framing; prompt for domain. |
| **5. Domain identified, but `DomainKnowledgeProfile` is unavailable/unverified** | `PARTIALLY_RESOLVED` | Yes | **No** *(abstain on unverified laws/limits)* | Log `INSUFFICIENT_DOMAIN_KNOWLEDGE` in Register (`A domain classification != proof of domain knowledge`). |
| **6. Two domain rules appear to conflict** *(e.g., high-rate DAQ bandwidth vs low-latency safety filtering)* | `PARTIALLY_RESOLVED` / `CONFLICT` | Yes | **No silent override** | Record `CONTRADICTION` / `DOMAIN_RULE_CONFLICT` in Register with provenance of both rules; emit `RETRIEVAL_BLOCKED` if safety-impacting. |
| **7. Application context adds extra safety requirements** *(e.g., `STUDENT_LAB_EXPERIMENT` + `Thermodynamics`)* | `RESOLVED` / `GATED` | Yes | Only with stricter bound | Intersect physical domain hazards with `UserLevel` / `application_domain` (`CONFLICTS_WITH` check via Atlas `KnowledgeGraph` + NHFG). |

**Safety Gate Principle (`CONFIRMED` architectural rule + `PROPOSED` gate):**  
* Continuing universal 4Q decomposition when domain details are missing is safe and helpful for surfacing clarification questions.  
* Issuing specialized parameter ranges, interlock latencies, or safety certifications without verified domain knowledge is **strictly prohibited** (`RETRIEVAL_BLOCKED` / `PARTIAL_RETRIEVAL_ONLY`).

---

## 7. Architectural Answers on `DomainContext` Scope (`PROPOSED`)

1. **Separate layer or integral component of `ProblemDecompositionSpec`?**  
   **Both cleanly:** Methodologically it forms **L1–L2** of the ECL reasoning architecture ([`DOMAIN_CONTEXT_MODEL.md`](DOMAIN_CONTEXT_MODEL.md)); contractually it is an **integral first-class section** (`domain_context`) inside `ProblemDecompositionSpec v0.1` so any receiving agent receives problem structure and domain rules in one portable artifact.
2. **How are domain relationships kept separate from Atlas `KnowledgeGraph`?**  
   All `domain_intersections[]` (`hierarchical_containment`, `interdisciplinary_intersection`, `methodological_dependency`, `application_binding`) live inside `DomainContext` in ECL. `src/atlas/graphEngine.ts` (`8` `RELATION_RULES` across UI entities) remains completely untouched (`CONFIRMED`).
3. **What must be resolved before implementation (Stage R3)?**  
   Define where `DomainKnowledgeProfile` baselines are sourced (static curated JSON/YAML domain packs vs external authoritative references vs explicit `UNAVAILABLE` abstention) so Stage R3 never hallucinates ungrounded domain physics.
4. **How does `DomainContext` feed task capability assessment (`PROPOSED`)?**  
   In alignment with [../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md](../../ATLAS_MISSION_AND_KNOWLEDGE_LIFECYCLE.md) §5, `DomainContext` + `domain_knowledge_requirements` define **(A) task requirements** rather than agent competence; comparing them against verified agent knowledge/tools/permissions yields categorical task verdicts (`CAN_EXECUTE`, `NEEDS_INPUT`, or `NEEDS_EXTERNAL_EXPERTISE`) without collapsing capability into a single numeric score.
