/**
 * CLI Context Packager & On-Demand Specification Lookup for External AI Agents
 *
 * Usage examples:
 *   npm run deliver -- --query "Geometric stand with dual structural view and assumption verification"
 *   npm run deliver -- --query "Chromatic circle music stand with piano keyboard and Web Audio" --format json
 *   npm run deliver -- --id pat-dual-model-structural-view
 */

import { mkdirSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import {
  buildKnowledgeContextPackage,
  formatContextPackageMarkdown,
  FullEntitySpecification,
  getFullSpecification,
  KnowledgeDeliveryQuery
} from '../src/atlas/knowledgeDelivery';
import { StandPurpose, UserLevel } from '../src/atlas/types';

function printHelp(): void {
  console.log(`Atlas Engineering Patterns — Knowledge Delivery CLI

Modes:
  1) Task Context Package:
     npm run deliver -- --query "<stand description>" [options]
       --stand <name>           Optional stand title
       --purpose <enum>         EDUCATIONAL_DEMO | STUDENT_LAB_EXPERIMENT | RESEARCH_BENCH | INDUSTRIAL_TESTBED | HAZARDOUS_FACILITY
       --level <enum>           SECONDARY_SCHOOL | UNDERGRADUATE | GRADUATE | RESEARCHER | CERTIFIED_OPERATOR | ALL_LEVELS
       --screens <number>       Display count (default inferred, usually 1)
       --caps <csv>             Comma-separated capabilities (optional)
       --peripherals <csv>      Comma-separated peripherals (e.g. touch,keyboard,daq)
       --max-patterns <number>  Max patterns returned (default: 5)
       --max-primitives <n>     Max primitives returned (default: 4)
       --format <md|json>       Output format (default: md)
       --out <filepath>         Save package output directly to a file
       --bundle-dir <dirpath>   Save multi-file package directory (atlas_context_package.md/.json + specs/<id>.md)

  2) On-Demand Full Entity Specification:
     npm run deliver -- --id <entity-id> [--format md|json] [--out <filepath>]
`);
}

function formatFullSpecMarkdown(spec: FullEntitySpecification): string {
  if (!spec.found || !spec.entity) {
    return `# Entity Not Found\n\n- **Notice:** ${spec.epistemicNotice}\n- **Check:** ${spec.specLinks.join(', ')}\n`;
  }

  const e = spec.entity;
  const lines: string[] = [];
  lines.push(`# Full Specification: \`${e.id}\` — ${e.title}`);
  lines.push('');
  lines.push(`- **Type:** \`${e.type}\` | **Category:** \`${e.domainCategory}\` | **Lifecycle Status:** \`${e.lifecycleStatus}\``);
  lines.push(`- **Epistemic Notice:** ${spec.epistemicNotice}`);
  lines.push(`- **Short Description:** ${e.shortDescription}`);
  lines.push(`- **Tags:** ${e.tags.map(t => `\`${t}\``).join(', ')}`);
  lines.push('');
  lines.push('## Full Description');
  lines.push(e.fullDescription);
  lines.push('');

  if (e.type === 'pattern') {
    lines.push('## Problem & Solution');
    lines.push(`- **Problem:** ${e.problemStatement}`);
    lines.push(`- **Solution:** ${e.solutionSummary}`);
    lines.push(`- **Purposes:** ${e.applicability.purposes.join(', ')}`);
    lines.push(`- **Target Levels:** ${e.applicability.targetLevels.join(', ')}`);
    lines.push(`- **Min Screens:** ${e.applicability.minScreens}`);
    if (e.applicability.hardConstraints?.length) {
      lines.push(`- **Hard Constraints:** ${e.applicability.hardConstraints.join('; ')}`);
    }
    lines.push(`- **Advantages:** ${e.tradeOffs.advantages.join('; ')}`);
    lines.push(`- **Disadvantages:** ${e.tradeOffs.disadvantages.join('; ')}`);
    lines.push(`- **Primitives:** ${e.primitiveIds.map(p => `\`${p}\``).join(', ') || 'None'}`);
    lines.push('');
  } else if (e.type === 'primitive') {
    lines.push('## Primitive Constraints');
    lines.push(`- **UI Slot:** \`${e.uiSlot}\` | **Rendering Tech:** \`${e.renderingTech}\``);
    lines.push(`- **Min Footprint:** ${e.minFootprintPixels.width}x${e.minFootprintPixels.height}px`);
    lines.push(`- **Touch:** ${e.supportsTouch} | **Keyboard:** ${e.supportsKeyboard}`);
    lines.push('');
  }

  if (spec.indexSummary?.whenNotToApply.length) {
    lines.push('## When NOT to Apply');
    spec.indexSummary.whenNotToApply.forEach(w => lines.push(`- ${w}`));
    lines.push('');
  }

  if (e.contract) {
    lines.push('## Data Contract');
    lines.push('```json');
    lines.push(JSON.stringify(e.contract, null, 2));
    lines.push('```');
    lines.push('');
  }

  lines.push(`## Graph Neighbors (${spec.resolvedNeighbors.length})`);
  if (spec.resolvedNeighbors.length === 0) {
    lines.push('- None recorded.');
  } else {
    for (const n of spec.resolvedNeighbors) {
      lines.push(`- \`${n.direction}\` **${n.relation}** -> \`${n.targetId}\` (${n.targetTitle}, \`${n.targetStatus}\`)${n.rationale ? `: ${n.rationale}` : ''}`);
    }
  }
  lines.push('');

  lines.push(`## Supporting Evidence (${spec.supportingEvidence.length})`);
  if (spec.supportingEvidence.length === 0) {
    lines.push('- None (`evidenceIds: []`). Do not claim empirical validation.');
  } else {
    for (const ev of spec.supportingEvidence) {
      const metrics = ev.measuredMetrics.map(m => `${m.metric}: ${m.value}`).join('; ');
      lines.push(`- \`${ev.id}\` (${ev.title}, \`${ev.evidenceType}\`): ${ev.shortDescription} | Methodology: ${ev.methodology}${metrics ? ` | Metrics: ${metrics}` : ''}`);
    }
  }
  lines.push('');

  if (spec.nhfgGuidance.length > 0) {
    lines.push(`## Normative & Human Factors Guidance (${spec.nhfgGuidance.length} traceable link(s))`);
    for (const g of spec.nhfgGuidance) {
      lines.push(`- **${g.source.standard}** (${g.principle.sectionRef} — ${g.principle.title}): ${g.rationale} [Status: ${g.epistemicCategory}; Missing: ${g.missingEvidence.join(' ')}]`);
    }
    lines.push('');
  }

  lines.push('## Related Specification Documents');
  spec.specLinks.forEach(l => lines.push(`- \`${l}\``));

  return lines.join('\n');
}

function writeTextFile(targetPath: string, content: string): string {
  const abs = resolve(process.cwd(), targetPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content.endsWith('\n') ? content : `${content}\n`, 'utf8');
  return abs;
}

function main(): void {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(args.length === 0 ? 1 : 0);
  }

  const flags = new Map<string, string>();
  for (let i = 0; i < args.length; i++) {
    const token = args[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = args[i + 1];
      const val = next !== undefined && !next.startsWith('--') ? args[++i] : 'true';
      flags.set(key, val);
    }
  }

  const format = (flags.get('format') || 'md').toLowerCase();
  const outPath = flags.get('out');
  const bundleDir = flags.get('bundle-dir');

  const entityId = flags.get('id');
  if (entityId) {
    const spec = getFullSpecification(entityId);
    const rendered = format === 'json' ? JSON.stringify(spec, null, 2) : formatFullSpecMarkdown(spec);
    if (outPath) {
      const abs = writeTextFile(outPath, rendered);
      console.log(`Saved entity specification to ${abs}`);
    } else {
      console.log(rendered);
    }
    process.exit(spec.found ? 0 : 1);
  }

  if (!flags.has('query')) {
    console.error('Error: Please supply either --query "<description>" or --id <entity-id>.');
    process.exit(1);
  }

  const queryText = flags.get('query') ?? '';
  const query: KnowledgeDeliveryQuery = {
    taskDescription: queryText === 'true' && args.indexOf('--query') === args.length - 1 ? '' : queryText,
    standName: flags.get('stand'),
    purpose: flags.get('purpose') as StandPurpose | undefined,
    userLevel: flags.get('level') as UserLevel | undefined,
    screensCount: flags.has('screens') ? Number(flags.get('screens')) : undefined,
    requiredCapabilities: flags.has('caps') ? flags.get('caps')!.split(',').map(s => s.trim()).filter(Boolean) : undefined,
    peripherals: flags.has('peripherals') ? flags.get('peripherals')!.split(',').map(s => s.trim()).filter(Boolean) : undefined,
    maxPatterns: flags.has('max-patterns') ? Number(flags.get('max-patterns')) : undefined,
    maxPrimitives: flags.has('max-primitives') ? Number(flags.get('max-primitives')) : undefined
  };

  const pkg = buildKnowledgeContextPackage(query);
  const mdOutput = formatContextPackageMarkdown(pkg);
  const jsonOutput = JSON.stringify(pkg, null, 2);

  if (bundleDir) {
    const baseDir = resolve(process.cwd(), bundleDir);
    const specsDir = resolve(baseDir, 'specs');
    mkdirSync(specsDir, { recursive: true });
    writeFileSync(resolve(baseDir, 'atlas_context_package.md'), `${mdOutput}\n`, 'utf8');
    writeFileSync(resolve(baseDir, 'atlas_context_package.json'), `${jsonOutput}\n`, 'utf8');

    const entityIds = [
      ...pkg.recommendedPatterns.map(p => p.id),
      ...pkg.recommendedPrimitives.map(p => p.id)
    ];
    for (const id of entityIds) {
      const spec = getFullSpecification(id);
      if (spec.found) {
        writeFileSync(resolve(specsDir, `${id}.md`), `${formatFullSpecMarkdown(spec)}\n`, 'utf8');
      }
    }
    console.log(
      `Saved multi-file knowledge bundle to ${baseDir} (${entityIds.length} full spec file(s) in specs/; outcome=${pkg.retrievalOutcome})`
    );
    return;
  }

  const rendered = format === 'json' ? jsonOutput : mdOutput;
  if (outPath) {
    const abs = writeTextFile(outPath, rendered);
    console.log(`Saved context package to ${abs} (outcome=${pkg.retrievalOutcome})`);
  } else {
    console.log(rendered);
  }
}

main();
