import assert from 'node:assert/strict';
import { test } from 'node:test';
import { strFromU8, unzipSync } from 'fflate';
import { buildStoredZipBlob } from '../src/lib/zip-binary-core.ts';

test('builds a stored ZIP with exact bytes and reports file progress', async () => {
  const pdfBytes = Uint8Array.from([0, 1, 2, 255, 10, 13]);
  const manifestBytes = new TextEncoder().encode('runner manifest');
  const progress: Array<{ fileIndex: number; path: string; processedBytes: number }> = [];
  const blob = buildStoredZipBlob([
    { path: 'SOURCE_01.pdf', content: pdfBytes },
    { path: 'batch_manifest.json', content: manifestBytes },
  ], (event) => progress.push({
    fileIndex: event.fileIndex,
    path: event.path,
    processedBytes: event.processedBytes,
  }));
  const archive = unzipSync(new Uint8Array(await blob.arrayBuffer()));

  assert.deepEqual(Array.from(archive['SOURCE_01.pdf']), Array.from(pdfBytes));
  assert.equal(strFromU8(archive['batch_manifest.json']), 'runner manifest');
  assert.deepEqual(progress, [
    { fileIndex: 1, path: 'SOURCE_01.pdf', processedBytes: pdfBytes.length },
    { fileIndex: 2, path: 'batch_manifest.json', processedBytes: manifestBytes.length },
  ]);
});

test('reports progress through a large file in bounded chunks', () => {
  const bytes = new Uint8Array(20 * 1024 * 1024);
  let progressEvents = 0;
  buildStoredZipBlob([{ path: 'large.pdf', content: bytes }], () => {
    progressEvents += 1;
  });
  assert.ok(progressEvents >= 3);
});
