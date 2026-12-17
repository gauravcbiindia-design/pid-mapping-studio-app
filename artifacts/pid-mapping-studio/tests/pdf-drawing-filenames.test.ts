import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { assertReviewedDrawingNumbers, extractDrawingName, extractPositionedDrawingName, planDrawingFilenames } from '../src/lib/pdf-drawing-filenames.ts';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import RunnerDrawingNumbers, { drawingNumbersComplete } from '../src/components/runner-drawing-numbers';
import { buildAutoCadDwgRunnerPackage as buildRaw, type PdfPageJob } from '../src/lib/pdf-dwg-runner.ts';
import { unzipSync, strFromU8 } from 'fflate';
import { LispArchiveModel } from './helpers/lisp-archive-model.ts';
const buildAutoCadDwgRunnerPackage = (jobs: PdfPageJob[]) => buildRaw(jobs.map(job => ({
  ...job, sourceHash: createHash('sha256').update(job.pdfBytes).digest('hex'),
})));

test('drawing numbers take priority over titles and equipment tags are never guessed', () => {
  assert.equal(extractDrawingName('P-101\nDrawing Title: FEED SYSTEM\nDWG NO.: A-100-01'), 'A-100-01');
  assert.equal(extractDrawingName('Drawing Number\nPID-123'), 'PID-123');
  assert.equal(extractDrawingName('DWG. NO.: PID-123'), 'PID-123');
  assert.equal(extractDrawingName('DWG.NO:\nA1-366310-1601'), 'A1-366310-1601');
  assert.equal(extractDrawingName('Drawing Name: FEED SYSTEM'), 'FEED SYSTEM');
  assert.equal(extractDrawingName('P-101\nFEED PUMP'), null);
  assert.equal(extractDrawingName('DWG NO: A-1\nDWG NO: B-2'), null);
});

test('reviewed interactive batches cannot silently use fallback drawing numbers', () => {
  for (const pageDrawingNames of [undefined, [null], [''], ['   '], ['DWG-1', null]]) {
    assert.throws(() => assertReviewedDrawingNumbers([{
      pageCount: 2, pageDrawingNames, drawingNumbersReviewed: true,
    }]), /drawing number for every page/);
  }
  assert.doesNotThrow(() => assertReviewedDrawingNumbers([{ pageCount: 1 }]));
  assert.doesNotThrow(() => assertReviewedDrawingNumbers([{
    pageCount: 2, pageDrawingNames: ['PID-001', 'PID-002'], drawingNumbersReviewed: true,
  }]));
});

test('drawing number review shows editable page values, final filenames and missing-number blocks', () => {
  const documents = [{ sourceId: 'local-pdf', alias: 'PDF 1', pageCount: 2,
    pageSizes: [], pageDrawingNames: ['PID/100', ''] }];
  assert.equal(drawingNumbersComplete(documents), false);
  let html = renderToStaticMarkup(createElement(RunnerDrawingNumbers, {
    review: { signature: 's', documents, confirmed: false }, disabled: false, onChange: () => {},
  }));
  assert.match(html, /PDF 1 page 1 drawing number/);
  assert.match(html, /Output: PID_100.dwg/);
  assert.match(html, /Drawing number required/);
  assert.doesNotMatch(html, /drawing-batch_doc/);
  assert.match(html, /type="checkbox" disabled=""/);
  documents[0].pageDrawingNames[1] = 'PID/100';
  assert.equal(drawingNumbersComplete(documents), true);
  html = renderToStaticMarkup(createElement(RunnerDrawingNumbers, {
    review: { signature: 's', documents, confirmed: true }, disabled: true, onChange: () => {},
  }));
  assert.match(html, /PID_100_doc-01_page-002.dwg/);
  assert.match(html, /fieldset[^>]*disabled/);
});

test('confirmed PDF numbers name controller outputs and manifest without changing source identity', async () => {
  const job: PdfPageJob = {
    sourceId: 'local-pdf', sourceName: 'PDF 1', pageCount: 2, discipline: 'PFD',
    pdfBytes: new Uint8Array([37, 80, 68, 70]), drawingNumbersReviewed: true,
    pageDrawingNames: ['PFD-2201', 'PFD-2202'],
  };
  const files = unzipSync(new Uint8Array(await buildAutoCadDwgRunnerPackage([job]).arrayBuffer()));
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json']));
  assert.equal(manifest.pdfs[0].sourceId, 'local-pdf');
  assert.deepEqual(manifest.pdfs[0].pageOutputs.map((page: { outputDwg: string; namingStatus: string }) =>
    [page.outputDwg, page.namingStatus]), [
    ['PFD-2201.dwg', 'CONFIRMED_DRAWING_NUMBER'], ['PFD-2202.dwg', 'CONFIRMED_DRAWING_NUMBER'],
  ]);
  assert.match(strFromU8(files['RUN_BATCH.lsp']), /"PFD-2201.dwg" "PFD-2202.dwg"/);
  assert.throws(() => buildAutoCadDwgRunnerPackage([{ ...job, pageDrawingNames: ['PFD-2201', null] }]),
    /drawing number for every page/);
});

test('batch filenames are safe, deterministic and case-insensitively unique', () => {
  const result = planDrawingFilenames([
    { pageCount: 3, pageDrawingNames: ['A/100', 'a/100', 'CON'] },
    { pageCount: 2, pageDrawingNames: ['A/100', null] },
  ]).flat();
  assert.equal(result[0], 'A_100.dwg');
  assert.equal(result[1], 'a_100_doc-01_page-002.dwg');
  assert.equal(result[2], '_CON.dwg');
  assert.equal(new Set(result.map(name => name.toLowerCase())).size, 5);
  assert.equal(result[4], 'drawing-batch_doc-02_page-002.dwg');
});

test('split title-block fields use their label zone, not distant page text', () => {
  const label = { text: 'DWG NO.', x: 400, y: 40, width: 40, height: 10 };
  const value = { text: 'PID-2201', x: 445, y: 40, width: 60, height: 10 };
  const distant = { text: 'P-101', x: 10, y: 40, width: 30, height: 10 };
  assert.equal(extractPositionedDrawingName([label, value, distant]), 'PID-2201');
  assert.equal(extractPositionedDrawingName([label, value, { ...value, text: 'PID-2202', y: 25, x: 400 }]), null);
  assert.equal(extractPositionedDrawingName([]), null);
});

test('image-style DWG.NO label resolves its neighboring drawing number', () => {
  const name = extractPositionedDrawingName([
    { text: 'DWG.NO:', x: 10, y: 50, width: 48, height: 10 },
    { text: 'A1-366310-1601', x: 65, y: 50, width: 115, height: 10 },
    { text: 'Last Saved: 8/17/2026', x: 10, y: 38, width: 150, height: 10 },
  ]);
  assert.equal(name, 'A1-366310-1601');
  assert.equal(planDrawingFilenames([{ pageCount: 1, pageDrawingNames: [name] }])[0][0],
    'A1-366310-1601.dwg');
});

test('package names agree between controller and manifest for every selected page', async () => {
  const files = unzipSync(new Uint8Array(await buildAutoCadDwgRunnerPackage([{
    pageCount: 2, discipline: 'PFD', pdfBytes: new Uint8Array([37, 80, 68, 70]),
    pageDrawingNames: ['DWG-001', 'DWG-002'],
  }]).arrayBuffer()));
  const manifest = JSON.parse(strFromU8(files['batch_manifest.json']));
  assert.deepEqual(manifest.pdfs[0].pageOutputs.map((p: { outputDwg: string }) => p.outputDwg), ['DWG-001.dwg', 'DWG-002.dwg']);
  const runner = strFromU8(files['RUN_BATCH.lsp']);
  assert.match(runner, /"DWG-001.dwg" "DWG-002.dwg"/);
});

test('generated identity handles pre-registered APPID, repeated locked entities and wrong jobs', async () => {
  const files = unzipSync(new Uint8Array(await buildAutoCadDwgRunnerPackage([{
    pageCount: 2, discipline: 'PFD', pdfBytes: new Uint8Array([37, 80, 68, 70]),
  }]).arrayBuffer()));
  const model = new LispArchiveModel(strFromU8(files['DOC_01.lsp']));
  model.addLayer('PDF_Geometry', 3, 4);
  for (const [name, value] of Object.entries({
    '*p2dwg-source-alias*': 'SOURCE_01.pdf', '*p2dwg-source-page*': 1,
    '*p2dwg-job-id*': 'SOURCE_01_P001', '*p2dwg-source-id*': 'source1',
    '*p2dwg-source-hash*': 'A'.repeat(64), '*p2dwg-source-name*': 'PDF 1',
    '*p2dwg-scale-status*': 'VERIFIED', '*p2dwg-effective-scale*': 25.4,
  })) model.set(name, value);
  for (const id of ['321', '322', '323']) {
    model.addEntity(id, 'PDF_Geometry', 'LWPOLYLINE');
    assert.ok(model.invoke('p2dwg01-tag-page-entity', [id]));
    assert.equal(model.layerState('PDF_Geometry')?.flags, 4);
  }
  assert.ok(model.invoke('p2dwg01-verify-job-entities', [model.selection('321', '322', '323')]));
  model.set('*p2dwg-source-page*', 2);
  assert.equal(model.invoke('p2dwg01-job-entity-matches', ['322']), null);
  model.set('*p2dwg-source-page*', 1);
  const reopened = model.reload();
  assert.ok(reopened.appPayload('322', 'PIDPAGE'));
  // A failed identity write must not leave the source layer unlocked.
  model.mockFunction('p2dwg01-tag-page-entity-unlocked', () => null);
  assert.equal(model.invoke('p2dwg01-tag-page-entity', ['322']), null);
  assert.equal(model.layerState('PDF_Geometry')?.flags, 4);
});

test('generated layer updates verify full layer records across ten pages', async () => {
  const files = unzipSync(new Uint8Array(await buildAutoCadDwgRunnerPackage([{
    pageCount: 10, discipline: 'PFD', pdfBytes: new Uint8Array([37, 80, 68, 70]),
  }]).arrayBuffer()));
  const model = new LispArchiveModel(strFromU8(files['DOC_01.lsp']));
  for (let page = 1; page <= 10; page++) {
    assert.ok(model.invoke('p2dwg01-set-layer-standard', ['f_Pipe_Inline', 60, 35, 'CONTINUOUS']), `page ${page}`);
  }
});
