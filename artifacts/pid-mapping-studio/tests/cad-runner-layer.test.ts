test('checks AutoCAD DXFOUT symbol names before reporting overview export success', async () => {
  const { cadDxfOutputValidationLisp } = await import('../src/lib/cad-dxf-output-validation');
  assertLispParenthesesBalanced(cadDxfOutputValidationLisp);
  assertAutoLispFormsAreWellFormed(cadDxfOutputValidationLisp);
  assert.match(cadDxfOutputValidationLisp, /blank or invalid name/);
  assert.match(cadDxfOutputValidationLisp, /duplicate name/);
  assert.match(cadDxfOutputValidationLisp, /\(close stream\)/);
  assert.doesNotMatch(cadDxfOutputValidationLisp, /entmod|vla-put-|command /);
});
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { strFromU8, unzipSync } from 'fflate';
import { LispArchiveModel } from './helpers/lisp-archive-model';
import {
  approveCadReviewCandidate,
  createCadStandardsLibrarySeed,
  type CadLibraryItem,
  type CadReviewCandidate,
  updateReviewedCadLibraryItem,
} from '../src/lib/cad-standards.ts';
import { CAD_ENTITY_MAPPING_STATUSES } from '../src/lib/cad-mapping-status.ts';
import {
  buildAutoCadDwgRunnerPackage as buildAutoCadDwgRunnerPackageRaw,
  parseLinetypeDefinition,
  parseLinetypePattern,
  resolveBasicLayerColourStandards,
  type PdfPageJob,
  type ApprovedRunnerStandard,
} from '../src/lib/pdf-dwg-runner.ts';
import { validateProjectTitleBlockUpload } from '../src/lib/local-cad-sources.ts';
import { parseValveMaskBoundary } from '../src/lib/valve-mask.ts';
import { createCadPageExecution } from '../src/lib/cad-page-execution.ts';
import {
  CAD_BATCH_RUNNER_BUILD_VERSION,
  CAD_BATCH_RUNNER_DOWNLOAD_FILENAME,
} from '../src/lib/cad-batch-controller.ts';
import { createApprovedBlockReview } from '../src/lib/cad-approved-block-review.ts';
import { createCadBlockAttributes } from '../src/lib/cad-block-attributes.ts';
import { createCadTextReview } from '../src/lib/cad-text-review.ts';
import { createCadTextSnapshot } from '../src/lib/cad-text-snapshot.ts';
import {
  approvedPdfLayerAliases,
  isPrimaryProcessPipeSourceLayer,
} from '../src/lib/cad-pdf-layer-normalization.ts';
import { prepareDirectDxfImport } from '../src/lib/cad-direct-dxf-import';
import { nativeSymbolDxf } from './fixtures/native-symbol-dxf';
import { getSelectedPdfIds } from '../src/lib/pdf-batch-selection';
import {
  matchesCadPageIdentity,
  type CadPageIdentity,
} from '../src/lib/cad-page-identity';

function buildAutoCadDwgRunnerPackage(
  jobs: PdfPageJob[],
  ...rest: Parameters<typeof buildAutoCadDwgRunnerPackageRaw> extends [unknown, ...infer Tail] ? Tail : never
): Blob {
  const withManifestMetadata = jobs.map((job, index) => ({
    ...job,
    sourceId: job.sourceId ?? `test-source-${index + 1}`,
    sourceName: job.sourceName ?? `Test PDF ${index + 1}`,
    sourceHash: job.sourceHash ?? createHash('sha256').update(job.pdfBytes).digest('hex'),
  }));
  return buildAutoCadDwgRunnerPackageRaw(withManifestMetadata, ...rest);
}

test('basic PDF execution bypasses all company setup and mapping but retains import and guarded saving', () => {
  const basic = createCadPageExecution(1, 6, true);
  assertLispParenthesesBalanced(basic);
  assertAutoLispFormsAreWellFormed(basic);
  assert.match(basic, /CONVERSION_MODE\|BASIC_PDF/);
  assert.doesNotMatch(basic, /apply-approved-cad-standards|MAPPING_PREFLIGHT|getkword|review-approved-blocks|normalize-pdf-import-layers|standardize-imported-text|auto-map-|verify-primary-pipe-continuous|finalize-source-layer-states/);
  for (const expected of ['_.-PDFIMPORT', 'PDFIMPORT_DONE', 'calibrate-import',
    'stamp-page', 'verify-job-entities', 'vla-SaveAs', 'SAVEAS_CONFIRMED',
    'DWG_REOPEN_VERIFICATION_PENDING', 'NEEDS_REVIEW']) {
    assert.ok(basic.includes(expected), `basic still includes ${expected}`);
  }
  assert.match(basic, /PDFIMPORT produced no editable CAD geometry/);
  assert.match(basic, /Output already exists\. No DWG was overwritten/);
  assert.match(createCadPageExecution(1, 6), /apply-approved-cad-standards/);
});

test('basic package ignores invalid company assets and standards and includes its own title block and honest manifest', async () => {
  const pdfBytes = new Uint8Array([37, 80, 68, 70]);
  const titleBlockBytes = new TextEncoder().encode('AC1032SYNTHETIC_TITLE_BLOCK');
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 2, pdfBytes, discipline: 'PFD', conversionMode: 'basic',
    requireLegendsLibrary: true, titleBlockGroupId: 'basic-project',
    pageDrawingNames: ['PFD-100', null],
  }], [{
    blockName: 'BROKEN', blockAssetId: 'missing', sourceId: 'missing',
    fallbackCategory: 'valve', targetLayer: '', discipline: 'Shared',
  }], [], [{
    category: 'linetype', name: 'UNLOADABLE', discipline: 'Shared', detail: 'invalid',
  }, {
    category: 'layer', name: 'BROKEN', discipline: 'Shared', detail: 'invalid',
  }], {
    groupId: 'basic-project', workspaceType: 'PFD', titleBlockId: 'basic-title',
    titleBlockPath: 'PROJECT_TITLE_BLOCK.dwg', xrefName: 'P2DWG_PROJECT_TITLE_BLOCK',
    expectedSize: { widthMm: 841, heightMm: 594 }, version: 1, content: titleBlockBytes,
  });
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const script = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(script);
  assertAutoLispFormsAreWellFormed(script);
  assert.doesNotMatch(script, /UNLOADABLE|"BROKEN"/);
  assert.deepEqual([...files['PROJECT_TITLE_BLOCK.dwg']], [...titleBlockBytes]);
  assert.deepEqual([...files['SOURCE_01.pdf']], [...pdfBytes]);
  assert.ok(!Object.keys(files).some((path) => path.startsWith('CAD_SYMBOLS/')));
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json']));
  assert.equal(manifest.pdfs[0].conversionMode, 'BASIC_PDF');
  assert.equal(manifest.pdfs[0].pageOutputs[0].namingStatus, 'DETECTED_LABEL');
  assert.equal(manifest.pdfs[0].pageOutputs[1].namingStatus, 'FALLBACK_REVIEW');
  const standards = JSON.parse(strFromU8(files['CAD_STANDARDS_MANIFEST.json']));
  assert.equal(standards.documents[0].policy, 'BASIC_PDF_NO_COMPANY_MAPPING');
  assert.ok(standards.documents[0].standards.some(
    (standard: ApprovedRunnerStandard) => standard.name === 'f_Pipe_Pri' &&
      /color=240/.test(standard.detail),
  ));
  assert.doesNotMatch(JSON.stringify(standards.documents[0].standards), /BROKEN|UNLOADABLE/);
  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);
  assert.match(readme, /BASIC MODE/);
  assert.match(readme, /No full mapped Legends setup/);
  assert.doesNotMatch(readme, /APPROVED BLOCKS|automatic matcher/);
});

test('basic package applies approved layer colours (ByLayer) and confirmed valve masks without tracing or block DWGs', async () => {
  const pdfBytes = new Uint8Array([37, 80, 68, 70]);
  const valveGeometry = {
    schemaVersion: 1 as const,
    bounds: { minX: -3, minY: -1.5, maxX: 3, maxY: 1.5 },
    basePoint: { x: 0, y: 0 },
    unitsStatus: 'VERIFIED' as const,
    unsupportedEntities: [],
    primitives: [
      {
        type: 'LWPOLYLINE' as const,
        layer: '0',
        transform: [1, 0, 0, 1, 0, 0] as [number, number, number, number, number, number],
        geometry: {
          closed: true,
          vertices: [
            { x: -3, y: -1.5 },
            { x: 3, y: 1.5 },
            { x: 3, y: -1.5 },
            { x: -3, y: 1.5 },
          ],
        },
      },
    ],
  };
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1, pdfBytes, discipline: 'P&ID', conversionMode: 'basic',
    requireLegendsLibrary: true,
  }], [{
    blockName: 'GATE_VALVE', blockAssetId: 'valve-asset-1', sourceId: 'src-1',
    fallbackCategory: 'valve', targetLayer: 'f_Pipe_Inline', discipline: 'Shared',
    wipeoutBoundary: [[-3, -1.5], [0, 0], [3, -1.5], [3, 1.5], [0, 0.1], [-3, 1.5]],
  }], [{
    id: 'valve-asset-1', content: new Uint8Array(0), format: 'DWG',
    geometryDescriptor: valveGeometry,
  }], [{
    category: 'layer', name: 'f_Pipe_Pri', discipline: 'Shared',
    detail: 'color=240;lineweight=-3;linetype=EP',
  }, {
    category: 'layer', name: 'f_Inst', discipline: 'Shared',
    detail: 'color=115;lineweight=25;linetype=CONTINUOUS',
  }, {
    category: 'linetype', name: 'EP', discipline: 'Shared',
    detail: 'invalid-tracing',
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const script = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(script);
  assertAutoLispFormsAreWellFormed(script);
  // Basic mode must not include CAD_SYMBOLS DWG assets or tracing linetype records.
  assert.ok(!Object.keys(files).some((path) => path.startsWith('CAD_SYMBOLS/')));
  assert.doesNotMatch(script, /"EP"|invalid-tracing/);
  // Approved layer colours are present with safe CONTINUOUS metadata.
  assert.match(script, /\("f_Pipe_Pri" 240 -3 "CONTINUOUS"\)/);
  assert.match(script, /\("f_Inst" 115 25 "CONTINUOUS"\)/);
  // Basic execution promotes calibrated fixed-sheet scale to VERIFIED and runs layer colour + confirmed valve mask helpers.
  assert.match(script, /METHOD=BASIC_FIXED_SHEET_TITLE_BLOCK_FIT/);
  assert.match(script, /\(p2dwg01-apply-approved-layer-colours importedEntities\)/);
  assert.match(script, /\(p2dwg01-mask-confirmed-basic-valves importedEntities\)/);
  assert.match(script, /\(= upper "EQUIPMENT"\)/);
  assert.match(script, /\(= upper "INSTRUMENT"\)/);
  assert.match(script, /\(= upper "PIPE_INLINE"\)/);
  assert.match(script, /\(wcmatch upper "\*BORDER\*,\*TITLE\*,\*GRID\*,\*CUTLINE\*,\*REVISION\*,\*REV"\)/);
  assert.match(script, /\(setq \*p2dwg-basic-valve-masks\* '\(\s*\("valve" "GATE_VALVE"/);
  assert.match(script, /BASIC_VALVE_BODY_WIPEOUT/);
  assert.match(script, /APPROVED_LAYER_COLOURS_APPLIED/);
  assert.match(script, /VERIFY_FAILED=/);
  assert.match(script, /BASIC_LAYER_COLOUR_STANDARDS\|COUNT=/);
  assert.match(script, /BASIC_VALVE_MASK_STANDARDS\|COUNT=/);
  const basicMask = script.slice(
    script.indexOf('(defun p2dwg01-mask-confirmed-basic-valves'),
    script.indexOf('(defun p2dwg01-review-approved-blocks'),
  );
  assert.match(script, /defun p2dwg01-valve-axis-line-record-p/);
  assert.match(basicMask, /DRAWORDER" foreground-selection "" "_F"/);
  assert.doesNotMatch(basicMask, /DRAWORDER" source-selection "" "_F"/);
  // Mapped auto-placement also creates a valve wipeout and brings the block to front.
  const autoPlace = script.slice(
    script.indexOf('(defun p2dwg01-auto-place-candidates'),
    script.indexOf('(defun p2dwg01-record-handles'),
  );
  assert.match(autoPlace, /p2dwg01-make-valve-wipeout mask-boundary block-reference output-layer/);
  assert.match(autoPlace, /VALVE_BODY_WIPEOUT/);
  assert.match(autoPlace, /VALVE_MASK=/);
});

test('basic PDF mode includes reviewed global colour defaults and preserves project overrides', async () => {
  const defaults = resolveBasicLayerColourStandards([], 'project-a');
  const defaultColors = new Map(defaults.map((standard) => [
    standard.name,
    standard.detail.match(/(?:^|;)color=(\d+)/i)?.[1],
  ]));
  assert.equal(defaultColors.get('f_Pipe_Pri'), '240');
  assert.equal(defaultColors.get('f_Pipe_Inline'), '60');
  assert.equal(defaultColors.get('f_Equip'), '80');
  assert.equal(defaultColors.get('f_Inst'), '115');
  assert.ok(defaults.every((standard) => /linetype=CONTINUOUS/i.test(standard.detail)));

  const projectOverride: ApprovedRunnerStandard = {
    name: 'f_Pipe_Pri',
    category: 'layer',
    detail: 'color=12;lineweight=25;linetype=DASHED',
    discipline: 'P&ID',
    projectId: 'project-a',
  };
  const resolved = resolveBasicLayerColourStandards([projectOverride], 'project-a');
  assert.equal(resolved.find((standard) => standard.name === 'f_Pipe_Pri')?.detail,
    'color=12;lineweight=25;linetype=CONTINUOUS');

  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1,
    pdfBytes: new Uint8Array([37, 80, 68, 70]),
    discipline: 'P&ID',
    conversionMode: 'basic',
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const script = strFromU8(files['DOC_01.lsp']);
  const manifest = JSON.parse(strFromU8(files['CAD_STANDARDS_MANIFEST.json']));
  assert.match(script, /\("f_Pipe_Pri" 240 -3 "CONTINUOUS"\)/);
  assert.ok(manifest.documents[0].standards.some(
    (standard: ApprovedRunnerStandard) => standard.name === 'f_Pipe_Pri' &&
      /color=240/.test(standard.detail),
  ));
});

test('PDF import layers never imply approved layer identity', () => {
  assert.deepEqual(
    approvedPdfLayerAliases(['f_Equip', 'f_Inst', 'f_Pipe_Inline', 'f_Misc']),
    [],
  );
  assert.deepEqual(
    approvedPdfLayerAliases(['EQUIP', 'f_Equip', 'INST', 'f_Inst']),
    [],
  );
});

test('primary process pipe linework maps separately from symbols and generic PDF layers', async () => {
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_ProcessLine(Main)'), true);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_ProcessLine(Sub)'), true);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF5_ProcessLine(Main)'), true);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_Geometry'), false);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_UtylityLine'), false);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_Capillary'), false);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_Electricity'), false);
  assert.equal(isPrimaryProcessPipeSourceLayer('PDF_f_Pipe_Inline'), false);

  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 10, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [],
    [],
    [],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const execution = createCadPageExecution(1, 10);
  const mapping = lisp.slice(
    lisp.indexOf('(defun p2dwg01-auto-map-primary-pipe-lines'),
    lisp.indexOf('(defun p2dwg01-pdf-layer-sources'),
  );

  assert.match(lisp, /\("f_Pipe_Pri" 240 -3 "CONTINUOUS"\)/);
  assert.match(mapping, /"LINE" "LWPOLYLINE" "POLYLINE" "ARC"/);
  assert.match(mapping, /"BYLAYER"/);
  assert.match(mapping, /setq target-layer "f_Pipe_Pri"/);
  assert.match(mapping, /TARGET_LINETYPE=CONTINUOUS/);
  assert.match(mapping, /GEOMETRY=UNCHANGED/);
  assert.match(mapping, /GENERIC_PDF_GEOMETRY_LEFT_VISIBLE/);
  assert.doesNotMatch(mapping, /getkword|getint|getstring/);
  assert.ok(
    execution.indexOf('review-approved-blocks importedEntities') <
      execution.indexOf('auto-map-primary-pipe-lines importedEntities'),
    'pipe line mapping runs after scale-aware block review',
  );
});

test('runner writes reviewable OCR text with Arial Narrow without removing original outlines', async () => {
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1,
    pdfBytes: new Uint8Array([37, 80, 68, 70]),
    discipline: 'P&ID',
    reviewTextSpansByPage: [[{
      text: 'FIC-201',
      x: 0.2,
      y: 0.3,
      width: 0.05,
      height: 0.01,
      confidence: 93,
      source: 'OCR',
    }]],
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assert.match(lisp, /"P2DWG_ARIAL_NARROW_GLOBAL"/);
  assert.match(lisp, /"PDF_TEXT_REVIEW"/);
  assert.match(lisp, /"FIC-201" 0\.2 0\.3 0\.05 0\.01 93 "OCR"/);
  assert.match(lisp, /LOW_CONFIDENCE_SKIPPED/);
  assert.match(lisp, /ORIGINAL_GEOMETRY=UNCHANGED/);
  assert.match(lisp, /review-text-string-pairs/);
  assert.match(lisp, /editable-text-excluding-review/);
  assert.match(lisp, /PDF_TEXT_REVIEW/);
});

test('exact imported primary-pipe layers map to Continuous without touching generic geometry or symbols', async () => {
  for (const name of ['PDF_f_Pipe_Pri', 'PDF2_f_Pipe_Pri', 'pdf103_f_pipe_pri']) {
    assert.equal(isPrimaryProcessPipeSourceLayer(name), true, name);
  }
  for (const name of ['PDF_Geometry', 'PDF2_0', 'PDF_f_Pipe_Inline', 'PDF_f_Inst', 'PDF_f_Pipe_Pri_NOTES']) {
    assert.equal(isPrimaryProcessPipeSourceLayer(name), false, name);
  }
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 3, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const source = strFromU8(files['DOC_01.lsp']);
  const model = new LispArchiveModel(source);
  model.set('*p2dwg-scale-status*', 'VERIFIED');
  model.set('*p2dwg-approved-layers*', [['f_Pipe_Pri', 240, 25, 'CONTINUOUS']]);
  model.addLayer('f_Pipe_Pri', 240);
  for (const [handle, layer, type] of [
    ['PIPE_A', 'PDF_f_Pipe_Pri', 'LINE'],
    ['PIPE_B', 'PDF2_f_Pipe_Pri', 'LWPOLYLINE'],
    ['ALREADY_TARGET', 'f_Pipe_Pri', 'LINE'],
    ['GENERIC', 'PDF_Geometry', 'LINE'],
    ['BLOCK', 'PDF_f_Pipe_Pri', 'INSERT'],
    ['CLOSED', 'PDF_f_Pipe_Pri', 'LWPOLYLINE'],
  ]) {
    model.addLayer(layer);
    model.addEntity(handle, layer, type);
    model.setEntityField(handle, 6, 'PDF_IMPORT');
    model.setEntityField(handle, 62, 7);
    model.setEntityField(handle, 420, 0xffffff);
    model.setEntityField(handle, 10, [100, 200, 0]);
    model.setEntityField(handle, 11, [300, 200, 0]);
  }
  model.setEntityField('CLOSED', 70, 1);
  model.setEntityField('L:f_Pipe_Pri', 6, 'DASHED');
  const selection = model.selection('PIPE_A', 'PIPE_B', 'ALREADY_TARGET', 'GENERIC', 'BLOCK', 'CLOSED');
  assert.equal(model.invoke('p2dwg01-primary-pipe-exact-source-layer-p', ['PDF103_f_Pipe_Pri']), true);
  assert.equal(model.invoke('p2dwg01-primary-pipe-exact-source-layer-p', ['PDF_f_Pipe_Pri_NOTES']), null);
  assert.equal(model.invoke('p2dwg01-auto-map-primary-pipe-lines', [selection]), 2);
  assert.equal(model.invoke('p2dwg01-verify-primary-pipe-continuous', [selection]), true);
  assert.equal(model.entityField('L:f_Pipe_Pri', 6), 'CONTINUOUS');
  for (const handle of ['PIPE_A', 'PIPE_B', 'ALREADY_TARGET']) {
    assert.equal(model.layer(handle), 'f_Pipe_Pri');
    assert.equal(model.entityField(handle, 6), 'BYLAYER');
    assert.equal(model.entityField(handle, 62), 256);
    assert.equal(model.entityField(handle, 370), -1);
    assert.equal(model.entityField(handle, 420), null);
    assert.deepEqual(model.entityField(handle, 10), [100, 200, 0]);
    assert.deepEqual(model.entityField(handle, 11), [300, 200, 0]);
  }
  for (const handle of ['GENERIC', 'BLOCK', 'CLOSED']) {
    assert.equal(model.entityField(handle, 6), 'PDF_IMPORT');
    assert.notEqual(model.layer(handle), 'f_Pipe_Pri');
  }
  assert.ok(model.events.some((event) => event.includes('PRIMARY_PIPE_CONTINUITY_VERIFIED')));
  const execution = createCadPageExecution('p2dwg01');
  assert.ok(execution.indexOf('finalize-source-layer-states') < execution.indexOf('verify-primary-pipe-continuous'));
  assert.ok(execution.indexOf('verify-primary-pipe-continuous') < execution.indexOf('SAVE_OUTPUT_PREFLIGHT'));
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
});

test('reviewed pipe segments inherit approved colours without changing unmatched geometry or title blocks', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ]);
  const source = strFromU8(unzipSync(new Uint8Array(await zip.arrayBuffer()))['DOC_01.lsp']);
  const model = new LispArchiveModel(source);
  model.addLayer('f_Pipe_Pri', 240);
  for (const handle of ['REVIEWED', 'UNMATCHED', 'TITLE']) {
    model.addEntity(handle, 'PDF_Geometry', handle === 'TITLE' ? 'INSERT' : 'LINE');
    model.setEntityField(handle, 62, 7);
    model.setEntityField(handle, 420, 0xffffff);
    model.setEntityField(handle, 430, 'white');
    model.setEntityField(handle, 10, [10, 20, 0]);
    model.setEntityField(handle, 11, [50, 20, 0]);
  }
  assert.equal(model.invoke('p2dwg01-set-reviewed-line-layer', ['REVIEWED', 'f_Pipe_Pri']), true);
  assert.equal(model.layer('REVIEWED'), 'f_Pipe_Pri');
  assert.equal(model.entityField('REVIEWED', 62), 256);
  assert.equal(model.entityField('REVIEWED', 420), null);
  assert.equal(model.entityField('REVIEWED', 430), null);
  assert.equal(model.entityField('REVIEWED', 6), 'BYLAYER');
  assert.equal(model.entityField('REVIEWED', 370), -1);
  assert.deepEqual(model.entityField('REVIEWED', 10), [10, 20, 0]);
  assert.deepEqual(model.entityField('REVIEWED', 11), [50, 20, 0]);
  assert.equal(model.hasPageLink('REVIEWED'), true);
  assert.equal(model.invoke('p2dwg01-set-reviewed-line-layer', ['TITLE', 'f_Pipe_Pri']), null);
  for (const handle of ['UNMATCHED', 'TITLE']) {
    assert.equal(model.layer(handle), 'PDF_Geometry');
    assert.equal(model.entityField(handle, 420), 0xffffff);
  }
  assert.equal(model.invoke('p2dwg01-set-reviewed-line-layer', ['UNMATCHED', 'MISSING']), null);
  model.failMove = 'UNMATCHED';
  assert.equal(model.invoke('p2dwg01-set-reviewed-line-layer', ['UNMATCHED', 'f_Pipe_Pri']), null);
  const tagging = source.slice(source.indexOf('(defun p2dwg01-tag-pipe-runs'), source.indexOf('(defun p2dwg01-calibrate-import'));
  assert.match(tagging, /not \(p2dwg01-set-reviewed-line-layer entity layer-name\)/);
  assert.match(tagging, /did not inherit its approved layer appearance; this page will not be saved/);
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
});

test('approved block internals inherit company layers, including nested content, without styling XREFs', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ]);
  const source = strFromU8(unzipSync(new Uint8Array(await zip.arrayBuffer()))['DOC_01.lsp']);
  const model = new LispArchiveModel(source);
  model.set('*p2dwg-approved-layers*', [['f_Equip', 80, -3, 'CONTINUOUS'], ['f_Equip_Int', 74, -3, 'HIDDEN2']]);
  for (const [handle, layer, type] of [
    ['HEAD', '0', 'BLOCK'], ['BODY', '0', 'LINE'], ['NESTED', '0', 'INSERT'],
    ['UNKNOWN', 'UnreviewedDetail', 'INSERT'], ['END', '0', 'ENDBLK'],
    ['CHILD_HEAD', '0', 'BLOCK'], ['INTERNAL', 'f_Equip_Int', 'ARC'], ['CHILD_END', '0', 'ENDBLK'],
    ['XREF_HEAD', '0', 'BLOCK'], ['TITLE', 'f_Equip', 'LINE'], ['XREF_END', '0', 'ENDBLK'],
  ]) {
    model.addEntity(handle, layer, type);
    model.setEntityField(handle, 62, 7);
    model.setEntityField(handle, 420, 0xffffff);
    model.setEntityField(handle, 430, 'white');
    model.setEntityField(handle, 10, [12, 34, 0]);
  }
  model.setEntityField('NESTED', 2, 'CHILD');
  model.setEntityField('UNKNOWN', 2, 'TITLE_XREF');
  model.setEntityField('XREF_HEAD', 70, 4);
  const blocks: Record<string, string> = { MAIN: 'HEAD', CHILD: 'CHILD_HEAD', TITLE_XREF: 'XREF_HEAD' };
  model.mockFunction('tblsearch', (table, name) => table === 'BLOCK' && blocks[name]
    ? model.invoke('entget', [blocks[name]]) : null);
  model.mockFunction('tblobjname', (table, name) => table === 'BLOCK' ? blocks[name] ?? null : null);
  assert.equal(model.invoke('p2dwg01-style-approved-block-definition', ['MAIN', null]), true);
  for (const handle of ['BODY', 'NESTED', 'INTERNAL']) {
    assert.equal(model.entityField(handle, 62), 256);
    assert.equal(model.entityField(handle, 420), null);
    assert.equal(model.entityField(handle, 430), null);
    assert.equal(model.entityField(handle, 6), 'BYLAYER');
    assert.equal(model.entityField(handle, 370), -1);
    assert.deepEqual(model.entityField(handle, 10), [12, 34, 0]);
    assert.equal(model.hasPageLink(handle), true);
  }
  assert.equal(model.layer('INTERNAL'), 'f_Equip_Int');
  assert.equal(model.entityField('UNKNOWN', 420), 0xffffff);
  assert.equal(model.invoke('p2dwg01-style-approved-block-definition', ['TITLE_XREF', null]), null);
  assert.equal(model.entityField('TITLE', 420), 0xffffff);
  assert.equal(model.invoke('p2dwg01-style-approved-block-definition', ['MAIN', ['MAIN']]), null);
  model.mockFunction('entmod', () => null);
  assert.equal(model.invoke('p2dwg01-style-approved-block-definition', ['MAIN', null]), null);
  const insert = source.slice(source.indexOf('(defun p2dwg01-insert-approved-block'),
    source.indexOf('(defun p2dwg01-insert-approved-block') + 3000);
  assert.match(insert, /style-approved-block-definition/);
  assert.match(insert, /vla-Delete/);
  assert.ok(model.events.some(event => event.includes('APPROVED_BLOCK_APPEARANCE_VERIFIED')));
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
});

test('primary pipe continuity blocks final save if known piping was not mapped or the target layer cannot be fixed', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ]);
  const source = strFromU8(unzipSync(new Uint8Array(await zip.arrayBuffer()))['DOC_01.lsp']);
  const model = new LispArchiveModel(source);
  model.set('*p2dwg-scale-status*', 'VERIFIED');
  model.set('*p2dwg-approved-layers*', [['f_Pipe_Pri', 240, 25, 'CONTINUOUS']]);
  model.addLayer('f_Pipe_Pri', 240);
  model.addEntity('UNMAPPED', 'PDF_f_Pipe_Pri');
  assert.throws(() => model.invoke('p2dwg01-verify-primary-pipe-continuous', [model.selection('UNMAPPED')]), /remained on its PDF source layer/);
  assert.ok(!model.events.some((event) => event.includes('PRIMARY_PIPE_CONTINUITY_VERIFIED')));
  model.mockFunction('p2dwg01-set-layer-standard', () => null);
  assert.throws(() => model.invoke('p2dwg01-verify-primary-pipe-continuous', [model.selection()]), /could not be set to Continuous/);
});

test('iComputerLink signal geometry maps to f_Inst and inherits continuous color 115', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const execution = createCadPageExecution(1, 1);
  const mapping = lisp.slice(
    lisp.indexOf('(defun p2dwg01-auto-map-software-signal-lines'),
    lisp.indexOf('(defun p2dwg01-auto-map-primary-pipe-lines'),
  );
  const linetypeMatch = lisp.slice(
    lisp.indexOf('(defun p2dwg01-software-signal-linetype-p'),
    lisp.indexOf('(defun p2dwg01-software-signal-geometry-data'),
  );

  assert.match(lisp, /\("f_Inst" 115 -3 "CONTINUOUS"\)/);
  assert.match(linetypeMatch, /ICOMPUTERLINK/);
  assert.match(mapping, /"LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE"/);
  assert.match(mapping, /setq target-layer "f_Inst"/);
  assert.match(mapping, /TARGET_LINETYPE=CONTINUOUS/);
  assert.match(mapping, /GEOMETRY=UNCHANGED/);
  assert.doesNotMatch(mapping, /assoc 62 data|source-layer.*SIGNAL/);
  assert.ok(
    execution.indexOf('review-approved-blocks importedEntities') <
      execution.indexOf('auto-map-software-signal-lines importedEntities') &&
      execution.indexOf('auto-map-software-signal-lines importedEntities') <
      execution.indexOf('auto-map-primary-pipe-lines importedEntities'),
    'signal mapping follows scale-aware block review and precedes pipe remapping',
  );
});

test('an approved f_Pipe_Pri record keeps its color and weight but forces continuous linetype', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [],
    [],
    [{
      name: 'f_Pipe_Pri',
      category: 'layer',
      detail: 'color=240;lineweight=25;linetype=VERY-LONG-DASH',
      discipline: 'Shared',
    }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assert.match(lisp, /\("f_Pipe_Pri" 240 25 "CONTINUOUS"\)/);
  assert.doesNotMatch(lisp, /VERY-LONG-DASH/);
});

test('runner applies verified shared Legends layer colors and complete base linetypes by default', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assert.match(lisp, /\("f_Pipe_Pri" 240 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /\("f_Pipe_Inline" 60 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /\("f_Equip" 80 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /\("f_Inst" 115 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /\("f_Elec" 115 -3 "HIDDEN2"\)/);
  assert.match(lisp, /\("f_gen_Text" 50 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /\("f_Vendor" 164 -3 "CENTER2"\)/);
  assert.match(lisp, /\("f_Batt_Lim" 194 -3 "PHANTOM2"\)/);
  assert.match(lisp, /CAD_LAYER_STANDARD_APPLIED/);
  assert.match(lisp, /CAD_LINETYPE_STANDARD_APPLIED/);
  assert.match(lisp, /4\.7625/);
  assert.match(lisp, /28\.575/);
  assert.match(lisp, /31\.75/);

  const linetypeHelper = lisp.slice(
    lisp.indexOf('(defun p2dwg01-ensure-linetype'),
    lisp.indexOf('(defun p2dwg01-put-group'),
  );
  assert.match(linetypeHelper, /\(setq existing \(tblobjname "LTYPE" name\)\)/);
  assert.match(linetypeHelper, /\(setq updated \(entget existing\)\)/);
  assert.doesNotMatch(linetypeHelper, /\(setq existing \(tblsearch "LTYPE" name\)\)/);
});

test('project-scoped Legends layer overrides remain authoritative', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{
      pageCount: 1,
      pdfBytes: new Uint8Array([37, 80, 68, 70]),
      discipline: 'P&ID',
      projectId: 'client-project',
    }],
    [],
    [],
    [{
      name: 'f_Elec',
      category: 'layer',
      detail: 'color=22;lineweight=25;linetype=CONTINUOUS',
      discipline: 'P&ID',
      projectId: 'client-project',
    }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assert.match(lisp, /\("f_Elec" 22 25 "CONTINUOUS"\)/);
});

test('runner uses approved Legends Arial Narrow style and verified text-layer color with ByLayer properties', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [],
    [],
    [
      { name: 'f_gen_Text', category: 'layer', detail: 'color=7;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
      { name: 'ARIAL_NARROW', category: 'textStyle', detail: 'font=ARIALN.TTF;height=0;width=1;oblique=0;bigfont=', discipline: 'Shared' },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assert.match(lisp, /\*p2dwg-approved-text-style-name\* "ARIAL_NARROW"/);
  assert.match(lisp, /\*p2dwg-approved-text-layer-name\* "f_gen_Text"/);
  assert.match(lisp, /\("f_gen_Text" 7 -3 "CONTINUOUS"\)/);
  assert.match(lisp, /put-group 62 256 data/);
  assert.match(lisp, /put-group 6 "BYLAYER" data/);
  assert.match(lisp, /put-group 370 -1 data/);
  assert.throws(() => buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [],
    [],
    [{ name: 'f_gen_Text', category: 'layer', detail: 'color=7;linetype=CONTINUOUS', discipline: 'Shared' }],
  ), /layer/i);
});

test('runner supplies fixed global Arial Narrow when Legends has no approved variable-height style', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [],
    [],
    [{ name: 'f_gen_Text', category: 'layer', detail: 'color=7;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
  assert.match(lisp, /\*p2dwg-approved-text-style-name\* "P2DWG_ARIAL_NARROW_GLOBAL"/);
  assert.match(lisp, /\*p2dwg-approved-text-style-source\* "GLOBAL_USER_APPROVED_DEFAULT"/);
  assert.match(lisp, /\("P2DWG_ARIAL_NARROW_GLOBAL" 0 1 0 "arialn\.ttf" ""\)/);
  assert.match(lisp, /vl-catch-all-apply 'vla-SetFont/);
  assert.match(lisp, /list style "Arial Narrow" :vlax-false :vlax-false 0 0/);
  assert.match(lisp, /"ARIAL NARROW"/);
  assert.match(lisp, /ARIAL_NARROW_TEXT_STYLE/);
  assert.match(lisp, /defun p2dwg01-find-text-font/);
  assert.match(lisp, /getenv "WINDIR"/);
  assert.match(lisp, /getenv "LOCALAPPDATA"/);
  assert.match(lisp, /Microsoft\\\\Windows\\\\Fonts/);
  assert.match(lisp, /find-text-font \(nth 4 style\)/);
  assert.match(lisp, /Windows Fonts folders/);
  assert.match(lisp, /\*p2dwg-approved-text-layer-name\* "f_gen_Text"/);
  assert.match(lisp, /TEXT_STYLE_SOURCE=/);
  assert.ok(lisp.indexOf('apply-approved-cad-standards') < lisp.indexOf('(p2dwg01-run-pdfimport pdfPath page)'));
});

test('runner uses Legends Arial Narrow for output text and preserves legacy library style records', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [],
    [],
    [
      { name: 'f_gen_Text', category: 'layer', detail: 'color=7;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
      { name: 'LEGACY_ARIAL', category: 'textStyle', detail: 'font=arial.ttf;height=0;width=1;oblique=0;bigfont=', discipline: 'Shared' },
      { name: 'LEGENDS_NARROW', category: 'textStyle', detail: 'font=arialn.ttf;height=0;width=1;oblique=0;bigfont=', discipline: 'Shared' },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assert.match(lisp, /\*p2dwg-approved-text-style-name\* "LEGENDS_NARROW"/);
  assert.match(lisp, /\("LEGENDS_NARROW" 0 1 0 "arialn\.ttf" ""\)/);
  const textStyleTable = lisp.match(/\*p2dwg-approved-text-styles\* '\(([\s\S]*?)\)\)/)?.[1] ?? '';
  assert.match(textStyleTable, /"LEGACY_ARIAL"[^)]*"arial\.ttf"/i);
});

test('AutoCAD runner preserves PDF source layer/color until a geometry match is confirmed', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [],
    [],
    [
      { name: 'f_Equip', category: 'layer', detail: 'color=80;lineweight=35;linetype=CONTINUOUS', discipline: 'PFD' },
      { name: 'f_Inst', category: 'layer', detail: 'color=9;lineweight=25;linetype=CONTINUOUS', discipline: 'PFD' },
      { name: 'f_Pipe_Inline', category: 'layer', detail: 'color=60;lineweight=35;linetype=CONTINUOUS', discipline: 'PFD' },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assertLispParenthesesBalanced(lisp);
  assert.match(lisp, /PDF_SOURCE_LAYER_PRESERVED/);
  assert.match(lisp, /PDF_LAYER_NORMALIZATION_SKIPPED\|/);
  assert.match(lisp, /MODE=UNCHANGED_UNTIL_GEOMETRY_MATCH/);
  assert.match(lisp, /LAYER_COLOR=UNCHANGED/);
  assert.match(lisp, /put-group 62 256 updated/);
  assert.match(lisp, /\(member \(car pair\) '\(420 430\)\)/);
  assert.match(lisp, /defun p2dwg01-set-layer-standard \(name color weight linetype \/ layer-entity data updated verified\)/);
  assert.match(lisp, /setq layer-entity \(tblobjname "LAYER" name\)/);
  assert.match(lisp, /setq data \(entget layer-entity\)/);
  assert.match(lisp, /verified \(entget layer-entity\)/);
  assert.match(lisp, /normalize-pdf-import-layers importedEntities/);
  assert.match(lisp, /PDF_IMPORTED_HATCH_APPEARANCE_PRESERVED/);
  assert.match(lisp, /AUTO_SOURCE_ARCHIVED/);
  assert.match(lisp, /P2DWGAUTO/);
  assert.match(lisp, /preserve-imported-hatch-appearance selection/);
  assert.doesNotMatch(lisp, /make-imported-hatches-transparent|PDF_IMPORTED_HATCHES_TRANSPARENT/);
  assert.match(lisp, /standardize-imported-text importedEntities nil/);
  const normalization = lisp.split('(defun p2dwg01-normalize-pdf-import-layers')[1].split('\n(defun ')[0];
  assert.match(normalization, /PDF_SOURCE_LAYER_PRESERVED/);
  assert.doesNotMatch(normalization, /put-group 8|put-group 62|preserve-pdf-source-layer|approved-layer/);
});

test('direct DXF assets are inserted into the output DWG without a symbol-open preparation script', async () => {
  const library = createCadStandardsLibrarySeed();
  library.reviewCandidates = [];
  const prepared = prepareDirectDxfImport({
    id: 'native-source', label: 'Source CAD 004', category: 'company-standard', discipline: 'PFD', format: 'DXF', bytes: 1,
  }, nativeSymbolDxf(), library);
  const asset = prepared.assets[0];
  assert.ok(asset);
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' }],
    [{ blockName: 'PUMP', blockAssetId: asset.id, sourceId: 'native-source', fallbackCategory: 'equipment', targetLayer: 'EQUIP', discipline: 'Shared' }],
    [{ id: asset.id, content: asset.content, format: 'DXF', geometryDescriptor: asset.geometryDescriptor }],
    [{ name: 'EQUIP', category: 'layer', discipline: 'Shared', detail: 'color=3;lineweight=35;linetype=CONTINUOUS' }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  assert.deepEqual(files['CAD_SYMBOLS/SYMBOL_001.dxf'], asset.content);
  assert.equal(Object.keys(files).some((name) => name.endsWith('.dwg')), false, 'DXF bytes must never be renamed to .dwg');
  assert.equal(files['PREPARE_CAD_SYMBOLS.lsp'], undefined);
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  const pageWorker = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assertLispParenthesesBalanced(pageWorker);
  assertAutoLispFormsAreWellFormed(pageWorker);
  assert.match(controller, /defun p2dwg-start/);
  assert.doesNotMatch(controller, /PREPARE_CAD_SYMBOLS|p2dwg-start-ready|_.OPEN/);
  assert.match(pageWorker, /Required complex linetype font/);
  assert.match(pageWorker, /CAD_SYMBOLS\/SYMBOL_001\.dxf/);
  assert.match(pageWorker, /DIRECT_IMPORT_REQUEST/);
  assert.match(pageWorker, /DIRECT_IMPORT_CONFIRMED/);
  assert.match(pageWorker, /FAILED: direct block import/);
  assert.match(pageWorker, /FAILED: required SHX font missing/);
  assert.match(pageWorker, /ltypeshp\.shx/i);
  assert.match(pageWorker, /vla-InsertBlock/);
  assert.match(pageWorker, /\(\("PATH" \. 1\) \("CURVE" \. 1\)\)/);
  assert.match(pageWorker, /AUTO_BLOCK_PLACED/);
  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);
  assert.match(readme, /inserted directly into the final page drawing as\s+a native Block Reference/i);
  assert.doesNotMatch(readme, /opens each generated symbol DXF/i);
  assert.doesNotMatch(strFromU8(files['CAD_SYMBOLS/SYMBOL_001.dxf']), /PRIVATE_SOURCE|PRIVATE_UNRELATED/);
});

test('whole-page block scan matches normalized geometry and archives only validated high-confidence matches', () => {
  const source = createApprovedBlockReview('p2dwg01');
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
  const scan = source.slice(source.indexOf('(defun p2dwg01-review-approved-blocks'));
  assert.match(scan, /while \(< index \(sslength imported\)\)/);
  assert.match(scan, /selection-bounds \(ssadd entity\)/);
  assert.match(scan, /geometry-properties data/);
  assert.match(source, /CAD_GEOMETRY_V1/);
  assert.match(source, /polylineVertices/);
  assert.match(scan, /candidate-groups/);
  assert.match(source, /POSSIBLE_EXTERNAL_STUBS/);
  assert.match(source, /STATUS=REVIEW_REQUIRED/);
  assert.match(scan, /AUTO_MATCH=GEOMETRY_TOPOLOGY/);
  assert.match(scan, /record-mapping active-imported "NEEDS_REVIEW" "AUTO-GEOMETRY-MATCH" nil/);
  assert.match(scan, /text contents, layers and color are excluded/i);
  assert.match(source, /AUTO_BLOCK_PLACED/);
  assert.match(source, /NO_UNIQUE_HIGH_CONFIDENCE_LIBRARY_MATCH/);
  assert.match(source, /\|bestScore=/);
  assert.match(source, /\|secondScore=/);
  assert.match(source, /\|cloudResidual=/);
  assert.match(source, /\|aspectSimilarity=/);
  assert.match(source, /0\.90\)/);
  assert.match(source, /DRAWORDER/);
  assert.match(source, /archive-auto-matched-source/);
  assert.match(source, /CONFIRMED_GEOMETRY_BLOCK/);
  assert.match(source, /ATTRIBUTES=PENDING_EDE/);
  assert.match(source, /SCALE_VERIFIED/);
  assert.ok(scan.indexOf('(p2dwg01-validate-reference-sizes active-imported)') <
    scan.indexOf('(p2dwg01-auto-place-candidates document active-imported)'));
  assert.doesNotMatch(
    source.slice(source.indexOf('(defun p2dwg01-rank-auto-symbols'), source.indexOf('(defun p2dwg01-oriented-bounds-size')),
    /auto-source-target-layer-compatible-p|source-layer-suffix|assoc 62|assoc 420/,
  );
  assert.match(source, /source=VISIBLE/);
  assert.ok(source.indexOf('(setq candidate-id (strcat "C-"') <
    source.indexOf('(list candidate-id members group-bounds)'));
  assert.doesNotMatch(source, /archive-replaced-source/);
  const execution = createCadPageExecution(1, 1);
  assert.match(execution, /AUTOCAD_GEOMETRY_SCAN\.log/);
  assert.ok(execution.indexOf('collect-imported-entities beforeEntity') <
    execution.indexOf('review-approved-blocks importedEntities'));
  assert.match(execution, /AUTO_SYMBOL_REVIEW/);
  assert.doesNotMatch(execution, /review-unsupported importedEntities/);
  assert.match(execution, /raw-only test\? \[Yes\/No\] <No>/);
  assert.match(execution, /calibrate-import importedEntities scaleFactor scaleMode/);
  assert.match(execution, /review-approved-blocks importedEntities/);
});

test('whole-page geometry inventory is generated for both PFD and P&ID jobs', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [
      { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
      { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' },
    ],
    [],
    [],
    [],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));

  for (const filename of ['DOC_01.lsp', 'DOC_02.lsp']) {
    const lisp = strFromU8(files[filename]);
    assert.match(lisp, /review-approved-blocks importedEntities/);
    assert.match(lisp, /AUTOCAD_GEOMETRY_SCAN\.log/);
    assert.match(lisp, /AUTO_MATCH=GEOMETRY_TOPOLOGY/);
    assert.match(lisp, /AUTO_BLOCK_PLACED/);
    const automaticRank = lisp.slice(
      lisp.indexOf('(defun p2dwg01-rank-auto-symbols'),
      lisp.indexOf('(defun p2dwg01-oriented-bounds-size'),
    );
    assert.doesNotMatch(automaticRank, /auto-source-target-layer-compatible-p/);
    assert.match(lisp, /auto-selection-source-layers source-selection/);
    assert.match(lisp, /\/= name "0"\)\s+\(not \([^)]+-pdf-source-layer-p name\)\)/);
    assert.match(lisp, /BORDER\*,ELEC,MISC,VENDOR/);
  }
});

test('generated whole-page scan preserves source text and source entities while withholding replacement', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [{
      blockName: 'PUMP-01',
      blockAssetId: 'block-asset-1',
      fallbackCategory: 'pump',
      targetLayer: 'PUMP-EQUIPMENT',
      discipline: 'P&ID',
      sourceId: 'drawing-1',
    }],
    [{ id: 'block-asset-1', content: new Uint8Array([1, 2, 3]) }],
    [{
      name: 'PUMP-EQUIPMENT',
      category: 'layer',
      detail: 'color=3;lineweight=25;linetype=CONTINUOUS',
      discipline: 'P&ID',
    }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const scanStart = lisp.indexOf('(defun p2dwg01-review-approved-blocks');
  const scanEnd = lisp.indexOf('(defun p2dwg01-text-content', scanStart);
  const scan = lisp.slice(scanStart, scanEnd);

  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
  assert.match(lisp, /AUTOCAD_GEOMETRY_SCAN\.log/);
  assert.match(lisp, /CANDIDATE\|/);
  assert.match(lisp, /CAD_GEOMETRY_V1/);
  assert.match(scan, /WHOLE_PAGE_GEOMETRY_SCAN_COMPLETED/);
  assert.match(scan, /"NEEDS_REVIEW" "AUTO-GEOMETRY-MATCH"/);
  assert.doesNotMatch(scan, /\(assoc 1\b|\(cons 1\b|entmod|entdel|vla-InsertBlock|ERASE/i);
});

test('runner packages a local geometry index for approved blocks without exposing project IDs', async () => {
  const descriptor = {
    schemaVersion: 1 as const,
    blockName: 'PUMP_A',
    unitsCode: null,
    basePoint: { x: 0, y: 0, z: 0 },
    bounds: { minX: 0, minY: 0, maxX: 8, maxY: 6 },
    width: 8,
    height: 6,
    aspectRatio: 8 / 6,
    primitiveCounts: { LINE: 1 },
    primitives: [{
      type: 'LINE' as const,
      transform: [1, 0, 0, 1, 0, 0] as [number, number, number, number, number, number],
      geometry: { vertices: [{ x: 0, y: 0, z: 0 }, { x: 8, y: 0, z: 0 }] },
    }],
    nestedInsertCount: 0,
    unsupportedEntities: [],
    transformPolicy: {
      allowedRotationsDegrees: null,
      mirrorAllowed: null,
      uniformScalingAllowed: null,
      nonUniformScalingAllowed: null,
      status: 'UNSPECIFIED_REQUIRES_REVIEW' as const,
    },
  };
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD', projectId: 'private-project-id' }],
    [{
      blockName: 'PUMP_A',
      blockAssetId: 'asset-1',
      fallbackCategory: 'pump',
      targetLayer: 'EQUIPMENT',
      discipline: 'PFD',
      sourceId: 'source-1',
      projectId: 'private-project-id',
    }],
    [{ id: 'asset-1', content: new Uint8Array([1, 2, 3]), geometryDescriptor: descriptor }],
    [{ name: 'EQUIPMENT', category: 'layer', detail: 'color=3;lineweight=25;linetype=CONTINUOUS', discipline: 'PFD' }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const index = JSON.parse(strFromU8(files['CAD_BLOCK_GEOMETRY_INDEX.json'])) as {
    localOnly: boolean;
    blocks: Array<{
      indexStatus: string;
      geometry: { schemaVersion: number };
      projectScope: string;
      targetLayerRules: string | null;
    }>;
    note: string;
  };

  assert.equal(index.localOnly, true);
  assert.equal(index.blocks[0].indexStatus, 'INDEXED');
  assert.equal(index.blocks[0].geometry.schemaVersion, 1);
  assert.equal(index.blocks[0].projectScope, 'project');
  assert.match(index.blocks[0].targetLayerRules ?? '', /color=3/);
  assert.match(index.note, /not validated match signatures/i);
  assert.doesNotMatch(strFromU8(files['CAD_BLOCK_GEOMETRY_INDEX.json']), /private-project-id/);
});

test('loose text is classified, copied, font-standardized and validated before its source is archived', () => {
  const source = createCadTextReview('p2dwg01');
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
  assert.match(source, /TEXT.*MTEXT/);
  assert.match(source, /vla-Copy/);
  assert.match(source, /choose-text-record/);
  assert.match(source, /Classify final text/);
  assert.match(source, /Confirm this text belongs/);
  assert.match(source, /archive-text source final/);
  assert.match(source, /duplicate-tag-p/);
  assert.match(source, /HEIGHT=PRESERVED/);
  assert.match(source, /\*p2dwg-approved-text-layer-name\*/);
  assert.match(source, /No manual layer choice or guessed default/);
  assert.doesNotMatch(source, /put-group (40|41|50|51)|strip-text-overrides/);
  assert.doesNotMatch(source, /EXPLODE/i);
});

test('block attribute AutoLISP has balanced and well-formed generated expressions', () => {
  const source = createCadBlockAttributes('p2dwg01');
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
  assert.match(source, /instrument-tag-pair-position-p/);
});

test('reviewed text styles keep numeric values and require actual fonts instead of silent substitution', async () => {
  const standards: ApprovedRunnerStandard[] = [{
    name: 'NOTES', category: 'textStyle', discipline: 'PFD',
    detail: 'font=sample.shx;bigfont=large.shx;height=2.5;width=0.8;oblique=0.1',
  }];
  const jobs = [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' as const }];
  const zip = buildAutoCadDwgRunnerPackage(jobs, [], [], standards);
  const helper = strFromU8(unzipSync(new Uint8Array(await zip.arrayBuffer()))['DOC_01.lsp']);
  assertLispParenthesesBalanced(helper);
  assertAutoLispFormsAreWellFormed(helper);
  assert.match(helper, /\("NOTES" 2\.5 0\.8 0\.1 "sample.shx" "large.shx"\)/);
  assert.match(helper, /Font substitution is not allowed/);
  assert.match(helper, /tblobjname "STYLE"/);
  assert.doesNotMatch(helper, /atof \(nth [123] style\)/);
  assert.throws(() => buildAutoCadDwgRunnerPackage(jobs, [], [], [{ ...standards[0], detail: 'height=2.5' }]), /has no font/);
  assert.throws(() => buildAutoCadDwgRunnerPackage(jobs, [], [], [{ ...standards[0], detail: 'font=sample.shx;width=0' }]), /invalid width/);
});

test('incompatible unreviewed valve definitions do not break an unrelated discipline package', () => {
  assert.doesNotThrow(() => buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ], [{
    blockName: 'other', blockAssetId: 'other', fallbackCategory: 'valve', targetLayer: 'other',
    discipline: 'P&ID', sourceId: 'other',
  }]));
});

function reviewedLayer(name: string, discipline: 'PFD' | 'P&ID' | 'Shared'): CadLibraryItem {
  return {
    id: `layer-${name}`,
    category: 'layer',
    name: `Layer · ${name}`,
    summary: '',
    sourceFile: 'local source',
    sourceKind: 'extracted-dwg',
    scope: 'company',
    reviewStatus: 'reviewed',
    canPromote: false,
    fields: [
      { label: 'CAD name', value: name },
      { label: 'Source discipline', value: discipline },
    ],
  };
}

function symbolCandidate(discipline: 'PFD' | 'P&ID' | 'Shared' = 'P&ID'): CadReviewCandidate {
  return {
    id: 'symbol-candidate',
    proposedScope: 'company',
    sourceGroup: 'local-source',
    status: 'needs-review',
    item: {
      id: 'symbol-candidate',
      category: 'symbol',
      name: 'Block · PUMP-01',
      summary: '',
      sourceFile: 'local source',
      sourceKind: 'extracted-dwg',
      scope: 'company',
      reviewStatus: 'needs-review',
      canPromote: false,
      fields: [
        { label: 'Block asset ID', value: 'block-asset-1' },
        { label: 'Block name', value: 'PUMP-01' },
        { label: 'Source drawing ID', value: 'drawing-1' },
        { label: 'Source discipline', value: discipline },
      ],
    },
  };
}

function assertLispParenthesesBalanced(source: string): void {
  let depth = 0;
  let inString = false;
  let inComment = false;
  let escaped = false;
  for (const char of source) {
    if (inComment) {
      if (char === '\n') inComment = false;
      continue;
    }
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === ';') inComment = true;
    else if (char === '"') inString = true;
    else if (char === '(') depth += 1;
    else if (char === ')') {
      depth -= 1;
      assert.ok(depth >= 0, 'AutoLISP closes a parenthesis before opening it');
    }
  }
  assert.equal(inString, false, 'AutoLISP ends outside a string');
  assert.equal(depth, 0, 'AutoLISP parentheses are balanced');
}

function assertAutoLispFormsAreWellFormed(source: string): void {
  type LispNode = string | { kind: 'string' } | LispNode[];
  const tokens: Array<string | { kind: 'string' }> = [];
  let index = 0;

  while (index < source.length) {
    const char = source[index];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    if (char === ';') {
      while (index < source.length && source[index] !== '\n') index += 1;
      continue;
    }
    if (char === '(' || char === ')' || char === "'") {
      tokens.push(char);
      index += 1;
      continue;
    }
    if (char === '"') {
      index += 1;
      let escaped = false;
      while (index < source.length) {
        const current = source[index];
        index += 1;
        if (escaped) escaped = false;
        else if (current === '\\') escaped = true;
        else if (current === '"') break;
      }
      tokens.push({ kind: 'string' });
      continue;
    }

    const start = index;
    while (
      index < source.length &&
      !/\s/.test(source[index]) &&
      !['(', ')', "'", '"', ';'].includes(source[index])
    ) {
      index += 1;
    }
    tokens.push(source.slice(start, index));
  }

  let cursor = 0;
  const readExpression = (): LispNode => {
    const token = tokens[cursor++];
    assert.notEqual(token, undefined, 'AutoLISP expression is complete');
    if (token === '(') {
      const values: LispNode[] = [];
      while (tokens[cursor] !== ')') {
        assert.notEqual(tokens[cursor], undefined, 'AutoLISP list is closed');
        values.push(readExpression());
      }
      cursor += 1;
      return values;
    }
    if (token === "'") return ['quote', readExpression()];
    assert.notEqual(token, ')', 'AutoLISP does not close a list before opening it');
    return token as LispNode;
  };

  const validate = (node: LispNode): void => {
    if (!Array.isArray(node)) return;
    if (node[0] === 'setq') {
      assert.ok(node.length >= 3 && node.length % 2 === 1, 'setq must contain complete variable/value pairs');
    }
    if (node[0] === 'if') {
      assert.ok(
        node.length === 3 || node.length === 4,
        `if must contain a condition, then-expression, and optional else-expression: ${JSON.stringify(node).slice(0, 500)}`,
      );
    }
    node.forEach(validate);
  };

  while (cursor < tokens.length) validate(readExpression());
}

test('extracted symbols cannot be approved without an already approved compatible non-zero layer', () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems.push(reviewedLayer('PUMP-EQUIPMENT', 'P&ID'));
  library.reviewCandidates.push(symbolCandidate());

  assert.throws(
    () => approveCadReviewCandidate(library, 'symbol-candidate', 'company', [
      { label: 'Fallback category', value: 'pump' },
      { label: 'Target CAD layer', value: '0' },
    ]),
    /compatible non-zero CAD layer/,
  );
  assert.throws(
    () => approveCadReviewCandidate(library, 'symbol-candidate', 'company', [
      { label: 'Fallback category', value: 'pump' },
      { label: 'Target CAD layer', value: 'UNKNOWN-LAYER' },
    ]),
    /compatible non-zero CAD layer/,
  );
});

test('extracted symbols can be approved on a reviewed layer matching their discipline', () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems.push(reviewedLayer('PUMP-EQUIPMENT', 'P&ID'));
  library.reviewCandidates.push(symbolCandidate());

  const approved = approveCadReviewCandidate(library, 'symbol-candidate', 'company', [
    { label: 'Fallback category', value: 'pump' },
    { label: 'Target CAD layer', value: 'PUMP-EQUIPMENT' },
  ]);

  assert.equal(approved.companyItems.find((item) => item.id === 'symbol-candidate')
    ?.fields.find((field) => field.label === 'Target CAD layer')?.value, 'PUMP-EQUIPMENT');
  assert.equal(approved.reviewCandidates[0].status, 'approved');
});

test('valve mask outline is required at approval and can be updated after approval', () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems.push(reviewedLayer('PIPE_INLINE', 'P&ID'));
  library.reviewCandidates.push(symbolCandidate());

  assert.throws(
    () => approveCadReviewCandidate(library, 'symbol-candidate', 'company', [
      { label: 'Fallback category', value: 'valve' },
      { label: 'Target CAD layer', value: 'PIPE_INLINE' },
    ]),
    /reviewed valve-body mask outline is required/,
  );

  const approved = approveCadReviewCandidate(library, 'symbol-candidate', 'company', [
    { label: 'Fallback category', value: 'valve' },
    { label: 'Target CAD layer', value: 'PIPE_INLINE' },
    { label: 'Wipeout mask boundary', value: '-2,0; 0,1; 2,0; 0,-1' },
  ]);
  assert.equal(
    approved.companyItems.find((item) => item.id === 'symbol-candidate')
      ?.fields.find((field) => field.label === 'Wipeout mask boundary')?.value,
    '-2,0; 0,1; 2,0; 0,-1',
  );

  const updated = updateReviewedCadLibraryItem(approved, 'symbol-candidate', [
    { label: 'Wipeout mask boundary', value: '-1,0; 0,0.5; 1,0; 0,-0.5' },
  ]);
  assert.equal(
    updated.companyItems.find((item) => item.id === 'symbol-candidate')
      ?.fields.find((field) => field.label === 'Wipeout mask boundary')?.value,
    '-1,0; 0,0.5; 1,0; 0,-0.5',
  );
  assert.equal(updated.auditTrail[0].action, 'Reviewed valve mask updated');
});

test('AutoCAD runner keeps approved blocks as INSERT references and assigns the approved layer', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [{
      blockName: 'PUMP-01',
      blockAssetId: 'block-asset-1',
      fallbackCategory: 'pump',
      targetLayer: 'PUMP-EQUIPMENT',
      discipline: 'P&ID',
      sourceId: 'drawing-1',
    }],
    [{ id: 'block-asset-1', content: new Uint8Array([1, 2, 3]) }],
    [{
      name: 'PUMP-EQUIPMENT',
      category: 'layer',
      detail: 'color=3;lineweight=25;linetype=CONTINUOUS',
      discipline: 'P&ID',
    }],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const batchRunner = strFromU8(files['RUN_BATCH.lsp']);

  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
  assertLispParenthesesBalanced(batchRunner);
  assertAutoLispFormsAreWellFormed(batchRunner);
  assert.match(lisp, /\("pump" "SYMBOL_001" "CAD_SYMBOLS\/SYMBOL_001\.dwg" "PUMP-EQUIPMENT" nil "block-asset-1" \(\) nil nil nil\)/);
  assert.match(lisp, /vla-InsertBlock/);
  assert.match(lisp, /ACDBBLOCKREFERENCE/);
  assert.match(lisp, /set-insert-layer entity layer-name/);
  assert.match(lisp, /put-group 8 layer-name updated/);
  assert.match(lisp, /put-group 62 256 updated/);
  assert.match(lisp, /put-group 6 "BYLAYER" updated/);
  assert.match(lisp, /put-group 370 -1 updated/);
  assert.match(lisp, /\(entmod updated\)/);
  assert.match(lisp, /Does this approved block exactly match item/);
  assert.match(lisp, /Do you want to replace any PDF-imported symbols with approved Legends Library blocks/);
  assert.match(lisp, /category-for-source-layer/);
  assert.match(lisp, /\(\(equal suffix "EQUIP"\) "equipment"\)/);
  assert.match(lisp, /\(\(equal suffix "INST"\) "instrument"\)/);
  assert.match(lisp, /\(\(equal suffix "PIPE_INLINE"\) "inline component"\)/);
  assert.match(lisp, /Choose the matching approved block/);
  assert.match(lisp, /source geometry and fills for ONE symbol at a time/);
  assert.match(lisp, /category-for-source-layers/);
  assert.match(lisp, /choose-source-category/);
  assert.match(lisp, /pdf-source-layer-p entity-source-layer/);
  assert.match(lisp, /BLOCK_REVIEW_SKIPPED/);
  assert.match(lisp, /BLOCK_SELECTION_CONFIRMED/);
  assert.match(lisp, /"CONFIRMED_BLOCK_MAPPING"/);
  assert.match(lisp, /record-mapping\s+\(ssadd fallback\)\s+\(if exact-match-confirmed "CONFIRMED" "NEEDS_REVIEW"\)/);
  assert.match(lisp, /AUTOCAD_ENTITY_MAP\.log/);
  assert.match(lisp, /"RAW" "CANDIDATE" "MATCHED" "CONFIRMED" "UNMATCHED" "NEEDS_REVIEW"/);
  assert.match(lisp, /vla-Delete \(list block-reference\)/);
  assert.doesNotMatch(lisp, /command "_.ERASE" selection/);
  assert.doesNotMatch(lisp, /"_.-INSERT"/);
  assert.doesNotMatch(lisp, /EXPLODE/i);
});

test('simulated AutoCAD insert creates a BlockReference, fits it to source bounds, and assigns its approved layer', async () => {
  const { model, lisp } = await sourceArchiveSample();
  model.addLayer('f_Equip', 80);

  const bounds = [
    [0, 0, 2, 4],
    [0, 0, 10, 20],
    [15, 20, 25, 40],
  ];
  const insertCalls: unknown[][] = [];
  const xScales: number[] = [];
  const yScales: number[] = [];
  let updatedInsertionPoint: unknown;

  model.mockFunction('vla-get-ModelSpace', () => 'MODEL_SPACE');
  model.mockFunction('vlax-3d-point', (point) => point);
  model.mockFunction('vla-InsertBlock', (...args) => {
    insertCalls.push(args);
    model.addEntity('INSERTED', '0', 'INSERT');
    return 'VLA_INSERTED';
  });
  model.mockFunction('vlax-vla-object->ename', () => 'INSERTED');
  model.mockFunction('vla-get-ObjectName', () => 'AcDbBlockReference');
  model.mockFunction('ssadd', (entity) => model.selection(entity as string));
  model.mockFunction('vla-put-XScaleFactor', (_object, value) => {
    xScales.push(value as number);
    return true;
  });
  model.mockFunction('vla-put-YScaleFactor', (_object, value) => {
    yScales.push(value as number);
    return true;
  });
  model.mockFunction('vla-get-InsertionPoint', () => [0, 0, 0]);
  model.mockFunction('vla-put-InsertionPoint', (_object, point) => {
    updatedInsertionPoint = point;
    return true;
  });
  model.mockFunction('p2dwg01-selection-bounds', () => bounds.shift() ?? null);
  // Definition traversal has its own executable nested-block regression above.
  model.mockFunction('p2dwg01-style-approved-block-definition', () => true);
  model.mockFunction('distance', (left, right) => Math.hypot(
    left[0] - right[0],
    left[1] - right[1],
  ));
  model.mockFunction('type', () => null);
  model.mockFunction('listp', (value) => Array.isArray(value));
  model.mockFunction('/', (left, right) => left / right);
  model.mockFunction('min', Math.min);
  model.mockFunction('max', Math.max);

  const result = model.invoke('p2dwg01-insert-approved-block', [
    'DOCUMENT',
    'CAD_SYMBOLS/SYMBOL_001.dwg',
    [0, 0, 0],
    [15, 20, 25, 40],
    0.25,
    'f_Equip',
    'PUMP-01',
    'block-asset-1',
    [],
  ]);

  assert.equal(result, 'INSERTED');
  assert.equal(model.entityField('INSERTED', 0), 'INSERT');
  assert.equal(model.layer('INSERTED'), 'f_Equip');
  assert.deepEqual(insertCalls, [[
    'MODEL_SPACE',
    [0, 0, 0],
    'CAD_SYMBOLS/SYMBOL_001.dwg',
    1,
    1,
    1,
    0.25,
  ]]);
  assert.deepEqual(xScales, [5]);
  assert.deepEqual(yScales, [5]);
  assert.deepEqual(updatedInsertionPoint, [15, 20, 0]);
  assert.ok(model.events.some((event) =>
    event.startsWith('DIRECT_IMPORT_CONFIRMED|block-asset-1|PUMP-01|f_Equip|SCALE=5')),
  );

  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
});

test('runner captures generic raw handles and requires a post-scale tolerance check before saving', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const pageExecution = lisp.slice(
    lisp.indexOf('(defun p2dwg01-run-page'),
    lisp.indexOf('(defun c:PDF2DWG01'),
  );
  const calibration = lisp.slice(
    lisp.indexOf('(defun p2dwg01-calibrate-import'),
    lisp.indexOf('(defun p2dwg01-cloud-vertices'),
  );

  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
  assert.deepEqual(CAD_ENTITY_MAPPING_STATUSES, [
    'RAW', 'CANDIDATE', 'MATCHED', 'CONFIRMED', 'UNMATCHED', 'NEEDS_REVIEW',
  ]);
  assert.ok(pageExecution.indexOf('collect-imported-entities beforeEntity') <
    pageExecution.indexOf('record-mapping importedEntities "RAW"'));
  assert.match(lisp, /AUTOCAD_ENTITY_MAP\.log/);
  assert.match(lisp, /entity-type/);
  assert.match(calibration, /SCALE_APPLIED/);
  assert.match(calibration, /TITLE_BLOCK_FRAME_ALIGNMENT_VERIFICATION_FAILED/);
  assert.match(calibration, /"_.SCALE"/);
  assert.match(calibration, /TARGET_SHEET_MM=841x594/);
  assert.match(calibration, /p2dwg-title-block-bounds/);
  assert.match(calibration, /"_.MOVE"/);
  assert.match(calibration, /PDF_PAGE_PLAN_NOT_FIT_TO_TITLE_BLOCK/);
  assert.match(calibration, /scaleFactor\)\)/);
  assert.match(calibration, /pageOrigin scaleFactor/);
  assert.match(calibration, /targetPageMinX/);
  assert.match(calibration, /FIT_MODE=PAGE_SIZE_UNIFORM_CENTERED/);
  assert.match(calibration, /TITLE_BLOCK_XREF_DOES_NOT_MATCH_FIXED_SHEET/);
  assert.match(calibration, /TOLERANCE_PERCENT=0\.5/);
  assert.doesNotMatch(calibration, /PAGE_ASPECT_DOES_NOT_MATCH_TITLE_BLOCK|scaleX \(/);
  const batchController = strFromU8(files['RUN_BATCH.lsp']);
  assert.match(batchController, /p2dwg-title-block-bounds/);
  assert.match(batchController, /defun p2dwg-com-point-list/);
  assert.match(batchController, /vl-catch-all-apply 'vlax-variant-value/);
  assert.match(batchController, /vl-catch-all-apply 'vlax-safearray->list/);
  assert.doesNotMatch(batchController, /vlax-safearray->list \(vlax-variant-value minPoint\)/);
  assert.match(lisp, /defun p2dwg01-com-point-list/);
  assert.match(lisp, /p2dwg01-com-point-list low/);
  assert.match(lisp, /p2dwg01-com-point-list high/);
  assert.match(batchController, /More than one project title-block XREF/);
  assert.doesNotMatch(calibration, /MANUAL_REFERENCE|SOURCE_SCALE_AUTO/);
  assert.doesNotMatch(calibration, /getkword|getpoint|Instrument12|Valve6|Valve3/);
  assert.doesNotMatch(calibration, /"CALIBRATED"/);
  assert.ok(pageExecution.indexOf('calibrate-import importedEntities') <
    pageExecution.indexOf('(vla-SaveAs currentDoc outputPath)'));
  assert.ok(pageExecution.indexOf('Final DWG save blocked') <
    pageExecution.indexOf('(vla-SaveAs currentDoc outputPath)'));
  assert.match(files['README_LOCAL_AUTOCAD.txt'] && strFromU8(files['README_LOCAL_AUTOCAD.txt']),
    /failed or unverified check stops that page/i);
  assert.match(files['README_LOCAL_AUTOCAD.txt'] && strFromU8(files['README_LOCAL_AUTOCAD.txt']),
    /12 x 12 mm instrument.*6 x 3 mm valve/s);
  assert.match(files['README_LOCAL_AUTOCAD.txt'] && strFromU8(files['README_LOCAL_AUTOCAD.txt']),
    /PDFIMPORT starts in native PDF-inch units/);
  assert.match(files['README_LOCAL_AUTOCAD.txt'] && strFromU8(files['README_LOCAL_AUTOCAD.txt']),
    /Equipment keeps its depicted proportions/);
});

test('fixed-sheet scale remains primary when optional references are absent, but detected conflicts fail', () => {
  const source = createApprovedBlockReview('p2dwg01');
  assertLispParenthesesBalanced(source);
  assertAutoLispFormsAreWellFormed(source);
  const validation = source.slice(
    source.indexOf('(defun p2dwg01-validate-reference-sizes'),
    source.indexOf('(defun p2dwg01-handle-overlap-p'),
  );

  assert.match(validation, /fixed-sheet scale was not applied successfully/);
  assert.match(validation, /SCALE_REFERENCE_CROSSCHECK_SKIPPED/);
  assert.match(validation, /REFERENCE_MATCH_NOT_UNIQUE/);
  assert.match(validation, /REFERENCE_SIZE_CONFLICTS_WITH_FIXED_SHEET/);
  assert.match(validation, /SCALE_REFERENCE_CROSSCHECK_SUMMARY/);
  assert.match(validation, /APPROVED_TEXT_HEIGHT_REFERENCE_MISMATCH/);
  assert.match(validation, /SCALE_REFERENCE_VALIDATION_SKIPPED/);
  assert.match(validation, /TITLE_BLOCK_XREF_CHECK=PASS/);
  assert.match(validation, /TITLE_BLOCK_XREF_VERIFIED=TRUE/);
  assert.doesNotMatch(validation, /NO_INDEPENDENT_SCALE_REFERENCE_PASSED/);
  assert.match(validation, /setq \*p2dwg-scale-status\* "VERIFIED"/);
});

test('PDF text snapshots include numbered import layers and warn when records are incomplete', () => {
  const snapshot = createCadTextSnapshot('p2dwg01');
  assertLispParenthesesBalanced(snapshot);
  assertAutoLispFormsAreWellFormed(snapshot);
  assert.match(snapshot, /p2dwg01-pdf-source-layer-p layer/);
  assert.match(snapshot, /SOURCE_TEXT=/);
  assert.match(snapshot, /TEXT_SNAPSHOT_WARNING/);
  assert.match(snapshot, /INCOMPLETE_TEXT_RECORDS/);
  assert.match(snapshot, /\(open path "w"\)/);
  assert.doesNotMatch(snapshot, /wcmatch \(strcase layer\) "PDF_\*"/);
});

test('batch reset removes only its prior PDF source layers and keeps working copies out of the completed set', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 2, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assert.match(controller, /PDF_LAYER_RESET\|REMOVED=/);
  assert.match(controller, /PDF_DONE_/);
  assert.match(controller, /vla-Delete \(list layer\)/);
  assert.match(controller, /still contains entities after the prior page cleanup/);
  assert.match(controller, /FAILED_WORKING_COPY_RETAINED/);
  assert.match(controller, /WORKING_COPY_REMOVED/);
  assert.match(controller, /p2dwg-untrack-working-copy/);
  const queue = controller.slice(
    controller.indexOf('(defun p2dwg-run-queue'),
    controller.indexOf('(defun p2dwg-start'),
  );
  assert.ok(queue.indexOf('(p2dwg-clear-owned-pdf-layers ownedPdfLayers)') <
    queue.indexOf('(load (nth 2 job)'));
  assert.match(queue, /PAGE_PDF_SOURCE_LAYERS\|jobId=/);
  assert.match(queue, /priorPdfLayers=0/);
  assert.match(queue, /BATCH_STARTED\|ISOLATED_PAGE_CONTEXTS\|PDF_LAYERS_RESET_PER_PAGE/);
  assert.match(CAD_BATCH_RUNNER_BUILD_VERSION, /2026\.12\.17\.02$/);
});

test('runner refuses layer 0 or a target layer missing from the page standards', () => {
  const baseSymbol = {
    blockName: 'PUMP-01',
    blockAssetId: 'block-asset-1',
    fallbackCategory: 'pump',
    targetLayer: 'PUMP-EQUIPMENT',
    discipline: 'P&ID' as const,
    sourceId: 'drawing-1',
  };
  const job = [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' as const }];
  const asset = [{ id: 'block-asset-1', content: new Uint8Array([1, 2, 3]) }];

  assert.throws(
    () => buildAutoCadDwgRunnerPackage(job, [{ ...baseSymbol, targetLayer: '0' }], asset, []),
    /non-zero target CAD layer/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(job, [baseSymbol], asset, []),
    /not included in this runner page/,
  );
});

test('batch stays in one blank working drawing and keeps one output filename per PDF page', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [13, 2, 101].map((pageCount) => ({
      pageCount, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' as const,
    })),
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assert.match(controller, /\(p2dwg-start '\(\("01" "SOURCE_01\.pdf" "test-source-1" "Test PDF 1" "[a-f0-9]{64}" 13 \(/);
  assert.match(controller, /"SOURCE_02\.pdf" "test-source-2" "Test PDF 2"/);
  assert.match(controller, /"SOURCE_03\.pdf" "test-source-3" "Test PDF 3"/);
  assert.doesNotMatch(controller, /vla-Add|vla-Activate|vla-Close|vla-PostCommand|vla-SendCommand/);
  assert.match(controller, /\(vl-catch-all-apply 'apply\s+\(list worker\s+\(list \(nth 4 job\) \(nth 1 job\) \(nth 5 job\)\s+pageScaleFactor pageScaleMode jobId sourceId/);
  assert.match(controller, /single working drawing/);
  assert.match(controller, /\(repeat pageCount/);
  assert.match(controller, /nth \(1- page\) \(nth 6 spec\)/);

  for (const [index, count] of [13, 2, 101].entries()) {
    const token = String(index + 1).padStart(2, '0');
    const helper = strFromU8(files[`DOC_${token}.lsp`]);
    assertLispParenthesesBalanced(helper);
    assertAutoLispFormsAreWellFormed(helper);
    assert.match(helper, new RegExp(`defun p2dwg${token}-run-page`));
    assert.match(helper, new RegExp(`\\(list '\\(\\(${index + 1} ${count}\\)\\) pdfPath\\)`));
    assert.doesNotMatch(helper, /vla-Add .*Documents|vla-Activate|vla-Close/);
    assert.doesNotMatch(helper, /\(error\s/);
    assert.match(helper, /vla-get-ActiveDocument/);
  }
});

test('four selected PDFs keep manifest hashes, sources, page jobs, and outputs distinct', async () => {
  const pdfs = ['pump', 'vessel', 'valve', 'instrument'].map((name, index) => {
    const pdfBytes = new TextEncoder().encode(`%PDF-${name}-${index}`);
    return {
      pageCount: 1,
      pdfBytes,
      discipline: 'P&ID' as const,
      sourceId: `source-id-${index + 1}`,
      sourceName: `PDF ${index + 1}`,
      originalName: `${name}-drawing.pdf`,
      sourceHash: createHash('sha256').update(pdfBytes).digest('hex'),
    };
  });
  const zip = buildAutoCadDwgRunnerPackage(pdfs);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json'])) as {
    schemaVersion: number;
    runnerBuildVersion: string;
    pdfs: Array<{
      sourceId: string;
      sourceFile: string;
      originalName: string;
      originalAlias: string;
      sha256: string;
      pageCount: number;
    }>;
  };

  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.runnerBuildVersion, CAD_BATCH_RUNNER_BUILD_VERSION);
  assert.match(CAD_BATCH_RUNNER_DOWNLOAD_FILENAME, new RegExp(CAD_BATCH_RUNNER_BUILD_VERSION));
  assert.match(CAD_BATCH_RUNNER_DOWNLOAD_FILENAME, /\.zip$/);
  assert.equal(manifest.pdfs.length, 4);
  for (const [index, entry] of manifest.pdfs.entries()) {
    const token = String(index + 1).padStart(2, '0');
    const sourceFile = `SOURCE_${token}.pdf`;
    assert.equal(entry.sourceId, pdfs[index].sourceId);
    assert.equal(entry.sourceFile, sourceFile);
    assert.equal(entry.originalName, pdfs[index].originalName);
    assert.equal(entry.originalAlias, pdfs[index].sourceName);
    assert.equal(entry.pageCount, 1);
    assert.equal(entry.sha256, createHash('sha256').update(files[sourceFile]).digest('hex'));
    assert.deepEqual([...files[sourceFile]], [...pdfs[index].pdfBytes]);
  }

  const controller = strFromU8(files['RUN_BATCH.lsp']);
  const verifier = strFromU8(files['VERIFY_BATCH.ps1']);
  const pageWorker = strFromU8(files['DOC_01.lsp']);
  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);
  assert.match(verifier, /Get-FileHash .*SHA256/);
  assert.match(verifier, /if \(\$actualHash -ine \[string\]\$entry\.sha256\) \{ \$hashOverrideCount\+\+ \}/);
  assert.match(verifier, /\$verifiedHashes \+= "\$expectedFile\|\$actualHash"/);
  assert.match(verifier, /WriteAllLines\(\$verifiedHashesPath/);
  assert.match(verifier, /if \(-not \(Test-Path -LiteralPath \$sourcePath -PathType Leaf\)\) \{ throw "\$expectedFile is missing" \}/);
  assert.doesNotMatch(verifier, /throw "SHA-256 mismatch/);
  assert.match(verifier, /Runner build mismatch/);
  assert.match(verifier, /manifest\.runnerBuildVersion -cne \$ExpectedRunnerBuildVersion/);
  assert.match(verifier, /originalAlias/);
  assert.match(controller, new RegExp(`\\*p2dwg-runner-build-version\\* "${CAD_BATCH_RUNNER_BUILD_VERSION}"`));
  assert.match(controller, /RUNNER_BUILD\\|version=/);
  assert.match(controller, /p2dwg-verify-batch-package directory \(length documentSpecs\) \*p2dwg-runner-build-version\*/);
  assert.match(controller, /p2dwg-read-verified-source-hashes/);
  assert.match(controller, /actualHash \(cdr \(assoc \(strcase sourceFile\) verifiedHashes\)\)/);
  assert.match(controller, /\(nth 3 spec\)\s+actualHash \(nth 5 spec\) \(nth 6 spec\)/);
  assert.match(controller, /SHA256_OVERRIDE\|sourceFile=/);
  assert.doesNotMatch(controller, /getkword .*SHA-256/);
  assert.match(controller, /-ExpectedRunnerBuildVersion " expectedBuildVersion/);
  assert.match(readme, new RegExp(`Runner build: ${CAD_BATCH_RUNNER_BUILD_VERSION}`));
  assert.match(readme, /Outlined letters remain unchanged vector geometry/);
  assert.match(readme, /PDF_TEXT_REVIEW/);
  assert.ok(controller.indexOf('p2dwg-verify-batch-package') <
    controller.indexOf('(p2dwg-run-queue (reverse queue)'));
  assert.match(controller, /Select SOURCE_01\.pdf from the extracted batch folder/);
  assert.equal((controller.match(/Select SOURCE_01\.pdf from the extracted batch folder/g) ?? []).length, 1);
  assert.match(controller, /JOB_START\|jobId=/);
  assert.match(controller, /sourceSha256=/);
  assert.match(controller, /outputDwg=/);
  for (let index = 1; index <= 4; index += 1) {
    const token = String(index).padStart(2, '0');
    assert.match(controller, new RegExp(`"SOURCE_${token}\\.pdf"`));
    assert.match(controller, new RegExp(`"source-id-${index}"`));
  }
  assert.match(controller, /"SOURCE_" token "_P"/);
  assert.match(controller, /nth \(1- page\) \(nth 6 spec\)/);
  assert.match(controller, /\(if \(findfile \(nth 5 job\)\)/);
  assert.match(pageWorker, /Output already exists\. No DWG was overwritten/);
});

test('multi-page PDFs produce a unique job and DWG path for every page', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    {
      pageCount: 2,
      pdfBytes: new TextEncoder().encode('%PDF-two-pages'),
      discipline: 'PFD',
      sourceId: 'multi-a',
      sourceName: 'two-page.pdf',
    },
    {
      pageCount: 3,
      pdfBytes: new TextEncoder().encode('%PDF-three-pages'),
      discipline: 'PFD',
      sourceId: 'multi-b',
      sourceName: 'three-page.pdf',
    },
    {
      pageCount: 120,
      pdfBytes: new TextEncoder().encode('%PDF-120-pages'),
      discipline: 'PFD',
      sourceId: 'multi-c',
      sourceName: '120-page.pdf',
    },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json'])) as {
    pdfs: Array<{ pageCount: number }>;
  };

  assert.deepEqual(manifest.pdfs.map((entry) => entry.pageCount), [2, 3, 120]);
  assert.match(controller, /SOURCE_" token "_P" \(p2dwg-pad page 3\)/);
  assert.match(controller, /nth \(1- page\) \(nth 6 spec\)/);
  assert.match(controller, /\(repeat pageCount/);
  assert.match(controller, /p2dwg-assert-unique-page-outputs queue/);
  assert.match(controller, /p2dwg-verify-output-set allJobs logPath/);
  assert.match(controller, /OUTPUT_SET_VERIFIED\\|files=/);
  assert.match(controller, /QUEUE_VERIFIED\\|jobs=/);
  assert.match(controller, /"SOURCE_01\.pdf" "multi-a"/);
  assert.match(controller, /"SOURCE_02\.pdf" "multi-b"/);
  assert.match(controller, /"SOURCE_03\.pdf" "multi-c"/);
});

test('generic batches log page stages, verify SAVEAS identity, and isolate recoverable page failures', async () => {
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 2,
    pdfBytes: new TextEncoder().encode('%PDF-failure-isolation'),
    discipline: 'PFD',
    sourceId: 'failure-isolation',
    sourceName: 'failure-isolation.pdf',
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  const helper = strFromU8(files['DOC_01.lsp']);
  const start = controller.slice(controller.indexOf('(defun p2dwg-start'));

  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assertLispParenthesesBalanced(helper);
  assertAutoLispFormsAreWellFormed(helper);

  assert.match(controller, /p2dwg-save-confirmed-p job/);
  assert.match(controller, /OUTPUT_EXISTS_WITHOUT_MATCHING_SAVE_CONFIRMATION/);
  assert.match(controller, /JOB_FAILURE_ISOLATED/);
  assert.match(controller, /p2dwg-cancel-active-commands/);
  assert.match(controller, /p2dwg-restore-settings settings/);
  assert.match(controller, /WORKING_DRAWING_RESET\|beforeJob=/);
  assert.match(controller, /BATCH_VERIFY\|expected=/);
  assert.match(controller, /BATCH_FINISHED\|STATUS=/);
  assert.match(controller, /OUTPUT_SET_INCOMPLETE\|files=/);
  assert.match(controller, /"FILEDIA" "CMDDIA" "CMDECHO" "OSMODE"/);
  assert.match(controller, /\(setq workerFailureMessage \*p2dwg-failure-message\*\)/);
  assert.match(controller, /\(setq \*p2dwg-failure-message\* nil\)\s+\(setq jobId/);
  assert.match(controller, /\(cond\s+\(workerFailureMessage workerFailureMessage\)\s+\(\(vl-catch-all-error-p workerResult\) workerErrorText\)/);
  assert.match(controller, /\(or workerFailureMessage\s+\(not \(p2dwg-user-cancel-p workerErrorText\)\)\)/);
  assert.ok(start.indexOf('(setq *p2dwg-page-states* nil)') <
    start.indexOf('(p2dwg-load-page-states logPath)'));
  assert.ok(start.indexOf('(setq *p2dwg-confirmed-save-lines* nil)') <
    start.indexOf('(p2dwg-load-page-states logPath)'));

  for (const marker of [
    'PDFIMPORT_START|jobId=',
    'PDFIMPORT_CONTENT|jobId=',
    'PDFIMPORT_NO_EDITABLE_VECTORS|jobId=',
    'PDFIMPORT_DONE|jobId=',
    'GEOMETRY_SCAN_DONE|jobId=',
    'SAVE_STANDARDIZE_TEXT',
    'SAVE_FINALIZE_SOURCE_LAYERS',
     'PAGE_IDENTITY_STAMPED|jobId=',
    'SAVE_VERIFY_ENTITY_IDENTITY',
    'SAVE_VERIFY_SCALE',
    'SAVE_OUTPUT_PREFLIGHT',
    'SAVEAS_EXECUTE',
    'SAVEAS_VERIFY_IDENTITY',
    'SAVEAS_CONFIRMATION',
    'SAVEAS_START|jobId=',
    'SAVEAS_CONFIRMED|jobId=',
    'SAVEAS_RETURN',
  ]) {
    assert.ok(helper.includes(marker), `per-page execution log must include ${marker}`);
  }
  assert.match(helper, /createdEntityTypes=/);
  assert.match(helper, /PDFIMPORT produced no editable CAD geometry/);
  assert.match(helper, /It was not saved as a blank DWG/);
  assert.match(helper, /"RAY" "XLINE" "REGION" "3DSOLID" "ACAD_PROXY_ENTITY"/);
  assert.ok(
    helper.indexOf('PDFIMPORT_CONTENT|jobId=') <
      helper.indexOf('PDFIMPORT_CALIBRATE'),
    'per-page entity diagnostics must be written before scale validation can fail',
  );
  assert.match(helper, /\(setq finalPageResult \(if reviewConfirmed T "NEEDS_REVIEW"\)\)/);
  assert.match(helper, /finalPageResult\s+\)/);
  assert.ok(
    helper.indexOf('(p2dwg01-standardize-imported-text allEditableText T)') <
      helper.indexOf('(p2dwg01-stamp-page importedEntities)'),
    'page identity must be stamped after the final text entmod pass',
  );
  assert.ok(
    helper.indexOf('(p2dwg01-finalize-source-layer-states)') <
      helper.indexOf('(p2dwg01-stamp-page importedEntities)'),
    'page identity must be stamped after final source-layer processing',
  );
});

test('wrong source or page identity is rejected before completion and failed output is rolled back', async () => {
  const expected: CadPageIdentity = {
    jobId: 'SOURCE_01_P001',
    sourceId: 'source-a',
    sourceFile: 'SOURCE_01.pdf',
    sourceName: 'plant-a.pdf',
    sourceSha256: 'a'.repeat(64),
    pageNumber: 1,
  };
  assert.equal(matchesCadPageIdentity(expected, expected), true);
  assert.equal(matchesCadPageIdentity(expected, { ...expected, sourceId: 'source-b' }), false);
  assert.equal(matchesCadPageIdentity(expected, { ...expected, pageNumber: 2 }), false);
  assert.equal(matchesCadPageIdentity(expected, { ...expected, sourceSha256: 'b'.repeat(64) }), false);

  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1,
    pdfBytes: new TextEncoder().encode('%PDF-identity'),
    discipline: 'PFD',
    sourceId: expected.sourceId,
    sourceName: expected.sourceName,
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const helper = strFromU8(files['DOC_01.lsp']);
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assertLispParenthesesBalanced(helper);
  assertAutoLispFormsAreWellFormed(helper);
  assert.match(helper, /p2dwg01-verify-job-entities importedEntities/);
  assert.match(helper, /vla-get-FullName currentDoc/);
  for (const field of ['*p2dwg-source-alias*', '*p2dwg-source-page*', '*p2dwg-job-id*',
    '*p2dwg-source-id*', '*p2dwg-source-hash*', '*p2dwg-source-name*']) {
    assert.ok(helper.includes(field), `saved identity must validate ${field}`);
  }
  const identityGuard = helper.indexOf('p2dwg01-verify-job-entities importedEntities');
  const saveAs = helper.indexOf('(vla-SaveAs currentDoc outputPath)');
  const saveConfirmed = helper.indexOf('"SAVEAS_CONFIRMED');
  assert.ok(identityGuard >= 0 && identityGuard < saveAs);
  assert.ok(saveAs < saveConfirmed);
  assert.match(helper, /SAVEAS_CONFIRMED\|jobId=/);
  assert.match(helper, /IDENTITY_ROLLBACK/);
  assert.match(helper, /vl-file-delete outputPath/);
  assert.match(controller, /"FAILED"/);
  assert.match(controller, /FAILED\|jobId=/);
});

test('deselected PDFs are absent from the generated manifest and source files', async () => {
  const pdfs = ['keep-a', 'skip-me', 'keep-b'].map((id, index) => {
    const pdfBytes = new TextEncoder().encode(`%PDF-${id}`);
    return {
      id,
      pageCount: 1,
      pdfBytes,
      discipline: 'PFD' as const,
      sourceId: id,
      sourceName: `${id}.pdf`,
      sourceHash: createHash('sha256').update(pdfBytes).digest('hex'),
    };
  });
  const selectedIds = getSelectedPdfIds(pdfs.map((pdf) => pdf.id), new Set(['keep-a', 'keep-b']));
  const selectedJobs = pdfs.filter((pdf) => selectedIds.includes(pdf.id));
  const zip = buildAutoCadDwgRunnerPackage(selectedJobs);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json'])) as {
    pdfs: Array<{ sourceId: string }>;
  };

  assert.deepEqual(manifest.pdfs.map((entry) => entry.sourceId), ['keep-a', 'keep-b']);
  assert.equal(files['SOURCE_03.pdf'], undefined);
  assert.equal(Object.keys(files).filter((name) => /^SOURCE_\d+\.pdf$/.test(name)).length, 2);
});

test('project title block stays project-scoped and is attached as a 1:1 model-space XREF', async () => {
  const titleBlockBytes = new Uint8Array([...new TextEncoder().encode('AC1024'), 1, 2, 3, 4]);
  validateProjectTitleBlockUpload('project-title-block.dwg', titleBlockBytes);
  assert.throws(
    () => validateProjectTitleBlockUpload('project-title-block.dwt', titleBlockBytes),
    /standalone AutoCAD DWG/,
  );
  assert.throws(
    () => validateProjectTitleBlockUpload('not-a-dwg.dwg', new Uint8Array([1, 2, 3, 4, 5, 6])),
    /recognized AutoCAD DWG header/,
  );

  const jobs = [{
    pageCount: 1,
    pdfBytes: new Uint8Array([37, 80, 68, 70]),
    pageSizesPoints: [{ width: 841 * 72 / 25.4, height: 594 * 72 / 25.4 }],
    discipline: 'PFD' as const,
    titleBlockGroupId: 'pfd-group-test-work',
    projectId: 'project-a',
  }];
  const projectTitleBlock = {
    groupId: 'pfd-group-test-work',
    workspaceType: 'PFD' as const,
    titleBlockId: 'title-block-pfd-test-work-v1',
    titleBlockPath: 'PROJECT_TITLE_BLOCK.dwg' as const,
    xrefName: 'P2DWG_PROJECT_TITLE_BLOCK' as const,
    expectedSize: { widthMm: 841, heightMm: 594 },
    version: 1,
    content: titleBlockBytes,
  };
  const zip = buildAutoCadDwgRunnerPackage(jobs, [], [], [], {
    ...projectTitleBlock,
  });
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  assert.deepEqual([...files['PROJECT_TITLE_BLOCK.dwg']], [...titleBlockBytes]);
  assert.equal(
    strFromU8(files['PROJECT_TITLE_BLOCK_SCOPE.txt']),
    [
      'PROJECT_TITLE_BLOCK_SCOPE_V1',
      'workspaceType=PFD',
      'projectId=pfd-group-test-work',
      'titleBlockId=title-block-pfd-test-work-v1',
      'titleBlockPath=PROJECT_TITLE_BLOCK.dwg',
      'xrefName=P2DWG_PROJECT_TITLE_BLOCK',
      'expectedSizeMm=841x594',
      'version=1',
      '',
    ].join('\n'),
  );

  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assert.match(controller, /"FIXED_SHEET_SIZE"/);
  assert.match(controller, /\("01" 1 25\.4 "FIXED_SHEET_SIZE"/);
  assert.match(controller, /p2dwg-page-scale-plan/);
  assert.match(controller, /SCALE_PLAN\|SOURCE_/);
  assert.match(controller, /\*p2dwg-project-title-block-enabled\* T/);
  assert.match(controller, /vla-AttachExternalReference/);
  assert.match(controller, /1\.0 1\.0 1\.0 0\.0 :vlax-true/);
  assert.match(controller, /REFPATHTYPE/);
  assert.match(controller, /PROJECT_TITLE_BLOCK_ATTACHED\|MODELSPACE\|0,0,0\|SCALE=1/);
  assert.match(controller, /SHARED_XREF=PROJECT_TITLE_BLOCK\.dwg/);
  assert.match(controller, /\(and titleBlockSource \(not titleBlockAttached\)\)/);
  const queue = controller.slice(
    controller.indexOf('(defun p2dwg-run-queue'),
    controller.indexOf('(defun p2dwg-start'),
  );
  assert.ok(queue.indexOf('(vla-SaveAs currentDoc workingPath)') <
    queue.indexOf('(p2dwg-attach-title-block titleBlockOutput)'));
  assert.match(queue, /\(setq baseline \(p2dwg-layout-entities\)\)/);
  assert.doesNotMatch(controller, /project-a/);
  assert.match(controller, /PROJECT_TITLE_BLOCK_SCOPE\.txt/);
  assert.match(controller, /LEGACY_TITLE_BLOCK_DUPLICATES/);
  assert.match(controller, /SHARED_TITLE_BLOCK_REUSED/);
  assert.doesNotMatch(controller, /p2dwg-next-title-block-path/);
  const pageWorker = strFromU8(files['DOC_01.lsp']);
  assert.match(pageWorker, /scaleFactor scaleMode/);
  assert.match(pageWorker, /SCALE_APPLIED/);
  assert.match(pageWorker, /DWG_REOPEN_VERIFICATION_PENDING/);
  assert.doesNotMatch(pageWorker, /Select company\/client names, logos, and descriptions to remove/);
  assert.doesNotMatch(pageWorker, /setq redactions \(ssget\)/);
  assert.doesNotMatch(pageWorker, /command "_.ERASE" redactions/);
  assert.match(pageWorker, /CONFIDENTIALITY_REDACTION_DISABLED/);
  assert.match(pageWorker, /Runner will not delete source entities/);

  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);
  assert.match(readme, /runner never deletes imported source entities or redacts company\/client\s+details/i);
  assert.match(readme, /first run creates PROJECT_TITLE_BLOCK\.dwg once/);
  assert.match(readme, /relative\s+\.\.\/PROJECT_TITLE_BLOCK\.dwg|relative\s+\.\/PROJECT_TITLE_BLOCK\.dwg/);
  assert.match(readme, /Legacy PROJECT_TITLE_BLOCK_NNN\.dwg copies are reported/);
  assert.match(readme, /model-space XREF at/);
  assert.match(readme, /source layers are\s+retained/);

  const threePageJobs = [
    ...jobs,
    { ...jobs[0], pdfBytes: new Uint8Array([37, 80, 68, 70, 2]) },
    { ...jobs[0], pdfBytes: new Uint8Array([37, 80, 68, 70, 3]) },
  ];
  const threePageZip = buildAutoCadDwgRunnerPackage(threePageJobs, [], [], [], projectTitleBlock);
  const threePageFiles = unzipSync(new Uint8Array(await threePageZip.arrayBuffer()));
  assert.equal(Object.keys(threePageFiles).filter((path) => path === 'PROJECT_TITLE_BLOCK.dwg').length, 1);
  assert.match(strFromU8(threePageFiles['RUN_BATCH.lsp']), /titleBlockAttached/);
  assert.equal(Object.keys(threePageFiles).filter((path) => /^SOURCE_\d+\.pdf$/.test(path)).length, 3);

  assert.throws(
    () => buildAutoCadDwgRunnerPackage(jobs),
    /Upload a standalone DWG title block/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(jobs, [], [], [], {
      ...projectTitleBlock,
      groupId: 'another-pfd-group',
    }),
    /Upload a standalone DWG title block/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(jobs, [], [], [], {
      ...projectTitleBlock,
      content: new Uint8Array([1, 2, 3]),
    }),
    /not a valid AutoCAD DWG/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(jobs, [], [], [], {
      ...projectTitleBlock,
      workspaceType: 'P&ID',
    }),
    /selected title block belongs to P&ID/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(
      [...jobs, { ...jobs[0], discipline: 'P&ID' }],
      [], [], [], projectTitleBlock,
    ),
    /separate PFD and P&ID runners/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage([
      ...jobs,
      { ...jobs[0], titleBlockGroupId: 'different-pfd-group' },
    ], [], [], [], { groupId: 'pfd-group-test-work', content: titleBlockBytes }),
    /one AutoCAD runner per group/,
  );
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(
      [{ pageCount: 1, pdfBytes: jobs[0].pdfBytes, discipline: 'P&ID' }],
      [], [], [],
      { groupId: 'pfd-group-test-work', content: titleBlockBytes },
    ),
    /only be used with PDFs from the same selected group/,
  );
  assert.ok(buildAutoCadDwgRunnerPackage([
    { ...jobs[0], titleBlockGroupId: undefined },
  ]).size > 0, 'an approved CAD mapping project can run without requiring a group title block');
});

test('PDF import runs synchronously via command-s/vl-cmdf inside vl-catch-all-apply', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'PFD' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const helper = strFromU8(files['DOC_01.lsp']);
  const runner = helper.slice(helper.indexOf('(defun p2dwg01-run-pdfimport'),
    helper.indexOf('(defun p2dwg01-run-page'));
  assert.match(runner, /boundp 'command-s/);
  assert.match(runner, /vl-catch-all-apply 'command-s/);
  assert.match(runner, /vl-catch-all-apply 'vl-cmdf/);
  assert.match(runner, /"_.-PDFIMPORT" "_File" pdfPath \(itoa page\) '\(0\.0 0\.0 0\.0\) 1\.0 0\.0/);
  assert.match(runner, /PDFIMPORT did not finish after rotation/);
  const runPage = helper.slice(helper.indexOf('(defun p2dwg01-run-page'));
  assert.doesNotMatch(runPage, /\(command\s+/);
  assert.match(helper, /raster images or underlays, or unsupported PDF entities/);
  assert.match(helper, /\(setvar "OSMODE" oldOsMode\)/);
  assert.ok(helper.indexOf('collect-imported-entities beforeEntity') <
    helper.indexOf('(p2dwg01-calibrate-import importedEntities'));
  assert.ok(helper.indexOf('(p2dwg01-review-approved-blocks importedEntities)') >= 0);
  assert.ok(helper.indexOf('(p2dwg01-review-approved-blocks importedEntities)') <
    helper.indexOf('(vla-SaveAs currentDoc outputPath)'));
  assert.doesNotMatch(helper, /\(p2dwg01-review-unsupported importedEntities\)/);
});

test('working drawing refuses existing content and detaches saved outputs before clearing owned objects', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 2, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  const blankGuard = controller.slice(controller.indexOf('(defun p2dwg-assert-blank'),
    controller.indexOf('(defun p2dwg-layout-entities'));
  assert.match(blankGuard, /getvar "DWGTITLED"/);
  assert.match(blankGuard, /vla-get-Layouts doc/);
  assert.match(blankGuard, /vla-get-Block layout/);
  assert.match(blankGuard, /"AcDbViewport"/);
  assert.match(blankGuard, /working drawing contains objects/);
  assert.doesNotMatch(blankGuard, /entdel|ERASE|vla-Delete/);
  const flow = controller.slice(controller.indexOf('(defun p2dwg-run-queue'),
    controller.indexOf('(defun p2dwg-start'));
  const applyWorkerIndex = flow.indexOf("(vl-catch-all-apply 'apply");
  assert.ok(flow.indexOf('(vla-SaveAs currentDoc workingPath)') <
    flow.indexOf('(p2dwg-clear-owned owned)'));
  assert.ok(flow.indexOf('(p2dwg-clear-owned owned)') < applyWorkerIndex);
  assert.ok(flow.indexOf('(p2dwg-clear-owned-blocks baselineBlocks)') < applyWorkerIndex);
  assert.match(flow, /Working drawing is not clear/);
  assert.match(flow, /\(setq baseline \(p2dwg-layout-entities\)\)/);
  assert.match(flow, /\(setq baselineBlocks \(p2dwg-block-names\)\)/);
  assert.match(flow, /\(setq owned \(p2dwg-owned-entities baseline\)\)/);
  assert.match(flow, /SAVEAS_IDENTITY_CONFIRMATION_MISSING/);
  assert.ok(flow.indexOf('(if (and pageResult') < flow.indexOf('(vl-file-delete workingPath)'));
  assert.doesNotMatch(controller, /ERASE" "_All|PurgeAll/);
  assert.match(controller, /\(if \(not \(member name baseline\)\)/);
  assert.match(controller, /Previous page block definitions are still referenced/);
});

test('working drawing isolates page failures, restores settings, and resumes verified outputs', async () => {
  const zip = buildAutoCadDwgRunnerPackage([
    { pageCount: 2, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' },
  ]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assertLispParenthesesBalanced(controller);
  assertAutoLispFormsAreWellFormed(controller);
  assert.match(controller, /BATCH_STOPPED\|/);
  assert.match(controller, /\(vl-catch-all-apply\s+'\s*\(lambda/);
  assert.match(controller, /"FILEDIA" "CMDDIA" "CMDECHO" "OSMODE"/);
  assert.match(controller, /'setvar \(list \(car entry\) \(cdr entry\)\)/);
  assert.match(controller, /SKIPPED_VERIFIED_OUTPUT/);
  assert.match(controller, /RESUMED_VERIFIED_OUTPUT/);
  assert.match(controller, /SAVEAS_CONFIRMED/);
  assert.match(controller, /"NEEDS_REVIEW"/);
  assert.match(controller, /JOB_SAVED_NEEDS_REVIEW/);
  assert.match(controller, /\(if \(= pageResult "NEEDS_REVIEW"\)/);
  assert.match(controller, /RUNNING.*QUEUED|QUEUED.*RUNNING/s);
  assert.match(controller, /\(while \(and queue \(not stopped\)\)/);
  assert.match(controller, /\(if \(not stopped\) \(setq queue \(cdr queue\)\)\)/);
  assert.match(controller, /\(setq stopped T\)/);
  assert.match(controller, /JOB_FAILURE_ISOLATED/);
  assert.match(controller, /OUTPUT_EXISTS_WITHOUT_MATCHING_SAVE_CONFIRMATION/);
  assert.match(controller, /WORKING_DRAWING_RESET/);
  assert.match(controller, /JOB_FAILED\|jobId=/);
  assert.match(controller, /SYSTEM_VARIABLES_RESTORED/);
  assert.match(controller, /\(if \(not stopped\)\s+\(progn\s+\(setq \*p2dwg-stage\* "OUTPUT_SET_VERIFICATION"\)/);
  assert.match(controller, /p2dwg-verify-output-set allJobs logPath/);
  assert.match(controller, /BATCH_FINISHED\|STATUS=/);
  assert.match(controller, /Batch finished: /);
  assert.match(controller, /STATUS=INCOMPLETE/);
  assert.match(controller, /separate page DWG/);
  assert.match(controller, /Preflight every local input before saving or modifying/);
  assert.ok(controller.indexOf('Missing local input/helper') <
    controller.indexOf('(p2dwg-run-queue (reverse queue)'));
  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);
  assert.match(readme, /NEW, unsaved blank drawing/);
  assert.match(readme, /single working drawing/);
  assert.match(readme, /Previously saved page DWGs are not/);
  assert.match(readme, /is saved as NEEDS_REVIEW/);
  assert.match(readme, /skips only pages recorded/);
  assert.match(readme, /journal's batch/);
  assert.doesNotMatch(readme, /PostCommand|document-local queue|controller drawing/);
});

test('linetype parsing preserves signed dash/gap lengths and rejects complex definitions', () => {
  assert.deepEqual(
    parseLinetypePattern('description=Dash;pattern=(0.5 -0.25 0.125 -0.25);patternFlags=(0 0 0 0)'),
    [0.5, -0.25, 0.125, -0.25],
  );
  assert.deepEqual(
    parseLinetypePattern('description=Simple;pattern=(1 -0.5);patternFlags=nil'),
    [1, -0.5],
  );
  assert.equal(parseLinetypePattern('pattern=(1 -0.5);patternFlags=(0 2)'), null);
  assert.equal(parseLinetypePattern('pattern=(0 0);patternFlags=(0 0)'), null);
  assert.equal(parseLinetypePattern('pattern=(1 -0.5);patternFlags=(0)'), null);
});

test('linetype extraction preserves the DATALINE SHX shape and its offsets', () => {
  const detail = [
    'description=Line Circle Line',
    'patternLength=13.5',
    'pattern=(9 -3 -1.5)',
    'patternFlags=(0 4 0)',
    'complexData=((40 . 13.5) (49 . 9.0) (74 . 0) (49 . -3.0) (74 . 4) (75 . 133) (340 . "2DAAB") (46 . 1.0) (50 . 0.0) (44 . -1.5) (45 . 0.0) (49 . -1.5) (74 . 0))',
    'shapeFonts=(("2DAAB" . "ltypeshp.shx"))',
  ].join(';');
  const definition = parseLinetypeDefinition('DATALINE', detail);

  assert.ok(definition);
  assert.equal(definition.patternLength, 13.5);
  assert.deepEqual(
    definition.segments.map((segment) => [segment.length, segment.flags]),
    [[9, 0], [-3, 4], [-1.5, 0]],
  );
  const shapeSegment = definition.segments[1];
  assert.equal(shapeSegment.kind, 'shape');
  if (shapeSegment.kind === 'shape') {
    assert.equal(shapeSegment.shapeNumber, 133);
    assert.equal(shapeSegment.shapeFile, 'ltypeshp.shx');
    assert.equal(shapeSegment.scale, 1);
    assert.equal(shapeSegment.rotation, 0);
    assert.equal(shapeSegment.offsetX, -1.5);
    assert.equal(shapeSegment.offsetY, 0);
    assert.match(shapeSegment.styleName, /^P2DWG_DATALINE_[A-Z0-9]+$/);
  }
  assert.equal(
    parseLinetypeDefinition('DATALINE', detail.replace('ltypeshp.shx', '')),
    null,
    'shape linetypes without an extracted SHX dependency must be rejected',
  );
});

test('valve mask boundary accepts a simple body outline and rejects unsafe contours', () => {
  assert.deepEqual(
    parseValveMaskBoundary('-2,0; 0,1; 2,0; 0,-1'),
    [[-2, 0], [0, 1], [2, 0], [0, -1]],
  );
  assert.throws(
    () => parseValveMaskBoundary('0,0; 2,2; 0,2; 2,0'),
    /must not cross or touch itself/,
  );
  assert.throws(
    () => parseValveMaskBoundary('0,0; 1,1; 2,2'),
    /must enclose an area/,
  );
  assert.throws(
    () => parseValveMaskBoundary('0,0; bad,1; 2,0'),
    /finite X,Y/,
  );
});

test('a valve fallback requires a reviewed mask outline and creates a shaped AutoCAD Wipeout', async () => {
  const job = [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' as const }];
  const valve = {
    blockName: 'VALVE_001',
    blockAssetId: 'valve-asset-1',
    fallbackCategory: 'valve',
    targetLayer: 'PIPE_INLINE',
    discipline: 'P&ID' as const,
    sourceId: 'drawing-1',
  };
  const assets = [{ id: 'valve-asset-1', content: new Uint8Array([1, 2, 3]) }];
  const standards: ApprovedRunnerStandard[] = [{
    name: 'PIPE_INLINE',
    category: 'layer',
    detail: 'color=3;lineweight=25;linetype=CONTINUOUS',
    discipline: 'P&ID',
  }];

  assert.throws(
    () => buildAutoCadDwgRunnerPackage(job, [valve], assets, standards),
    /no reviewed body mask outline/,
  );

  const zip = buildAutoCadDwgRunnerPackage(
    job,
    [{ ...valve, wipeoutBoundary: [[-2, 0], [0, 1], [2, 0], [0, -1]] }],
    assets,
    standards,
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(lisp);
  assert.match(lisp, /"SYMBOL_001" "CAD_SYMBOLS\/SYMBOL_001\.dwg" "PIPE_INLINE" \(\(-2 0\) \(0 1\) \(2 0\) \(0 -1\)\)/);
  assert.match(lisp, /"_.WIPEOUT" "_P" polyline "_Y"/);
  assert.match(lisp, /\(setvar "WIPEOUTFRAME" 0\)/);
  assert.match(lisp, /"_.DRAWORDER" fallback "" "_F"/);
  assert.ok(
    lisp.indexOf('"_.DRAWORDER" wipeout "" "_F"') <
      lisp.indexOf('"_.DRAWORDER" fallback "" "_F"'),
    'the wipeout mask must be sent behind the approved block',
  );
  assert.match(lisp, /VALVE_BODY_WIPEOUT/);
});

test('runner carries reviewed linetypes, scale checks, and manually tagged smart 2D Pipe Runs', async () => {
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 2, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [],
    [],
    [
      {
        name: 'PROCESS-PIPING',
        category: 'layer',
        detail: 'color=3;lineweight=35;linetype=PIPE-DASH',
        discipline: 'P&ID',
      },
      {
        name: 'PIPE-DASH',
        category: 'linetype',
        detail: 'description=Approved dash;pattern=(0.5 -0.25 0.1 -0.25);patternFlags=(0 0 0 0)',
        discipline: 'P&ID',
      },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const readme = strFromU8(files['README_LOCAL_AUTOCAD.txt']);

  assertLispParenthesesBalanced(lisp);
  assert.match(lisp, /\("PIPE-DASH" "Approved dash" 1\.1 \(\(0\.5 0\) \(-0\.25 0\) \(0\.1 0\) \(-0\.25 0\)\)\)/);
  assert.match(lisp, /no Continuous fallback was applied/);
  assert.match(lisp, /collect-imported-entities beforeEntity/);
  assert.match(lisp, /PDFIMPORT produced no editable CAD geometry/);
  assert.match(lisp, /SCALE_REFERENCE_SIZE/);
  assert.match(lisp, /EXPECTED_MM=/);
  assert.match(lisp, /REFERENCE_SIZE_CONFLICTS_WITH_FIXED_SHEET/);
  assert.match(lisp, /12\.0/);
  assert.match(lisp, /6\.0/);
  assert.match(lisp, /3\.0/);
  const calibration = lisp.slice(
    lisp.indexOf('(defun p2dwg01-calibrate-import'),
    lisp.indexOf('(defun p2dwg01-cloud-vertices'),
  );
  assert.doesNotMatch(calibration, /getkword|getpoint|Instrument12|Valve6|Valve3|MANUAL_REFERENCE/);
  assert.doesNotMatch(lisp, /manual-reference-calibration-archive|Choose a standard symbol side to calibrate this page/);
  assert.match(readme, /12 x 12 mm instrument.*6 x 3 mm valve/s);
  assert.match(lisp, /\("PROCESS-PIPING" 3 35 "PIPE-DASH"\)/);
  assert.match(lisp, /"VERIFIED"/);
  assert.match(lisp, /"UNVERIFIED"/);
  assert.match(lisp, /"PIDPIPE"/);
  assert.match(lisp, /"BYLAYER"/);
  assert.match(lisp, /StableID/);
  assert.match(lisp, /"PROCESS-PIPING"/);
  assert.doesNotMatch(lisp, /EXPLODE/i);
  assert.match(readme, /does not create\s+native Plant 3D intelligence/);
});

test('runner recreates an approved shape-based linetype without dropping its SHX marker', async () => {
  const detail = [
    'description=Line Circle Line',
    'patternLength=13.5',
    'pattern=(9 -3 -1.5)',
    'patternFlags=(0 4 0)',
    'complexData=((40 . 13.5) (49 . 9.0) (74 . 0) (49 . -3.0) (74 . 4) (75 . 133) (340 . "2DAAB") (46 . 1.0) (50 . 0.0) (44 . -1.5) (45 . 0.0) (49 . -1.5) (74 . 0))',
    'shapeFonts=(("2DAAB" . "ltypeshp.shx"))',
  ].join(';');
  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [],
    [],
    [
      {
        name: 'f_Inst',
        category: 'layer',
        detail: 'color=115;lineweight=-3;linetype=DATALINE',
        discipline: 'P&ID',
      },
      {
        name: 'DATALINE',
        category: 'linetype',
        detail,
        discipline: 'P&ID',
      },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);

  assertLispParenthesesBalanced(lisp);
  assert.match(lisp, /\("DATALINE" "Line Circle Line" 13\.5 \(\(9 0\) \(-3 4 133 "P2DWG_DATALINE_[A-Z0-9]+" "ltypeshp\.shx" 1 0 -1\.5 0\) \(-1\.5 0\)\)\)/);
  assert.match(lisp, /findfile fontFile/);
  assert.match(lisp, /Required complex linetype font/);
  assert.match(lisp, /\(cons 75 \(if \(= \(logand flags 2\) 2\) 0 \(nth 2 segment\)\)\)/);
  assert.match(lisp, /\(cons 340 styleEntity\)/);
  assert.match(lisp, /\(= \(type styleEntity\) 'ENAME\)/);
  assert.doesNotMatch(lisp, /\(cons 340 styleHandle\)/);
  assert.doesNotMatch(lisp, /\(setq styleHandle \(cdr \(assoc 5/);
  assert.match(lisp, /"LTSCALE" 1\.0/);
  assert.match(lisp, /"PSLTSCALE" 0/);
});

test('runner preserves explicit project tracing linetypes and their SHX font dependency', async () => {
  const detail = [
    'description=Electrical Process Tracing -- -- EP -- -- EP -',
    'patternLength=12.8',
    'pattern=(3 -4.8 3 -2)',
    'patternFlags=(2 0 0 0)',
    'complexData=((40 . 12.8) (49 . 3.0) (74 . 2) (75 . 0) (340 . "DBC9") (46 . 1.8) (50 . 0.0) (44 . 0.8) (45 . -0.9) (9 . "EP") (49 . -4.8) (74 . 0) (49 . 3.0) (74 . 0) (49 . -2.0) (74 . 0))',
    'shapeFonts=(("DBC9" . "Isocp.shx"))',
  ].join(';');
  const definition = parseLinetypeDefinition('EP', detail);
  assert.ok(definition);
  assert.deepEqual(
    definition.segments.map((segment) => [segment.length, segment.flags]),
    [[3, 2], [-4.8, 0], [3, 0], [-2, 0]],
  );
  const textSegment = definition.segments[0];
  assert.equal(textSegment.kind, 'text');
  if (textSegment.kind === 'text') {
    assert.equal(textSegment.text, 'EP');
    assert.equal(textSegment.fontFile, 'Isocp.shx');
    assert.equal(textSegment.scale, 1.8);
    assert.equal(textSegment.rotation, 0);
    assert.equal(textSegment.offsetX, 0.8);
    assert.equal(textSegment.offsetY, -0.9);
  }

  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID', projectId: 'tracing-project' }],
    [],
    [],
    [
      {
        name: 'TRACING',
        category: 'layer',
        detail: 'color=4;lineweight=-3;linetype=EP',
        discipline: 'P&ID',
      },
      { name: 'EP', category: 'linetype', detail, discipline: 'P&ID', projectId: 'tracing-project' },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(lisp);
  assert.match(
    lisp,
    /\("EP" "Electrical Process Tracing -- -- EP -- -- EP -" 12\.8 \(\(3 2 "EP" "P2DWG_EP_[A-Z0-9]+" "Isocp\.shx" 1\.8 0 -?0\.8 -0\.9\) \(-4\.8 0\) \(3 0\) \(-2 0\)\)\)/,
  );
  assert.match(lisp, /\(cons 9 \(nth 2 segment\)\)/);
  assert.match(lisp, /Required complex linetype font/);
});

test('runner preserves all text-marked Legends lines including modifier flags and extensionless SHX fonts', async () => {
  const gasLine = [
    'description=Gas line ----GAS----GAS----GAS----GAS----GAS---',
    'patternLength=24.13',
    'pattern=(12.7 -5.08 -6.349999999999999)',
    'patternFlags=(0 10 0)',
    'complexData=((73 . 3) (40 . 24.13) (49 . 12.7) (74 . 0) (49 . -5.08) (74 . 10) (75 . 0) (340 . "11") (46 . 2.54) (50 . 0) (44 . -2.54) (45 . -1.27) (9 . "GAS") (49 . -6.349999999999999) (74 . 0))',
    'shapeFonts=(("11" . "txt"))',
  ].join(';');
  const hotWater = [
    'description=Hot water supply ---- HW ---- HW ---- HW ----',
    'patternLength=22.86',
    'pattern=(12.7 -5.08 -5.08)',
    'patternFlags=(0 10 0)',
    'complexData=((73 . 3) (40 . 22.86) (49 . 12.7) (74 . 0) (49 . -5.08) (74 . 10) (75 . 0) (340 . "11") (46 . 2.54) (50 . 0) (44 . -2.54) (45 . -1.27) (9 . "HW") (49 . -5.08) (74 . 0))',
    'shapeFonts=(("11" . "txt"))',
  ].join(';');

  for (const [name, detail, expectedText] of [
    ['GAS_LINE', gasLine, 'GAS'],
    ['HOT_WATER_SUPPLY', hotWater, 'HW'],
  ] as const) {
    const definition = parseLinetypeDefinition(name, detail);
    assert.ok(definition, `${name} should parse from its approved Legends definition`);
    const textSegment = definition.segments[1];
    assert.equal(textSegment.kind, 'text');
    if (textSegment.kind === 'text') {
      assert.equal(textSegment.flags, 10, 'the original DXF modifier flag must remain intact');
      assert.equal(textSegment.text, expectedText);
      assert.equal(textSegment.fontFile, 'txt');
      assert.equal(textSegment.scale, 2.54);
      assert.equal(textSegment.offsetX, -2.54);
      assert.equal(textSegment.offsetY, -1.27);
    }
  }
  assert.equal(
    parseLinetypeDefinition('INVALID', gasLine
      .replace('patternFlags=(0 10 0)', 'patternFlags=(0 6 0)')
      .replace('(74 . 10)', '(74 . 6)')),
    null,
    'conflicting text and shape type bits must still fail closed',
  );

  const zip = buildAutoCadDwgRunnerPackage(
    [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
    [],
    [],
    [
      { name: 'GAS_LAYER', category: 'layer', detail: 'color=2;lineweight=25;linetype=GAS_LINE', discipline: 'P&ID' },
      { name: 'HOT_WATER_LAYER', category: 'layer', detail: 'color=4;lineweight=25;linetype=HOT_WATER_SUPPLY', discipline: 'P&ID' },
      { name: 'GAS_LINE', category: 'linetype', detail: gasLine, discipline: 'P&ID' },
      { name: 'HOT_WATER_SUPPLY', category: 'linetype', detail: hotWater, discipline: 'P&ID' },
    ],
  );
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  assertLispParenthesesBalanced(lisp);
  assert.match(lisp, /\("GAS_LINE" "Gas line .*" 24\.13 \(\(12\.7 0\) \(-5\.08 10 "GAS" "P2DWG_GAS_LINE_[A-Z0-9]+" "txt" 2\.54 0 -2\.54 -1\.27\)/);
  assert.match(lisp, /\("HOT_WATER_SUPPLY" "Hot water supply .*" 22\.86 \(\(12\.7 0\) \(-5\.08 10 "HW"/);
  assert.match(lisp, /\(findfile \(strcat fontFile "\.shx"\)\)/);
  assert.match(lisp, /\(cons 75 \(if \(= \(logand flags 2\) 2\) 0 \(nth 2 segment\)\)\)/);
});

test('runner refuses a custom layer linetype without its approved full dash pattern', () => {
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(
      [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
      [],
      [],
      [{
        name: 'PROCESS-PIPING',
        category: 'layer',
        detail: 'color=3;lineweight=25;linetype=PIPE-DASH',
        discipline: 'P&ID',
      }],
    ),
    /will not silently substitute Continuous/,
  );
});

test('runner refuses an approved linetype whose complex segments are not fully understood', () => {
  assert.throws(
    () => buildAutoCadDwgRunnerPackage(
      [{ pageCount: 1, pdfBytes: new Uint8Array([37, 80, 68, 70]), discipline: 'P&ID' }],
      [],
      [],
      [{
        name: 'COMPLEX-UNUSED',
        category: 'linetype',
        detail: 'description=Complex;pattern=(0.5 -0.25);patternFlags=(2 0)',
        discipline: 'P&ID',
      }],
    ),
    /Approved linetype "COMPLEX-UNUSED" has an unsupported or incomplete definition/,
  );
});

const archiveStableId = '0123456789ABCDEF0123456789ABCDEF';
async function sourceArchiveSample() {
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1, discipline: 'PFD', pdfBytes: new Uint8Array([37, 80, 68, 70]),
    edeRecords: [{ stableId: archiveStableId, itemTag: 'P-101', type: 'Equipment', pageNumber: 1 }],
  }]);
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  const lisp = strFromU8(files['DOC_01.lsp']);
  const model = new LispArchiveModel(lisp);
  model.addLayer('PDF_EQUIP');
  model.addLayer('f_Equip', 80);
  model.addEntity('S1', 'PDF_EQUIP');
  model.addEntity('S2', 'PDF_EQUIP');
  model.addEntity('PENDING', 'PDF_EQUIP');
  model.addEntity('B1', 'f_Equip', 'INSERT');
  const replace = () => model.invoke('p2dwg01-archive-replaced-source', [
    model.selection('S1', 'S2'), 'PDF_EQUIP', archiveStableId, 'P-101',
    'B1', 'approved-pump-asset', 'f_Equip', 0, null,
  ]);
  return { model, replace, lisp, files };
}

test('generic or mixed PDF layer names stay unclassified until the operator chooses a category', async () => {
  const { model } = await sourceArchiveSample();
  model.addLayer('PDF_Solid Fills', 1);
  model.addLayer('PDF_Geometry', 2);
  model.addEntity('HATCH1', 'PDF_Solid Fills', 'HATCH');
  model.addEntity('GEOM1', 'PDF_Geometry', 'LINE');

  assert.equal(model.invoke('p2dwg01-category-for-source-layers', [['PDF_EQUIP']]), 'equipment');
  assert.equal(model.invoke('p2dwg01-category-for-source-layers', [
    ['PDF_Solid Fills', 'PDF_Geometry'],
  ]), null);
  assert.equal(model.invoke('p2dwg01-category-for-source-layers', [
    ['PDF_EQUIP', 'PDF_INST'],
  ]), null);
  assert.deepEqual(model.invoke('p2dwg01-selection-source-layers', [
    model.selection('HATCH1', 'GEOM1'),
  ]), ['PDF_Solid Fills', 'PDF_Geometry']);
  assert.equal(model.invoke('p2dwg01-selection-source-layers', [
    model.selection('HATCH1', 'B1'),
  ]), null);
});

test('generated archive transaction moves only selected source, retains other items, and persists StableID links across modeled reload', async () => {
  const { model, replace, lisp } = await sourceArchiveSample();
  assertLispParenthesesBalanced(lisp);
  assertAutoLispFormsAreWellFormed(lisp);
  assert.equal(replace(), true);
  assert.equal(model.layer('S1'), 'PDF_DONE_EQUIP');
  assert.equal(model.layer('S2'), 'PDF_DONE_EQUIP');
  assert.equal(model.layer('PENDING'), 'PDF_EQUIP');
  assert.equal(model.layer('B1'), 'f_Equip');
  assert.deepEqual(model.layerState('PDF_EQUIP'), { color: 3, flags: 4 });
  assert.deepEqual(model.layerState('PDF_DONE_EQUIP'), { color: -3, flags: 4 });
  for (const handle of ['S1', 'S2', 'B1']) {
    assert.match(JSON.stringify(model.payload(handle)), new RegExp(archiveStableId));
    assert.equal(model.hasPageLink(handle), true, 'other registered-app XData remains intact');
  }
  const reopened = model.reload();
  assert.equal(reopened.invoke('p2dwg01-persisted-replacement-valid-p', ['B1']), true);
  assert.equal(reopened.invoke('p2dwg01-restore-replacement', [archiveStableId, true]), true);
  assert.equal(reopened.layer('S1'), 'PDF_EQUIP');
  assert.equal(reopened.layer('S2'), 'PDF_EQUIP');
  assert.equal(reopened.layer('PENDING'), 'PDF_EQUIP');
  assert.equal(reopened.has('B1'), false);
  assert.equal(reopened.has('S1') && reopened.has('S2') && reopened.has('PENDING'), true);
});

test('one reviewed symbol can archive HATCH and geometry from multiple PDF layers without hiding other source', async () => {
  const { model, lisp } = await sourceArchiveSample();
  model.addLayer('PDF_Solid Fills', 1);
  model.addLayer('PDF_Geometry', 2);
  model.addEntity('HATCH1', 'PDF_Solid Fills', 'HATCH');
  model.addEntity('GEOM1', 'PDF_Geometry', 'LINE');
  model.addEntity('PENDING_HATCH', 'PDF_Solid Fills', 'HATCH');

  assert.equal(model.invoke('p2dwg01-archive-replaced-source', [
    model.selection('HATCH1', 'GEOM1'), 'PDF_EQUIP', archiveStableId, 'P-101',
    'B1', 'approved-pump-asset', 'f_Equip', 0, null,
  ]), true);

  assert.equal(model.layer('HATCH1'), 'PDF_DONE_EQUIP');
  assert.equal(model.layer('GEOM1'), 'PDF_DONE_EQUIP');
  assert.equal(model.layer('PENDING_HATCH'), 'PDF_Solid Fills');
  assert.deepEqual(model.layerState('PDF_Solid Fills'), { color: 1, flags: 4 });
  assert.deepEqual(model.layerState('PDF_Geometry'), { color: 2, flags: 4 });
  assert.equal(model.layerState('PDF_DONE_EQUIP')?.flags, 4);
  assert.ok((model.layerState('PDF_DONE_EQUIP')?.color as number) < 0);
  assert.match(JSON.stringify(model.payload('HATCH1')), /PDF_Solid Fills/);
  assert.match(JSON.stringify(model.payload('GEOM1')), /PDF_Geometry/);
  assert.match(lisp, /SOURCE_LAYERS=/);

  const reopened = model.reload();
  assert.equal(reopened.invoke('p2dwg01-persisted-replacement-valid-p', ['B1']), true);
  assert.equal(reopened.invoke('p2dwg01-restore-replacement', [archiveStableId, true]), true);
  assert.equal(reopened.layer('HATCH1'), 'PDF_Solid Fills');
  assert.equal(reopened.layer('GEOM1'), 'PDF_Geometry');
  assert.equal(reopened.layer('PENDING_HATCH'), 'PDF_Solid Fills');
  assert.equal(reopened.layerState('PDF_DONE_EQUIP')?.flags, 4);
  assert.ok((reopened.layerState('PDF_DONE_EQUIP')?.color as number) < 0);
});

test('generated archive transaction rolls back partial moves, exceptions, and failed journals without hiding pending source', async () => {
  for (const failure of ['move', 'exception', 'journal'] as const) {
    const { model, replace } = await sourceArchiveSample();
    if (failure === 'move') model.failMove = 'S2';
    if (failure === 'exception') model.throwMove = 'S2';
    if (failure === 'journal') model.failLog = true;
    assert.ok(!replace(), failure);
    assert.equal(model.layer('S1'), 'PDF_EQUIP', failure);
    assert.equal(model.layer('S2'), 'PDF_EQUIP', failure);
    assert.equal(model.layer('PENDING'), 'PDF_EQUIP', failure);
    assert.equal(model.layerState('PDF_DONE_EQUIP'), null, 'empty failed archive is removed');
    assert.ok((model.layerState('PDF_EQUIP')!.color as number) > 0);
    assert.equal(model.hasPageLink('S1') && model.hasPageLink('S2'), true);
    assert.match(JSON.stringify(model.payload('B1')), /NEEDS_REVIEW/);
  }
});

test('failed geometry validation cannot create an archive; duplicate EDE identities cannot hide a second source item', async () => {
  const invalid = await sourceArchiveSample();
  invalid.model.validGeometry = false;
  assert.ok(!invalid.replace());
  assert.equal(invalid.model.layer('S1'), 'PDF_EQUIP');
  assert.equal(invalid.model.layerState('PDF_DONE_EQUIP'), null);
  const sample = await sourceArchiveSample();
  assert.equal(sample.replace(), true);
  sample.model.addEntity('B2', 'f_Equip', 'INSERT');
  assert.ok(!sample.model.invoke('p2dwg01-archive-replaced-source', [
    sample.model.selection('PENDING'), 'PDF_EQUIP', archiveStableId, 'P-101',
    'B2', 'approved-pump-asset', 'f_Equip', 0, null,
  ]));
  assert.equal(sample.model.layer('PENDING'), 'PDF_EQUIP');
});

test('reopen failure restores available source while retaining changed CAD for review, with no destructive source purge', async () => {
  const { model, replace, lisp, files } = await sourceArchiveSample();
  assert.equal(replace(), true);
  const reopened = model.reload();
  assert.equal(reopened.invoke('p2dwg01-restore-replacement', [archiveStableId, null]), true);
  assert.equal(reopened.has('B1'), true);
  assert.equal(reopened.layer('S1'), 'PDF_EQUIP');
  assert.match(JSON.stringify(reopened.payload('B1')), /NEEDS_REVIEW/);
  assert.match(lisp, /defun c:P2DWGVALIDATEREOPEN/);
  assert.match(lisp, /REOPEN_VALIDATION_PASS/);
  assert.match(lisp, /PENDING_REOPEN/);
  assert.match(lisp, /vl-catch-all-apply 'p2dwg01-persisted-replacement-valid-p/);
  assert.match(lisp, /Confirm the preview's identity, position, rotation, scale, and actual shape coverage/);
  assert.match(lisp, /choose-ede-record source-layer/);
  assert.match(lisp, /OPERATOR_CONFIRMED_GEOMETRY_FIT_V1/);
  const archivalHelpers = lisp.slice(lisp.indexOf('(defun p2dwg01-set-layer-state'),
    lisp.indexOf('(defun p2dwg01-make-valve-wipeout'));
  assert.doesNotMatch(archivalHelpers, /\(command\s+"[^"\r\n]*(?:ERASE|PURGE)/i);
  assert.doesNotMatch(lisp, /vl-string-lessp/);
  assert.match(lisp, /if \(and wipeout \(not exact-match-confirmed\)\)/);
  const reviewView = lisp.split('(defun c:P2DWGREVIEWVIEW')[1].split('\n(defun ')[0];
  assert.ok(reviewView.indexOf('"PDF_" T') < reviewView.indexOf('"PDF_DONE_" nil'));
  const controller = strFromU8(files['RUN_BATCH.lsp']);
  assert.ok(controller.indexOf('(vla-SaveAs currentDoc workingPath)') < controller.indexOf('(p2dwg-clear-owned owned)'));
  assert.match(controller, /Temporarily unlock owned-object layers/);
  assert.match(strFromU8(files['README_LOCAL_AUTOCAD.txt']), /Safe acceptance sample:/);
});

test('runner EDE identity packaging is PDF-specific, page-filtered, and refuses invalid StableIDs', async () => {
  const otherStableId = 'FEDCBA9876543210FEDCBA9876543210';
  const job = {
    pageCount: 2, discipline: 'PFD' as const, pdfBytes: new Uint8Array([37, 80, 68, 70]),
    edeRecords: [{ stableId: archiveStableId, itemTag: 'P-101', type: 'Equipment', pageNumber: 2 }],
  };
  const files = unzipSync(new Uint8Array(await buildAutoCadDwgRunnerPackage([
    job,
    { ...job, edeRecords: [{ stableId: otherStableId, itemTag: 'V-1', type: 'Valve', pageNumber: 1 }] },
  ]).arrayBuffer()));
  const first = strFromU8(files['DOC_01.lsp']);
  const second = strFromU8(files['DOC_02.lsp']);
  assert.match(first, new RegExp(`\\("${archiveStableId}" "P-101" "Equipment" 2 \\(`));
  assert.doesNotMatch(first, new RegExp(otherStableId));
  assert.doesNotMatch(second, new RegExp(archiveStableId));
  assert.match(first, /nth 3 entry\) \*p2dwg-source-page\*/);
  for (const record of [
    { ...job.edeRecords[0], stableId: 'not-a-stable-id' },
    { ...job.edeRecords[0], pageNumber: 3 },
  ]) {
    assert.throws(() => buildAutoCadDwgRunnerPackage([{ ...job, edeRecords: [record] }]), /EDE link.*invalid/);
  }
});
