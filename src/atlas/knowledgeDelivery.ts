/**
 * Atlas Engineering Patterns — Agent Knowledge Delivery & Context Packaging Engine
 *
 * Generates a single-source-of-truth index directly from `canonicalData.ts` and
 * builds concise, bounded, epistemically honest context packages for external AI agents
 * without requiring full-repository ingestion or a dedicated server.
 */

import { createHash } from 'crypto';
import {
  ALL_CANONICAL_ENTITIES,
  CANONICAL_PATTERNS,
  CANONICAL_PRIMITIVES,
  CANONICAL_CONFIGURATIONS,
  CANONICAL_IMPLEMENTATIONS,
  CANONICAL_EVIDENCE
} from './canonicalData';
import {
  AtlasEntity,
  Contract,
  EntityType,
  EvidenceEntity,
  LifecycleStatus,
  NhfgPatternGuidance,
  PatternEntity,
  PrimitiveEntity,
  StandPurpose,
  UserLevel
} from './types';
import { KnowledgeGraph } from './graphEngine';
import { NhfgEngine } from './nhfgEngine';

export interface KnowledgeIndexEntry {
  id: string;
  title: string;
  type: EntityType;
  domainCategory: AtlasEntity['domainCategory'];
  lifecycleStatus: LifecycleStatus;
  verifiedBacking: boolean;
  purpose: string;
  problemSolved: string;
  solutionSummary: string;
  whenToApply: {
    purposes?: StandPurpose[];
    targetLevels?: UserLevel[];
    minScreens?: number;
    requiredPeripherals?: string[];
    uiSlot?: PrimitiveEntity['uiSlot'];
    renderingTech?: PrimitiveEntity['renderingTech'];
    safetyLevel?: string;
  };
  whenNotToApply: string[];
  advantages: string[];
  disadvantages: string[];
  relatedEntities: {
    relation: string;
    targetId: string;
    direction: 'outgoing' | 'incoming';
    rationale?: string;
  }[];
  primitiveIds?: string[];
  evidenceIds: string[];
  hasTypedContract: boolean;
  contract?: Contract;
  tags: string[];
  specLinks: string[];
}

export interface AtlasKnowledgeIndex {
  schemaVersion: 'atlas-knowledge-index/0.1';
  sourceOfTruth: 'src/atlas/canonicalData.ts';
  canonicalDigestSha256: string;
  counts: {
    total: number;
    primitive: number;
    pattern: number;
    configuration: number;
    implementation: number;
    evidence: number;
  };
  acronyms: Record<string, { fullName: string; role: string; specLink: string }>;
  reusableSyncContracts: {
    id: string;
    title: string;
    epistemicStatus: 'REFERENCE_SNIPPET';
    whenToUse: string;
    typescriptSnippet: string;
  }[];
  entities: KnowledgeIndexEntry[];
}

export interface KnowledgeDeliveryQuery {
  taskDescription: string;
  standName?: string;
  purpose?: StandPurpose;
  userLevel?: UserLevel;
  screensCount?: number;
  peripherals?: string[];
  requiredCapabilities?: string[];
  maxPatterns?: number;
  maxPrimitives?: number;
}

export interface DeliveredPatternItem {
  id: string;
  title: string;
  lifecycleStatus: LifecycleStatus;
  verifiedBacking: boolean;
  evidenceIds: string[];
  relevanceScore: number;
  whyItFits: string[];
  problemStatement: string;
  solutionSummary: string;
  fullDescription: string;
  whenToApply: string[];
  whenNotToApply: string[];
  advantages: string[];
  disadvantages: string[];
  relatedEntities: { relation: string; id: string; title: string }[];
  practicalGuidance: string[];
  contract?: Contract;
  specLinks: string[];
  statusWarning: string;
}

export interface DeliveredPrimitiveItem {
  id: string;
  title: string;
  uiSlot: PrimitiveEntity['uiSlot'];
  renderingTech?: PrimitiveEntity['renderingTech'];
  lifecycleStatus: LifecycleStatus;
  verifiedBacking: boolean;
  evidenceIds: string[];
  supportsTouch: boolean;
  supportsKeyboard: boolean;
  shortDescription: string;
  fullDescription: string;
  whyItFits: string;
  whenNotToApply: string[];
  statusWarning: string;
}

export type RetrievalOutcome = 'MATCHED' | 'AMBIGUOUS_QUERY' | 'EMPTY_OR_NO_MATCH' | 'OUT_OF_SCOPE';

export interface KnowledgeContextPackage {
  schemaVersion: 'atlas-knowledge-package/0.1';
  retrievalOutcome: RetrievalOutcome;
  clarificationOrNextSteps: string[];
  query: KnowledgeDeliveryQuery;
  taskSummary: string;
  inferredStandContext: {
    purpose: StandPurpose;
    userLevel: UserLevel;
    screensCount: number;
    matchedConceptClusters: string[];
  };
  recommendedPatterns: DeliveredPatternItem[];
  recommendedPrimitives: DeliveredPrimitiveItem[];
  excludedOrConflictingNotes: { id: string; title: string; reason: string }[];
  domainGapsOutsideAtlasScope: string[];
  practicalInstructions: {
    recommendedLayoutZones: { zone: string; components: string[] }[];
    stepByStepImplementation: string[];
    externalProcessGuidance: string[];
  };
  dataContractExamples: {
    title: string;
    sourcePatternId: string;
    typescriptOrPortSpec: string;
  }[];
  fullSpecLinks: { label: string; path: string; onDemandCommand: string }[];
  epistemicAndStatusWarnings: string[];
}

export interface FullEntitySpecification {
  found: boolean;
  entity?: AtlasEntity;
  indexSummary?: KnowledgeIndexEntry;
  supportingEvidence: EvidenceEntity[];
  nhfgGuidance: NhfgPatternGuidance[];
  resolvedNeighbors: {
    relation: string;
    direction: 'outgoing' | 'incoming';
    targetId: string;
    targetTitle: string;
    targetType: EntityType;
    targetStatus: LifecycleStatus;
    rationale?: string;
  }[];
  specLinks: string[];
  epistemicNotice: string;
}

const ENTITY_SPEC_DOC_MAP: Record<string, string[]> = {
  'pat-deterministic-reasoning-anchor': ['docs/PATTERN_DRA.md'],
  'pat-visual-analytical-discovery': ['docs/PATTERN_VADP.md', 'docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md'],
  'pat-parametric-geometry-identification': ['docs/GEOMETRY_PATTERN_EXTRACTION.md'],
  'pat-scale-invariant-geometric-analytics': ['docs/GEOMETRY_PATTERN_EXTRACTION.md'],
  'pat-dual-model-structural-view': ['docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md', 'docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md'],
  'pat-assumption-contour-explorer': ['docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md', 'docs/PATTERN_DRA.md'],
  'pat-unified-semantic-selection': ['docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md', 'docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md'],
  'pat-causal-impact-highlighting': ['docs/research/COGNITIVE_REPRESENTATION_AND_MODEL_EXPLORATION.md'],
  'pat-syntactic-parameter-contour-linking': ['docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md', 'docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md'],
  'prim-inline-schematic-selector': ['docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md'],
  'prim-split-console-layout': ['docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md', 'docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md'],
  'prim-stepper-scrubber': ['docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md'],
  'prim-state-annunciator-matrix': ['docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md', 'docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md'],
  'pat-consistent-editor-anatomy': ['docs/STAND_INTERFACE_DESIGN_PRINCIPLES.md', 'docs/research/VISUAL_ENGINEERING_LANGUAGE_RESEARCH.md'],
  'pat-epistemic-status-labeling': ['docs/NHFG_RETRIEVAL_INTEGRATION.md', 'docs/PATTERN_DRA.md']
};

interface ConceptCluster {
  clusterId: string;
  triggers: string[];
  boostTags: string[];
  boostPatternIds: string[];
  boostPrimitiveIds: string[];
  note?: string;
}

const OUT_OF_SCOPE_TRIGGERS = [
  'e-commerce', 'ecommerce', 'pizza', 'stripe', 'shopping cart', 'billing', 'crm',
  'blockchain', 'crypto', 'nft', 'food delivery', 'taxi', 'dating app', 'social media',
  'интернет-магазин', 'доставка еды', 'блокчейн', 'криптовалют', 'биллинг'
];

const CONCEPT_CLUSTERS: ConceptCluster[] = [
  {
    clusterId: 'GEOMETRY_AND_SPATIAL_CANVAS',
    triggers: ['geometry', 'geometric', 'circle', 'triangle', 'polygon', '2d', '3d', 'canvas', 'svg', 'spatial', 'crosshair', 'геометр', 'круг', 'холст', 'построени'],
    boostTags: ['geometry', '2d', '3d', 'spatial', 'crosshairs'],
    boostPatternIds: ['pat-decoupled-view-transform', 'pat-unified-semantic-selection', 'pat-visual-analytical-discovery'],
    boostPrimitiveIds: ['prim-crosshair-canvas', 'prim-inline-schematic-selector', 'prim-split-console-layout']
  },
  {
    clusterId: 'INVERSE_GEOMETRY_AND_SCALE_ANALYTICS',
    triggers: ['inverse model', 'curve fitting', 'observed drawing', 'scale-invariant', 'dimensionless', 'normalization', 'identification', 'alignment', 'residual', 'масштаб', 'аппроксимац', 'идентификац'],
    boostTags: ['parametric', 'scale-separable', 'normalization', 'curve-fitting', 'inverse-problem'],
    boostPatternIds: ['pat-parametric-geometry-identification', 'pat-scale-invariant-geometric-analytics'],
    boostPrimitiveIds: ['prim-crosshair-canvas']
  },
  {
    clusterId: 'DUAL_MODEL_AND_RELATIONS',
    triggers: ['dual model', 'dual-model', 'dual view', 'dual views', 'hypergraph', 'relation', 'relations', 'f/r', 'structural', 'bipartite', 'dependency', 'dependencies', 'анализом связей', 'структурн', 'отношени', 'двойн', 'гиперграф'],
    boostTags: ['dual-model', 'hypergraph', 'frsp', 'ego-graph', 'structural-diff'],
    boostPatternIds: ['pat-dual-model-structural-view', 'pat-dual-state-representation', 'pat-reference-experiment-dual-workspace'],
    boostPrimitiveIds: ['prim-split-console-layout', 'prim-crosshair-canvas']
  },
  {
    clusterId: 'MULTI_VIEW_SEMANTIC_SYNC',
    triggers: ['sync', 'synchroniz', 'highlight', 'selection', 'projection', 'projections', 'semantic core', 'one model', 'piano', 'keyboard', 'staff', 'notation', 'voice', 'chord', 'music', 'harmonic', 'table', 'inspector', 'синхрон', 'подсвет', 'выделен', 'стан', 'клавиатур', 'музык', 'аккорд', 'проекц', 'представлени'],
    boostTags: ['sync', 'selection', 'semantic-id', 'impact', 'causal', 'master-detail'],
    boostPatternIds: ['pat-unified-semantic-selection', 'pat-cross-editor-selection-sync', 'pat-causal-impact-highlighting', 'pat-consistent-editor-anatomy'],
    boostPrimitiveIds: ['prim-crosshair-canvas', 'prim-inline-schematic-selector', 'prim-split-console-layout']
  },
  {
    clusterId: 'CONTEXTUAL_DISCLOSURE_AND_CONTROLS',
    triggers: ['contextual', 'conditional', 'collapse', 'progressive', 'mode', 'transpose', 'stepper', 'scrubber', 'parameter', 'slider', 'контекст', 'скрыва', 'свёрнут', 'условн', 'режим', 'переключ', 'шаг', 'параметр'],
    boostTags: ['stepper', 'controls', 'selector', 'schematic', 'discovery', 'contour', 'guidance'],
    boostPatternIds: ['pat-syntactic-parameter-contour-linking', 'pat-on-demand-object-discovery', 'pat-data-properties-tool-separation'],
    boostPrimitiveIds: ['prim-inline-schematic-selector', 'prim-stepper-scrubber', 'prim-split-console-layout']
  },
  {
    clusterId: 'VERIFICATION_PROOFS_AND_ASSUMPTIONS',
    triggers: ['verify', 'verification', 'proof', 'invariant', 'assumption', 'constraint', 'relax', 'epistemic', 'audit', 'solver', 'math core', 'провер', 'инвариант', 'допущен', 'релаксац', 'доказат', 'аудит'],
    boostTags: ['verification', 'epistemic-status', 'invariants', 'assumptions', 'constraints', 'dra', 'validation'],
    boostPatternIds: ['pat-assumption-contour-explorer', 'pat-deterministic-reasoning-anchor', 'pat-epistemic-status-labeling', 'pat-preview-validate-commit', 'pat-visual-analytical-discovery'],
    boostPrimitiveIds: ['prim-state-annunciator-matrix']
  },
  {
    clusterId: 'SIGNAL_WAVEFORM_AND_TELEMETRY',
    triggers: ['telemetry', 'sensor', 'waveform', 'oscilloscope', 'fft', 'spectrum', 'waterfall', 'daq', 'time-series', 'high-rate', 'датчик', 'осциллогр', 'спектр', 'телеметр'],
    boostTags: ['telemetry', 'waveform', 'oscilloscope', 'fft', 'waterfall', 'sensors'],
    boostPatternIds: ['pat-calibrated-telemetry-console', 'pat-high-rate-signal-inspection', 'pat-graceful-hardware-drift-alerting'],
    boostPrimitiveIds: ['prim-time-series-strip', 'prim-calibrated-gauge-dial', 'prim-multichannel-waterfall']
  },
  {
    clusterId: 'HAZARDOUS_SAFETY_INTERLOCK',
    triggers: ['high-voltage', 'hazard', 'laser', 'radiation', 'e-stop', 'interlock', 'deadman', 'discharge', 'опасн', 'высоковольт', 'блокировк'],
    boostTags: ['safety', 'hazard', 'interlock', 'e-stop', 'two-person'],
    boostPatternIds: ['pat-dual-operator-safety-interlock'],
    boostPrimitiveIds: ['prim-emergency-estop-banner', 'prim-state-annunciator-matrix']
  }
];

function isVerifiedLifecycle(status: LifecycleStatus, evidenceIds: string[]): boolean {
  return ['INDEPENDENTLY_VERIFIED', 'MEASURED', 'TESTED'].includes(status) || evidenceIds.length > 0;
}

function resolveSpecLinks(entity: AtlasEntity): string[] {
  const links = new Set<string>(['src/atlas/canonicalData.ts', 'docs/CATALOG.md']);
  const specific = ENTITY_SPEC_DOC_MAP[entity.id];
  if (specific) {
    for (const s of specific) links.add(s);
  }
  if (entity.type === 'pattern') {
    links.add('docs/ONTOLOGY.md');
  }
  return Array.from(links);
}

function buildWhenNotToApply(entity: AtlasEntity, graph: KnowledgeGraph): string[] {
  const notes: string[] = [];

  if (entity.type === 'pattern') {
    if (entity.applicability.hardConstraints && entity.applicability.hardConstraints.length > 0) {
      for (const c of entity.applicability.hardConstraints) {
        notes.push(`Hard constraint: ${c}`);
      }
    }
    if (entity.applicability.minScreens > 1) {
      notes.push(`Do not use on single-screen stands (requires >= ${entity.applicability.minScreens} displays).`);
    }
    if (entity.applicability.requiredPeripherals && entity.applicability.requiredPeripherals.length > 0) {
      notes.push(`Requires peripherals: ${entity.applicability.requiredPeripherals.join(', ')}.`);
    }
    if (!entity.applicability.targetLevels.includes('SECONDARY_SCHOOL')) {
      notes.push(`Not designed for SECONDARY_SCHOOL without scaffolding (targets: ${entity.applicability.targetLevels.join(', ')}).`);
    }
    for (const dis of entity.tradeOffs.disadvantages) {
      notes.push(`Trade-off: ${dis}`);
    }
    const conflicts = graph.getNeighbors(entity.id).filter(n => n.edge.relation === 'CONFLICTS_WITH');
    for (const conf of conflicts) {
      notes.push(`Conflicts with ${conf.node.id} (${conf.node.title})${conf.edge.rationale ? `: ${conf.edge.rationale}` : ''}.`);
    }
  } else if (entity.type === 'primitive') {
    notes.push(`Minimum footprint: ${entity.minFootprintPixels.width}x${entity.minFootprintPixels.height}px.`);
    if (!entity.supportsTouch) notes.push('Does not support touch interaction natively.');
    if (!entity.supportsKeyboard) notes.push('Does not support full keyboard control natively.');
  } else if (entity.type === 'configuration') {
    notes.push(`Stand-specific configuration for '${entity.targetStand.standName}' — extract reusable pat-*/prim-* rather than copying verbatim across unrelated stands.`);
  } else if (entity.type === 'implementation') {
    notes.push(`Stack-bound (${entity.techStack.join(', ')}) — one working implementation never proves universal applicability.`);
  }

  if (entity.lifecycleStatus === 'PROPOSED' || entity.lifecycleStatus === 'SPECIFIED') {
    notes.push(`Status is ${entity.lifecycleStatus} with ${entity.evidenceIds.length} evidence records: treat as design hypothesis requiring empirical validation.`);
  }

  return notes;
}

export function computeCanonicalDigest(): string {
  const payload = JSON.stringify(ALL_CANONICAL_ENTITIES);
  return createHash('sha256').update(payload).digest('hex');
}

export function buildKnowledgeIndex(): AtlasKnowledgeIndex {
  const graph = new KnowledgeGraph(ALL_CANONICAL_ENTITIES);

  const entities: KnowledgeIndexEntry[] = ALL_CANONICAL_ENTITIES.map(entity => {
    const neighbors = graph.getNeighbors(entity.id).map(n => ({
      relation: n.edge.relation,
      targetId: n.node.id,
      direction: n.direction,
      rationale: n.edge.rationale
    }));

    const base: KnowledgeIndexEntry = {
      id: entity.id,
      title: entity.title,
      type: entity.type,
      domainCategory: entity.domainCategory,
      lifecycleStatus: entity.lifecycleStatus,
      verifiedBacking: isVerifiedLifecycle(entity.lifecycleStatus, entity.evidenceIds),
      purpose: entity.shortDescription,
      problemSolved: entity.type === 'pattern' ? entity.problemStatement : entity.shortDescription,
      solutionSummary: entity.type === 'pattern' ? entity.solutionSummary : entity.fullDescription,
      whenToApply: {},
      whenNotToApply: buildWhenNotToApply(entity, graph),
      advantages: entity.type === 'pattern' ? entity.tradeOffs.advantages : [],
      disadvantages: entity.type === 'pattern' ? entity.tradeOffs.disadvantages : [],
      relatedEntities: neighbors,
      evidenceIds: entity.evidenceIds,
      hasTypedContract: Boolean(entity.contract),
      contract: entity.contract,
      tags: entity.tags,
      specLinks: resolveSpecLinks(entity)
    };

    if (entity.type === 'pattern') {
      base.whenToApply = {
        purposes: entity.applicability.purposes,
        targetLevels: entity.applicability.targetLevels,
        minScreens: entity.applicability.minScreens,
        requiredPeripherals: entity.applicability.requiredPeripherals
      };
      base.primitiveIds = entity.primitiveIds;
    } else if (entity.type === 'primitive') {
      base.whenToApply = {
        uiSlot: entity.uiSlot,
        renderingTech: entity.renderingTech
      };
    } else if (entity.type === 'configuration') {
      base.whenToApply = {
        purposes: [entity.targetStand.purpose],
        targetLevels: [entity.targetStand.targetLevel],
        safetyLevel: entity.safetyLevel
      };
    }

    return base;
  });

  return {
    schemaVersion: 'atlas-knowledge-index/0.1',
    sourceOfTruth: 'src/atlas/canonicalData.ts',
    canonicalDigestSha256: computeCanonicalDigest(),
    counts: {
      total: ALL_CANONICAL_ENTITIES.length,
      primitive: CANONICAL_PRIMITIVES.length,
      pattern: CANONICAL_PATTERNS.length,
      configuration: CANONICAL_CONFIGURATIONS.length,
      implementation: CANONICAL_IMPLEMENTATIONS.length,
      evidence: CANONICAL_EVIDENCE.length
    },
    acronyms: {
      VADP: {
        fullName: 'Visual Analytical Discovery Pattern',
        role: '7-stage visual investigation cycle (V-01..V-12 regularities -> explicit hypothesis -> external verification) without confusing plots with proof.',
        specLink: 'docs/PATTERN_VADP.md'
      },
      DRA: {
        fullName: 'Deterministic Reasoning Anchor',
        role: '7-stage agent reasoning pattern separating external deterministic tool facts from agent interpretation and hypothesis.',
        specLink: 'docs/PATTERN_DRA.md'
      },
      FRSP: {
        fullName: 'Formula–Relation Separation Pattern',
        role: 'Pre-canonical methodology separating standalone local computations (F) from multi-entity systemic couplings (R) in an acyclic F/R dependency graph.',
        specLink: 'docs/research/engineering-cognition/FORMULA_RELATION_SEPARATION_PATTERN.md'
      },
      ECL: {
        fullName: 'Engineering Cognition Layer',
        role: 'Pre-retrieval problem framing (4Q, 4-axis DomainContext, ContextEnvelope, non-silent UNKNOWN tracking) feeding RetrievalEngine safely.',
        specLink: 'docs/research/engineering-cognition/README.md'
      },
      NHFG: {
        fullName: 'Normative & Human Factors Guidance',
        role: 'Traceable ISO 9241-110 ergonomic guidance attached to matched patterns with explicit CONFORMANCE_NOT_ESTABLISHED disclaimers.',
        specLink: 'docs/NHFG_RETRIEVAL_INTEGRATION.md'
      },
      APPM: {
        fullName: 'Atlas Pattern Passport Mini',
        role: 'Portable contract format separating Pattern Passport + Implementation + Evidence.',
        specLink: 'docs/ATLAS_PATTERN_PASSPORT_MINI.md'
      }
    },
    reusableSyncContracts: [
      {
        id: 'contract-semantic-selection-bus',
        title: 'Multi-View SemanticSelectionKey Synchronization Contract (Reference Snippet)',
        epistemicStatus: 'REFERENCE_SNIPPET',
        whenToUse: 'Use with pat-unified-semantic-selection and pat-dual-model-structural-view to synchronize geometric canvas, structural F/R hypergraph, tables, or domain-specific views (e.g. piano + staff) from one semantic core without circular event loops.',
        typescriptSnippet: `export interface SemanticSelectionEvent<TSemanticId extends string = string> {
  semanticId: TSemanticId | null;
  channel: 'HOVER' | 'SELECT' | 'MUTATE' | 'PLAYBACK_STEP';
  sourceViewId: string;
  revision: number; // Monotonic guard against circular re-emission
}

// Single authoritative core computes derived domain state; views subscribe read-only:
// effectiveFocusId = activePlaybackId ?? selectedSemanticId ?? hoveredSemanticId;`
      },
      {
        id: 'contract-external-process-lifecycle',
        title: 'External Process / Audio / DAQ Lifecycle Isolation Guideline (Reference Snippet)',
        epistemicStatus: 'REFERENCE_SNIPPET',
        whenToUse: 'Use whenever the stand drives external stateful engines outside React rendering (Web Audio AudioContext, timers/arpeggiators, WebSocket DAQ streams, CAS/solver workers). Keep engine ownership outside components and guarantee deterministic stopAll() / dispose().',
        typescriptSnippet: `export interface ExternalStandProcessController {
  readonly status: 'IDLE' | 'RUNNING' | 'STOPPED' | 'ERROR';
  startOrTrigger(params: unknown): void;
  stopAll(): void;   // Must cancel timers, mute active voices/streams immediately
  dispose(): void;   // Cleanup on unmount / stand reset
}`
      }
    ],
    entities
  };
}

function tokenizeQuery(text: string): string[] {
  const STOPWORDS = new Set([
    'with', 'from', 'that', 'this', 'into', 'for', 'and', 'the', 'one', 'are', 'will', 'can',
    'для', 'или', 'при', 'без', 'под', 'над', 'как', 'что', 'где', 'все', 'одной', 'несколькими'
  ]);
  return text
    .toLowerCase()
    .replace(/[^a-z0-9а-яё\-+/#]+/gi, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 3 && !STOPWORDS.has(t));
}

function inferStandContext(query: KnowledgeDeliveryQuery): {
  purpose: StandPurpose;
  userLevel: UserLevel;
  screensCount: number;
  clusters: ConceptCluster[];
} {
  const text = `${query.taskDescription} ${(query.requiredCapabilities || []).join(' ')}`.toLowerCase();

  let purpose: StandPurpose = query.purpose || 'RESEARCH_BENCH';
  if (!query.purpose) {
    if (text.includes('hazard') || text.includes('high-voltage') || text.includes('radiation') || text.includes('laser') || text.includes('опасн') || text.includes('высоковольт')) {
      purpose = 'HAZARDOUS_FACILITY';
    } else if (text.includes('school') || text.includes('classroom') || text.includes('demo') || text.includes('учебн') || text.includes('демонстр') || text.includes('музык') || text.includes('music')) {
      purpose = text.includes('lab') || text.includes('practicum') || text.includes('лаборатор') ? 'STUDENT_LAB_EXPERIMENT' : 'EDUCATIONAL_DEMO';
    } else if (text.includes('student') || text.includes('practicum') || text.includes('студент')) {
      purpose = 'STUDENT_LAB_EXPERIMENT';
    } else if (text.includes('industrial') || text.includes('промышлен')) {
      purpose = 'INDUSTRIAL_TESTBED';
    }
  }

  let userLevel: UserLevel = query.userLevel || 'RESEARCHER';
  if (!query.userLevel) {
    if (text.includes('secondary') || text.includes('school') || text.includes('школьн')) {
      userLevel = 'SECONDARY_SCHOOL';
    } else if (text.includes('undergraduate') || text.includes('student') || text.includes('студент') || text.includes('учебн') || text.includes('music') || text.includes('музык')) {
      userLevel = 'UNDERGRADUATE';
    } else if (text.includes('certified') || text.includes('operator') || text.includes('оператор')) {
      userLevel = 'CERTIFIED_OPERATOR';
    }
  }

  const screensCount = query.screensCount ?? (text.includes('dual monitor') || text.includes('two screens') || text.includes('2 screens') ? 2 : 1);

  const clusters = CONCEPT_CLUSTERS.filter(c => c.triggers.some(tr => text.includes(tr)));

  return { purpose, userLevel, screensCount, clusters };
}

export function buildKnowledgeContextPackage(query: KnowledgeDeliveryQuery): KnowledgeContextPackage {
  const index = buildKnowledgeIndex();
  const graph = new KnowledgeGraph(ALL_CANONICAL_ENTITIES);
  const { purpose, userLevel, screensCount, clusters } = inferStandContext(query);

  const tokens = tokenizeQuery(`${query.taskDescription} ${(query.requiredCapabilities || []).join(' ')}`);
  const textLower = `${query.taskDescription} ${(query.requiredCapabilities || []).join(' ')}`.toLowerCase();
  const peripheralsLower = (query.peripherals || []).map(p => p.toLowerCase());

  const boostPatternIds = new Set<string>();
  const boostPrimitiveCount = new Map<string, number>();
  const boostTags = new Set<string>();

  for (const cl of clusters) {
    cl.boostPatternIds.forEach(id => boostPatternIds.add(id));
    cl.boostPrimitiveIds.forEach(id => boostPrimitiveCount.set(id, (boostPrimitiveCount.get(id) ?? 0) + 1));
    cl.boostTags.forEach(t => boostTags.add(t));
  }

  const scoredPatterns: {
    pattern: PatternEntity;
    entry: KnowledgeIndexEntry;
    score: number;
    reasons: string[];
    excludedReason?: string;
  }[] = [];

  for (const pattern of CANONICAL_PATTERNS) {
    const entry = index.entities.find(e => e.id === pattern.id)!;
    let score = 0;
    const reasons: string[] = [];
    let excludedReason: string | undefined;

    // 1. Hard physical / pedagogical constraints
    if (pattern.applicability.minScreens > screensCount) {
      excludedReason = `Requires >= ${pattern.applicability.minScreens} monitors (requested/inferred ${screensCount}).`;
    }
    if (userLevel === 'SECONDARY_SCHOOL' && !pattern.applicability.targetLevels.includes('SECONDARY_SCHOOL')) {
      excludedReason = `Not permitted for SECONDARY_SCHOOL user level (requires ${pattern.applicability.targetLevels.join(', ')}).`;
    }
    if (pattern.id === 'pat-dual-operator-safety-interlock' && purpose !== 'HAZARDOUS_FACILITY' && purpose !== 'INDUSTRIAL_TESTBED' && !clusters.some(c => c.clusterId === 'HAZARDOUS_SAFETY_INTERLOCK')) {
      excludedReason = `Hazardous facility dual-operator interlock is irrelevant/conflicting for '${purpose}'.`;
    }
    if (pattern.applicability.requiredPeripherals && pattern.applicability.requiredPeripherals.length > 0 && peripheralsLower.length > 0) {
      const missing = pattern.applicability.requiredPeripherals.filter(rp => !peripheralsLower.some(p => p.includes(rp.toLowerCase()) || rp.toLowerCase().includes(p)));
      if (missing.length > 0 && (pattern.id === 'pat-dual-operator-safety-interlock' || pattern.id === 'pat-multi-screen-overview-detailed-drilldown')) {
        excludedReason = `Missing required peripherals: ${missing.join(', ')}.`;
      }
    }

    // 2. Purpose & UserLevel fit
    if (pattern.applicability.purposes.includes(purpose)) {
      score += 18;
      reasons.push(`Matches purpose '${purpose}'`);
    } else {
      score -= 8;
    }
    if (pattern.applicability.targetLevels.includes(userLevel) || pattern.applicability.targetLevels.includes('ALL_LEVELS')) {
      score += 14;
      reasons.push(`Fits user level '${userLevel}'`);
    }

    // 3. Concept cluster matching (symmetric matching!)
    if (boostPatternIds.has(pattern.id)) {
      score += 36;
      reasons.push('Matched domain concept cluster from task description');
    }
    const matchedClusterTags = pattern.tags.filter(t => boostTags.has(t.toLowerCase()));
    if (matchedClusterTags.length > 0) {
      score += matchedClusterTags.length * 10;
      reasons.push(`Matched concept tags: ${matchedClusterTags.join(', ')}`);
    }

    // 4. Symmetric capability / lexical token matches (fixing BL-07 asymmetry in delivery)
    const haystack = `${pattern.title} ${pattern.shortDescription} ${pattern.problemStatement} ${pattern.solutionSummary} ${pattern.tags.join(' ')}`.toLowerCase();
    const matchedTokens = tokens.filter(tok => haystack.includes(tok));
    if (matchedTokens.length > 0) {
      score += Math.min(matchedTokens.length * 7, 28);
      reasons.push(`Lexical token overlap: ${Array.from(new Set(matchedTokens)).slice(0, 5).join(', ')}`);
    }

    // 5. Explicit capability tokens (both directions)
    for (const cap of query.requiredCapabilities || []) {
      const capNorm = cap.toLowerCase().trim();
      if (pattern.tags.some(t => t.toLowerCase().includes(capNorm) || capNorm.includes(t.toLowerCase())) || haystack.includes(capNorm)) {
        score += 22;
        reasons.push(`Addresses required capability '${cap}'`);
      }
    }

    // 6. Guard specialized inverse-curve-fitting / scale-normalization patterns when not requested
    if (
      (pattern.id === 'pat-parametric-geometry-identification' || pattern.id === 'pat-scale-invariant-geometric-analytics') &&
      !clusters.some(c => c.clusterId === 'INVERSE_GEOMETRY_AND_SCALE_ANALYTICS')
    ) {
      score -= 28;
    }

    scoredPatterns.push({ pattern, entry, score, reasons, excludedReason });
  }

  scoredPatterns.sort((a, b) => b.score - a.score);

  const maxPatterns = query.maxPatterns ?? 5;
  const maxPrimitives = query.maxPrimitives ?? 4;

  const selectedPatterns: typeof scoredPatterns = [];
  const selectedIds = new Set<string>();
  const excludedOrConflictingNotes: { id: string; title: string; reason: string }[] = [];

  const isOutOfScope = clusters.length === 0 && OUT_OF_SCOPE_TRIGGERS.some(t => textLower.includes(t));
  const isEmptyQuery = tokens.length === 0 && (query.requiredCapabilities?.length ?? 0) === 0;
  const isLowSpecificity = !isOutOfScope && !isEmptyQuery && clusters.length === 0 && tokens.length <= 3 && (query.requiredCapabilities?.length ?? 0) === 0;

  let retrievalOutcome: RetrievalOutcome = 'MATCHED';
  const clarificationOrNextSteps: string[] = [];

  if (isEmptyQuery) {
    retrievalOutcome = 'EMPTY_OR_NO_MATCH';
    clarificationOrNextSteps.push(
      'Query description is empty. Provide stand domain, primary views, operator interactions, or run `npm run deliver -- --id <entity-id>` after inspecting docs/CATALOG.md.'
    );
  } else if (isOutOfScope) {
    retrievalOutcome = 'OUT_OF_SCOPE';
    clarificationOrNextSteps.push(
      'Request falls outside Atlas stand UI engineering scope (see README.md Section 2 Non-Goals: e-commerce, billing, consumer apps, blockchain, general chat). No stand patterns recommended.'
    );
  } else if (isLowSpecificity) {
    retrievalOutcome = 'AMBIGUOUS_QUERY';
    clarificationOrNextSteps.push(
      'Query is too short or ambiguous across educational, research, industrial, and hazardous stands. Specify: (1) stand purpose & target user level, (2) core views/projections, (3) external processes (audio, sensors, solvers).'
    );
  }

  for (const item of scoredPatterns) {
    if (isEmptyQuery || isOutOfScope) break;
    if (item.excludedReason) {
      if (item.score > 10 || clusters.some(c => c.boostPatternIds.includes(item.pattern.id))) {
        excludedOrConflictingNotes.push({ id: item.pattern.id, title: item.pattern.title, reason: item.excludedReason });
      }
      continue;
    }
    const minScoreThreshold = isLowSpecificity ? 45 : clusters.length === 0 ? 48 : 34;
    if (item.score < minScoreThreshold) continue;

    // Check conflicts with already accepted patterns
    const activeConflicts = graph.detectConflicts([...selectedIds, item.pattern.id]);
    if (activeConflicts.length > 0) {
      excludedOrConflictingNotes.push({
        id: item.pattern.id,
        title: item.pattern.title,
        reason: `Excluded due to graph CONFLICTS_WITH against selected pattern (${activeConflicts.map(c => c.reason).join('; ')})`
      });
      continue;
    }

    selectedPatterns.push(item);
    selectedIds.add(item.pattern.id);
    if (selectedPatterns.length >= maxPatterns) break;
  }

  if (!isEmptyQuery && !isOutOfScope && selectedPatterns.length === 0) {
    if (retrievalOutcome === 'MATCHED') {
      retrievalOutcome = 'EMPTY_OR_NO_MATCH';
    }
    clarificationOrNextSteps.push(
      'No canonical Atlas patterns met the relevance threshold without forcing weak matches. Browse docs/CATALOG.md or add stand domain/view details (e.g., dual views, telemetry, verification, controls).'
    );
  }

  // Collect primitives driven by selected patterns + cluster boosts (skip if empty/out-of-scope)
  const primScoreMap = new Map<string, { prim: PrimitiveEntity; score: number; why: string }>();
  if (!isEmptyQuery && !isOutOfScope && !isLowSpecificity) {
    for (const sp of selectedPatterns) {
      for (const primId of sp.pattern.primitiveIds) {
        const prim = CANONICAL_PRIMITIVES.find(p => p.id === primId);
        if (!prim) continue;
        const prev = primScoreMap.get(primId);
        const clusterHits = boostPrimitiveCount.get(primId) ?? 0;
        const boost = prev ? 0 : clusterHits * 16;
        primScoreMap.set(primId, {
          prim,
          score: (prev?.score ?? 18) + 12 + boost,
          why: prev ? `${prev.why}; used by ${sp.pattern.id}` : `Required/used by recommended pattern ${sp.pattern.id}`
        });
      }
    }
    for (const [primId, clusterHits] of boostPrimitiveCount.entries()) {
      const prim = CANONICAL_PRIMITIVES.find(p => p.id === primId);
      if (prim && !primScoreMap.has(primId)) {
        primScoreMap.set(primId, {
          prim,
          score: 20 + clusterHits * 16,
          why: `Matched ${clusterHits} stand interaction/layout concept cluster(s) from task description`
        });
      }
    }
  }

  const selectedPrimitives = Array.from(primScoreMap.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, maxPrimitives);

  const recommendedPatterns: DeliveredPatternItem[] = selectedPatterns.map(({ pattern, entry, score, reasons }) => {
    const related = graph.getNeighbors(pattern.id)
      .filter(n => n.node.type === 'pattern' || n.node.type === 'primitive')
      .slice(0, 6)
      .map(n => ({ relation: n.edge.relation, id: n.node.id, title: n.node.title }));

    const practicalGuidance = [
      `Core mechanism: ${pattern.solutionSummary}`,
      ...pattern.tradeOffs.advantages.slice(0, 2).map(a => `Benefit: ${a}`)
    ];

    return {
      id: pattern.id,
      title: pattern.title,
      lifecycleStatus: pattern.lifecycleStatus,
      verifiedBacking: entry.verifiedBacking,
      evidenceIds: pattern.evidenceIds,
      relevanceScore: score,
      whyItFits: Array.from(new Set(reasons)),
      problemStatement: pattern.problemStatement,
      solutionSummary: pattern.solutionSummary,
      fullDescription: pattern.fullDescription,
      whenToApply: [
        `Stand purposes: ${pattern.applicability.purposes.join(', ')}`,
        `Target user levels: ${pattern.applicability.targetLevels.join(', ')}`,
        `Minimum displays: ${pattern.applicability.minScreens}`
      ],
      whenNotToApply: entry.whenNotToApply,
      advantages: pattern.tradeOffs.advantages,
      disadvantages: pattern.tradeOffs.disadvantages,
      relatedEntities: related,
      practicalGuidance,
      contract: pattern.contract,
      specLinks: entry.specLinks,
      statusWarning: entry.verifiedBacking
        ? `Backed by evidence (${pattern.evidenceIds.join(', ') || pattern.lifecycleStatus}), but stand-specific implementation still requires local verification.`
        : `UNVERIFIED (${pattern.lifecycleStatus}, evidenceIds: []): heuristic/architectural design pattern only — do not cite as empirically validated.`
    };
  });

  const recommendedPrimitives: DeliveredPrimitiveItem[] = selectedPrimitives.map(({ prim, why }) => {
    const entry = index.entities.find(e => e.id === prim.id)!;
    return {
      id: prim.id,
      title: prim.title,
      uiSlot: prim.uiSlot,
      renderingTech: prim.renderingTech,
      lifecycleStatus: prim.lifecycleStatus,
      verifiedBacking: entry.verifiedBacking,
      evidenceIds: prim.evidenceIds,
      supportsTouch: prim.supportsTouch,
      supportsKeyboard: prim.supportsKeyboard,
      shortDescription: prim.shortDescription,
      fullDescription: prim.fullDescription,
      whyItFits: why,
      whenNotToApply: entry.whenNotToApply,
      statusWarning: entry.verifiedBacking
        ? `Status ${prim.lifecycleStatus} (${prim.evidenceIds.join(', ')}).`
        : `Status ${prim.lifecycleStatus} (evidenceIds: []): conceptual primitive pending empirical trials.`
    };
  });

  // Layout zones
  const zoneBuckets: Record<string, string[]> = {
    'Top Header & Safety Ribbon': [],
    'Left Parameter & Control Rail': [],
    'Center Visual Stage': [],
    'Bottom Telemetry / Annunciator Tray': []
  };
  for (const rp of recommendedPrimitives) {
    if (rp.uiSlot === 'ribbon') zoneBuckets['Top Header & Safety Ribbon'].push(rp.id);
    else if (rp.uiSlot === 'control-rail') zoneBuckets['Left Parameter & Control Rail'].push(rp.id);
    else if (rp.uiSlot === 'viewport') zoneBuckets['Center Visual Stage'].push(rp.id);
    else zoneBuckets['Bottom Telemetry / Annunciator Tray'].push(rp.id);
  }

  // Domain gaps & external process advice
  const domainGapsOutsideAtlasScope: string[] = [
    'Atlas covers stand UI architecture, multi-view projection, and epistemic status boundaries only. Domain mathematics, physics, symbolic proofs, and physical hardware safety certification remain outside Atlas scope.'
  ];
  const externalProcessGuidance: string[] = [];

  if (textLower.includes('music') || textLower.includes('chord') || textLower.includes('audio') || textLower.includes('staff') || textLower.includes('piano') || textLower.includes('музык') || textLower.includes('аккорд') || textLower.includes('аудио') || textLower.includes('нотный') || textLower.includes('звук') || textLower.includes('голос')) {
    domainGapsOutsideAtlasScope.push(
      'Music theory rules (diatonic spelling, enharmonic scoring, staff placement) and Web Audio API synthesis are domain logic outside Atlas canonical entities — implement them in an isolated pure domain engine (e.g., musicGeometryEngine.ts) plus a lifecycle controller outside UI components.'
    );
    externalProcessGuidance.push(
      'Audio / Timer Lifecycle Isolation: Maintain a single AudioContext and active-voice/timer registry outside React components with deterministic stopAll() / dispose() on chord change or unmount.'
    );
  }
  if (
    textLower.includes('proof') ||
    textLower.includes('solver') ||
    textLower.includes('atms') ||
    textLower.includes('cas') ||
    textLower.includes('invariant') ||
    textLower.includes('assumption') ||
    textLower.includes('verification') ||
    textLower.includes('доказат') ||
    textLower.includes('инвариант')
  ) {
    domainGapsOutsideAtlasScope.push(
      'Symbolic theorem proving / CAS / constraint solving is NOT executed inside Atlas UI (PATTERN_DRA.md); external verification must supply justification traces and emit UNKNOWN_SOLVER_LIMIT when undecidable.'
    );
    externalProcessGuidance.push(
      'External Solver Boundary: Keep verification tools decoupled from React render loops; never promote numerical coincidence (|Delta| ~= 0) to proven truth.'
    );
  }
  if (textLower.includes('daq') || textLower.includes('sensor') || textLower.includes('waveform') || textLower.includes('websocket') || textLower.includes('датчик')) {
    externalProcessGuidance.push(
      'DAQ / Telemetry Stream Isolation: Decouple high-rate sensor acquisition buffers from DOM reconciliation and render missing samples strictly as NO_DATA (never coerce null -> 0.0).'
    );
  }

  // Data contract examples
  const dataContractExamples: KnowledgeContextPackage['dataContractExamples'] = [];
  for (const rp of recommendedPatterns) {
    if (rp.contract) {
      dataContractExamples.push({
        title: `${rp.title} I/O Contract`,
        sourcePatternId: rp.id,
        typescriptOrPortSpec: JSON.stringify(rp.contract, null, 2)
      });
    }
  }
  if (selectedIds.has('pat-unified-semantic-selection') || selectedIds.has('pat-dual-model-structural-view')) {
    const syncSnippet = index.reusableSyncContracts[0];
    dataContractExamples.push({
      title: syncSnippet.title,
      sourcePatternId: 'pat-unified-semantic-selection',
      typescriptOrPortSpec: syncSnippet.typescriptSnippet
    });
  }
  if (externalProcessGuidance.length > 0) {
    const procSnippet = index.reusableSyncContracts[1];
    dataContractExamples.push({
      title: procSnippet.title,
      sourcePatternId: 'atlas-external-lifecycle-guideline',
      typescriptOrPortSpec: procSnippet.typescriptSnippet
    });
  }

  const specLinkMap = new Map<string, string>();
  specLinkMap.set('ATLAS_AGENT_GUIDE.md', 'Self-contained agent entry cheatsheet & acronyms');
  specLinkMap.set('docs/CATALOG.md', 'Full 60-entity generated catalog table');
  for (const rp of recommendedPatterns) {
    for (const path of rp.specLinks) {
      if (!specLinkMap.has(path)) {
        specLinkMap.set(path, `Specification referenced by ${rp.id}`);
      }
    }
  }

  return {
    schemaVersion: 'atlas-knowledge-package/0.1',
    retrievalOutcome,
    clarificationOrNextSteps,
    query,
    taskSummary: `Stand task '${query.standName || 'Unnamed Stand'}' -> outcome=${retrievalOutcome}; interpreted heuristically as ${purpose} for ${userLevel} (${screensCount} screen(s)). Matched ${clusters.length} domain concept cluster(s).`,
    inferredStandContext: {
      purpose,
      userLevel,
      screensCount,
      matchedConceptClusters: clusters.map(c => c.clusterId)
    },
    recommendedPatterns,
    recommendedPrimitives,
    excludedOrConflictingNotes,
    domainGapsOutsideAtlasScope,
    practicalInstructions: {
      recommendedLayoutZones: Object.entries(zoneBuckets).map(([zone, components]) => ({ zone, components })),
      stepByStepImplementation: [
        '1. Design one authoritative computational/semantic core module before writing UI components (no domain math inside React/SVG views).',
        '2. Project UI panes strictly as read-only views or controlled mutators wired through a single SemanticId / state bus.',
        '3. Render secondary analytical/contextual panels conditionally or collapsed by default unless active task state warrants visibility.',
        '4. Preserve explicit epistemic & verification labels (FACT vs INFERRED vs HYPOTHESIS vs NO_DATA) across all outputs.',
        '5. Add domain unit tests covering boundary transitions and state invariants independently of Atlas UI tests.'
      ],
      externalProcessGuidance
    },
    dataContractExamples,
    fullSpecLinks: Array.from(specLinkMap.entries()).map(([path, label]) => ({
      label,
      path,
      onDemandCommand: recommendedPatterns[0]
        ? `npm run deliver -- --id ${recommendedPatterns[0].id}`
        : 'npm run deliver -- --id <entity-id>'
    })),
    epistemicAndStatusWarnings: [
      'HEURISTIC RETRIEVAL NOTICE: Keyword and concept-cluster matching selects candidate patterns ONLY — it does not prove semantic sufficiency or architectural correctness for your specific stand.',
      'STATUS SEPARATION: Verify each recommended entity\'s lifecycleStatus (PROPOSED / SPECIFIED / IMPLEMENTED vs TESTED / MEASURED / INDEPENDENTLY_VERIFIED). Only entities backed by evid-* have recorded empirical evidence.',
      'SAFETY NON-CONFLATION: UI patterns alone never certify hardware functional safety (ISO 13849-1 / IEC 62061) or ISO 9241-110 compliance.'
    ]
  };
}

export function getFullSpecification(entityId: string): FullEntitySpecification {
  const entity = ALL_CANONICAL_ENTITIES.find(e => e.id === entityId);
  if (!entity) {
    return {
      found: false,
      supportingEvidence: [],
      nhfgGuidance: [],
      resolvedNeighbors: [],
      specLinks: ['docs/CATALOG.md', 'ATLAS_AGENT_GUIDE.md'],
      epistemicNotice: `Entity '${entityId}' not found in canonicalData.ts (60 entities). Check docs/CATALOG.md for valid IDs.`
    };
  }

  const index = buildKnowledgeIndex();
  const indexSummary = index.entities.find(e => e.id === entityId);
  const graph = new KnowledgeGraph(ALL_CANONICAL_ENTITIES);
  const nhfg = new NhfgEngine();

  const supportingEvidence = entity.evidenceIds
    .map(evId => CANONICAL_EVIDENCE.find(ev => ev.id === evId))
    .filter((ev): ev is EvidenceEntity => Boolean(ev));

  const resolvedNeighbors = graph.getNeighbors(entity.id).map(n => ({
    relation: n.edge.relation,
    direction: n.direction,
    targetId: n.node.id,
    targetTitle: n.node.title,
    targetType: n.node.type,
    targetStatus: n.node.status as LifecycleStatus,
    rationale: n.edge.rationale
  }));

  let nhfgGuidance: NhfgPatternGuidance[] = [];
  if (entity.type === 'pattern') {
    nhfgGuidance = nhfg.traceChain(entity.id).map(link => ({
      source: {
        id: link.source.id,
        standard: link.source.standard,
        title: link.source.title,
        officialUrl: link.source.officialUrl,
        publicationDate: link.source.publicationDate,
        confirmedDate: link.source.confirmedDate,
        atlasVerifiedDate: link.source.atlasVerifiedDate
      },
      principle: {
        id: link.principle.id,
        title: link.principle.title,
        sectionRef: link.principle.sectionRef,
        conciseSummary: link.principle.conciseSummary
      },
      requirement: link.requirement
        ? {
            id: link.requirement.id,
            statement: link.requirement.statement,
            requirementType: link.requirement.requirementType,
            safetyCritical: link.requirement.safetyCritical
          }
        : undefined,
      mappingId: link.mapping.id,
      rationale: link.mapping.rationale,
      epistemicCategory: link.mapping.epistemicCategory,
      status: link.mapping.status,
      applicabilityConditions: link.mapping.applicabilityConditions,
      knownLimitations: link.mapping.knownLimitations,
      missingEvidence: [
        ...(link.mapping.status.scenarioVerificationStatus === 'NOT_ASSESSED' ? ['Scenario verification not assessed.'] : []),
        ...(link.mapping.status.userEvaluationStatus === 'NOT_ASSESSED' ? ['User trials not assessed.'] : []),
        'Standard conformance remains CONFORMANCE_NOT_ESTABLISHED.'
      ]
    }));
  }

  return {
    found: true,
    entity,
    indexSummary,
    supportingEvidence,
    nhfgGuidance,
    resolvedNeighbors,
    specLinks: resolveSpecLinks(entity),
    epistemicNotice: isVerifiedLifecycle(entity.lifecycleStatus, entity.evidenceIds)
      ? `Backed by ${entity.evidenceIds.length} evidence record(s) (${entity.lifecycleStatus}). Still validate against target stand constraints.`
      : `Unverified specification (${entity.lifecycleStatus}, evidenceIds: []). Design hypothesis/specification only.`
  };
}

export function formatContextPackageMarkdown(pkg: KnowledgeContextPackage): string {
  const lines: string[] = [];
  lines.push(`# Atlas Knowledge Context Package`);
  lines.push(`- **Retrieval Outcome:** \`${pkg.retrievalOutcome}\``);
  lines.push(`- **Task:** ${pkg.taskSummary}`);
  lines.push(`- **Context:** Purpose=\`${pkg.inferredStandContext.purpose}\`, Level=\`${pkg.inferredStandContext.userLevel}\`, Screens=\`${pkg.inferredStandContext.screensCount}\``);
  lines.push(`- **Matched Concept Clusters:** ${pkg.inferredStandContext.matchedConceptClusters.join(', ') || 'None'}`);
  lines.push('');

  if (pkg.clarificationOrNextSteps.length > 0) {
    lines.push(`## Clarification & Next Steps (${pkg.retrievalOutcome})`);
    pkg.clarificationOrNextSteps.forEach(c => lines.push(`- ${c}`));
    lines.push('');
  }

  lines.push(`## Recommended Patterns (${pkg.recommendedPatterns.length})`);
  for (const p of pkg.recommendedPatterns) {
    lines.push(`### ${p.id} — ${p.title}`);
    lines.push(`- **Status:** \`${p.lifecycleStatus}\` (${p.statusWarning})`);
    lines.push(`- **Why it fits:** ${p.whyItFits.join('; ')}`);
    lines.push(`- **Problem:** ${p.problemStatement}`);
    lines.push(`- **Solution:** ${p.solutionSummary}`);
    lines.push(`- **When to apply:** ${p.whenToApply.join(' | ')}`);
    lines.push(`- **When NOT to apply:** ${p.whenNotToApply.slice(0, 4).join(' | ')}`);
    lines.push(`- **Related:** ${p.relatedEntities.map(r => `${r.relation} -> ${r.id}`).join(', ') || 'None'}`);
    lines.push(`- **Specs:** ${p.specLinks.join(', ')}`);
    lines.push('');
  }

  lines.push(`## Recommended Primitives (${pkg.recommendedPrimitives.length})`);
  for (const pr of pkg.recommendedPrimitives) {
    lines.push(`- **\`${pr.id}\`** (${pr.title}, slot: \`${pr.uiSlot}\`, status: \`${pr.lifecycleStatus}\`) — ${pr.shortDescription} | Fit: ${pr.whyItFits}. Limit: ${pr.whenNotToApply[0] || 'None'}`);
  }
  lines.push('');

  if (pkg.excludedOrConflictingNotes.length > 0) {
    lines.push(`## Excluded / Conflicting Entities (Filtered Out)`);
    for (const ex of pkg.excludedOrConflictingNotes.slice(0, 6)) {
      lines.push(`- \`${ex.id}\` (${ex.title}): ${ex.reason}`);
    }
    lines.push('');
  }

  lines.push(`## Practical Instructions`);
  lines.push(`**Layout Zones:**`);
  for (const z of pkg.practicalInstructions.recommendedLayoutZones) {
    if (z.components.length > 0) {
      lines.push(`- ${z.zone}: ${z.components.map(c => `\`${c}\``).join(', ')}`);
    }
  }
  lines.push('');
  lines.push(`**Implementation Rules:**`);
  pkg.practicalInstructions.stepByStepImplementation.forEach(s => lines.push(`- ${s}`));
  if (pkg.practicalInstructions.externalProcessGuidance.length > 0) {
    lines.push('');
    lines.push(`**External Process Lifecycle Guidance:**`);
    pkg.practicalInstructions.externalProcessGuidance.forEach(g => lines.push(`- ${g}`));
  }
  lines.push('');

  if (pkg.domainGapsOutsideAtlasScope.length > 0) {
    lines.push(`## Domain Boundaries & Gaps Outside Atlas Scope`);
    pkg.domainGapsOutsideAtlasScope.forEach(g => lines.push(`- ${g}`));
    lines.push('');
  }

  if (pkg.dataContractExamples.length > 0) {
    lines.push(`## Data Contract Examples`);
    for (const ex of pkg.dataContractExamples.slice(0, 3)) {
      lines.push(`### ${ex.title} (\`${ex.sourcePatternId}\`)`);
      lines.push('```ts');
      lines.push(ex.typescriptOrPortSpec);
      lines.push('```');
    }
    lines.push('');
  }

  lines.push(`## Full Specification Lookup`);
  for (const l of pkg.fullSpecLinks) {
    lines.push(`- \`${l.path}\` — ${l.label}`);
  }
  lines.push('');
  lines.push(`## Epistemic & Status Warnings`);
  pkg.epistemicAndStatusWarnings.forEach(w => lines.push(`- ${w}`));

  return lines.join('\n');
}
