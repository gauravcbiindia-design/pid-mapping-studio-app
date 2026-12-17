import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { strFromU8, unzipSync } from 'fflate';
import { extractNativeDxfStandards, loadPrivateLegendsStandards } from '../src/lib/cad-native-standards';
import { createCadStandardsLibrarySeed } from '../src/lib/cad-standards';
import { buildAutoCadDwgRunnerPackage, resolveGlobalLegendStandards, type ApprovedRunnerStandard } from '../src/lib/pdf-dwg-runner';
import { nativeSymbolDxf } from './fixtures/native-symbol-dxf';
import { DEFERRED_GLOBAL_TRACING_CODES, isDeferredGlobalStandard } from '../src/lib/cad-deferred-standards';

const ep: ApprovedRunnerStandard = {
  name: ' ep ', category: 'linetype', discipline: 'Shared',
  detail: 'description=old tracing code;patternLength=3;pattern=(2,-1);patternFlags=(0,0)',
};
const pdfBytes = new Uint8Array([37, 80, 68, 70]);
const sourceHash = createHash('sha256').update(pdfBytes).digest('hex');
const tracingStandards = DEFERRED_GLOBAL_TRACING_CODES.map((name) => ({ ...ep, name: ` ${name.toLowerCase()} ` }));

test('no deferred tracing code returns from stale global summaries, conflicts, or checked native masters', async () => {
  const input = tracingStandards.flatMap((standard) => [standard, { ...standard, detail: 'stale conflicting record' }]);
  assert.deepEqual(resolveGlobalLegendStandards(input, undefined, true), []);
  assert.equal(input.length, 12, 'private records are not destructively edited');
  const bytes = nativeSymbolDxf({ linetypes: [
    ...DEFERRED_GLOBAL_TRACING_CODES.map((name) => ({ name, description: 'Deferred', pattern: [2, -1] })),
    { name: 'CUSTOM', description: 'Keep exact', pattern: [4, -2] },
  ] });
  const extracted = extractNativeDxfStandards(bytes, { id: 'native', discipline: 'Shared' });
  assert.ok(!extracted.some(isDeferredGlobalStandard));
  assert.ok(extracted.some(x => x.name === 'CUSTOM' && x.detail.includes('pattern=(4 -2)')));
  const loaded = await loadPrivateLegendsStandards(createCadStandardsLibrarySeed(), undefined, 'PFD',
    [{ id: 'native', label: 'Checked master', category: 'company-standard', discipline: 'Shared',
      format: 'DXF', bytes: bytes.length, standardsMaster: true }], async () => bytes);
  assert.ok(!loaded.some(isDeferredGlobalStandard));
});

test('explicit project standards remain isolated; similarly named types are not suppressed', () => {
  for (const standard of tracingStandards) {
    const scoped = { ...standard, projectId: 'project-a' };
    const other = { ...standard, name: `${standard.name.trim()}_CUSTOM` };
    assert.deepEqual(resolveGlobalLegendStandards([standard, scoped, other], 'project-a', true), [scoped, other]);
    assert.deepEqual(resolveGlobalLegendStandards([standard, scoped, other], 'project-b', true), [other]);
    assert.equal(isDeferredGlobalStandard({ ...standard, category: 'layer' }), false);
  }
});

test('packaged worker and manifest omit all deferred tracing codes and retain automatic and fallback filenames', async () => {
  const blob = buildAutoCadDwgRunnerPackage([{
    pageCount: 2, pdfBytes, sourceHash, sourceId: 'local-pdf', discipline: 'PFD',
    pageDrawingNames: ['PFD-1001', null],
  }], [], [], tracingStandards);
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  const script = strFromU8(files['DOC_01.lsp']);
  const linetypes = script.split('(setq *p2dwg-approved-linetypes*')[1].split('(setq *p2dwg-approved-dimension-styles*')[0];
  assert.doesNotMatch(linetypes, /"\s*(EP|EW|HW|TI|TM|TW)\s*"/i);
  const standards = JSON.parse(strFromU8(files['CAD_STANDARDS_MANIFEST.json']));
  assert.ok(!standards.documents[0].standards.some(isDeferredGlobalStandard));
  assert.deepEqual(standards.documents[0].deferredGlobalStandards.map((s: { name: string }) => s.name), [...DEFERRED_GLOBAL_TRACING_CODES]);
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json']));
  assert.equal(manifest.pdfs[0].pageOutputs[0].namingStatus, 'DETECTED_LABEL');
  assert.equal(manifest.pdfs[0].pageOutputs[1].namingStatus, 'FALLBACK_REVIEW');
  assert.match(strFromU8(files['README_LOCAL_AUTOCAD.txt']), /No filename entry or checkbox is required/);
});

test('every real deferred tracing dependency is rejected before download, never silently made Continuous', () => {
  for (const name of DEFERRED_GLOBAL_TRACING_CODES) {
    assert.throws(() => buildAutoCadDwgRunnerPackage([{
      pageCount: 1, pdfBytes, sourceHash, discipline: 'PFD',
    }], [], [], [...tracingStandards, {
      category: 'layer', name: 'TRACING', discipline: 'Shared', detail: `color=4;lineweight=25;linetype=${name}`,
    }]), new RegExp(`Layer "TRACING" requires linetype "${name}"`));
  }
});

test('browser downloads in one preparation flow without manual filename fields or confirmation gate', () => {
  const panel = readFileSync(new URL('../src/pages/pdf-input-panel.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(panel, /RunnerDrawingNumbers|currentDrawingNumberReview|drawingNumbersReviewed:\s*true|drawingNumbersComplete/);
  assert.match(panel, /const detected = await inspectPdfPageSizes\(pdfBytes/);
  assert.match(panel, /pageDrawingNames: detected.pageDrawingNames/);
  assert.match(panel, /Prepare and download runner ZIP/);
});
