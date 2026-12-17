import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCadBlockPreviews } from '../src/lib/cad-block-preview';
import { recoverCadSourceLayerEvidence } from '../src/lib/cad-source-layer-recovery';
import {
  approveCategorizedSourceCandidates, CAD_STANDARDS_CHANGED_EVENT,
  createCadStandardsLibrarySeed, loadCadStandardsLibrary, saveCadStandardsLibrary,
  type CadReviewCandidate,
} from '../src/lib/cad-standards';
import { getRunnerMappingInventory } from '../src/lib/cad-runner-inventory';

const sourceId = 'saved-equipment-source';
function legacySymbol(name = 'PUMP', sourceGroup = sourceId): CadReviewCandidate {
  const id = `block-${sourceGroup}-${name}`;
  return {
    id, sourceGroup, status: 'needs-review', proposedScope: 'company',
    item: {
      id, category: 'symbol', name: `Block · ${name}`, summary: 'Legacy extracted block',
      sourceFile: 'Source CAD 004', sourceKind: 'extracted-dwg', scope: 'company',
      reviewStatus: 'needs-review', canPromote: false,
      fields: [
        { label: 'Block name', value: name },
        { label: 'Block asset ID', value: `${sourceGroup}|${name}` },
        { label: 'Source drawing ID', value: sourceGroup },
        { label: 'Source discipline', value: 'PFD' },
        { label: 'Extracted details', value: 'flags=2' },
      ],
    },
  };
}
function libraryFixture() {
  const library = createCadStandardsLibrarySeed();
  const symbol = legacySymbol();
  library.reviewCandidates.push(symbol, {
    id: 'equipment-layer', sourceGroup: sourceId, proposedScope: 'company', status: 'needs-review',
    item: {
      id: 'equipment-layer', category: 'layer', name: 'Layer · EQUIP', summary: 'Extracted layer',
      sourceFile: 'Source CAD 004', sourceKind: 'extracted-dwg', scope: 'company',
      reviewStatus: 'needs-review', canPromote: false,
      fields: [
        { label: 'CAD name', value: 'EQUIP' },
        { label: 'Source drawing ID', value: sourceId },
        { label: 'Source discipline', value: 'PFD' },
      ],
    },
  });
  return library;
}
function dxf(layers: string[]) {
  return [
    0, 'SECTION', 2, 'HEADER', 0, 'ENDSEC',
    0, 'SECTION', 2, 'BLOCKS',
    0, 'BLOCK', 2, 'PUMP', 70, 0, 10, 0, 20, 0, 30, 0,
    0, 'LINE', 8, '0', 10, 0, 20, 0, 11, 5, 21, 0,
    0, 'ENDBLK', 0, 'ENDSEC',
    0, 'SECTION', 2, 'ENTITIES',
    ...layers.flatMap((layer) => [0, 'INSERT', 2, 'PUMP', 8, layer, 10, 20, 20, 30]),
    0, 'ENDSEC', 0, 'EOF',
  ].join('\n');
}
const assetIds = new Set([`${sourceId}|PUMP`]);

test('legacy records recover from saved DXF, approve, and become usable in both runner disciplines', () => {
  const library = libraryFixture();
  assert.equal(approveCategorizedSourceCandidates(library, [sourceId], assetIds).approvedSymbols, 0);
  const recovered = recoverCadSourceLayerEvidence(library, sourceId, buildCadBlockPreviews(dxf(['EQUIP']), ['PUMP']));
  assert.equal(recovered.recoveredSymbols, 1);
  assert.equal(recovered.updatedRecords, 1);
  assert.equal(recovered.library.reviewCandidates.length, library.reviewCandidates.length);
  const result = approveCategorizedSourceCandidates(recovered.library, [sourceId], assetIds);
  assert.equal(result.approvedSymbols, 1);
  assert.equal(result.approvedLayers, 1);
  for (const discipline of ['PFD', 'P&ID'] as const) {
    const inventory = getRunnerMappingInventory(result.library.companyItems, discipline);
    assert.equal(inventory.symbols, 1);
    assert.equal(inventory.layers, 1);
  }
  assert.equal(library.reviewCandidates[0].item.fields.some((f) => f.label === 'Source insert layer(s)'), false);
});

test('recovery is idempotent, source-scoped, and preserves unrelated records', () => {
  const library = libraryFixture();
  const other = legacySymbol('PUMP', 'other-source');
  library.reviewCandidates.push(other);
  const previews = buildCadBlockPreviews(dxf(['EQUIP']), ['PUMP']);
  const first = recoverCadSourceLayerEvidence(library, sourceId, previews);
  const second = recoverCadSourceLayerEvidence(first.library, sourceId, previews);
  assert.equal(second.updatedRecords, 0);
  assert.equal(second.library, first.library);
  assert.equal(second.library.reviewCandidates.at(-1), other);
});

test('missing block assets never become approved even after successful recovery', () => {
  const recovered = recoverCadSourceLayerEvidence(libraryFixture(), sourceId, buildCadBlockPreviews(dxf(['EQUIP']), ['PUMP']));
  const result = approveCategorizedSourceCandidates(recovered.library, [sourceId], new Set());
  assert.equal(result.approvedSymbols, 0);
  assert.equal(result.skipped.missingAsset, 1);
});

test('internal and mixed-layer inserts remain pending; actual INSERT evidence replaces stale metadata', () => {
  for (const layers of [['EQUIP_INT'], ['EQUIP', 'f_Inst'], []]) {
    const library = libraryFixture();
    library.reviewCandidates[0].item.fields.push({ label: 'Source insert layer(s)', value: 'EQUIP' });
    library.reviewCandidates[0].item.fields.find((f) => f.label === 'Extracted details')!.value += ';sourceLayer=EQUIP';
    const recovered = recoverCadSourceLayerEvidence(library, sourceId, buildCadBlockPreviews(dxf(layers), ['PUMP']));
    const result = approveCategorizedSourceCandidates(recovered.library, [sourceId], assetIds);
    assert.equal(result.approvedSymbols, 0);
    assert.equal(result.library.reviewCandidates[0].status, 'needs-review');
  }
});

test('already reviewed and project records are not silently reclassified', () => {
  const library = libraryFixture();
  const approved = { ...legacySymbol('REVIEWED'), status: 'approved' as const };
  const project = { ...legacySymbol('PROJECT'), proposedScope: 'project' as const };
  library.reviewCandidates.push(approved, project);
  const recovered = recoverCadSourceLayerEvidence(library, sourceId, buildCadBlockPreviews(dxf(['EQUIP']), ['PUMP']));
  assert.equal(recovered.library.reviewCandidates.at(-2), approved);
  assert.equal(recovered.library.reviewCandidates.at(-1), project);
});

test('saving emits same-tab change after persistence; reload retains usable mapping counts', () => {
  const previousWindow = globalThis.window;
  const events = new EventTarget();
  let stored: string | null = null;
  let notified = 0;
  const fakeWindow = {
    localStorage: { setItem: (_key: string, value: string) => { stored = value; }, getItem: () => stored },
    dispatchEvent: events.dispatchEvent.bind(events),
  };
  Object.defineProperty(globalThis, 'window', { value: fakeWindow, configurable: true, writable: true });
  events.addEventListener(CAD_STANDARDS_CHANGED_EVENT, () => {
    notified++;
    assert.ok(stored);
    assert.equal(getRunnerMappingInventory(loadCadStandardsLibrary().companyItems, 'PFD').symbols, 1);
  });
  try {
    const recovered = recoverCadSourceLayerEvidence(libraryFixture(), sourceId, buildCadBlockPreviews(dxf(['EQUIP']), ['PUMP']));
    const approved = approveCategorizedSourceCandidates(recovered.library, [sourceId], assetIds);
    saveCadStandardsLibrary(approved.library);
    assert.equal(notified, 1);
    assert.equal(getRunnerMappingInventory(loadCadStandardsLibrary().companyItems, 'P&ID').symbols, 1);
  } finally {
    if (previousWindow === undefined) Reflect.deleteProperty(globalThis, 'window');
    else Object.defineProperty(globalThis, 'window', { value: previousWindow, configurable: true, writable: true });
  }
});
