/**
 * Generates machine-readable JSON index (`public/atlas-knowledge-index.json`)
 * and deterministic human/agent catalog (`docs/CATALOG.md`) directly from
 * `src/atlas/canonicalData.ts`.
 *
 * Run via: `npm run generate:index`
 */

import { mkdirSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { buildKnowledgeIndex, KnowledgeIndexEntry } from '../src/atlas/knowledgeDelivery';

function escapeMdCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function formatEntryTable(entries: KnowledgeIndexEntry[]): string[] {
  const lines: string[] = [];
  lines.push('| ID | Title | Category | Status | Verified? | Summary | Specs |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const e of entries) {
    const verifiedLabel = e.verifiedBacking
      ? `YES (${e.evidenceIds.length > 0 ? e.evidenceIds.join(', ') : e.lifecycleStatus})`
      : `NO (\`${e.lifecycleStatus}\`)`;
    const specs = e.specLinks.filter(s => s !== 'docs/CATALOG.md').map(s => `\`${s}\``).join(', ');
    lines.push(
      `| \`${e.id}\` | ${escapeMdCell(e.title)} | \`${e.domainCategory}\` | \`${e.lifecycleStatus}\` | ${verifiedLabel} | ${escapeMdCell(e.purpose)} | ${specs} |`
    );
  }
  lines.push('');
  return lines;
}

function buildCatalogMarkdown(): string {
  const index = buildKnowledgeIndex();
  const lines: string[] = [];

  lines.push('# Atlas Engineering Patterns — Generated Canonical Catalog');
  lines.push('');
  lines.push('> **AUTO-GENERATED FROM `src/atlas/canonicalData.ts`** — Do not edit manually. Regenerate via `npm run generate:index`.');
  lines.push('');
  lines.push(`- **Schema Version:** \`${index.schemaVersion}\``);
  lines.push(`- **Source of Truth:** \`${index.sourceOfTruth}\``);
  lines.push(`- **Canonical SHA-256 Digest:** \`${index.canonicalDigestSha256}\``);
  lines.push(`- **Entity Counts:** **${index.counts.total} total** (\`${index.counts.primitive}\` primitives, \`${index.counts.pattern}\` patterns, \`${index.counts.configuration}\` configurations, \`${index.counts.implementation}\` implementations, \`${index.counts.evidence}\` evidence records)`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Acronym Glossary');
  lines.push('');
  lines.push('| Acronym | Full Name | Role | Reference |');
  lines.push('| --- | --- | --- | --- |');
  for (const [acronym, info] of Object.entries(index.acronyms)) {
    lines.push(`| **${acronym}** | ${escapeMdCell(info.fullName)} | ${escapeMdCell(info.role)} | [\`${info.specLink}\`](../${info.specLink}) |`);
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  const sections: { type: KnowledgeIndexEntry['type']; heading: string }[] = [
    { type: 'pattern', heading: `Patterns (${index.counts.pattern})` },
    { type: 'primitive', heading: `UI Primitives (${index.counts.primitive})` },
    { type: 'configuration', heading: `Reference Configurations (${index.counts.configuration})` },
    { type: 'implementation', heading: `Implementations (${index.counts.implementation})` },
    { type: 'evidence', heading: `Evidence Records (${index.counts.evidence})` }
  ];

  for (const section of sections) {
    lines.push(`## ${section.heading}`);
    lines.push('');
    const subset = index.entities.filter(e => e.type === section.type);
    lines.push(...formatEntryTable(subset));
  }

  lines.push('---');
  lines.push('');
  lines.push('## Epistemic Discipline Reminder');
  lines.push('');
  lines.push('- `PROPOSED` and `SPECIFIED` entities with `evidenceIds: []` are design hypotheses/specifications — **not** empirically verified findings.');
  lines.push('- For task-filtered recommendations with `When NOT to Apply`, contracts, and conflict filtering, run:');
  lines.push('  - `npm run deliver -- --query "<describe your engineering stand>"`');
  lines.push('- For full untruncated entity passport + evidence + NHFG traceability, run:');
  lines.push('  - `npm run deliver -- --id <entity-id>`');
  lines.push('');

  return lines.join('\n');
}

function main(): void {
  const rootDir = process.cwd();
  const index = buildKnowledgeIndex();

  const jsonPath = resolve(rootDir, 'public/atlas-knowledge-index.json');
  mkdirSync(dirname(jsonPath), { recursive: true });
  writeFileSync(jsonPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8');

  const catalogPath = resolve(rootDir, 'docs/CATALOG.md');
  mkdirSync(dirname(catalogPath), { recursive: true });
  writeFileSync(catalogPath, buildCatalogMarkdown(), 'utf8');

  console.log(`Generated ${jsonPath} (${index.counts.total} entities, sha256=${index.canonicalDigestSha256.slice(0, 12)}...)`);
  console.log(`Generated ${catalogPath}`);
}

main();
