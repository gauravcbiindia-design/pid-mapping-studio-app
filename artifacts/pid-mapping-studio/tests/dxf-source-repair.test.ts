import assert from 'node:assert/strict';
import { test } from 'node:test';
import { repairDxfSymbolTables, validateDxfSymbolTableNames, writeDxf } from '../src/lib/dxf-writer';
import { repairDxfBytes } from '../src/lib/dxf-source-repair';

// Neutral structural fixture only. No company/customer CAD drawing is bundled in tests.
function sourceFixture() {
  return [
    0, 'SECTION', 2, 'TABLES',
    0, 'TABLE', 2, 'VPORT', 70, 1,
    0, 'VPORT', 2, '*ACTIVE', 70, 0,
    0, 'ENDTAB',
    0, 'TABLE', 2, 'LTYPE', 70, 1,
    0, 'LTYPE', 2, 'CONTINUOUS', 70, 0, 3, 'Solid', 72, 65, 73, 0, 40, 0,
    0, 'ENDTAB',
    0, 'TABLE', 2, 'STYLE', 70, 3,
    0, 'STYLE', 5, 'A1', 2, 'Standard', 70, 0, 3, 'txt.shx',
    0, 'STYLE', 5, 'A2', 2, '', 70, 1, 3, 'ltypeshp.shx',
    0, 'STYLE', 5, 'A3', 2, 'LTYPESHP', 70, 0, 3, 'txt.shx',
    0, 'ENDTAB',
    0, 'TABLE', 2, 'DIMSTYLE', 70, 3,
    0, 'DIMSTYLE', 105, 'B1', 2, 'Standard', 70, 0, 340, 'A1',
    0, 'DIMSTYLE', 105, 'B2', 2, '', 70, 0, 279, 2, 340, 'A1',
    0, 'DIMSTYLE', 105, 'B3', 2, 'AUTOMATION_DIMSTYLE', 70, 0, 340, 'A1',
    0, 'ENDTAB',
    0, 'TABLE', 2, 'LAYER', 70, 1,
    0, 'LAYER', 2, 'XREF|EQUIP', 70, 48,
    0, 'ENDTAB',
    0, 'TABLE', 2, 'VIEW', 70, 0, 0, 'ENDTAB',
    0, 'TABLE', 2, 'UCS', 70, 0, 0, 'ENDTAB',
    0, 'TABLE', 2, 'APPID', 70, 1,
    0, 'APPID', 2, 'ACAD', 70, 0,
    0, 'ENDTAB',
    0, 'TABLE', 2, 'BLOCK_RECORD', 70, 2,
    0, 'BLOCK_RECORD', 2, '*Model_Space', 70, 0,
    0, 'BLOCK_RECORD', 2, '*Paper_Space', 70, 0,
    0, 'ENDTAB', 0, 'ENDSEC',
    0, 'SECTION', 2, 'ENTITIES',
    0, 'TEXT', 5, 'C1', 8, 'XREF|EQUIP', 7, 'Standard',
    10, 1, 20, 2, 40, 2.5, 1, 'RAW_\u00e9',
    0, 'ENDSEC', 0, 'EOF', '',
  ].join('\r\n');
}

test('preserves anonymous SHX styles and repairs blank DIMSTYLE names without collisions', () => {
  const source = sourceFixture();
  const repaired = repairDxfSymbolTables(source);
  assert.deepEqual(repaired.repairs.map(r => [r.table, r.name]), [
    ['DIMSTYLE', 'AUTOMATION_DIMSTYLE_2'],
  ]);
  validateDxfSymbolTableNames(repaired.dxf);
  assert.match(repaired.dxf, /5\r\nA2\r\n2\r\n\r\n70\r\n1\r\n3\r\nltypeshp.shx/);
  assert.match(repaired.dxf, /105\r\nB2\r\n2\r\nAUTOMATION_DIMSTYLE_2\r\n70\r\n0\r\n279\r\n2\r\n340\r\nA1/);
  assert.equal(repaired.dxf.split('ENTITIES')[1], source.split('ENTITIES')[1]);
  assert.equal(repairDxfSymbolTables(repaired.dxf).repairs.length, 0);
});

test('repairs a previously named shape-file STYLE back to the required empty name', () => {
  const source = sourceFixture().replace('2\r\n\r\n70\r\n1\r\n3\r\nltypeshp.shx', '2\r\nLTYPESHP\r\n70\r\n1\r\n3\r\nltypeshp.shx');
  const repaired = repairDxfSymbolTables(source);
  assert.deepEqual(repaired.repairs.map(r => [r.table, r.previousName, r.name]), [
    ['STYLE', 'LTYPESHP', ''],
    ['DIMSTYLE', '', 'AUTOMATION_DIMSTYLE_2'],
  ]);
  assert.match(repaired.dxf, /5\r\nA2\r\n2\r\n\r\n70\r\n1\r\n3\r\nltypeshp.shx/);
  validateDxfSymbolTableNames(repaired.dxf);
});

test('byte repair preserves ANSI source text and returns unchanged bytes when no repair is needed', () => {
  const source = sourceFixture();
  const input = Uint8Array.from(source, char => char.charCodeAt(0));
  const result = repairDxfBytes(input);
  assert.equal(result.repairs.length, 1);
  assert.ok(result.content.includes(0xe9));
  const checkedAgain = repairDxfBytes(result.content);
  assert.strictEqual(checkedAgain.content, result.content);
  assert.deepEqual(input, Uint8Array.from(source, char => char.charCodeAt(0)), 'original bytes untouched');
});

test('repair rejects binary DXFs and bad non-style names, but preserves valid xref-qualified symbols', () => {
  assert.throws(() => repairDxfBytes(new TextEncoder().encode('AutoCAD Binary DXF\r\n')), /Binary DXF/);
  assert.throws(() => repairDxfSymbolTables(sourceFixture().replace('XREF|EQUIP', 'BAD/LAYER')), /LAYER.*invalid name/);
  assert.throws(() => repairDxfSymbolTables(sourceFixture().replace('70\r\n48', '70\r\n0')), /LAYER.*invalid name/);
});

test('validation rejects duplicate/multiple names and missing name group-code lines with line numbers', () => {
  const noBlankDimstyle = sourceFixture().replace('105\r\nB2\r\n2\r\n\r\n70\r\n0', '105\r\nB2\r\n2\r\nDIMSTYLE_2\r\n70\r\n0');
  assert.doesNotThrow(() => validateDxfSymbolTableNames(noBlankDimstyle));
  assert.throws(() => validateDxfSymbolTableNames(
    sourceFixture().replace('2\r\n\r\n70\r\n1\r\n3\r\nltypeshp.shx', '2\r\n\r\n70\r\n1\r\n3\r\n'),
  ), /STYLE shape-file record has no font file/);
  assert.throws(() => repairDxfSymbolTables(sourceFixture().replace('2\r\nLTYPESHP', '2\r\nStandard')), /STYLE.*duplicates/);
  assert.throws(() => repairDxfSymbolTables(sourceFixture().replace('2\r\nStandard', '2\r\nStandard\r\n2\r\n')), /multiple name fields/);
  const valid = writeDxf([], 841, 594);
  assert.throws(() => repairDxfSymbolTables(valid.replace('0\r\nSECTION', '\r\nSECTION')), /malformed group-code/);
});
