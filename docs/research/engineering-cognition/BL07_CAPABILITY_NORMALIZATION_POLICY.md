# `BL-07` Capability-Tag Normalization Policy (Stage R2.1)

**Stage:** `R2.1 — Formal Contract Refinement (Machine Validation, Domain Registry Boundaries & Capability Normalization)`  
**Status:** `PROPOSED` / `PRELIMINARY` (Pre-Retrieval Policy Specification Only)  
**Operating Mode:** Policy & Contract Specification Only (**zero modifications to `src/atlas/retrievalEngine.ts`**, `src/atlas/canonicalData.ts`, `src/atlas/types.ts`, or runtime tests in Stage R2.1)  
**Inspected Runtime Baseline (`CONFIRMED`):** `src/atlas/retrievalEngine.ts` (lines 39, 88–97, 249–290, 336–342), `src/atlas/canonicalData.ts` (`56` entities, `196` canonical tags, `6` `domainCategory` values), `docs/POST_AUDIT_BASELINE_V1.md` (`BL-07`)  
**Epistemic Labels Used:** `CONFIRMED` | `OBSERVED` | `PROPOSED` | `HYPOTHESIS` | `UNKNOWN`

---

## 1. Inspected Runtime Behavior & `BL-07` Root Cause (`CONFIRMED`)

Direct inspection of `src/atlas/retrievalEngine.ts` confirms a **bidirectional vs. unidirectional substring matching asymmetry** (`BL-07`) across two loops inside `composeSolution(query: StandRequirementQuery)`:

1. **Normalization Input (Line 39):**  
   `const requiredCapsNormalized = query.requiredCapabilities.map(c => c.toLowerCase().trim());`  
   *(Lowercasing and whitespace trimming only; no tokenization, hyphenation, or synonym mapping is performed.)*
2. **Candidate Scoring Loop (Lines 88–97):**
   ```ts
   const matchesTag = pattern.tags.some(t => t.toLowerCase().includes(reqCap) || reqCap.includes(t.toLowerCase()));
   const matchesDomain = pattern.domainCategory.toLowerCase().includes(reqCap) || reqCap.includes(pattern.domainCategory.toLowerCase());
   const matchesText = pattern.shortDescription.toLowerCase().includes(reqCap) || pattern.problemStatement.toLowerCase().includes(reqCap);
   ```
   Here `reqCap.includes(t.toLowerCase())` allows a multi-word input like `'symmetry detection'` to match tag `'symmetry'` (granting `+30` score and pushing a `selectionReason`).
3. **Knowledge Gap & Epistemic Verification Loop (Lines 255 & 269):**
   ```ts
   // Line 255 (patterns):
   const matchesTag = mp.pattern.tags.some(t => t.toLowerCase() === reqCap || t.toLowerCase().includes(reqCap));
   // Line 269 (primitives):
   const matchesTag = mp.primitive.tags.some(t => t.toLowerCase() === reqCap || t.toLowerCase().includes(reqCap));
   ```
   Notice `reqCap.includes(t.toLowerCase())` is **absent** here, and `title`/`shortDescription`/`problemStatement` only check `.includes(reqCap)` as a contiguous substring.  
   **Result (`CONFIRMED`):** Passing `'symmetry detection'` or `'phase diagram'` causes a **split verdict**: the pattern is matched via `'symmetry'` (`selectionReason`), **while simultaneously** emitting an `UNMET_REQUIREMENT` entry in `knowledgeGaps` and `lossLog` (`'No canonical pattern or construction primitive ... satisfies "symmetry detection"'`).

Even after `BL-07` is fixed in a future approved code stage (Stage R3), free-form human capability phrases (e.g., `"check if my CAD lines break when I drag a point"`, `"live FFT spectrum waterfall"`, `"prove theorem symbolically"`) still require a **disciplined, traceable upstream normalization boundary** inside `ProblemDecompositionSpec.retrieval_projection`.

---

## 2. Policy Objectives & Strict Anti-Expansion Rules (`PROPOSED`)

1. **Preserve Original Human Intent:** Never discard the user's phrasing (`raw_phrase`) when projecting a canonical Atlas tag (`normalized_tag`).
2. **Prevent Unrestricted Keyword Expansion:** An agent **must NOT** explode a single capability phrase into 5–10 loosely related tags (which artificially inflates `score += 30` per matched tag in `RetrievalEngine` lines 88–97 and produces false-positive pattern recommendations!).
3. **Expose Ambiguity & Out-of-Scope Requests Honestly:** If Atlas (`56` canonical records, `196` canonical tags) has no valid stand-UI tag for a capability (e.g., `"symbolic algebra theorem prover"` or `"finite element mesh generation"`), emit `OUT_OF_ATLAS_SCOPE` or `UNRESOLVED_CAPABILITY` rather than forcing a misleading tag match.
4. **Separate Normalization Policy from Runtime Fix:** Until Stage R3 fixes `RetrievalEngine` lines 89 vs 255/269, `ProblemDecompositionSpec` emits single/hyphenated canonical tags in `capability_probe_tags` / `StandRequirementQuery.requiredCapabilities` **accompanied by** full `CapabilityNormalizationRecord` provenance.

---

## 3. Canonical Normalization Schema (`CapabilityNormalizationRecord`, `PROPOSED`)

Every capability candidate extracted in Pipeline Stage 9 (`REQUIREMENT_FORMATION`) produces a structured record inside `retrieval_projection.capability_normalizations[]`:

| Field | Type | Required | Semantics |
| :--- | :--- | :---: | :--- |
| `raw_phrase` | `string` | **Yes** | Exact phrase from user prompt or 4Q `HOW`/`WHAT` item (`provenance: USER_STATED` or `AGENT_INFERRED`). |
| `normalized_tag` | `string \| null` | **Yes** | Canonical lowercase/hyphenated Atlas tag (`^[a-z0-9]+(-[a-z0-9]+)*$`) drawn from inspected `canonicalData.ts` vocabulary (`196` tags) or `6` `domainCategory` tokens (`layout`, `telemetry`, `controls`, `safety`, `guidance`, `multi-screen`); `null` if unresolved/out-of-scope. |
| `mapping_status` | `enum` | **Yes** | One of **6 strictly separated statuses** (Section 4). |
| `mapping_provenance` | `string` | **Yes** | Rule/source justification (e.g., `"canonical-tag-exact:canonicalData.ts"`, `"controlled-alias-lexicon:v0.1#alias-e-stop"`, `"agent-decomposed:bounded-inference"`). |
| `ambiguity_candidates` | `string[]` | **Cond** | Mandatory ($\ge 2$ canonical tags) whenever `mapping_status == 'AMBIGUOUS'`. |
| `unsupported_reason` | `string` | **Cond** | Mandatory whenever `mapping_status` is `'UNRESOLVED_CAPABILITY'` or `'OUT_OF_ATLAS_SCOPE'`; triggers Register / `knowledgeGaps` disclosure. |

---

## 4. Six Mapping Status Categories (`PROPOSED`)

| Status | Meaning | Projection into `capability_probe_tags` / `requiredCapabilities` | Epistemic & Register Effect |
| :--- | :--- | :--- | :--- |
| **1. `EXACT_MATCH`** | `raw_phrase` (case/whitespace normalized) exactly equals an existing canonical tag or `domainCategory` in `src/atlas/canonicalData.ts` (e.g., `"telemetry"`, `"vadp"`, `"e-stop"`, `"epistemic-status"`). | Included directly (`normalized_tag`). | `grounding: EXPLICIT` (if user-stated). Zero warning needed. |
| **2. `CONTROLLED_ALIAS`** | `raw_phrase` maps 1-to-1 via an audited, finite alias table to one canonical Atlas tag (e.g., `"emergency stop"` $\to$ `"e-stop"`, `"dual monitor"` $\to$ `"dual-screen"`, `"time series"` $\to$ `"time-series"`). | Included (`normalized_tag`). | Preserves `raw_phrase`; reversible lookup audit. |
| **3. `INFERRED_DECOMPOSITION`** | A composite engineering phrase cleanly decomposes into **$\le 2$ explicit canonical tags** matching stated intent without semantic inflation (e.g., `"real-time FFT waterfall spectra"` $\to$ `["fft", "waterfall"]`). Each emitted tag requires its own `CapabilityNormalizationRecord` pointing back to the same `raw_phrase`. | Included only if `grounding: BOUNDED_INFERENCE` is justified and `<= 2` tags per atomic phrase. | Marked `AGENT_INFERRED`; never invents unstated capabilities (e.g., does not add `"safety"` unless safety is stated). |
| **4. `AMBIGUOUS`** | `raw_phrase` plausibly maps to $\ge 2$ distinct canonical tags with different architectural consequences (e.g., `"live status check"` $\to$ `"monitoring"` vs `"health"` vs `"epistemic-status"` vs `"diagnostics"`). | **Held out** (`normalized_tag: null`) until disambiguated, OR restricted to explicit `ambiguity_candidates` noted in `projection_warnings`. | Logs `AMBIGUITY` entry in `uncertainty_and_conflict_register`. |
| **5. `UNRESOLVED_CAPABILITY`** | Stand-UI-relevant requirement exists in the request, *but* no canonical tag or pattern in the `56` entities covers it (e.g., `"construction dependency inspector"` before R4 ingestion, or `"haptic force feedback"`). | `normalized_tag: null` *(do not coerce to generic `"controls"` or `"interface"`)*. | Preserves gap honestly for Atlas `knowledgeGaps` / `IngestionEngine` candidate pipeline. |
| **6. `OUT_OF_ATLAS_SCOPE`** | Requirement is a **domain computation, solver, or hardware physics capability** rather than a stand-interface pattern (e.g., `"formal Euclidean theorem prover"`, `"finite element solver"`, `"ASME boiler pressure rating"`). | `normalized_tag: null` *(strictly excluded from `requiredCapabilities`)*. | Routed to external tool boundary (`DRA` / `UMFP` / `DomainKnowledgeProfile`) or `Register`, preventing Atlas `RetrievalEngine` from emitting false UI gaps. |

---

## 5. Controlled Alias Rules & Bounded Scope (`PROPOSED`)

A `CONTROLLED_ALIAS` mapping is permitted **only** when all four conditions hold:
1. **Orthographic or Morphological Equivalence:** Hyphenation, singular/plural, or standard abbreviation (`"multi screen"` $\to$ `"multi-screen"`, `"e stop"` / `"emergency stop"` $\to$ `"e-stop"`, `"epistemic labeling"` $\to$ `"epistemic-status"`).
2. **1-to-1 Semantic Preservation:** Target tag exists verbatim in `src/atlas/canonicalData.ts` (`196` inspected tags).
3. **No Escalation of Safety or Evidence Claims:** Never alias `"check"` $\to$ `"verification"` or `"safety"` unless safety/verification is explicitly part of the phrase.
4. **No Cross-Category Inflation:** Never expand one phrase into broad category sweeps (`"gui"` $\not\to$ `["layout", "controls", "viewport", "panels", "toolbar"]`).

---

## 6. Concrete Examples: Safe vs. Unsafe Normalization (`PROPOSED`)

Using exact tags inspected in `src/atlas/canonicalData.ts`:

| Input `raw_phrase` | **Safe Normalization (Compliant)** | **Unsafe Normalization (Forbidden)** | Why the Unsafe Version Fails |
| :--- | :--- | :--- | :--- |
| `"symmetry detection"` *(documented `BL-07` case)* | `normalized_tag: "symmetry"`, `mapping_status: "CONTROLLED_ALIAS"` *(or `INFERRED_DECOMPOSITION` with `raw_phrase` kept)* | Passing `"symmetry detection"` raw into `RetrievalEngine` **or** expanding to `["symmetry", "invariants", "geometry", "vadp", "analysis"]` | Raw string triggers `BL-07` split-verdict bug (`selectionReason` + false `knowledgeGaps`); 5-tag explosion artificially adds `+150` score in `RetrievalEngine`. |
| `"real-time FFT waterfall spectra"` *(Scenario E)* | Two records: `"fft"` (`EXACT_MATCH` / `INFERRED_DECOMPOSITION`) + `"waterfall"` (`EXACT_MATCH`), max 2 tags | Expanding to `["fft", "waterfall", "spectrogram", "spectrum", "vibration", "telemetry", "high-rate"]` | Inflates pattern scores (`+30` per tag) across unrequested telemetry/oscilloscope patterns. |
| `"phase diagram"` *(documented in `CRITICAL_AUDIT_R1_1.md`)* | `normalized_tag: null`, `mapping_status: "UNRESOLVED_CAPABILITY"` *(or bounded `"vadp"` only if visual curve discovery is explicitly requested, never `"phase diagram"` raw)* | Passing `"phase diagram"` raw (triggers `BL-07` against `'multi-curve'` / `'vadp'`) **or** aliasing to `"diagnostics"` | `"diagnostics"` is fault triage (`pat-live-object-health-indicator`), not dynamical-systems phase portraits. |
| `"prove circle curvature theorem symbolically"` *(Scenario A)* | `normalized_tag: null`, `mapping_status: "OUT_OF_ATLAS_SCOPE"`, `unsupported_reason: "Symbolic proof verification belongs to external DRA tool boundary, not Atlas UI pattern tags."` *(separate from `"dra"` if DRA display pattern is requested)* | Mapping to `"verification"` or `"vadp"` as a substitute for proof | Conflates visual UI status display (`vadp`/`epistemic-status`) with mathematical theorem proving. |
| `"emergency shutoff button"` *(Scenario D/F)* | `normalized_tag: "e-stop"`, `mapping_status: "CONTROLLED_ALIAS"` (plus `peripherals` check; does **not** supply `estop_latency_ms`) | Mapping to `["e-stop", "interlock", "dual-operator", "fail-safe", "safety-audit"]` | Silently invents `dual-operator` / `safety-audit` requirements not stated in the request. |
| `"check system status"` | `normalized_tag: null`, `mapping_status: "AMBIGUOUS"`, `ambiguity_candidates: ["health", "diagnostics", "monitoring", "epistemic-status"]` | Guessing `"epistemic-status"` or `"hazard"` silently | Could mean hardware health indicator vs. epistemic uncertainty display vs. general telemetry. |

---

## 7. Stage R3 Runtime Alignment Note (`PROPOSED`, Deferred)

When Stage R3 is separately authorized for code changes:
1. `src/atlas/retrievalEngine.ts` lines 255 & 269 should be aligned symmetrically with line 89 (resolving `BL-07` at the engine layer with unit tests in `tests/`).
2. The upstream `ProblemDecompositionSpec` projection helper should still apply this policy before calling `RetrievalEngine.composeSolution()` so human phrases always retain provenance, ambiguity, and out-of-scope accountability.
