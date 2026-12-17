import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createCadAutoPlacementSignature,
  parseGeometryScanLog,
  rankGeometryScanCandidates,
} from '../src/lib/cad-geometry-match-review';

const blockGeometry = {
  schemaVersion: 1,
  blockName: 'TEST_VALVE',
  unitsCode: 4,
  basePoint: { x: 0, y: 0, z: 0 },
  bounds: { minX: 0, minY: 0, maxX: 10, maxY: 10 },
  width: 10,
  height: 10,
  aspectRatio: 1,
  primitiveCounts: { LINE: 3 },
  primitives: [
    { type: 'LINE', transform: [1, 0, 0, 1, 0, 0], geometry: { vertices: [{ x: 0, y: 0 }, { x: 10, y: 0 }] } },
    { type: 'LINE', transform: [1, 0, 0, 1, 0, 0], geometry: { vertices: [{ x: 10, y: 0 }, { x: 5, y: 10 }] } },
    { type: 'LINE', transform: [1, 0, 0, 1, 0, 0], geometry: { vertices: [{ x: 5, y: 10 }, { x: 0, y: 0 }] } },
  ],
  nestedInsertCount: 0,
  unsupportedEntities: [],
  transformPolicy: {
    allowedRotationsDegrees: null,
    mirrorAllowed: null,
    uniformScalingAllowed: null,
    nonUniformScalingAllowed: null,
    status: 'UNSPECIFIED_REQUIRES_REVIEW',
  },
} as const;

const scanLog = [
  'SCAN|SOURCE_01|1|ENTITIES=3|STATUS=CANDIDATES_REVIEW_REQUIRED|AUTO_MATCH=CONSERVATIVE',
  'ENTITY|SOURCE_01|1|A|LINE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "A") (type . "LINE") (bounds . (0.0 0.0 10.0 0.0)) (properties ((10 0.0 0.0 0.0) (11 10.0 0.0 0.0))) (closed . nil) (polylineVertices))',
  'ENTITY|SOURCE_01|1|B|LINE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "B") (type . "LINE") (bounds . (10.0 0.0 5.0 10.0)) (properties ((10 10.0 0.0 0.0) (11 5.0 10.0 0.0))) (closed . nil) (polylineVertices))',
  'ENTITY|SOURCE_01|1|C|LINE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "C") (type . "LINE") (bounds . (5.0 10.0 0.0 0.0)) (properties ((10 5.0 10.0 0.0) (11 0.0 0.0 0.0))) (closed . nil) (polylineVertices))',
  'CANDIDATE|SOURCE_01|1|C-0001|STATUS=REVIEW_REQUIRED|SEED=A:LINE|SOURCE_HANDLES=("A" "B" "C")|BOUNDS=(0.0 0.0 10.0 10.0)|ANCHOR=(5.0 5.0)|PRIMITIVE_COUNTS=(("LINE" . 3))|POSSIBLE_EXTERNAL_STUBS=nil|METHOD=COMPACT_GEOMETRY_AND_CLOSED_FEATURES',
].join('\n');

function makeIndex(blocks = [{
  blockAssetId: 'asset-valve',
  blockName: 'TEST_VALVE',
  category: 'valve',
  discipline: 'PFD',
  targetLayer: 'f_Pipe_Inline',
  indexStatus: 'INDEXED',
  geometry: blockGeometry,
}]) {
  return JSON.stringify({ schemaVersion: 1, localOnly: true, blocks });
}

test('creates an AutoCAD placement signature only for supported, complete block geometry', () => {
  const signature = createCadAutoPlacementSignature(blockGeometry);
  assert.ok(signature);
  assert.equal(signature.primitiveClasses.PATH, 3);
  assert.equal(signature.primitiveClasses.CURVE, 0);
  assert.equal(signature.aspectRatio, 1);
  assert.ok(signature.points.length >= 2 && signature.points.length <= 24);

  assert.ok(createCadAutoPlacementSignature({
    ...blockGeometry,
    nestedInsertCount: 1,
  }));
  const ellipse = createCadAutoPlacementSignature({
    ...blockGeometry,
    primitiveCounts: { ELLIPSE: 1 },
    primitives: [{
      type: 'ELLIPSE',
      transform: [1, 0, 0, 1, 0, 0],
      geometry: {
        center: { x: 0, y: 0 },
        majorAxisEndPoint: { x: 5, y: 0 },
        axisRatio: 0.5,
        startAngle: 0,
        endAngle: Math.PI * 2,
      },
    }],
  } as unknown as Parameters<typeof createCadAutoPlacementSignature>[0]);
  assert.equal(ellipse?.primitiveClasses.CURVE, 1);
  assert.equal(createCadAutoPlacementSignature({
    ...blockGeometry,
    unsupportedEntities: ['SPLINE'],
  }), null);
});

test('parses entity geometry and candidate metadata from AutoCAD scan logs', () => {
  const parsed = parseGeometryScanLog(scanLog);
  assert.equal(parsed.entities.size, 3);
  assert.equal(parsed.candidates.length, 1);
  assert.deepEqual(parsed.candidates[0].handles, ['A', 'B', 'C']);
  assert.deepEqual(parsed.candidates[0].primitiveCounts, { LINE: 3 });
  assert.deepEqual(parsed.candidates[0].bounds, [0, 0, 10, 10]);
  assert.equal(parsed.pages, 1);
});

test('ranks a geometric match but never approves or replaces source geometry', () => {
  const report = rankGeometryScanCandidates(scanLog, makeIndex(), 'PFD');
  const candidate = report.candidates[0];
  assert.equal(report.indexedBlockCount, 1);
  assert.equal(candidate.best?.blockName, 'TEST_VALVE');
  assert.equal(candidate.best?.targetLayer, 'f_Pipe_Inline');
  assert.ok((candidate.best?.score ?? 0) > 0.97);
  assert.equal(candidate.status, 'HIGH_CANDIDATE_REVIEW');
  assert.match(candidate.reason, /human confirmation/i);
});

test('does not compare unindexed blocks or blocks from another discipline', () => {
  const index = makeIndex([
    { ...JSON.parse(makeIndex()).blocks[0], indexStatus: 'SOURCE_DWG_REQUIRES_OVERVIEW_DXF' },
    { ...JSON.parse(makeIndex()).blocks[0], blockAssetId: 'pid-valve', blockName: 'PID_VALVE', discipline: 'P&ID' },
  ]);
  const report = rankGeometryScanCandidates(scanLog, index, 'PFD');
  assert.equal(report.indexedBlockCount, 0);
  assert.equal(report.candidates[0].status, 'NO_INDEXED_BLOCKS');
  assert.equal(report.candidates[0].best, null);
});

test('rejects invalid, oversized, or non-local geometry indexes', () => {
  assert.throws(() => rankGeometryScanCandidates(scanLog, '{}', 'PFD'), /local-only/i);
  assert.throws(() => rankGeometryScanCandidates(scanLog, 'x'.repeat(41 * 1024 * 1024), 'PFD'), /40 MB/i);
  assert.throws(() => parseGeometryScanLog('no scans here'), /no readable geometry scans/i);
});

test('matches legacy POLYLINE bulge curves instead of flattening them to straight vertices', () => {
  const curvedScan = [
    'SCAN|SOURCE_01|1|ENTITIES=1|STATUS=CANDIDATES_REVIEW_REQUIRED|AUTO_MATCH=CONSERVATIVE',
    'ENTITY|SOURCE_01|1|P|POLYLINE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "P") (type . "POLYLINE") (bounds . (0.0 -5.0 10.0 0.0)) (properties ((70 . 1))) (closed . T) (polylineVertices (((10 0.0 0.0 0.0) (42 . 1.0)) ((10 10.0 0.0 0.0) (42 . 0.0)))))',
    'CANDIDATE|SOURCE_01|1|C-0001|STATUS=REVIEW_REQUIRED|SOURCE_HANDLES=("P")|BOUNDS=(0.0 -5.0 10.0 0.0)|ANCHOR=(5.0 -2.5)|PRIMITIVE_COUNTS=(("POLYLINE" . 1))',
  ].join('\n');
  const curvedBlock = {
    ...JSON.parse(makeIndex()).blocks[0],
    geometry: {
      ...blockGeometry,
      bounds: { minX: 0, minY: -5, maxX: 10, maxY: 0 },
      primitiveCounts: { POLYLINE: 1 },
      primitives: [{
        type: 'POLYLINE',
        transform: [1, 0, 0, 1, 0, 0],
        geometry: {
          closed: true,
          vertices: [
            { x: 0, y: 0, bulge: 1 },
            { x: 10, y: 0, bulge: 0 },
          ],
        },
      }],
    },
  };

  const result = rankGeometryScanCandidates(curvedScan, makeIndex([curvedBlock]), 'PFD');
  assert.equal(result.candidates[0].best?.blockName, 'TEST_VALVE');
  assert.ok((result.candidates[0].best?.score ?? 0) > 0.97);
});

test('matches imported ELLIPSE geometry using its major axis and ratio', () => {
  const ellipseScan = [
    'SCAN|SOURCE_01|1|ENTITIES=1|STATUS=CANDIDATES_REVIEW_REQUIRED|AUTO_MATCH=CONSERVATIVE',
    'ENTITY|SOURCE_01|1|E|ELLIPSE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "E") (type . "ELLIPSE") (bounds . (-10.0 -5.0 10.0 5.0)) (properties ((10 0.0 0.0 0.0) (11 10.0 0.0 0.0) (40 . 0.5) (41 . 0.0) (42 . 6.283185307179586))) (closed . T) (polylineVertices))',
    'CANDIDATE|SOURCE_01|1|C-0001|STATUS=REVIEW_REQUIRED|SOURCE_HANDLES=("E")|BOUNDS=(-10.0 -5.0 10.0 5.0)|ANCHOR=(0.0 0.0)|PRIMITIVE_COUNTS=(("ELLIPSE" . 1))',
  ].join('\n');
  const ellipseBlock = {
    ...JSON.parse(makeIndex()).blocks[0],
    geometry: {
      ...blockGeometry,
      bounds: { minX: -10, minY: -5, maxX: 10, maxY: 5 },
      primitiveCounts: { ELLIPSE: 1 },
      primitives: [{
        type: 'ELLIPSE',
        transform: [1, 0, 0, 1, 0, 0],
        geometry: {
          center: { x: 0, y: 0 },
          majorAxisEndPoint: { x: 10, y: 0 },
          axisRatio: 0.5,
          startAngle: 0,
          endAngle: Math.PI * 2,
        },
      }],
    },
  };

  const result = rankGeometryScanCandidates(ellipseScan, makeIndex([ellipseBlock]), 'PFD');
  assert.equal(result.candidates[0].best?.blockName, 'TEST_VALVE');
  assert.ok((result.candidates[0].best?.score ?? 0) > 0.97);
});

test('withholds control-point-only SPLINE candidates instead of scoring an incomplete shape', () => {
  const splineScan = [
    'SCAN|SOURCE_01|1|ENTITIES=1|STATUS=CANDIDATES_REVIEW_REQUIRED|AUTO_MATCH=CONSERVATIVE',
    'ENTITY|SOURCE_01|1|S|SPLINE|NORMALIZED=((schema . "CAD_GEOMETRY_V1") (handle . "S") (type . "SPLINE") (bounds . (0.0 0.0 10.0 5.0)) (properties ((70 . 0) (71 . 3) (10 0.0 0.0 0.0) (10 5.0 5.0 0.0) (10 10.0 0.0 0.0))) (closed . nil) (polylineVertices))',
    'CANDIDATE|SOURCE_01|1|C-0001|STATUS=REVIEW_REQUIRED|SOURCE_HANDLES=("S")|BOUNDS=(0.0 0.0 10.0 5.0)|ANCHOR=(5.0 2.5)|PRIMITIVE_COUNTS=(("SPLINE" . 1))',
  ].join('\n');

  const result = rankGeometryScanCandidates(splineScan, makeIndex(), 'PFD');
  assert.equal(result.candidates[0].status, 'UNMATCHED');
  assert.equal(result.candidates[0].best, null);
  assert.match(result.candidates[0].reason, /incomplete or unsupported: SPLINE/i);
});
