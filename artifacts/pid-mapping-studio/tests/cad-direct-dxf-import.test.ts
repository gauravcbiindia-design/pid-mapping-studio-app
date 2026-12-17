import assert from 'node:assert/strict';
import test from 'node:test';
import DxfParser from 'dxf-parser';
import { cadSourceReviewStatus, prepareDirectDxfImport } from '../src/lib/cad-direct-dxf-import';
import { NativeDxfBlockSource } from '../src/lib/dxf-block-document';
import { repairDxfBytes } from '../src/lib/dxf-source-repair';
import { approveCategorizedSourceCandidates, createCadStandardsLibrarySeed } from '../src/lib/cad-standards';
import { getRunnerMappingInventory } from '../src/lib/cad-runner-inventory';
import { nativeSymbolDxf } from './fixtures/native-symbol-dxf';
import type { LocalCadSource } from '../src/lib/local-cad-sources';

const source: LocalCadSource = {
  id: 'local-equipment', label: 'Source CAD 004', category: 'company-standard', format: 'DXF', discipline: 'PFD', bytes: 1000,
};
const seed = () => {
  const library = createCadStandardsLibrarySeed();
  library.companyItems = [];
  library.reviewCandidates = [];
  library.auditTrail = [];
  return library;
};
const raw = (bytes: Uint8Array) => Buffer.from(bytes).toString('latin1');

test('saved DXF alone becomes native block assets, placement layers and usable shared approvals', () => {
  const library = seed();
  const original = structuredClone(library);
  const bytes = nativeSymbolDxf();
  const before = bytes.slice();
  const prepared = prepareDirectDxfImport(source, bytes, library);
  assert.equal(prepared.assets.length, 1);
  assert.equal(prepared.addedSymbols, 1);
  assert.equal(prepared.library.reviewCandidates.length, 2);
  assert.deepEqual(library, original);
  assert.deepEqual(bytes, before);
  const approved = approveCategorizedSourceCandidates(prepared.library, [source.id], new Set(prepared.assets.map((asset) => asset.id)));
  assert.equal(approved.approvedSymbols, 1);
  assert.equal(approved.approvedLayers, 1);
  for (const discipline of ['PFD', 'P&ID'] as const) {
    const inventory = getRunnerMappingInventory(approved.library.companyItems, discipline);
    assert.equal(inventory.symbols, 1);
    assert.equal(inventory.layers, 1);
  }
  assert.equal(cadSourceReviewStatus(approved.library, source.id).approved, 1);
});

test('native isolation retains nested definitions, ATTDEFs, base point, ANSI bytes and anonymous SHX styles', () => {
  const prepared = prepareDirectDxfImport(source, nativeSymbolDxf(), seed());
  const asset = prepared.assets[0];
  assert.equal(asset.format, 'DXF');
  const text = raw(asset.content);
  assert.match(text, /Caf\u00e9/);
  assert.ok(asset.content.includes(0xe9), 'ANSI byte was not converted to UTF-8');
  assert.doesNotMatch(text, /PRIVATE_SOURCE|PRIVATE_UNRELATED|UNRELATED|BLKREFS/);
  const parsed = new DxfParser().parseSync(text)!;
  assert.ok(parsed.blocks.CHILD);
  assert.equal(parsed.blocks.PUMP, undefined, 'root geometry belongs to model space, not a missing-attributes wrapper INSERT');
  assert.ok(text.includes('AcDbAttributeDefinition'));
  assert.deepEqual(parsed.header.$INSBASE, { x: 5, y: 8, z: 0 });
  const info = new NativeDxfBlockSource(asset.content).nativeAssetInfo();
  assert.equal(info.entityCount, 3);
  assert.ok(info.firstHandle);
  assert.deepEqual(info.requiredShapeFonts.sort(), ['ltypeshp.shx', 'txt.shx']);
  // This blank name is required by DXF for anonymous shape-font STYLE records.
  assert.match(text, /2\r\n\r\n70\r\n1\r\n/);
  assert.doesNotMatch(text, /LTYPESHP/);
  for (const tableName of ['VPORT', 'LTYPE', 'LAYER', 'STYLE', 'VIEW', 'UCS', 'APPID', 'DIMSTYLE', 'BLOCK_RECORD']) {
    assert.match(text, new RegExp(`0\\r\\nTABLE\\r\\n2\\r\\n${tableName}\\r\\n`), `${tableName} table was omitted`);
  }
  assert.match(text, /0\r\nVPORT\r\n[\s\S]*?2\r\n\*ACTIVE\r\n/);
});

test('batch preparation repairs missing VIEW, UCS and active VPORT tables in already-saved local symbols', () => {
  const isolated = raw(new NativeDxfBlockSource(nativeSymbolDxf()).isolate('PUMP'));
  const withoutCoreTables = isolated.replace(
    /0\r\nTABLE\r\n2\r\n(?:VIEW|UCS|VPORT)\r\n[\s\S]*?0\r\nENDTAB\r\n/g,
    '',
  );
  const legacyAsset = Uint8Array.from(Buffer.from(withoutCoreTables, 'latin1'));
  const repaired = repairDxfBytes(legacyAsset);

  assert.deepEqual(repaired.addedTables, ['VPORT', 'VIEW', 'UCS']);
  const repairedText = raw(repaired.content);
  for (const tableName of ['VPORT', 'VIEW', 'UCS']) {
    assert.match(repairedText, new RegExp(`0\\r\\nTABLE\\r\\n2\\r\\n${tableName}\\r\\n`));
  }
  assert.match(repairedText, /0\r\nVPORT\r\n[\s\S]*?2\r\n\*ACTIVE\r\n/);
  assert.equal(repairDxfBytes(repaired.content).addedTables.length, 0, 'table repair must be idempotent');
  assert.ok(new NativeDxfBlockSource(repaired.content).blocks.has('CHILD'));
});

test('reimport does not recreate approvals or overwrite dismissed decisions', () => {
  const first = prepareDirectDxfImport(source, nativeSymbolDxf(), seed());
  const approved = approveCategorizedSourceCandidates(first.library, [source.id], new Set(first.assets.map((asset) => asset.id))).library;
  const again = prepareDirectDxfImport(source, nativeSymbolDxf(), approved);
  assert.equal(again.assets.length, 0);
  assert.equal(again.addedSymbols, 0);
  assert.equal(again.preserved, 1);
  assert.deepEqual(again.library, approved);
  const dismissed = structuredClone(first.library);
  dismissed.reviewCandidates.find((candidate) => candidate.item.category === 'symbol')!.status = 'dismissed';
  const third = prepareDirectDxfImport(source, nativeSymbolDxf(), dismissed);
  assert.equal(third.assets.length, 0);
  assert.deepEqual(third.library, dismissed);
});

test('existing pending metadata gains missing bytes without replacing existing assets or unrelated sources', () => {
  const first = prepareDirectDxfImport(source, nativeSymbolDxf(), seed());
  const pending = first.library.reviewCandidates.find((candidate) => candidate.item.category === 'symbol')!;
  pending.item.fields.push({ label: 'Confirmed item description', value: 'Reviewed equipment name' });
  const before = structuredClone(first.library);
  const second = prepareDirectDxfImport(source, nativeSymbolDxf(), first.library, new Set(first.assets.map((asset) => asset.id)));
  assert.equal(second.assets.length, 0);
  assert.equal(second.library.reviewCandidates.length, first.library.reviewCandidates.length);
  assert.ok(second.library.reviewCandidates[0].item.fields.some((entry) => entry.value === 'Reviewed equipment name'));
  assert.deepEqual(first.library, before);
  const unrelated = prepareDirectDxfImport({ ...source, id: 'different-source' }, nativeSymbolDxf(), first.library);
  assert.deepEqual(unrelated.library.reviewCandidates.slice(0, first.library.reviewCandidates.length), first.library.reviewCandidates);
});

test('internal layers, ambiguous placements and loose geometry never become batch-approvable blocks', () => {
  for (const bytes of [
    nativeSymbolDxf({ layers: ['EQUIP_INT'] }),
    nativeSymbolDxf({ layers: ['EQUIP', 'f_Inst'] }),
    nativeSymbolDxf({ noInsert: true }),
  ]) {
    const prepared = prepareDirectDxfImport(source, bytes, seed());
    assert.equal(prepared.assets.length, 0);
    assert.equal(prepared.addedSymbols, 0);
  }
});

test('failed geometry isolation reports a reason and never creates an approvable metadata-only candidate', () => {
  for (const bytes of [
    nativeSymbolDxf({ rootType: 'ACAD_PROXY_ENTITY' }),
    nativeSymbolDxf({ missingChild: true }),
  ]) {
    const prepared = prepareDirectDxfImport(source, bytes, seed());
    assert.equal(prepared.assets.length, 0);
    assert.equal(prepared.library.reviewCandidates.length, 0);
    assert.equal(prepared.skipped.length, 1);
    assert.match(prepared.skipped[0].reason, /Unsupported|Missing/);
  }
  assert.throws(() => prepareDirectDxfImport(source, new TextEncoder().encode('AutoCAD Binary DXF'), seed()), /Binary DXF/);
  assert.throws(() => prepareDirectDxfImport({ ...source, format: 'DWG' }, nativeSymbolDxf(), seed()), /saved DXF/);
});
