/**
 * Atlas Engineering Patterns — Consolidated Knowledge Integration Test Suite
 * Verifies newly consolidated VEL/Model-Exploration canonical entities, graph symmetry,
 * non-duplication under IngestionEngine, and honest RetrievalEngine epistemic guardrails.
 */

import {
  ALL_CANONICAL_ENTITIES,
  CANONICAL_PRIMITIVES,
  CANONICAL_PATTERNS
} from '../src/atlas/canonicalData';
import { KnowledgeGraph } from '../src/atlas/graphEngine';
import { RetrievalEngine } from '../src/atlas/retrievalEngine';
import { IngestionEngine } from '../src/atlas/ingestionEngine';

function runConsolidatedKnowledgeTests() {
  console.log('================================================================');
  console.log('ATLAS — CONSOLIDATED KNOWLEDGE INTEGRATION TEST SUITE');
  console.log('================================================================');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName} ${detail ? `— ${detail}` : ''}`);
      failed++;
    }
  }

  // 1. Canonical Presence, Count, Uniqueness & PROPOSED Epistemic Honesty
  console.log('\n--- 1. Canonical Presence & Epistemic Honesty ---');
  assert(
    ALL_CANONICAL_ENTITIES.length === 60 &&
    CANONICAL_PRIMITIVES.length === 9 &&
    CANONICAL_PATTERNS.length === 37,
    `Canonical entity counts verified (60 total: 9 primitives, 37 patterns; found ${ALL_CANONICAL_ENTITIES.length}/${CANONICAL_PRIMITIVES.length}/${CANONICAL_PATTERNS.length})`
  );

  const uniqueIds = new Set(ALL_CANONICAL_ENTITIES.map(e => e.id));
  assert(uniqueIds.size === ALL_CANONICAL_ENTITIES.length, 'All 60 canonical IDs are strictly unique');

  const newPrimitive = CANONICAL_PRIMITIVES.find(p => p.id === 'prim-inline-schematic-selector');
  const newPatterns = [
    'pat-syntactic-parameter-contour-linking',
    'pat-dual-model-structural-view',
    'pat-assumption-contour-explorer'
  ].map(id => CANONICAL_PATTERNS.find(p => p.id === id));

  assert(
    newPrimitive !== undefined &&
    newPrimitive.lifecycleStatus === 'PROPOSED' &&
    newPrimitive.evidenceIds.length === 0,
    'prim-inline-schematic-selector exists with PROPOSED status and empty evidenceIds'
  );

  for (const pat of newPatterns) {
    assert(
      pat !== undefined &&
      pat.lifecycleStatus === 'PROPOSED' &&
      pat.evidenceIds.length === 0,
      `${pat?.id ?? 'unknown'} exists with PROPOSED status and empty evidenceIds`
    );
  }

  // 2. KnowledgeGraph Validation & Reciprocal Symmetry
  console.log('\n--- 2. KnowledgeGraph Integrity & Symmetry ---');
  const graph = new KnowledgeGraph(ALL_CANONICAL_ENTITIES);
  const validation = graph.validateGraph();
  assert(
    validation.isValid &&
    validation.danglingEdges.length === 0 &&
    validation.invalidTypeEdges.length === 0,
    `KnowledgeGraph validates with 0 dangling edges and 0 invalid type edges (nodes=${validation.totalNodes}, edges=${validation.totalEdges})`
  );
  const newEntityIds = [
    'prim-inline-schematic-selector',
    'pat-syntactic-parameter-contour-linking',
    'pat-dual-model-structural-view',
    'pat-assumption-contour-explorer'
  ];
  const newEntityAsymmetries = validation.asymmetryWarnings.filter(w =>
    newEntityIds.some(id => w.includes(id))
  );
  assert(
    newEntityAsymmetries.length === 0,
    `Newly added canonical entities introduce 0 symmetry warnings (found ${newEntityAsymmetries.length})`,
    newEntityAsymmetries.join('; ')
  );

  // 3. IngestionEngine Non-Duplication & Scope Screening for Added Entities
  console.log('\n--- 3. IngestionEngine Scope & Non-Duplication Screening ---');
  const newIds = [
    'prim-inline-schematic-selector',
    'pat-syntactic-parameter-contour-linking',
    'pat-dual-model-structural-view',
    'pat-assumption-contour-explorer'
  ];

  for (const targetId of newIds) {
    const entity = ALL_CANONICAL_ENTITIES.find(e => e.id === targetId);
    if (!entity) {
      assert(false, `${targetId} exists for IngestionEngine screening`);
      continue;
    }
    const others = ALL_CANONICAL_ENTITIES.filter(e => e.id !== targetId);
    const ingestion = new IngestionEngine(others);
    const review = ingestion.reviewProposal({
      title: entity.title,
      targetType: entity.type === 'primitive' ? 'primitive' : 'pattern',
      domainCategory: entity.domainCategory,
      problemStatement: entity.type === 'pattern' ? entity.problemStatement : entity.shortDescription,
      solutionDescription: entity.type === 'pattern' ? entity.solutionSummary : entity.fullDescription,
      lifecycleStatus: 'PROPOSED',
      proposedRelations: [],
      author: 'Consolidation Suite'
    });
    assert(
      review.scopeVerdict === 'IN_SCOPE' && !review.duplicateAnalysis.isDuplicate,
      `${targetId} passes scope check and is non-duplicate (max similarity ${review.duplicateAnalysis.highestSimilarityPercent}%)`,
      `verdict=${review.scopeVerdict}, rec=${review.recommendation}, overlap=${review.duplicateAnalysis.conflictingEntityId}`
    );
  }

  // 4. RetrievalEngine Discovery & Anti-Overclaim Guardrails
  console.log('\n--- 4. RetrievalEngine Discovery & Epistemic Guardrails ---');
  const retrieval = new RetrievalEngine(graph);
  const solution = retrieval.composeSolution({
    standName: 'Dual Structural Hypergraph & Assumption Relaxation Stand',
    purpose: 'RESEARCH_BENCH',
    userLevel: 'RESEARCHER',
    requiredCapabilities: ['hypergraph', 'assumptions'],
    screensCount: 1,
    peripherals: ['Mouse'],
    hardConstraints: [],
    accessibilityNeeds: [],
    optionalPreferences: []
  });

  const matchedDualModel = solution.matchedPatterns.some(m => m.pattern.id === 'pat-dual-model-structural-view');
  const matchedAssumption = solution.matchedPatterns.some(m => m.pattern.id === 'pat-assumption-contour-explorer');
  assert(
    matchedDualModel && matchedAssumption,
    'RetrievalEngine retrieves pat-dual-model-structural-view and pat-assumption-contour-explorer'
  );
  assert(
    solution.validationStatus === 'UNVERIFIED' &&
    Boolean(solution.lossLog?.some(l => l.type === 'HEURISTIC_MATCH_ONLY')),
    'RetrievalEngine reports UNVERIFIED status and HEURISTIC_MATCH_ONLY for PROPOSED patterns'
  );

  console.log('================================================================');
  console.log(`TOTAL CONSOLIDATED KNOWLEDGE TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('================================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runConsolidatedKnowledgeTests();
