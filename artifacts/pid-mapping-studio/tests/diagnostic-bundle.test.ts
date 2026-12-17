import assert from 'node:assert/strict';
import { test } from 'node:test';
import { strFromU8, unzipSync } from 'fflate';
import { createDiagnosticBundle } from '../src/lib/diagnostic-bundle.ts';

test('creates a ZIP with original bytes and a local-only README', () => {
  const drawingBytes = new Uint8Array([0, 255, 10, 13, 65]);
  const logBytes = new TextEncoder().encode('FAILED: sample diagnostic');
  const archive = unzipSync(createDiagnosticBundle([
    { name: 'sample.dxf', mimeType: 'application/dxf', bytes: drawingBytes },
    { name: 'batch.log', mimeType: 'text/plain', bytes: logBytes },
  ]));

  assert.deepEqual(Array.from(archive['sample.dxf']), Array.from(drawingBytes));
  assert.equal(strFromU8(archive['batch.log']), 'FAILED: sample diagnostic');
  assert.match(strFromU8(archive['DIAGNOSTIC_README.txt']), /did not upload them to a server/);
  assert.match(strFromU8(archive['DIAGNOSTIC_README.txt']), /sample\.dxf/);
});

test('sanitizes path-like names and avoids duplicate-name overwrites', () => {
  const archive = unzipSync(createDiagnosticBundle([
    { name: '../run.log', bytes: new Uint8Array([1]) },
    { name: 'run.log', bytes: new Uint8Array([2]) },
    { name: 'DIAGNOSTIC_README.txt', bytes: new Uint8Array([3]) },
  ]));

  assert.deepEqual(Array.from(archive['run.log']), [1]);
  assert.deepEqual(Array.from(archive['run-2.log']), [2]);
  assert.deepEqual(Array.from(archive['DIAGNOSTIC_README-2.txt']), [3]);
  assert.ok(archive['DIAGNOSTIC_README.txt']);
  assert.ok(!Object.keys(archive).some((name) => name.startsWith('../')));
});

test('requires at least one file', () => {
  assert.throws(() => createDiagnosticBundle([]), /at least one diagnostic file/);
});
