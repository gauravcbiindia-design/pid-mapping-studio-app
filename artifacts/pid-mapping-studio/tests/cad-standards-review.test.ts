import assert from 'node:assert/strict';
import test from 'node:test';
import {
  approveCategorizedSourceCandidates,
  approveCadReviewCandidate,
  createCadStandardsLibrarySeed,
  resolveCadRunnerStandards,
  type CadLibraryItem,
  type CadReviewCandidate,
} from '../src/lib/cad-standards';
import { localCadExtractorLisp } from '../src/lib/local-cad-extractor';

function approvedCadStandard(
  id: string,
  category: CadLibraryItem['category'],
  name: string,
  scope: CadLibraryItem['scope'],
  discipline: string,
  detail: string,
  projectId?: string,
): CadLibraryItem {
  return {
    id,
    category,
    name,
    summary: 'Approved CAD standard',
    sourceFile: 'Legends.dwg',
    sourceKind: 'extracted-dwg',
    scope,
    reviewStatus: 'reviewed',
    canPromote: false,
    ...(projectId ? { projectId } : {}),
    fields: [
      { label: 'CAD name', value: name },
      { label: 'Source discipline', value: discipline },
      { label: 'Extracted details', value: detail },
    ],
  };
}

test('runner standards inherit company defaults and apply selected project overrides by CAD name', () => {
  const library = createCadStandardsLibrarySeed();
  const companyLayer = approvedCadStandard(
    'company-text', 'layer', 'f_gen_Text', 'company', 'Shared',
    'color=7;lineweight=-3;linetype=CONTINUOUS',
  );
  const companyPipeLayer = approvedCadStandard(
    'company-pipe', 'layer', 'f_Pipe_Inline', 'company', 'PFD',
    'color=3;lineweight=35;linetype=CONTINUOUS',
  );
  const projectTextLayer = approvedCadStandard(
    'project-text', 'layer', 'f_gen_Text', 'project', 'PFD',
    'color=5;lineweight=25;linetype=CONTINUOUS', 'project-1',
  );
  const unrelatedProjectLayer = approvedCadStandard(
    'other-project', 'layer', 'f_gen_Text', 'project', 'PFD',
    'color=1;lineweight=25;linetype=CONTINUOUS', 'project-2',
  );
  library.companyItems.push(companyLayer, companyPipeLayer);
  library.projects['project-1'] = {
    projectName: 'Project 1',
    defaults: {},
    items: [projectTextLayer],
  };
  library.projects['project-2'] = {
    projectName: 'Project 2',
    defaults: {},
    items: [unrelatedProjectLayer],
  };

  const effective = resolveCadRunnerStandards(library, 'project-1', 'PFD');

  assert.equal(effective.find((item) => item.name === 'f_gen_Text')?.id, 'project-text');
  assert.equal(effective.find((item) => item.name === 'f_Pipe_Inline')?.id, 'company-pipe');
  assert.equal(effective.some((item) => item.id === 'other-project'), false);
});

test('runner standards prefer discipline-specific company values over Shared values', () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems.push(
    approvedCadStandard('shared-text', 'layer', 'f_gen_Text', 'company', 'Shared',
      'color=7;lineweight=-3;linetype=CONTINUOUS'),
    approvedCadStandard('pfd-text', 'layer', 'f_gen_Text', 'company', 'PFD',
      'color=5;lineweight=25;linetype=CONTINUOUS'),
  );

  const effective = resolveCadRunnerStandards(library, undefined, 'PFD');

  assert.equal(effective.length, 1);
  assert.equal(effective[0]?.id, 'pfd-text');
});

test('runner standards reject conflicting duplicates at the same scope and discipline', () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems.push(
    approvedCadStandard('text-a', 'layer', 'f_gen_Text', 'company', 'Shared',
      'color=7;lineweight=-3;linetype=CONTINUOUS'),
    approvedCadStandard('text-b', 'layer', 'f_gen_Text', 'company', 'Shared',
      'color=5;lineweight=25;linetype=CONTINUOUS'),
  );

  assert.throws(() => resolveCadRunnerStandards(library, undefined, 'PFD'), /Conflicting reviewed Legends Library layer/);
});

test('runner standards refuse reviewed records that have no explicit CAD name', () => {
  const library = createCadStandardsLibrarySeed();
  const incomplete = approvedCadStandard(
    'missing-name', 'layer', 'Layer · f_gen_Text', 'company', 'Shared',
    'color=7;lineweight=-3;linetype=CONTINUOUS',
  );
  incomplete.fields = incomplete.fields.filter((field) => field.label !== 'CAD name');
  library.companyItems.push(incomplete);

  assert.throws(() => resolveCadRunnerStandards(library, undefined, 'PFD'), /has no CAD name/);
});

test('approves an extracted Direction Arrow separately without equipment fallback or target layer', () => {
  const library = createCadStandardsLibrarySeed();
  const candidate: CadReviewCandidate = {
    id: 'arrow-review-test',
    item: {
      id: 'arrow-review-test',
      category: 'symbol',
      name: 'Block · FSIA002',
      summary: 'Extracted locally from a source DWG; confirm each value before use.',
      sourceFile: 'SOURCE_LOCAL',
      sourceKind: 'extracted-dwg',
      scope: 'company',
      reviewStatus: 'needs-review',
      canPromote: false,
      fields: [
        { label: 'Block name', value: 'FSIA002' },
        { label: 'Block asset ID', value: 'source-1|FSIA002' },
        { label: 'Fallback category', value: '' },
        { label: 'Target CAD layer', value: '' },
      ],
    },
    proposedScope: 'company',
    sourceGroup: 'source-1',
    status: 'needs-review',
  };
  library.reviewCandidates.push(candidate);

  const approved = approveCadReviewCandidate(
    library,
    candidate.id,
    'company',
    [
      { label: 'Entity type', value: 'Direction Arrow' },
      { label: 'Item description', value: 'Direction Arrow' },
    ],
    'directionArrow',
  );
  const item = approved.companyItems.find((entry) => entry.id === candidate.id);

  assert.equal(item?.category, 'directionArrow');
  assert.equal(item?.reviewStatus, 'reviewed');
  assert.equal(item?.fields.some((field) =>
    ['Fallback category', 'Target CAD layer'].includes(field.label),
  ), false);
  assert.equal(item?.fields.find((field) => field.label === 'Block asset ID')?.value, 'source-1|FSIA002');
  assert.equal(
    approved.auditTrail[0]?.detail.includes('directionArrow'),
    true,
  );
});

test('batch approval maps only explicit placement layers and shares company symbols across PFD/P&ID', () => {
  const library = createCadStandardsLibrarySeed();
  const sourceGroup = 'company-source-equipment';
  const candidates: CadReviewCandidate[] = [
    {
      id: 'layer-equip',
      item: {
        id: 'layer-equip', category: 'layer', name: 'Layer · EQUIP',
        summary: 'Extracted layer', sourceFile: 'Source CAD 001',
        sourceKind: 'extracted-dwg', scope: 'company', reviewStatus: 'needs-review',
        canPromote: false,
        fields: [
          { label: 'CAD name', value: 'EQUIP' },
          { label: 'Source drawing ID', value: sourceGroup },
          { label: 'Source discipline', value: 'PFD' },
        ],
      },
      proposedScope: 'company', sourceGroup, status: 'needs-review',
    },
    {
      id: 'block-equipment',
      item: {
        id: 'block-equipment', category: 'symbol', name: 'Block · FSME053',
        summary: 'Extracted block', sourceFile: 'Source CAD 001',
        sourceKind: 'extracted-dwg', scope: 'company', reviewStatus: 'needs-review',
        canPromote: false,
        fields: [
          { label: 'Block name', value: 'FSME053' },
          { label: 'Block asset ID', value: `${sourceGroup}|FSME053` },
          { label: 'Source drawing ID', value: sourceGroup },
          { label: 'Source discipline', value: 'PFD' },
          { label: 'Extracted details', value: 'flags=2' },
          { label: 'Source insert layer(s)', value: 'EQUIP' },
        ],
      },
      proposedScope: 'company', sourceGroup, status: 'needs-review',
    },
    {
      id: 'block-internal',
      item: {
        id: 'block-internal', category: 'symbol', name: 'Block · INTERNAL',
        summary: 'Internal block', sourceFile: 'Source CAD 001',
        sourceKind: 'extracted-dwg', scope: 'company', reviewStatus: 'needs-review',
        canPromote: false,
        fields: [
          { label: 'Block name', value: 'INTERNAL' },
          { label: 'Block asset ID', value: `${sourceGroup}|INTERNAL` },
          { label: 'Source drawing ID', value: sourceGroup },
          { label: 'Source discipline', value: 'PFD' },
          { label: 'Extracted details', value: 'flags=2;sourceLayer=EQUIP_INT' },
        ],
      },
      proposedScope: 'company', sourceGroup, status: 'needs-review',
    },
  ];
  library.reviewCandidates.push(...candidates);

  const result = approveCategorizedSourceCandidates(
    library,
    [sourceGroup],
    new Set([`${sourceGroup}|FSME053`, `${sourceGroup}|INTERNAL`]),
  );

  assert.equal(result.approvedLayers, 1);
  assert.equal(result.approvedSymbols, 1);
  assert.equal(result.skipped.unsupportedLayer, 1);
  const block = result.library.companyItems.find((item) => item.id === 'block-equipment');
  assert.equal(block?.fields.find((field) => field.label === 'Fallback category')?.value, 'equipment');
  assert.equal(block?.fields.find((field) => field.label === 'Target CAD layer')?.value, 'EQUIP');
  assert.equal(block?.fields.find((field) => field.label === 'Source discipline')?.value, 'Shared');
  assert.equal(
    result.library.companyItems.find((item) => item.id === 'layer-equip')
      ?.fields.find((field) => field.label === 'Source discipline')?.value,
    'Shared',
  );
  assert.equal(
    result.library.reviewCandidates.find((candidate) => candidate.id === 'block-internal')?.status,
    'needs-review',
  );
});

test('batch approval leaves symbols pending when assets are missing or source layer is ambiguous', () => {
  const library = createCadStandardsLibrarySeed();
  const sourceGroup = 'company-source-inline';
  library.reviewCandidates.push(
    {
      id: 'layer-inline',
      item: {
        id: 'layer-inline', category: 'layer', name: 'Layer · f_Pipe_Inline',
        summary: 'Extracted layer', sourceFile: 'Source CAD 002',
        sourceKind: 'extracted-dwg', scope: 'company', reviewStatus: 'needs-review',
        canPromote: false,
        fields: [
          { label: 'CAD name', value: 'f_Pipe_Inline' },
          { label: 'Source drawing ID', value: sourceGroup },
          { label: 'Source discipline', value: 'PFD' },
        ],
      },
      proposedScope: 'company', sourceGroup, status: 'needs-review',
    },
    ...[
      ['missing-asset', 'FSMP040', 'sourceLayer=f_Pipe_Inline', 'missing'],
      ['ambiguous-layer', 'FSMV001', 'sourceLayer=f_Inst,f_Pipe_Inline', 'asset'],
    ].map(([id, name, details, asset]) => ({
      id,
      item: {
        id, category: 'symbol' as const, name: `Block · ${name}`,
        summary: 'Extracted block', sourceFile: 'Source CAD 002',
        sourceKind: 'extracted-dwg' as const, scope: 'company' as const,
        reviewStatus: 'needs-review' as const, canPromote: false,
        fields: [
          { label: 'Block name', value: name },
          { label: 'Block asset ID', value: `${sourceGroup}|${asset}` },
          { label: 'Source drawing ID', value: sourceGroup },
          { label: 'Source discipline', value: 'PFD' },
          { label: 'Extracted details', value: details },
        ],
      },
      proposedScope: 'company' as const, sourceGroup, status: 'needs-review' as const,
    } satisfies CadReviewCandidate)),
  );

  const result = approveCategorizedSourceCandidates(
    library,
    [sourceGroup],
    new Set([`${sourceGroup}|asset`]),
  );

  assert.equal(result.approvedSymbols, 0);
  assert.equal(result.skipped.missingAsset, 1);
  assert.equal(result.skipped.ambiguousLayer, 1);
  assert.equal(result.library.companyItems.length, 0);
  assert.ok(result.library.reviewCandidates.every((candidate) => candidate.status === 'needs-review'));
});

test('local extractor exports placement-layer blocks but excludes internal equipment layers', () => {
  assert.match(localCadExtractorLisp, /"EQUIP" "F_EQUIP" "F_INST" "F_PIPE_INLINE"/);
  assert.doesNotMatch(localCadExtractorLisp, /"EQUIP_INT"|"F_EQUIP_INT"/);
});
