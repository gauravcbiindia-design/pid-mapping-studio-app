import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  dedupePdfReviewTextSpans, extractPdfNoteCandidates, extractTagCandidates, getOcrTileStarts,
  hasCompleteReviewTextIndex, joinPdfTextItems, mergeAdjacentPdfReviewTextSpans,
  pairInstrumentTagTokens,
} from '../src/lib/pdf-engineering-extraction';

test('accepts only page-complete local text indexes with positioned OCR span fields', () => {
  const complete = [
    { pageNumber: 2, searchableText: '', ocrTiles: ['text'], reviewTextSpans: [] },
    { pageNumber: 1, searchableText: 'P-101', ocrTiles: [], reviewTextSpans: [] },
  ];
  assert.equal(hasCompleteReviewTextIndex(complete, 2), true);
  assert.equal(hasCompleteReviewTextIndex([
    { pageNumber: 1, searchableText: '', ocrTiles: [] },
  ], 1), false);
  assert.equal(hasCompleteReviewTextIndex([complete[0]], 2), false);
  assert.equal(hasCompleteReviewTextIndex([
    complete[0], { ...complete[0] },
  ], 2), false);
});

test('detects equipment, instrument, valve, and multi-part line tag candidates', () => {
  const tags = extractTagCandidates(
    'Pump P-101, instrument FIC-204, valve PCV-203, line P-418-6113-A21PB.',
    3,
  );

  assert.deepEqual(tags.map(({ tag, type, pageNumber }) => ({ tag, type, pageNumber })), [
    { tag: 'P-101', type: 'Equipment', pageNumber: 3 },
    { tag: 'FIC-204', type: 'Instrument', pageNumber: 3 },
    { tag: 'PCV-203', type: 'Valve', pageNumber: 3 },
    { tag: 'P-418-6113-A21PB', type: 'Pipe Run', pageNumber: 3 },
  ]);
});

test('normalizes duplicate candidates on the same page', () => {
  const tags = extractTagCandidates('P-101 and P–101; FIC-204.', 1);
  assert.deepEqual(tags.map((candidate) => candidate.tag), ['P-101', 'FIC-204']);
});

test('extracts a line spec from a multi-part pipe tag without changing the pipe-run type', () => {
  const line = extractTagCandidates('Line P-418-6113-A21PB', 2)[0];
  assert.equal(line.type, 'Pipe Run');
  assert.equal(line.lineSpec, 'A21PB');
});

test('reads only clearly labelled process values near a tag', () => {
  const [line] = extractTagCandidates(
    'P-418-6113-A21PB  NOMINAL DIAMETER: 2 IN  PIPING MATERIAL: CS  FLOW: 12 M3/H  HEAT TRACING: YES  INSULATION: C',
    1,
  );

  assert.equal(line.nominalDiameter, '2 IN');
  assert.equal(line.pipingMaterial, 'CS');
  assert.equal(line.lineSpec, 'A21PB');
  assert.equal(line.flow, '12 M3/H');
  assert.equal(line.heatTracing, 'YES');
  assert.equal(line.insulation, 'C');
});

test('creates a separate Line Spec record only when the PDF labels a specification', () => {
  const specs = extractTagCandidates('LINE SPEC: A21PB', 5);
  assert.deepEqual(specs.map(({ tag, type, lineSpec }) => ({ tag, type, lineSpec })), [
    { tag: 'A21PB', type: 'Line Spec', lineSpec: 'A21PB' },
  ]);
});

test('extracts numbered drawing notes as page-linked Item Note candidates and deduplicates OCR copies', () => {
  const notes = extractPdfNoteCandidates([{
    pageNumber: 4,
    searchableText: [
      'GENERAL NOTES',
      '1. Verify the equipment connection before issuing this drawing.',
      '2. Keep all existing line identifiers unchanged during the revision.',
      'LEGEND',
      'P-101 Pump',
    ].join('\n'),
    ocrTiles: ['GENERAL NOTES\n1. Verify the equipment connection before issuing this drawing.'],
  }]);

  assert.equal(notes.length, 2);
  assert.deepEqual(notes.map(({ tag, type, pageNumber }) => ({ tag, type, pageNumber })), [
    { tag: 'NOTE-P4-1', type: 'Item Note', pageNumber: 4 },
    { tag: 'NOTE-P4-2', type: 'Item Note', pageNumber: 4 },
  ]);
  assert.match(notes[0].description ?? '', /Verify the equipment connection/);
});

test('rejoins adjacent PDF text fragments so split CAD tag characters are not lost', () => {
  const text = joinPdfTextItems([
    { str: 'P', x: 0, y: 20, width: 5, fontSize: 10 },
    { str: '-', x: 5.2, y: 20, width: 3, fontSize: 10 },
    { str: '1', x: 8.3, y: 20, width: 5, fontSize: 10 },
    { str: '0', x: 13.4, y: 20, width: 5, fontSize: 10 },
    { str: '1', x: 18.5, y: 20, width: 5, fontSize: 10 },
    { str: 'Pump', x: 40, y: 20, width: 22, fontSize: 10 },
  ]);

  assert.equal(text, 'P-101 Pump');
  assert.equal(extractTagCandidates(text, 1)[0].tag, 'P-101');
});

test('rejoins positioned PDF text fragments and keeps their combined page bounds', () => {
  const merged = mergeAdjacentPdfReviewTextSpans([
    { text: 'P-101', x: 0.1, y: 0.2, width: 0.05, height: 0.01, confidence: 100, source: 'PDF_TEXT' },
    { text: 'PUMP', x: 0.152, y: 0.2, width: 0.04, height: 0.01, confidence: 100, source: 'PDF_TEXT' },
    { text: 'FIC-201', x: 0.6, y: 0.2, width: 0.08, height: 0.01, confidence: 100, source: 'PDF_TEXT' },
  ]);

  assert.equal(merged.length, 2);
  assert.equal(merged[0].text, 'P-101 PUMP');
  assert.equal(merged[0].x, 0.1);
  assert.equal(merged[0].width, 0.092);
});

test('native text wins over duplicate OCR while uncovered OCR stays available for review', () => {
  const spans = dedupePdfReviewTextSpans([
    { text: 'FIC-201', x: 0.1, y: 0.2, width: 0.1, height: 0.02, confidence: 100, source: 'PDF_TEXT' },
    { text: 'FIC-201', x: 0.101, y: 0.2, width: 0.1, height: 0.02, confidence: 96, source: 'OCR' },
    { text: 'PUMP', x: 0.3, y: 0.5, width: 0.1, height: 0.02, confidence: 92, source: 'OCR' },
  ]);

  assert.equal(spans.length, 2);
  assert.deepEqual(spans.map(({ text, source }) => ({ text, source })), [
    { text: 'FIC-201', source: 'PDF_TEXT' },
    { text: 'PUMP', source: 'OCR' },
  ]);
});

test('combines a positioned PI and loop number into one instrument tag candidate', () => {
  const candidates = pairInstrumentTagTokens([
    { text: 'PI', location: { pageNumber: 1, x: 0.40, y: 0.30, width: 0.018, height: 0.012 } },
    { text: '2701', location: { pageNumber: 1, x: 0.42, y: 0.30, width: 0.034, height: 0.012 } },
  ]);
  assert.deepEqual(candidates.map(({ tag, type, sourceLocations }) => ({
    tag, type, sources: sourceLocations?.length,
  })), [{ tag: 'PI-2701', type: 'Instrument', sources: 2 }]);
});

test('nearby instrument text pairs remain mutual and do not exchange loop numbers', () => {
  const candidates = pairInstrumentTagTokens([
    { text: 'PI', location: { pageNumber: 1, x: 0.300, y: 0.25, width: 0.018, height: 0.012 } },
    { text: '2701', location: { pageNumber: 1, x: 0.319, y: 0.25, width: 0.034, height: 0.012 } },
    { text: 'TI', location: { pageNumber: 1, x: 0.365, y: 0.25, width: 0.018, height: 0.012 } },
    { text: '2702', location: { pageNumber: 1, x: 0.384, y: 0.25, width: 0.034, height: 0.012 } },
  ]);
  assert.deepEqual(candidates.map(({ tag }) => tag).sort(), ['PI-2701', 'TI-2702']);
});

test('LC inside an instrument is recognized as an instrument function code', () => {
  const [candidate] = pairInstrumentTagTokens([
    { text: 'LC', location: { pageNumber: 2, x: 0.5, y: 0.4, width: 0.018, height: 0.012 } },
    { text: '2701', location: { pageNumber: 2, x: 0.52, y: 0.4, width: 0.034, height: 0.012 } },
  ]);
  assert.equal(candidate.tag, 'LC-2701');
  assert.equal(candidate.type, 'Instrument');
});

test('OCR tile layout covers wide pages without tiny edge tiles', () => {
  assert.deepEqual(getOcrTileStarts(1600), [0]);
  assert.deepEqual(getOcrTileStarts(3200), [0, 1580]);
  assert.deepEqual(getOcrTileStarts(4900), [0, 1580, 3200]);
});
