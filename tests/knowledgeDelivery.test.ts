/**
 * Atlas Engineering Patterns — Knowledge Delivery & Context Packaging Test Suite
 * Verifies:
 * 1. Zero canonical drift & byte-for-byte reproducible index generation
 * 2. Pure natural-language Scenario 1 (Geometric Stand) & Scenario 2 (Music-Geometric Stand) WITHOUT pattern hints
 * 3. Ambiguous, Empty, and Out-of-Scope query handling (no forced hallucinated recommendations)
 * 4. Full spec richness inside packages, constraint filtering, & multi-file CLI bundle/out export
 * 5. On-demand full entity specification lookup (`getFullSpecification`)
 */

import { existsSync, mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join, resolve } from 'path';
import { spawnSync } from 'child_process';
import { ALL_CANONICAL_ENTITIES } from '../src/atlas/canonicalData';
import {
  AtlasKnowledgeIndex,
  buildKnowledgeContextPackage,
  buildKnowledgeIndex,
  computeCanonicalDigest,
  formatContextPackageMarkdown,
  getFullSpecification
} from '../src/atlas/knowledgeDelivery';

function runKnowledgeDeliveryTests(): void {
  console.log('================================================================');
  console.log('ATLAS — KNOWLEDGE DELIVERY & CONTEXT PACKAGING TEST SUITE');
  console.log('================================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string): void {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName}${detail ? ` — ${detail}` : ''}`);
      failed++;
    }
  }

  // 1. Zero-Drift & Deterministic Reproducibility
  console.log('\n--- 1. Generated Index & Catalog Zero-Drift + Reproducibility ---');
  const rootDir = process.cwd();
  const indexPath = resolve(rootDir, 'public/atlas-knowledge-index.json');
  const catalogPath = resolve(rootDir, 'docs/CATALOG.md');

  assert(existsSync(indexPath), 'public/atlas-knowledge-index.json exists on disk');
  assert(existsSync(catalogPath), 'docs/CATALOG.md exists on disk');

  const diskJsonRaw = readFileSync(indexPath, 'utf8');
  const diskIndex = JSON.parse(diskJsonRaw) as AtlasKnowledgeIndex;
  const expectedDigest = computeCanonicalDigest();
  const deterministicFreshJson = `${JSON.stringify(buildKnowledgeIndex(), null, 2)}\n`;

  assert(
    diskJsonRaw === deterministicFreshJson,
    'buildKnowledgeIndex() reproduces public/atlas-knowledge-index.json byte-for-byte deterministically'
  );
  assert(
    diskIndex.canonicalDigestSha256 === expectedDigest,
    'Generated JSON index SHA-256 digest matches canonicalData.ts exactly'
  );
  assert(
    diskIndex.counts.total === ALL_CANONICAL_ENTITIES.length &&
      diskIndex.counts.primitive === 9 &&
      diskIndex.counts.pattern === 37 &&
      diskIndex.counts.configuration === 6 &&
      diskIndex.counts.implementation === 4 &&
      diskIndex.counts.evidence === 4,
    `Index counts match canonicalData.ts (60 total: 9/37/6/4/4; got ${diskIndex.counts.total})`
  );
  assert(
    ['VADP', 'DRA', 'FRSP', 'ECL', 'NHFG', 'APPM'].every(k => Boolean(diskIndex.acronyms[k]?.fullName)),
    'Index decodes core Atlas acronyms (VADP, DRA, FRSP, ECL, NHFG, APPM)'
  );
  assert(
    diskIndex.reusableSyncContracts.some(c => c.typescriptSnippet.includes('SemanticSelectionEvent')) &&
      diskIndex.reusableSyncContracts.some(c => c.typescriptSnippet.includes('ExternalStandProcessController')),
    'Index embeds reusable SemanticSelectionEvent and ExternalStandProcessController reference snippets'
  );

  const catalogMd = readFileSync(catalogPath, 'utf8');
  assert(
    catalogMd.includes(expectedDigest) &&
      catalogMd.includes('pat-dual-model-structural-view') &&
      catalogMd.includes('prim-inline-schematic-selector'),
    'docs/CATALOG.md contains current canonical SHA-256 digest and consolidated entity entries'
  );

  // 2. Scenario 1: Pure Natural-Language Geometric Stand (Zero pattern IDs / zero --caps hints)
  console.log('\n--- 2. Scenario 1 (Zero Pattern Hints): Geometric Stand ---');
  const s1 = buildKnowledgeContextPackage({
    standName: 'Geometric Construction Research Stand',
    taskDescription:
      'Create a geometric construction stand with multiple synchronized representations of one model, dependency inspection, and invariant checking'
  });
  const s1PatternIds = s1.recommendedPatterns.map(p => p.id);

  assert(
    s1.retrievalOutcome === 'MATCHED' &&
      s1.inferredStandContext.purpose === 'RESEARCH_BENCH' &&
      s1.inferredStandContext.userLevel === 'RESEARCHER' &&
      s1.recommendedPatterns.length > 0 &&
      s1.recommendedPatterns.length <= 5,
    `Scenario 1 autonomously inferred RESEARCH_BENCH/RESEARCHER and returned ${s1.recommendedPatterns.length} bounded patterns (${s1PatternIds.join(', ')})`
  );
  assert(
    s1PatternIds.includes('pat-dual-model-structural-view') &&
      s1PatternIds.includes('pat-assumption-contour-explorer') &&
      s1PatternIds.includes('pat-unified-semantic-selection'),
    'Scenario 1 autonomously discovers pat-dual-model-structural-view, pat-assumption-contour-explorer, and pat-unified-semantic-selection without ID hints'
  );
  assert(
    !s1PatternIds.includes('pat-dual-operator-safety-interlock') &&
      !s1PatternIds.includes('pat-calibrated-telemetry-console'),
    'Scenario 1 does NOT leak irrelevant HV interlock or bioreactor telemetry patterns'
  );
  assert(
    s1.domainGapsOutsideAtlasScope.some(g => g.includes('Symbolic theorem proving / CAS')),
    'Scenario 1 flags symbolic theorem proving / CAS boundary outside Atlas UI scope'
  );

  // 3. Scenario 2: Pure Natural-Language Music-Geometric Stand (Zero pattern IDs / zero --caps hints)
  console.log('\n--- 3. Scenario 2 (Zero Pattern Hints): Music-Geometric Stand ---');
  const s2 = buildKnowledgeContextPackage({
    standName: 'Chromatic Circle Music Stand',
    taskDescription:
      'Interactive music-geometry stand where one musical model renders simultaneously as a chromatic circle, piano keyboard, and conditional musical staff with synchronized highlighting and audio playback'
  });
  const s2PatternIds = s2.recommendedPatterns.map(p => p.id);
  const s2PrimIds = s2.recommendedPrimitives.map(p => p.id);

  assert(
    s2.retrievalOutcome === 'MATCHED' &&
      s2.inferredStandContext.purpose === 'EDUCATIONAL_DEMO' &&
      s2.inferredStandContext.userLevel === 'UNDERGRADUATE',
    `Scenario 2 autonomously inferred EDUCATIONAL_DEMO/UNDERGRADUATE (got ${s2.inferredStandContext.purpose}/${s2.inferredStandContext.userLevel})`
  );
  assert(
    s2PatternIds.includes('pat-unified-semantic-selection') &&
      s2PatternIds.includes('pat-syntactic-parameter-contour-linking'),
    `Scenario 2 autonomously discovers multi-projection sync & contextual disclosure patterns (${s2PatternIds.join(', ')})`
  );
  assert(
    s2PrimIds.includes('prim-inline-schematic-selector') &&
      s2PrimIds.includes('prim-crosshair-canvas') &&
      s2PrimIds.includes('prim-split-console-layout'),
    `Scenario 2 includes prim-inline-schematic-selector, prim-crosshair-canvas, prim-split-console-layout (${s2PrimIds.join(', ')})`
  );
  assert(
    !s2PatternIds.includes('pat-dual-operator-safety-interlock') &&
      !s2PatternIds.includes('pat-parametric-geometry-identification'),
    'Scenario 2 excludes hazardous interlocks and specialized inverse optical curve-fitting'
  );
  assert(
    s1PatternIds.join('|') !== s2PatternIds.join('|'),
    'Scenario 1 and Scenario 2 produce meaningfully differentiated pattern recommendations'
  );
  assert(
    s2.domainGapsOutsideAtlasScope.some(g => g.includes('Music theory rules')) &&
      s2.dataContractExamples.some(c => c.typescriptOrPortSpec.includes('SemanticSelectionEvent')) &&
      s2.dataContractExamples.some(c => c.typescriptOrPortSpec.includes('ExternalStandProcessController')),
    'Scenario 2 surfaces Music/Web Audio domain boundary plus SemanticSelectionEvent & ExternalStandProcessController contracts'
  );

  // 4. Empty, Out-of-Scope, and Ambiguous Query Handling
  console.log('\n--- 4. Empty, Out-of-Scope, & Ambiguous Query Guardrails ---');
  const emptyPkg = buildKnowledgeContextPackage({ taskDescription: '' });
  assert(
    emptyPkg.retrievalOutcome === 'EMPTY_OR_NO_MATCH' &&
      emptyPkg.recommendedPatterns.length === 0 &&
      emptyPkg.recommendedPrimitives.length === 0 &&
      emptyPkg.clarificationOrNextSteps.length > 0,
    'Empty query returns EMPTY_OR_NO_MATCH with 0 patterns and clarification guidance'
  );

  const outOfScopePkg = buildKnowledgeContextPackage({
    taskDescription: 'E-commerce pizza delivery mobile app with Stripe checkout and driver GPS tracking'
  });
  assert(
    outOfScopePkg.retrievalOutcome === 'OUT_OF_SCOPE' &&
      outOfScopePkg.recommendedPatterns.length === 0 &&
      outOfScopePkg.recommendedPrimitives.length === 0,
    'Out-of-scope e-commerce query returns OUT_OF_SCOPE with 0 forced stand patterns'
  );

  const ambiguousPkg = buildKnowledgeContextPackage({ taskDescription: 'dashboard interface' });
  assert(
    ambiguousPkg.retrievalOutcome === 'AMBIGUOUS_QUERY' &&
      ambiguousPkg.clarificationOrNextSteps.some(s => s.includes('ambiguous')),
    'Underspecified query returns AMBIGUOUS_QUERY with clarification prompts'
  );

  // 5. Full Spec Richness Inside Package, Constraints, Markdown & Multi-File Bundle CLI Export
  console.log('\n--- 5. Full Package Specs, Applicability, Markdown & CLI Export ---');
  assert(
    [...s1.recommendedPatterns, ...s2.recommendedPatterns].every(
      p =>
        p.problemStatement.length > 10 &&
        p.solutionSummary.length > 10 &&
        p.fullDescription.length > 15 &&
        p.whenNotToApply.length > 0 &&
        p.statusWarning.length > 0
    ),
    'Every delivered pattern includes full problemStatement, solutionSummary, fullDescription, whenNotToApply, and statusWarning'
  );
  assert(
    s1.epistemicAndStatusWarnings.some(w => w.includes('HEURISTIC RETRIEVAL NOTICE')),
    'Context package explicitly discloses HEURISTIC RETRIEVAL NOTICE'
  );

  const schoolPkg = buildKnowledgeContextPackage({
    standName: 'Classroom Triangle Lab',
    taskDescription: 'Interactive polygon triangle geometry lesson with dual views and verification',
    purpose: 'EDUCATIONAL_DEMO',
    userLevel: 'SECONDARY_SCHOOL',
    screensCount: 1
  });
  assert(
    schoolPkg.recommendedPatterns.every(
      p => p.whenToApply.some(line => line.includes('SECONDARY_SCHOOL') || line.includes('ALL_LEVELS'))
    ) && !schoolPkg.recommendedPatterns.some(p => p.id === 'pat-dual-operator-safety-interlock'),
    'SECONDARY_SCHOOL level strictly filters out researcher-only / hazardous-operator patterns'
  );

  const s2Md = formatContextPackageMarkdown(s2);
  assert(
    s2Md.includes('## Recommended Patterns') &&
      s2Md.includes('- **Problem:**') &&
      s2Md.includes('- **Solution:**') &&
      s2Md.includes('## Recommended Primitives') &&
      s2Md.includes('## Practical Instructions') &&
      s2Md.includes('## Domain Boundaries & Gaps Outside Atlas Scope') &&
      s2Md.includes('## Data Contract Examples') &&
      s2Md.includes('## Full Specification Lookup') &&
      s2Md.includes('## Epistemic & Status Warnings') &&
      !/(: undefined\b|undefined\s*\||\(undefined\))/i.test(s2Md),
    'Markdown formatter renders complete sections without unformatted JS undefined leakage'
  );

  const tempDir = mkdtempSync(join(tmpdir(), 'atlas-delivery-test-'));
  try {
    const cliRun = spawnSync(
      'npx',
      [
        'tsx',
        'scripts/deliver-context.ts',
        '--stand',
        'CLI Bundle Test',
        '--query',
        'Create a geometric construction stand with multiple synchronized representations of one model, dependency inspection, and invariant checking',
        '--bundle-dir',
        tempDir
      ],
      { cwd: rootDir, encoding: 'utf8' }
    );
    const bundleMdExists = existsSync(join(tempDir, 'atlas_context_package.md'));
    const bundleJsonExists = existsSync(join(tempDir, 'atlas_context_package.json'));
    const firstSpecExists = existsSync(join(tempDir, 'specs', 'pat-dual-model-structural-view.md'));
    assert(
      cliRun.status === 0 && bundleMdExists && bundleJsonExists && firstSpecExists,
      'CLI --bundle-dir generates atlas_context_package.md, atlas_context_package.json, and specs/<id>.md files'
    );

    const singleOut = join(tempDir, 'single-spec.md');
    const idCliRun = spawnSync(
      'npx',
      ['tsx', 'scripts/deliver-context.ts', '--id', 'pat-epistemic-status-labeling', '--out', singleOut],
      { cwd: rootDir, encoding: 'utf8' }
    );
    assert(
      idCliRun.status === 0 &&
        existsSync(singleOut) &&
        readFileSync(singleOut, 'utf8').includes('evid-cqns-001-interface-analysis'),
      'CLI --id with --out saves full entity specification including supporting evidence'
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }

  // 6. On-Demand Full Specification Lookup
  console.log('\n--- 6. On-Demand Full Entity Specification (`getFullSpecification`) ---');
  const verifiedSpec = getFullSpecification('pat-epistemic-status-labeling');
  assert(
    verifiedSpec.found &&
      verifiedSpec.supportingEvidence.length === 1 &&
      verifiedSpec.supportingEvidence[0].id === 'evid-cqns-001-interface-analysis' &&
      verifiedSpec.nhfgGuidance.length >= 1 &&
      verifiedSpec.resolvedNeighbors.length >= 10,
    'Verified pattern lookup resolves supporting Evidence, NHFG guidance, and graph neighbors'
  );

  const proposedSpec = getFullSpecification('pat-dual-model-structural-view');
  assert(
    proposedSpec.found &&
      proposedSpec.entity?.lifecycleStatus === 'PROPOSED' &&
      proposedSpec.supportingEvidence.length === 0 &&
      Boolean(proposedSpec.entity?.contract) &&
      proposedSpec.epistemicNotice.includes('Unverified specification'),
    'Proposed pattern lookup preserves full contract and honest Unverified epistemic notice'
  );

  const missingSpec = getFullSpecification('pat-does-not-exist-999');
  assert(
    !missingSpec.found && missingSpec.epistemicNotice.includes('not found'),
    'Missing entity lookup returns found=false cleanly with guidance'
  );

  console.log('\n----------------------------------------------------------------');
  console.log(`KNOWLEDGE DELIVERY TEST SUMMARY: ${passed} passed, ${failed} failed`);
  console.log('----------------------------------------------------------------');

  if (failed > 0) {
    process.exit(1);
  }
}

runKnowledgeDeliveryTests();
