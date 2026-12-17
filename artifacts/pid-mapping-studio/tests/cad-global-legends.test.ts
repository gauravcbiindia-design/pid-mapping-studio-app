import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { strFromU8, unzipSync } from 'fflate';
import {
  buildAutoCadDwgRunnerPackage, resolveGlobalLegendStandards, parseLinetypeDefinition,
  type ApprovedRunnerStandard,
} from '../src/lib/pdf-dwg-runner';
import { parseDimensionStyleDefinition, dimensionStyleExtractorLisp } from '../src/lib/cad-dimension-standards';
import { extractNativeDxfStandards, loadPrivateLegendsStandards } from '../src/lib/cad-native-standards';
import { createCadStandardsLibrarySeed, type CadLibraryItem } from '../src/lib/cad-standards';
import { mergeAttributeRules } from '../src/lib/cad-attribute-policy';
import { nativeSymbolDxf } from './fixtures/native-symbol-dxf';
import type { LocalCadSource } from '../src/lib/local-cad-sources';

const dimensions = 'format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=((40 . 1) (41 . 2.5) (140 . 2.8) (3 . "<>; suffix"));resources=((340 . "NARROW"));unsupportedCodes=()';
const standards: ApprovedRunnerStandard[] = [
  ...['f_Pipe_Pri', 'f_Inst', 'f_gen_Text'].map((name) => ({
    name, category: 'layer' as const, detail: `color=${name === 'f_Inst' ? 115 : 240};lineweight=25;linetype=CONTINUOUS`, discipline: 'Shared' as const,
  })),
  { name: 'NARROW', category: 'textStyle', detail: 'font=ARIALN.TTF;height=0;width=1;oblique=0;bigfont=', discipline: 'Shared' },
  { name: 'S1', category: 'textStyle', detail: 'font=ARIALN.TTF;height=2.8;width=1;oblique=0;bigfont=', discipline: 'Shared' },
  { name: 'STANDARD', category: 'textStyle', detail: 'font=txt.shx;height=0;width=1;oblique=0;bigfont=', discipline: 'Shared' },
  { name: 'DIM_LEGEND', category: 'dimensionStyle', detail: dimensions, discipline: 'Shared' },
];

function source(
  id: string,
  master = false,
  discipline: LocalCadSource['discipline'] = 'Shared',
): LocalCadSource {
  return { id, label: `Source CAD ${id}`, category: 'company-standard', discipline,
    format: 'DXF', bytes: 100, standardsMaster: master };
}
function approvedLayer(projectId?: string): CadLibraryItem {
  return {
    id: projectId ? 'override' : 'company-layer', category: 'layer', name: 'EQUIP', summary: '',
    sourceFile: 'SOURCE_LOCAL', sourceKind: 'extracted-dwg', reviewStatus: 'reviewed',
    scope: projectId ? 'project' : 'company', canPromote: false,
    ...(projectId ? { projectId, projectName: 'Project' } : {}),
    fields: [
      { label: 'CAD name', value: 'EQUIP' }, { label: 'Source discipline', value: 'Shared' },
      { label: 'Extracted details', value: 'color=111;lineweight=35;linetype=CONTINUOUS' },
    ],
  };
}

test('approved shared records and linetypes are authoritative, not overwritten by snapshots', () => {
  const input: ApprovedRunnerStandard[] = [
    { name: 'f_gen_Text', category: 'layer', detail: 'color=22;lineweight=35;linetype=CONTINUOUS', discipline: 'Shared' },
    { name: 'HIDDEN2', category: 'linetype', detail: 'patternLength=3;pattern=(2,-1);patternFlags=(0,0)', discipline: 'Shared' },
  ];
  const result = resolveGlobalLegendStandards(input);
  for (const item of input) assert.deepEqual(result.find((row) => row.name === item.name), item);
  assert.deepEqual(resolveGlobalLegendStandards(input, undefined, true), input);
  assert.equal(input[0].detail, 'color=22;lineweight=35;linetype=CONTINUOUS');
});

test('project overrides remain isolated and same-priority conflicts fail', () => {
  const shared = standards[2];
  const override = { ...shared, detail: 'color=12;lineweight=50;linetype=CONTINUOUS', projectId: 'one' };
  assert.equal(resolveGlobalLegendStandards([shared, override], 'one', true)[0].detail, override.detail);
  assert.equal(resolveGlobalLegendStandards([shared, override], 'two', true)[0].detail, shared.detail);
  assert.throws(() => resolveGlobalLegendStandards([shared, { ...shared, detail: 'different' }]), /Conflicting/);
});

test('strict multi-document packages preserve all styles/dimensions and include an exact local manifest', async () => {
  const pdfBytes = new Uint8Array([37, 80, 68, 70]);
  const blob = buildAutoCadDwgRunnerPackage(['one', 'two'].map((projectId, index) => ({
    pageCount: 3, pdfBytes, sourceId: `pdf-${index}`, sourceName: `PDF ${index}`,
    sourceHash: createHash('sha256').update(pdfBytes).digest('hex'), discipline: 'P&ID',
    projectId, requireLegendsLibrary: true,
  })), [], [], standards);
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  const first = strFromU8(files['DOC_01.lsp']);
  const second = strFromU8(files['DOC_02.lsp']);
  for (const script of [first, second]) {
    assert.match(script, /\("S1" 2\.8 1 0 "ARIALN.TTF" ""\)/);
    assert.match(script, /\("STANDARD" 0 1 0 "txt.shx" ""\)/);
    assert.match(script, /CAD_DIMENSION_STANDARD_APPLIED/);
    assert.match(script, /fixed-narrow-style-for-text/);
    const fontWorker = script.slice(script.indexOf('(defun p2dwg01-arial-style-worker'),
      script.indexOf('(defun p2dwg01-arial-style ('));
    if (script === first) {
      assert.match(fontWorker, /\(tblsearch "STYLE" \*p2dwg-approved-text-style-name\*\)/);
      assert.doesNotMatch(fontWorker, /\(tblsearch "STYLE" name\)/);
    }
    assert.match(script, /EVIDENCE=UNIQUE_EXACT_EDE_LABEL_AND_CONNECTED_GEOMETRY/);
    assert.match(script, /primary-pipe-exact-source-layer-p/);
    assert.match(script, /F_PIPE_PRI_SUFFIX/);
    assert.doesNotMatch(script, /\("f_Equip" 80/);
  }
  const manifest = JSON.parse(strFromU8(files['CAD_STANDARDS_MANIFEST.json']));
  assert.equal(manifest.documents.length, 2);
  assert.deepEqual(manifest.documents[0].standards, manifest.documents[1].standards);
  assert.equal(manifest.documents[0].policy, 'STRICT_LEGENDS_LIBRARY');
  assert.deepEqual(manifest.documents[0].counts, { layer: 3, linetype: 0, textStyle: 3, dimensionStyle: 1 });
});

test('strict browser policy refuses missing library layers instead of substituting defaults', () => {
  const pdfBytes = new Uint8Array([37, 80, 68, 70]);
  assert.throws(() => buildAutoCadDwgRunnerPackage([{
    pageCount: 1, pdfBytes, sourceId: 'pdf', sourceName: 'PDF', discipline: 'PFD',
    sourceHash: createHash('sha256').update(pdfBytes).digest('hex'), requireLegendsLibrary: true,
  }]), /LEGENDS_LIBRARY_INCOMPLETE/);
});

test('dimension properties preserve quoted text and reject old partial or executable records', () => {
  const parsed = parseDimensionStyleDefinition('DIM', dimensions);
  assert.deepEqual(parsed.properties.find(([code]) => code === 3), [3, '<>; suffix']);
  assert.deepEqual(parsed.resources, [[340, 'NARROW']]);
  assert.throws(() => parseDimensionStyleDefinition('DIM', 'scale=1;arrowSize=2.5;textHeight=2.8'), /complete DXF/);
  assert.throws(() => parseDimensionStyleDefinition('DIM', dimensions.replace('(40 . 1)', '(40 . 1) (40 . 2)')), /Duplicate/);
  assert.throws(() => parseDimensionStyleDefinition('DIM', dimensions.replace('(41 . 2.5)', '(41 . (progn (exit)))')), /Invalid/);
  assert.throws(() => parseDimensionStyleDefinition('DIM', dimensions.replace('unsupportedCodes=()', 'unsupportedCodes=(999)')), /unsupported/);
  assert.match(dimensionStyleExtractorLisp, /DXF_PROPERTIES_V1/);
});

test('native private source extracts all tables and preserves complete shape-based line definitions', () => {
  const bytes = nativeSymbolDxf();
  const extracted = extractNativeDxfStandards(bytes, source('native'));
  assert.ok(extracted.some((item) => item.category === 'layer' && item.name === 'EQUIP'));
  assert.ok(extracted.some((item) => item.category === 'textStyle' && item.name === 'STANDARD'));
  const shape = extracted.find((item) => item.name === 'SHAPE_LINE');
  assert.ok(shape);
  const parsed = parseLinetypeDefinition(shape.name, shape.detail);
  assert.ok(parsed);
  assert.equal(parsed.segments.find((segment) => segment.kind === 'shape')?.shapeFile, 'ltypeshp.shx');
  const dim = extracted.find((item) => item.category === 'dimensionStyle')!;
  assert.deepEqual(parseDimensionStyleDefinition(dim.name, dim.detail).properties, []);
  assert.deepEqual(parseDimensionStyleDefinition(dim.name, dim.detail.replace('dxfData=()', 'dxfData=nil')
    .replace('unsupportedCodes=()', 'unsupportedCodes=nil')).properties, []);
  assert.ok(extracted.every((item) => item.sourceId === 'native'));
  assert.ok(extracted.every((item) => !JSON.stringify(item).includes('PRIVATE_SOURCE_NAME')));
});

test('Annotative DIMSTYLE XDATA does not block a complete runner package', async () => {
  const annotativeXdata: Array<string | number> = [
    1001, 'AcadAnnotative', 1000, 'AnnotativeData', 1002, '{',
    1070, 1, 1070, 1, 1002, '}',
  ];
  const extracted = extractNativeDxfStandards(
    nativeSymbolDxf({ dimensionStyleName: 'Annotative', dimensionXdata: annotativeXdata }),
    source('annotative'),
  );
  const dimension = extracted.find((item) => item.category === 'dimensionStyle');
  assert.ok(dimension);
  assert.match(dimension.detail, /unsupportedCodes=\(\)/);
  assert.deepEqual(parseDimensionStyleDefinition(dimension.name, dimension.detail), {
    properties: [],
    resources: [[340, 'STANDARD']],
  });

  const pdfBytes = new Uint8Array([37, 80, 68, 70]);
  const blob = buildAutoCadDwgRunnerPackage([{
    pageCount: 1, pdfBytes, sourceId: 'pdf', sourceName: 'PDF',
    sourceHash: createHash('sha256').update(pdfBytes).digest('hex'),
    discipline: 'PFD', requireLegendsLibrary: true,
  }], [], [], [...standards, dimension]);
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  assert.ok(files['DOC_01.lsp']);
  assert.match(strFromU8(files['DOC_01.lsp']), /\("Annotative"/);
});

test('one saved private DXF is automatically reused across projects without copying settings', async () => {
  const library = createCadStandardsLibrarySeed();
  // Old company summaries may be incomplete; the complete private master wins.
  library.companyItems.push(approvedLayer());
  library.projects.one = { projectName: 'One', defaults: {}, items: [approvedLayer('one')] };
  let reads = 0;
  const read = async () => { reads += 1; return nativeSymbolDxf(); };
  const first = await loadPrivateLegendsStandards(library, 'one', 'PFD', [source('master')], read);
  const second = await loadPrivateLegendsStandards(library, 'two', 'PFD', [source('master')], read);
  assert.equal(first.find((item) => item.name === 'EQUIP')?.detail, 'color=111;lineweight=35;linetype=CONTINUOUS');
  assert.notEqual(second.find((item) => item.name === 'EQUIP')?.detail, first.find((item) => item.name === 'EQUIP')?.detail);
  assert.equal(reads, 2);
  assert.equal(library.companyItems.length, 1);
});

test('multiple checked private masters merge records with repeatable conflict precedence', async () => {
  const library = createCadStandardsLibrarySeed();
  await assert.rejects(loadPrivateLegendsStandards(library, undefined, 'PFD',
    [source('one'), source('two')], async () => nativeSymbolDxf()), /LEGENDS_SOURCE_REQUIRED/);
  const ids: string[] = [];
  const merged = await loadPrivateLegendsStandards(library, undefined, 'PFD',
    [source('one', true), source('two', true)], async (id) => {
      ids.push(id);
      return nativeSymbolDxf();
    });
  assert.deepEqual(ids, ['one', 'two']);
  assert.equal(merged.filter((item) => item.name === 'EQUIP' && item.category === 'layer').length, 1);

  const conflictSources = [source('one', true), source('two', true)];
  const layerConflict = await loadPrivateLegendsStandards(library, undefined, 'PFD', conflictSources,
    async (id) => id === 'one' ? nativeSymbolDxf() : nativeSymbolDxf({ layerColors: { EQUIP: 5 } }));
  const winningLayer = layerConflict.find((item) => item.category === 'layer' && item.name === 'EQUIP');
  assert.equal(winningLayer?.detail, 'color=5;lineweight=35;linetype=CONTINUOUS');
  assert.equal(winningLayer?.sourceId, 'two');
  assert.deepEqual(winningLayer?.conflictSourceIds, ['one', 'two']);

  const disciplineSources = [source('specific', true, 'PFD'), source('shared', true, 'Shared')];
  const linetypeConflict = await loadPrivateLegendsStandards(library, undefined, 'PFD', disciplineSources,
    async (id) => nativeSymbolDxf({
      layerLinetypes: { EQUIP: 'TRACE_CUSTOM' },
      linetypes: [{
        name: 'TRACE_CUSTOM',
        description: id,
        pattern: id === 'specific' ? [5, -2] : [7, -3],
      }],
    }));
  const winningLinetype = linetypeConflict.find((item) => item.category === 'linetype' && item.name === 'TRACE_CUSTOM');
  assert.equal(winningLinetype?.sourceId, 'specific');
  assert.match(winningLinetype?.detail ?? '', /description=specific/);
  assert.deepEqual(winningLinetype?.conflictSourceIds, ['specific', 'shared']);
  assert.equal(linetypeConflict.find((item) => item.category === 'layer' && item.name === 'EQUIP')
    ?.detail.includes('linetype=TRACE_CUSTOM'), true);
  const resolved = resolveGlobalLegendStandards(linetypeConflict, undefined, true);
  assert.equal(resolved.find((item) => item.category === 'linetype' && item.name === 'TRACE_CUSTOM')?.sourceId, 'specific');
  assert.equal(parseLinetypeDefinition('TRACE_CUSTOM', winningLinetype?.detail ?? '')?.segments[0].length, 5);
});

test('global attribute schemas inherit into new projects; overrides change only the named tag', () => {
  const global = [
    { attributeTag: 'TAG', edeField: 'itemTag', valueType: 'tag', textZone: 'above' },
    { attributeTag: 'SERVICE', edeField: 'fluidService', valueType: 'text', textZone: 'below' },
  ] as const;
  const override = { attributeTag: 'SERVICE', edeField: 'description', valueType: 'text', textZone: 'inside' } as const;
  assert.deepEqual(mergeAttributeRules([...global], []), global);
  assert.deepEqual(mergeAttributeRules([...global], [override]), [global[0], override]);
  assert.equal(global[1].edeField, 'fluidService');
});
