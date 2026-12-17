import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getSelectedPdfIds,
  isPdfSelectedForBatch,
  reconcilePdfBatchSelection,
  togglePdfBatchSelection,
} from '../src/lib/pdf-batch-selection';

test('PDF batch selection starts with all available files selected and supports one or many', () => {
  const ids = ['pdf-1', 'pdf-2', 'pdf-3'];
  assert.deepEqual(getSelectedPdfIds(ids, null), ids);
  assert.equal(isPdfSelectedForBatch(null, 'pdf-2'), true);

  const selected = togglePdfBatchSelection(null, ids, 'pdf-2');
  assert.deepEqual(getSelectedPdfIds(ids, selected), ['pdf-1', 'pdf-3']);
  assert.equal(isPdfSelectedForBatch(selected, 'pdf-2'), false);
});

test('Select all and Deselect all are represented without losing selected-file identity', () => {
  const ids = ['pdf-1', 'pdf-2'];
  assert.deepEqual(getSelectedPdfIds(ids, new Set()), []);
  assert.deepEqual(getSelectedPdfIds(ids, null), ids);
});

test('PDF selection retains choices, includes newly added files, and removes deleted files', () => {
  const previousIds = new Set(['pdf-1', 'pdf-2']);
  const selection = new Set(['pdf-2']);
  const reconciled = reconcilePdfBatchSelection(selection, previousIds, ['pdf-2', 'pdf-3']);
  assert.deepEqual(getSelectedPdfIds(['pdf-2', 'pdf-3'], reconciled), ['pdf-2', 'pdf-3']);

  assert.equal(reconcilePdfBatchSelection(null, previousIds, ['pdf-2', 'pdf-3']), null);
});
