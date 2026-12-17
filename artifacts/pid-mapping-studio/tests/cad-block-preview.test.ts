import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCadBlockPreviews,
  isDirectionArrowBlockName,
  isDirectionArrowLabelText,
} from '../src/lib/cad-block-preview';

const fixture = [
  0, 'SECTION', 2, 'HEADER', 0, 'ENDSEC',
  0, 'SECTION', 2, 'BLOCKS',
  0, 'BLOCK', 2, 'PUMP_A', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 8, 21, 0,
  0, 'CIRCLE', 8, '0', 10, 4, 20, 3, 40, 3,
  0, 'ENDBLK',
  0, 'BLOCK', 2, 'CHILD', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'ARC', 8, '0', 10, 0, 20, 0, 40, 2, 50, 0, 51, 90,
  0, 'TEXT', 8, '0', 10, 0, 20, 0, 40, 1, 1, '<M&>',
  0, 'ENDBLK',
  0, 'BLOCK', 2, 'PARENT', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'INSERT', 2, 'CHILD', 10, 5, 20, 5, 41, 2, 42, 2, 50, 90,
  0, 'ENDBLK',
  0, 'BLOCK', 2, 'BULGED', 70, 0, 10, 2, 20, 3, 30, 0,
  0, 'LWPOLYLINE', 8, '0', 90, 3, 70, 1,
  10, 0, 20, 0, 42, 0.5,
  10, 4, 20, 0, 42, 0,
  10, 2, 20, 3, 42, 0,
  0, 'ENDBLK',
  0, 'ENDSEC',
  0, 'SECTION', 2, 'ENTITIES',
  0, 'INSERT', 8, 'EQUIP', 2, 'PUMP_A', 10, 20, 20, 10,
  0, 'TEXT', 8, 'LABEL', 10, 32, 20, 14, 40, 2, 1, 'CENTRIFUGAL PUMP',
  0, 'TEXT', 8, 'LABEL', 10, 32, 20, 11, 40, 2, 1, 'MOTOR DRIVER',
  0, 'TEXT', 8, 'LABEL', 10, 32, 20, 8, 40, 2, 1, 'DIRECTION ARROW',
  0, 'ENDSEC', 0, 'EOF',
].join('\n');

const contextFixture = [
  0, 'SECTION', 2, 'HEADER', 0, 'ENDSEC',
  0, 'SECTION', 2, 'BLOCKS',
  0, 'BLOCK', 2, 'ARROW_A', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 8, 21, 0,
  0, 'ENDBLK',
  0, 'BLOCK', 2, 'PIPE_ITEM', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 8, 21, 0,
  0, 'ENDBLK',
  0, 'BLOCK', 2, 'INLINE_VALVE', 70, 0, 10, 0, 20, 0, 30, 0,
  0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 8, 21, 0,
  0, 'ENDBLK',
  0, 'ENDSEC',
  0, 'SECTION', 2, 'ENTITIES',
  0, 'INSERT', 8, '0', 2, 'ARROW_A', 10, 20, 20, 10, 50, 90,
  0, 'INSERT', 8, '0', 2, 'ARROW_A', 10, 24, 20, 10, 50, 270,
  0, 'TEXT', 8, '0', 10, 32, 20, 14, 40, 2, 1, 'EXHAUST HEAD',
  0, 'INSERT', 8, 'PIPE_PRI', 2, 'PIPE_ITEM', 10, 20, 20, 40,
  0, 'TEXT', 8, '0', 10, 32, 20, 44, 40, 2, 1, 'PROCESS LINE',
  0, 'INSERT', 8, 'PIPE_INLINE', 2, 'INLINE_VALVE', 10, 20, 20, 70,
  0, 'TEXT', 8, '0', 10, 32, 20, 74, 40, 2, 1, 'GLOBE VALVE',
  0, 'TEXT', 8, '0', 10, 32, 20, 71, 40, 2, 1, 'FLOW DIRECTION ARROW',
  0, 'ENDSEC', 0, 'EOF',
].join('\n');

function repeatedSymbolFixture(secondLabel: string) {
  return [
    0, 'SECTION', 2, 'HEADER', 0, 'ENDSEC',
    0, 'SECTION', 2, 'BLOCKS',
    0, 'BLOCK', 2, 'SHARED_SYMBOL', 70, 0, 10, 0, 20, 0, 30, 0,
    0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 8, 21, 0,
    0, 'ENDBLK',
    0, 'ENDSEC',
    0, 'SECTION', 2, 'ENTITIES',
    0, 'INSERT', 8, 'f_Misc', 2, 'SHARED_SYMBOL', 10, 20, 20, 10,
    0, 'TEXT', 8, 'f_gen_Text', 10, 32, 20, 10, 40, 2, 1, 'AIR RELEASE VALVE',
    0, 'INSERT', 8, 'f_Misc', 2, 'SHARED_SYMBOL', 10, 20, 20, 50,
    0, 'TEXT', 8, 'f_gen_Text', 10, 32, 20, 50, 40, 2, 1, secondLabel,
    0, 'ENDSEC', 0, 'EOF',
  ].join('\n');
}

test('builds an actual block SVG and preserves nearby descriptive label case', () => {
  const result = buildCadBlockPreviews(fixture, ['PUMP_A']);
  const preview = result.get('PUMP_A');
  assert.ok(preview?.previewSvg?.includes('<path'));
  assert.ok(preview.nearbyLabels.some((label) => label.includes('CENTRIFUGAL PUMP')));
  assert.ok(preview.nearbyLabels.some((label) => label.includes('MOTOR DRIVER')));
  assert.ok(!preview.nearbyLabels.some((label) => /arrow/i.test(label)));
});

test('skips layer-0 arrows and primary process-pipe placements, but keeps inline-item labels', () => {
  const previews = buildCadBlockPreviews(contextFixture, ['ARROW_A', 'PIPE_ITEM', 'INLINE_VALVE']);
  const arrow = previews.get('ARROW_A');
  const processPipe = previews.get('PIPE_ITEM');
  const inlineValve = previews.get('INLINE_VALVE');

  assert.deepEqual(arrow?.nearbyLabels, []);
  assert.equal(arrow?.labelMatchSkipped, true);
  assert.deepEqual(arrow?.sourcePlacements, [
    { layer: '0', rotationDegrees: 90, count: 1 },
    { layer: '0', rotationDegrees: 270, count: 1 },
  ]);
  assert.deepEqual(processPipe?.nearbyLabels, []);
  assert.equal(processPipe?.labelMatchSkipped, true);
  assert.ok(inlineValve?.nearbyLabels.includes('GLOBE VALVE'));
  assert.equal(inlineValve?.labelMatchSkipped, undefined);
  assert.ok(!inlineValve?.nearbyLabels.some((label) => /arrow/i.test(label)));
});

test('recognizes explicit arrow blocks and arrow labels without treating nearby arrows as item names', () => {
  assert.equal(isDirectionArrowBlockName('END OF LINE -ARROW'), true);
  assert.equal(isDirectionArrowBlockName('FSIA002'), false);
  assert.equal(isDirectionArrowBlockName('FLOW INSTRUMENT'), false);
  assert.equal(isDirectionArrowLabelText('DIRECTION_ARROW'), true);
});

test('suppresses nearby item-name suggestions when repeated block uses have conflicting labels', () => {
  const preview = buildCadBlockPreviews(
    repeatedSymbolFixture('INTERLOCK SYSTEM'),
    ['SHARED_SYMBOL'],
  ).get('SHARED_SYMBOL');

  assert.equal(preview?.labelMatchAmbiguous, true);
  assert.deepEqual(preview?.nearbyLabels, []);
});

test('keeps a label suggestion when repeated block uses agree on the same label', () => {
  const preview = buildCadBlockPreviews(
    repeatedSymbolFixture('AIR RELEASE VALVE'),
    ['SHARED_SYMBOL'],
  ).get('SHARED_SYMBOL');

  assert.equal(preview?.labelMatchAmbiguous, undefined);
  assert.deepEqual(preview?.nearbyLabels, ['AIR RELEASE VALVE']);
});

test('renders nested inserts, arcs and escaped CAD text without exposing markup', () => {
  const preview = buildCadBlockPreviews(fixture, ['PARENT']).get('PARENT');
  assert.ok(preview?.previewSvg?.includes('<path'));
  assert.ok(preview.previewSvg.includes('&lt;M&amp;&gt;'));
  assert.ok(!preview.previewSvg.includes('<M&>'));
  assert.deepEqual(preview.nearbyLabels, []);
  assert.equal(preview.geometryDescriptor?.nestedInsertCount, 1);
  assert.equal(preview.geometryDescriptor?.primitiveCounts.ARC, 1);
  const arc = preview.geometryDescriptor?.primitives.find((primitive) => primitive.type === 'ARC');
  assert.ok(arc);
  assert.ok(Math.abs(arc.transform[0]) < 1e-8);
  assert.ok(Math.abs(arc.transform[1] - 2) < 1e-8);
  assert.equal(preview.geometryDescriptor?.transformPolicy.status, 'UNSPECIFIED_REQUIRES_REVIEW');
  assert.equal(preview.geometryDescriptor?.transformPolicy.allowedRotationsDegrees, null);
});

test('indexes block bounds, base point, units status and native polyline bulges', () => {
  const previews = buildCadBlockPreviews(fixture, ['PUMP_A', 'BULGED']);
  const pump = previews.get('PUMP_A')?.geometryDescriptor;
  const bulged = previews.get('BULGED')?.geometryDescriptor;

  assert.equal(pump?.schemaVersion, 1);
  assert.deepEqual(pump?.basePoint, { x: 0, y: 0, z: 0 });
  assert.equal(pump?.unitsCode, null, 'unknown units must remain unknown rather than being guessed');
  assert.equal(pump?.primitiveCounts.LINE, 1);
  assert.equal(pump?.primitiveCounts.CIRCLE, 1);
  assert.equal(pump?.width, 8);
  assert.equal(pump?.height, 6);
  const polyline = bulged?.primitives.find((primitive) => primitive.type === 'LWPOLYLINE');
  assert.ok(polyline);
  assert.deepEqual(polyline.geometry.vertices, [
    { x: 0, y: 0, z: 0, bulge: 0.5 },
    { x: 4, y: 0, z: 0, bulge: 0 },
    { x: 2, y: 3, z: 0, bulge: 0 },
  ]);
});

test('does not invent previews or labels for an absent block', () => {
  assert.equal(buildCadBlockPreviews(fixture, ['UNKNOWN']).size, 0);
});

test('rejects unreadable overview data rather than returning a fake preview', () => {
  assert.throws(() => buildCadBlockPreviews('not a DXF', ['PUMP_A']), /overview DXF/);
});
