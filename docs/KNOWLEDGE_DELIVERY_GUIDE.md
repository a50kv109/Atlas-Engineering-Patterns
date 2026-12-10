# Atlas Knowledge Delivery Guide (`ATLAS KNOWLEDGE DELIVERY`)

**Status:** `IMPLEMENTED` & `TESTED` (CLI, generator, packager, multi-file bundle export, and automated unit tests verified) / `NOT_YET_EVALUATED_EXTERNALLY` (cross-session AI Studio effectiveness not yet measured in live human/LLM trials)  
**Source of Truth:** [`src/atlas/canonicalData.ts`](../src/atlas/canonicalData.ts) (`60` canonical entities — zero duplicated database)

---

## 1. Problem Statement & Core Principle

When an external AI agent (for example inside **Google AI Studio Build**) receives a link to `Atlas-Engineering-Patterns` without cloning or understanding the internal codebase:
- Canonical IDs (`pat-dual-model-structural-view`, `pat-unified-semantic-selection`, `prim-inline-schematic-selector`) and acronyms (`VADP`, `DRA`, `FRSP`, `ECL`, `NHFG`) appear opaque.
- Dumping all `60` entities into a prompt overloads context and leaks hazardous or irrelevant patterns into simple educational stands.
- **Atlas never forces an architecture on the agent:** it provides curated experience, constraints (`whenToApply` / `whenNotToApply`), typed contracts, and empirical status honesty across **3 progressive levels**:

| Level | Artifact | What the Agent Learns |
| --- | --- | --- |
| **Level 1: Index** | `public/atlas-knowledge-index.json` & [`docs/CATALOG.md`](CATALOG.md) | What knowledge exists in Atlas, acronyms, statuses, and SHA-256 integrity hash |
| **Level 2: Selection Package** | `npm run deliver -- --query "..."` (or `atlas_context_package.md/.json`) | Bounded top patterns/primitives matching task goals, exclusions, domain boundaries, and runtime contract snippets |
| **Level 3: Full Specifications** | `npm run deliver -- --id <entity-id>` or `--bundle-dir <dir>` (`specs/<id>.md`) | Complete untruncated entity passport, graph neighbors, `evid-*` records, and `NHFG` ISO 9241-110 links |

---

## 2. Single-Source-of-Truth Pipeline

```text
src/atlas/canonicalData.ts   (60 canonical entities — single source of truth)
           │
           ├──► src/atlas/knowledgeDelivery.ts
           │        ├── buildKnowledgeIndex()          ──► scripts/generate-knowledge-artifacts.ts
           │        │                                        ├──► public/atlas-knowledge-index.json (JSON + SHA-256 digest)
           │        │                                        └──► docs/CATALOG.md                   (Markdown summary table)
           │        │
           │        ├── buildKnowledgeContextPackage() ──► scripts/deliver-context.ts (--query / --out / --bundle-dir)
           │        └── getFullSpecification(id)       ──► scripts/deliver-context.ts (--id / --out)
           │
           └──► ATLAS_AGENT_GUIDE.md (compact pasteable cheatsheet for zero-clone prompts)
```

### Key Safeguards
- **Zero Canonical Drift:** `public/atlas-knowledge-index.json` embeds `canonicalDigestSha256` (`computeCanonicalDigest()` over `ALL_CANONICAL_ENTITIES`). Automated tests confirm byte-for-byte deterministic regeneration (`npm run generate:index`).
- **No Premature Server:** Works offline/locally via CLI and static files (`public/`, `docs/`), keeping core logic pure TypeScript ready for a future MCP adapter without extra infrastructure.
- **Non-Silent Edge Cases:** Empty (`EMPTY_OR_NO_MATCH`), out-of-scope (`OUT_OF_SCOPE`, e.g., e-commerce/billing/consumer apps), and underspecified (`AMBIGUOUS_QUERY`) requests return explicit clarification/refusal outcomes instead of hallucinating unrelated stand patterns.

---

## 3. Environment Requirements & Access Modes Compared

| Mode | Environment Requirements | How Agent Accesses Atlas | Strengths | Limitations |
| --- | --- | --- | --- | --- |
| **1. Prompt / File Handoff (Google AI Studio without repo)** | None (just copy/paste or attach files) | User attaches [`ATLAS_AGENT_GUIDE.md`](../ATLAS_AGENT_GUIDE.md), `public/atlas-knowledge-index.json`, or a generated `--bundle-dir` folder | Zero CLI/runtime setup; works immediately on blank templates | Static snapshot unless regenerated; no dynamic `--query` execution inside blank sandbox |
| **2. GitHub Raw Fetch** | Agent runtime with HTTP fetch | Fetch `public/atlas-knowledge-index.json`, `docs/CATALOG.md`, and `ATLAS_AGENT_GUIDE.md` directly from GitHub Raw URLs | Always aligned with pushed `main` commit without cloning | Read-only (~140 KB JSON index); agent still filters Level 1 JSON itself |
| **3. Local Workspace CLI (`npm run deliver`)** | Node.js `>= 18`, `npm install` (`tsx`) | Runs `npm run generate:index` and `npm run deliver` (`--query`, `--id`, `--out`, `--bundle-dir`) | Dynamic bounded selection, conflict filtering, multi-file Level-3 bundle export, SHA-256 check | Requires repo workspace with `node_modules` installed |
| **4. Future MCP Server Adapter** | Hosted MCP host / daemon | Exposes `knowledgeDelivery.ts` functions as RPC tools (`list_index`, `deliver_context`, `get_spec`) | Seamless tool-calling for external IDEs without CLI flags | **Proposed future work** — not implemented as a running daemon today |

---

## 4. Exact Google AI Studio Handoff Instructions

**Google AI Studio does NOT automatically discover or mount Atlas on its own.** To connect a new AI Studio project to Atlas, choose one of two concrete workflows:

### Workflow A: Standalone Blank AI Studio Template (User Handoff)
1. **Before starting**, generate a fresh bundle locally (or download `ATLAS_AGENT_GUIDE.md` + `public/atlas-knowledge-index.json`):
   ```bash
   npm run deliver -- --stand "My Stand" --query "<describe stand task>" --bundle-dir ./atlas_bundle
   ```
2. **What the user passes to Gemini / AI Studio:**
   - Upload or paste `ATLAS_AGENT_GUIDE.md` into the prompt.
   - Either upload `./atlas_bundle/atlas_context_package.md` + `./atlas_bundle/specs/*.md` (best context budget), **OR** attach `public/atlas-knowledge-index.json` if task needs span multiple domains.
3. **Rule for the agent inside AI Studio:** Treat keyword matches as candidates only, obey `PROPOSED` vs `INDEPENDENTLY_VERIFIED` labels, keep domain math/music/Web Audio outside React components, and follow `SemanticSelectionEvent` / `ExternalStandProcessController` when building multi-view interactive stands.

### Workflow B: Repository Imported into AI Studio or Local IDE
1. Verify index freshness (optional, deterministic): `npm run generate:index`
2. Run a natural-language query **without** guessing pattern IDs:
   ```bash
   npm run deliver -- --stand "Geometric Stand" --query "Geometric construction stand with synchronized representations and invariant checks" --bundle-dir /tmp/atlas_bundle
   ```
3. Inspect the generated package (`atlas_context_package.md` + `atlas_context_package.json`) and individual Level-3 specs (`specs/*.md`), or query single IDs via `npm run deliver -- --id <entity-id>`.

---

## 5. Exact CLI Commands & Output Format

```bash
# Regenerate public/atlas-knowledge-index.json and docs/CATALOG.md
npm run generate:index

# Print Markdown context package to stdout
npm run deliver -- --query "Interactive geometric construction stand with invariant verification"

# Save JSON or Markdown context package to a single file
npm run deliver -- --query "..." --format json --out ./context.json

# Generate a complete 3-level folder bundle (atlas_context_package.md/.json + specs/<id>.md)
npm run deliver -- --stand "My Stand" --query "..." --bundle-dir ./atlas_bundle

# Fetch full untruncated passport, graph neighbors, Evidence, and NHFG trace for one entity
npm run deliver -- --id pat-epistemic-status-labeling --out ./epistemic-spec.md
```

### Package Fields (`KnowledgeContextPackage`)
- `retrievalOutcome`: `'MATCHED' | 'AMBIGUOUS_QUERY' | 'EMPTY_OR_NO_MATCH' | 'OUT_OF_SCOPE'`
- `clarificationOrNextSteps`: Explicit refusal or clarification guidance when the query is empty, out-of-scope, or ambiguous
- `recommendedPatterns[]`: Bounded list (`<= 5`) carrying `problemStatement`, `solutionSummary`, `fullDescription`, `whenToApply`, `whenNotToApply`, `advantages`, `disadvantages`, `relatedEntities`, `contract`, `specLinks`, `evidenceIds`, and `statusWarning`
- `recommendedPrimitives[]`: Bounded list (`<= 4`) with `uiSlot`, `shortDescription`, `fullDescription`, accessibility flags, and `whenNotToApply`
- `excludedOrConflictingNotes[]`, `domainGapsOutsideAtlasScope[]`, `practicalInstructions`, `dataContractExamples[]`, `fullSpecLinks[]`, `epistemicAndStatusWarnings[]`

---

## 6. Worked Zero-Hint Control Scenarios (Observed Outputs)

Both runs below pass **only natural-language task descriptions**—zero pattern names, zero entity IDs, zero `--caps` overrides:

### Scenario 1: Geometric Construction Research Stand
```bash
npm run deliver -- \
  --stand "Geometric Construction Research Stand" \
  --query "Create a geometric construction stand with multiple synchronized representations of one model, dependency inspection, and invariant checking"
```
- **Outcome & Inferred Context:** `MATCHED` | `RESEARCH_BENCH` / `RESEARCHER` / `1` screen
- **Matched Clusters:** `GEOMETRY_AND_SPATIAL_CANVAS`, `DUAL_MODEL_AND_RELATIONS`, `MULTI_VIEW_SEMANTIC_SYNC`, `CONTEXTUAL_DISCLOSURE_AND_CONTROLS`, `VERIFICATION_PROOFS_AND_ASSUMPTIONS`
- **Autonomously Discovered Patterns:**
  1. `pat-dual-model-structural-view` (`PROPOSED`, `156`)
  2. `pat-assumption-contour-explorer` (`PROPOSED`, `126`)
  3. `pat-causal-impact-highlighting` (`PROPOSED`, `119`)
  4. `pat-unified-semantic-selection` (`PROPOSED`, `112`)
  5. `pat-visual-analytical-discovery` (`PROPOSED`, `112`)
- **Primitives:** `prim-crosshair-canvas`, `prim-split-console-layout`, `prim-inline-schematic-selector`, `prim-state-annunciator-matrix`
- **Honest Boundaries Surfaced:** Symbolic theorem proving / CAS flagged outside Atlas UI scope; all 5 matched patterns carry explicit `UNVERIFIED (PROPOSED, evidenceIds: [])` warnings; zero HV interlocks or bioreactor telemetry leaked.

### Scenario 2: Interactive Music-Geometric Stand ("Chromatic Circle")
```bash
npm run deliver -- \
  --stand "Chromatic Circle Music Stand" \
  --query "Interactive music-geometry stand where one musical model renders simultaneously as a chromatic circle, piano keyboard, and conditional musical staff with synchronized highlighting and audio playback"
```
- **Outcome & Inferred Context:** `MATCHED` | `EDUCATIONAL_DEMO` / `UNDERGRADUATE` / `1` screen
- **Matched Clusters:** `GEOMETRY_AND_SPATIAL_CANVAS`, `MULTI_VIEW_SEMANTIC_SYNC`, `CONTEXTUAL_DISCLOSURE_AND_CONTROLS`
- **Autonomously Discovered Patterns:**
  1. `pat-visual-analytical-discovery` (`PROPOSED`, `109`)
  2. `pat-syntactic-parameter-contour-linking` (`PROPOSED`, `92`)
  3. `pat-unified-semantic-selection` (`PROPOSED`, `79`)
  4. `pat-decoupled-view-transform` (`IMPLEMENTED`, `73`)
  5. `pat-dual-model-structural-view` (`PROPOSED`, `70`)
- **Primitives:** `prim-crosshair-canvas`, `prim-split-console-layout`, `prim-inline-schematic-selector`, `prim-stepper-scrubber`
- **Domain Separation & Contracts Included:** Flags music theory rules (diatonic spelling, staff layout) + Web Audio API outside Atlas canonical entities; embeds `SemanticSelectionEvent` (`HOVER | SELECT | MUTATE | PLAYBACK_STEP`) and `ExternalStandProcessController` (`stopAll()` / `dispose()`). Specialized inverse optical curve-fitting (`pat-parametric-geometry-identification`) and HV interlocks (`pat-dual-operator-safety-interlock`) are excluded.

---

## 7. Honest Limitations

1. **Keyword & Concept-Cluster Heuristic Only:** Retrieval never proves semantic sufficiency for a specific domain stand (`HEURISTIC RETRIEVAL NOTICE`).
2. **External Cross-Agent Efficacy Trial Pending:** Automated unit tests (`tests/knowledgeDelivery.test.ts`, `30/30` assertions) verify retrieval, zero-drift index, and CLI exports, while live A/B comparison across independent external AI Studio build sessions remains open future work.
3. **Static Snapshot Unless Regenerated:** Any future edits to `src/atlas/canonicalData.ts` must be followed by `npm run generate:index` (verified automatically in `npm test` via SHA-256 check).
