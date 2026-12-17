import assert from 'node:assert/strict';
import { test } from 'node:test';
import { strFromU8, unzipSync } from 'fflate';
import { buildAutoCadDwgRunnerPackage } from '../src/lib/pdf-dwg-runner';
import { createCadTextCore } from '../src/lib/cad-text-core';
import { createCadBlockAttributes } from '../src/lib/cad-block-attributes';
import { createCadPageExecution } from '../src/lib/cad-page-execution';
import { createCadTextSnapshot } from '../src/lib/cad-text-snapshot';
import {
  conflictingCadTags, validateAttributeRules, attributeRuleStorageKey,
} from '../src/lib/cad-attribute-policy';
import { LispArchiveModel } from './helpers/lisp-archive-model';

const stableId = '0123456789ABCDEF0123456789ABCDEF';
const rule = { attributeTag: 'TAG_NO', edeField: 'itemTag', valueType: 'tag', textZone: 'above' } as const;
async function program() {
  const zip = buildAutoCadDwgRunnerPackage([{
    pageCount: 1, discipline: 'PFD', pdfBytes: new Uint8Array([37, 80, 68, 70]),
    sourceId: 'source-01', sourceName: 'SOURCE_01.pdf', sourceHash: 'a'.repeat(64),
    projectId: 'project-a', attributeRules: [rule], conflictingTags: ['P-999'],
    edeRecords: [{ stableId, itemTag: 'P-101', type: 'Equipment', pageNumber: 1,
      fields: { itemTag: 'P-101', description: 'Transfer pump' } }],
  }]);
  return strFromU8(unzipSync(new Uint8Array(await zip.arrayBuffer()))['DOC_01.lsp']);
}

test('attribute rules require unique explicit fields, supported evidence zones and value types', () => {
  assert.deepEqual(validateAttributeRules([{ ...rule, attributeTag: ' tag_no ' }]), [rule]);
  for (const input of [
    [{ ...rule, attributeTag: '' }], [rule, rule], [{ ...rule, edeField: 'closestText' }],
    [{ ...rule, textZone: 'nearest' }], [{ ...rule, valueType: 'guess' }],
    [{ ...rule, attributeTag: 'TAG) (ERASE)' }],
  ]) assert.throws(() => validateAttributeRules(input));
  assert.deepEqual(validateAttributeRules([]), []);
  assert.notEqual(attributeRuleStorageKey('PFD:project-a'), attributeRuleStorageKey('PFD:project-b'));
  assert.notEqual(attributeRuleStorageKey('PFD:project-a'), attributeRuleStorageKey('P&ID:project-a'));
});

test('same engineering identity on multiple pages is not a duplicate; different identities are', () => {
  assert.deepEqual(conflictingCadTags([
    { stableId, itemTag: 'P-101' }, { stableId: stableId.toLowerCase(), itemTag: 'p-101' },
  ]), []);
  assert.deepEqual(conflictingCadTags([
    { stableId, itemTag: ' P-101 ' }, { stableId: 'another', itemTag: 'p-101' },
  ]), ['P-101']);
});

test('runner packages exact EDE field rules and data without assigning nearest labels', async () => {
  const lisp = await program();
  assert.match(lisp, /\("TAG_NO" "ITEMTAG" "tag" "above"\)/);
  assert.match(lisp, /\("DESCRIPTION" \. "Transfer pump"\)/);
  assert.match(lisp, /\*p2dwg-conflicting-tags\* '\("P-999"\)/);
  assert.match(lisp, /attribute-source imported bounds value/);
  assert.match(lisp, /\(= \(length matches\) 1\)/);
  assert.match(lisp, /vla-GetAttributes/);
  assert.match(lisp, /"ATTDEF"/);
  assert.match(lisp, /PIDATTRRULE/);
  assert.match(lisp, /PIDATTRSTATUS/);
  assert.match(lisp, /PIDTEXTLINK/);
  assert.match(lisp, /BOUNDED_PDF_AND_CONFIRMED_EDE_V1/);
  assert.match(lisp, /LOCAL_TEXT_POSITION_SNAPSHOT\.json/);
  assert.match(lisp, /TEXT_SNAPSHOT_WRITTEN/);
  assert.match(lisp, /pageNumber/);
  assert.match(lisp, /sourceId/);
  assert.match(lisp, /sourceFile/);
  assert.match(lisp, /bbox/);
  assert.match(lisp, /rotation/);
  assert.match(lisp, /height/);
  assert.match(lisp, /handle/);
  assert.match(lisp, /p2dwg01-write-text-snapshot active-imported/);
  assert.ok(lisp.indexOf('close log-handle') < lisp.indexOf('p2dwg01-write-text-snapshot active-imported'));
  assert.match(lisp, /setq path \*p2dwg-text-snapshot-path\*/);
  assert.doesNotMatch(createCadBlockAttributes('p2dwg01'), /vla-AddAttribute|entmake|vla-put-Height|vla-put-Rotation|vla-put-ScaleFactor/);
});

test('local snapshot writes valid JSON records without changing the geometry scan log', () => {
  const model = new LispArchiveModel(`${createCadTextCore('p2dwg01')}\n${createCadTextSnapshot('p2dwg01')}`);
  model.addLayer('PDF_TEXT');
  model.addLayer('PDF2_TEXT');
  model.addLayer('PDF_DONE_TEXT');
  model.addEntity('T1', 'PDF_TEXT', 'MTEXT');
  model.addEntity('T3', 'PDF2_TEXT', 'TEXT');
  model.addEntity('T2', 'PDF_DONE_TEXT', 'TEXT');
  model.setEntityField('T1', 1, 'P-101 "pump" \\\\ line');
  model.setEntityField('T1', 3, ' continued');
  model.setEntityField('T1', 10, [1.25, 2.5, 0]);
  model.setEntityField('T1', 40, 2.5);
  model.setEntityField('T1', 50, Math.PI / 6);
  model.setEntityField('T3', 1, 'PDF page 2 label');
  model.setEntityField('T3', 10, [4, 5, 0]);
  model.setEntityField('T3', 40, 1.25);
  model.setEntityField('T3', 50, 0);
  model.set('*p2dwg-text-snapshot-path*', 'output/PAGE_01_LOCAL_TEXT_POSITION_SNAPSHOT.json');
  model.set('*p2dwg-source-page*', 2);
  model.set('*p2dwg-job-id*', 'job-02');
  model.set('*p2dwg-source-id*', 'source-01');
  model.set('*p2dwg-source-alias*', 'SOURCE_01.pdf');
  model.set('pi', Math.PI);
  const lines: string[] = [];
  model.mockFunction('findfile', () => null);
  model.mockFunction('open', () => 'snapshot-stream');
  model.mockFunction('write-line', (line) => { lines.push(line); return true; });
  model.mockFunction('close', () => true);
  model.mockFunction('p2dwg01-pdf-source-layer-p', (name) => {
    const normalized = String(name ?? '').toUpperCase();
    return /^PDF(?:\d+)?_/.test(normalized) && !normalized.startsWith('PDF_DONE_');
  });
  model.mockFunction('p2dwg01-selection-bounds', () => [0.5, 1.5, 3, 4]);
  model.mockFunction('vla-get-Rotation', () => Math.PI / 6);
  assert.equal(model.invoke('p2dwg01-write-text-snapshot', [model.selection('T1', 'T2', 'T3')]), true);
  const snapshot = JSON.parse(lines.join('\n'));
  assert.equal(snapshot.schemaVersion, 1);
  assert.equal(snapshot.records.length, 2, 'numbered PDF layers are included and archived PDF text is excluded');
  assert.deepEqual(snapshot.records[0], {
    type: 'MTEXT',
    value: ' continuedP-101 "pump" \\\\ line',
    position: [1.25, 2.5, 0],
    bbox: [0.5, 1.5, 3, 4],
    rotation: 30,
    height: 2.5,
    layer: 'PDF_TEXT',
    handle: 'T1',
    pageNumber: 2,
    jobId: 'job-02',
    sourceId: 'source-01',
    sourceFile: 'SOURCE_01.pdf',
  });
  assert.equal(snapshot.records.find((record: { handle: string }) => record.handle === 'T3')?.layer, 'PDF2_TEXT');
});

test('font-only MTEXT conversion retains content, height, width, oblique and paragraph controls', () => {
  const model = new LispArchiveModel(createCadTextCore('p2dwg01'));
  const value = '{\\fISOCUPER|b1|i0;P-101}\\P\\H0.75x;NOTE\\W0.8;\\Q12;%%d';
  assert.equal(model.invoke('p2dwg01-font-only-content', [value]),
    '{\\fArial Narrow|b1|i0;P-101}\\P\\H0.75x;NOTE\\W0.8;\\Q12;%%d');
  assert.equal(model.invoke('p2dwg01-font-only-content', ['literal \\\\font text']), 'literal \\\\font text');
  assert.throws(() => model.invoke('p2dwg01-font-only-content', ['\\fbroken']), /Malformed MTEXT/);
  const source = createCadTextCore('p2dwg01');
  assert.match(source, /\*p2dwg-approved-text-style-name\*/);
  assert.match(source, /variable-height Arial Narrow style is available from Legends or the fixed global default/);
  assert.match(source, /vla-GetFont style/);
  assert.match(source, /vla-SetFont/);
  assert.match(source, /\*p2dwg-failure-message\*/);
  assert.doesNotMatch(source, /put-group (40|41|50|51) |vla-put-Height (entity|object)|EXPLODE/i);
  assert.match(source, /Legends text standards/);
});

test('all imported loose TEXT and MTEXT receive Arial Narrow without moving or relayering source', async () => {
  const model = new LispArchiveModel(await program());
  model.addLayer('PDF_TEXT', 7);
  model.addEntity('T1', 'PDF_TEXT', 'TEXT');
  model.setEntityField('T1', 1, 'P-101');
  model.setEntityField('T1', 7, 'isocuper');
  model.setEntityField('T1', 10, [1.25, 2.5, 0]);
  model.setEntityField('T1', 40, 2.5);
  model.setEntityField('T1', 50, 0.4);
  model.addEntity('T2', 'PDF_TEXT', 'MTEXT');
  model.setEntityField('T2', 1, '{\\fISOCUPER;FEED PUMP}\\P\\H0.75x;NOTE');
  model.setEntityField('T2', 7, 'isocuper');
  model.setEntityField('T2', 10, [4, 5, 0]);
  model.setEntityField('T2', 40, 2.5);
  model.setEntityField('T2', 50, 0.2);
  model.addEntity('G1', 'PDF_TEXT', 'LINE');
  model.addEntity('A1', '0', 'ATTRIB');
  model.setEntityField('A1', 1, 'P-102');
  model.setEntityField('A1', 7, 'isocuper');
  model.setEntityField('A1', 10, [8, 9, 0]);
  model.setEntityField('A1', 40, 2);
  model.mockFunction('p2dwg01-arial-style', () => 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.mockFunction('vlax-property-available-p', () => false);
  const beforeText = model.invoke('p2dwg01-text-geometry', ['T1']);
  const beforeMtext = model.invoke('p2dwg01-text-geometry', ['T2']);

  assert.equal(model.invoke('p2dwg01-standardize-imported-text',
    [model.selection('T1', 'G1', 'T2', 'A1'), null]), 3);
  assert.equal(model.entityField('T1', 1), 'P-101');
  assert.equal(model.entityField('T1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(model.entityField('T2', 1), '{\\fArial Narrow;FEED PUMP}\\P\\H0.75x;NOTE');
  assert.equal(model.entityField('T2', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(model.entityField('A1', 1), 'P-102');
  assert.equal(model.entityField('A1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(model.layer('T1'), 'PDF_TEXT');
  assert.equal(model.layer('T2'), 'PDF_TEXT');
  assert.deepEqual(model.invoke('p2dwg01-text-geometry', ['T1']), beforeText);
  assert.deepEqual(model.invoke('p2dwg01-text-geometry', ['T2']), beforeMtext);
  assert.ok(model.events.some((event) => event.startsWith('TEXT_STANDARDIZED|COUNT=3|STYLE=')));
});

test('after geometry review, editable loose text adopts the approved Legends layer with ByLayer properties', async () => {
  const model = new LispArchiveModel(await program());
  model.addLayer('PDF_TEXT', 7);
  model.addLayer('f_gen_Text', 50);
  model.addEntity('T1', 'PDF_TEXT', 'TEXT');
  model.setEntityField('T1', 1, 'P-101');
  model.setEntityField('T1', 7, 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.setEntityField('T1', 62, 3);
  model.setEntityField('T1', 6, 'CONTINUOUS');
  model.setEntityField('T1', 370, 25);
  model.addEntity('A1', '0', 'ATTRIB');
  model.setEntityField('A1', 1, 'P-101');
  model.setEntityField('A1', 7, 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.setEntityField('A1', 62, 1);
  model.mockFunction('p2dwg01-arial-style', () => 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.mockFunction('vlax-property-available-p', () => false);
  model.set('*p2dwg-approved-text-layer-name*', 'f_gen_Text');

  assert.equal(model.invoke('p2dwg01-standardize-imported-text',
    [model.selection('T1', 'A1'), true]), 2);
  assert.equal(model.layer('T1'), 'f_gen_Text');
  assert.equal(model.entityField('T1', 62), 256);
  assert.equal(model.entityField('T1', 6), 'BYLAYER');
  assert.equal(model.entityField('T1', 370), -1);
  assert.equal(model.layer('A1'), '0', 'block attributes keep their owning layer');
  assert.equal(model.entityField('A1', 62), 1);
});

test('imported text standardization restores every text item and blocks save on any failure', async () => {
  const model = new LispArchiveModel(await program());
  model.addLayer('PDF_TEXT', 7);
  for (const handle of ['T1', 'T2']) {
    model.addEntity(handle, 'PDF_TEXT', handle === 'T1' ? 'TEXT' : 'MTEXT');
    model.setEntityField(handle, 1, handle === 'T1' ? 'TAG' : '\\fmalformed');
    model.setEntityField(handle, 7, 'isocuper');
  }
  model.mockFunction('p2dwg01-arial-style', () => 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.mockFunction('vlax-property-available-p', () => false);

  assert.throws(
    () => model.invoke('p2dwg01-standardize-imported-text', [model.selection('T1', 'T2'), null]),
    /could not be safely standardized/,
  );
  assert.equal(model.entityField('T1', 7), 'isocuper', 'earlier successful conversion was rolled back');
  assert.equal(model.entityField('T2', 7), 'isocuper', 'failed item retains its original style');
  assert.equal(model.layer('T1'), 'PDF_TEXT');
  assert.equal(model.layer('T2'), 'PDF_TEXT');
  assert.ok(model.events.some((event) => event.startsWith('FAILED: Arial Narrow text standardization rolled back')));
});

async function sample() {
  const model = new LispArchiveModel(await program());
  model.set('*p2dwg-conflicting-tags*', []);
  model.set('*p2dwg-approved-text-style-name*', 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.addLayer('PDF_TEXT', 7);
  model.addLayer('f_gen_Text', 50);
  for (const [handle, layer] of [['S1', 'PDF_TEXT'], ['PENDING', 'PDF_TEXT'], ['F1', 'f_gen_Text']]) {
    model.addEntity(handle, layer, 'TEXT');
    model.setEntityField(handle, 1, handle === 'PENDING' ? 'P-102' : 'P-101');
    model.setEntityField(handle, 7, handle === 'F1' ? 'P2DWG_ARIAL_NARROW_GLOBAL' : 'isocuper');
    model.setEntityField(handle, 10, [10, 20, 0]);
    model.setEntityField(handle, 40, 2.5);
    model.setEntityField(handle, 41, 0.8);
    model.setEntityField(handle, 50, 0.25);
    model.setEntityField(handle, 72, 1);
    model.setEntityField(handle, 73, 2);
  }
  const archive = () => model.invoke('p2dwg01-archive-text',
    ['S1', 'F1', stableId, 'LOOSE_TEXT', 'Note', 'SOURCE_01.pdf#1:ABC']);
  return { model, archive };
}

test('actual generated text archive moves only consumed text, keeps pending visible, persists links and restores after modeled reload', async () => {
  const { model, archive } = await sample();
  const before = model.invoke('p2dwg01-text-geometry', ['S1']);
  assert.equal(archive(), true);
  assert.equal(model.layer('S1'), 'PDF_DONE_TEXT');
  assert.equal(model.layer('PENDING'), 'PDF_TEXT');
  assert.equal(model.layer('F1'), 'f_gen_Text');
  assert.deepEqual(model.layerState('PDF_TEXT'), { color: 7, flags: 4 });
  assert.deepEqual(model.layerState('PDF_DONE_TEXT'), { color: -7, flags: 4 });
  assert.deepEqual(model.invoke('p2dwg01-text-geometry', ['S1']), before);
  assert.deepEqual(model.invoke('p2dwg01-text-geometry', ['F1']), before);
  assert.match(JSON.stringify(model.appPayload('S1', 'PIDTEXTLINK')), new RegExp(stableId));
  assert.equal(model.hasPageLink('S1') && model.hasPageLink('F1'), true);
  const reopened = model.reload();
  reopened.set('*p2dwg-approved-text-style-name*', 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(reopened.invoke('p2dwg01-text-target-valid-p', ['S1']), true);
  assert.equal(reopened.invoke('p2dwg01-rollback-text-links', [stableId, true]), true);
  assert.equal(reopened.layer('S1'), 'PDF_TEXT');
  assert.equal(reopened.has('PENDING'), true);
  assert.equal(reopened.has('F1'), false);
  assert.equal(reopened.has('S1'), true);
});

test('text archive refuses the wrong font and rolls back move, exception and log failures', async () => {
  for (const failure of ['font', 'move', 'exception', 'journal'] as const) {
    const { model, archive } = await sample();
    if (failure === 'font') model.setEntityField('F1', 7, 'isocuper');
    if (failure === 'move') model.failMove = 'S1';
    if (failure === 'exception') model.throwMove = 'S1';
    if (failure === 'journal') model.failLog = true;
    assert.ok(!archive(), failure);
    assert.equal(model.layer('S1'), 'PDF_TEXT', failure);
    assert.equal(model.layer('PENDING'), 'PDF_TEXT', failure);
    assert.equal(model.has('S1'), true, failure);
    assert.equal(model.appPayload('S1', 'PIDTEXTLINK'), null, failure);
    assert.equal(model.appPayload('F1', 'PIDTEXTLINK'), null, failure);
    assert.equal(model.hasPageLink('S1') && model.hasPageLink('F1'), true, failure);
  }
});

test('persistent text validation rejects changed value, height, rotation, style or missing target', async () => {
  for (const [code, value] of [[1, 'WRONG'], [40, 9], [50, 1], [7, 'isocuper']] as const) {
    const { model, archive } = await sample();
    assert.equal(archive(), true);
    const reopened = model.reload();
    reopened.setEntityField('F1', code, value);
    assert.ok(!reopened.invoke('p2dwg01-text-target-valid-p', ['S1']));
    assert.equal(reopened.invoke('p2dwg01-rollback-text-links', [stableId, false]), true);
    assert.equal(reopened.layer('S1'), 'PDF_TEXT');
    assert.equal(reopened.has('F1'), true, 'review retains the final object');
  }
  const { model, archive } = await sample();
  assert.equal(archive(), true);
  model.invoke('entdel', ['F1']);
  assert.ok(!model.invoke('p2dwg01-text-target-valid-p', ['S1']));
});

test('persisted text geometry retains non-round coordinate and angle precision', async () => {
  const { model, archive } = await sample();
  model.setEntityField('F1', 10, [10.1234567890123, 20.9876543210987, 0]);
  model.setEntityField('F1', 50, 0.12345678901234);
  assert.equal(archive(), true);
  const reopened = model.reload();
  reopened.set('*p2dwg-approved-text-style-name*', 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(reopened.invoke('p2dwg01-text-target-valid-p', ['S1']), true);
  assert.match(createCadTextCore('p2dwg01'), /rtos value 2 16/);
});
test('symbol-relative text zones reject the wrong side and distant labels', async () => {
  const { model } = await sample();
  model.setEntityField('S1', 10, [5, 12, 0]);
  assert.equal(model.invoke('p2dwg01-text-in-zone-p', ['S1', [0, 0, 10, 10], 'above']), true);
  assert.ok(!model.invoke('p2dwg01-text-in-zone-p', ['S1', [0, 0, 10, 10], 'inside']));
  assert.ok(!model.invoke('p2dwg01-text-in-zone-p', ['S1', [0, 0, 10, 10], 'below']));
  model.setEntityField('S1', 10, [100, 12, 0]);
  assert.ok(!model.invoke('p2dwg01-text-in-zone-p', ['S1', [0, 0, 10, 10], 'above']));
});

test('automatic block pass precedes text standardization and final source locks', () => {
  const flow = createCadPageExecution(1, 1);
  assert.ok(flow.indexOf('review-approved-blocks importedEntities') < flow.indexOf('AUTO_SYMBOL_REVIEW'));
  assert.ok(flow.indexOf('AUTO_SYMBOL_REVIEW') < flow.indexOf('finalize-source-layer-states'));
  assert.ok(flow.indexOf('finalize-source-layer-states') < flow.indexOf('vla-SaveAs'));
  assert.ok(!flow.includes('tag-pipe-runs importedEntities'), 'the batch must not stop for numbered pipe-layer selection');
  const allTextSelection = flow.indexOf('(ssget "_X" \'((0 . "TEXT,MTEXT,ATTRIB")))');
  assert.ok(flow.indexOf('AUTO_SYMBOL_REVIEW') < allTextSelection);
  assert.ok(allTextSelection < flow.indexOf('standardize-imported-text allEditableText'));
  assert.ok(flow.indexOf('standardize-imported-text allEditableText T') <
    flow.indexOf('finalize-source-layer-states'));
});

test('auto-placed symbol pages preserve all text and save NEEDS_REVIEW for EDE confirmation', () => {
  const flow = createCadPageExecution(1, 1);
  const reviewPrompt = flow.indexOf('Automatic block placement finished');
  const textPass = flow.indexOf('standardize-imported-text allEditableText T');
  const save = flow.indexOf('vla-SaveAs currentDoc outputPath');
  assert.ok(reviewPrompt >= 0);
  assert.ok(reviewPrompt < textPass);
  assert.ok(textPass < save);
  assert.match(flow, /\\|REVIEW= .*NEEDS_REVIEW/);
  assert.match(flow, /\(if reviewConfirmed T "NEEDS_REVIEW"\)/);
  assert.doesNotMatch(flow, /review-unsupported importedEntities/);
  assert.doesNotMatch(flow, /review-text importedEntities/);
});

async function attributeSample(type = 'Equipment', itemTag = 'P-101') {
  const { model } = await sample();
  model.addLayer('0');
  model.addLayer('f_Equip', 80);
  model.addEntity('B1', 'f_Equip', 'INSERT');
  model.addEntity('A1', '0', 'ATTRIB');
  model.addEntity('DEF', '0', 'ATTDEF');
  for (const id of ['A1', 'DEF']) {
    model.setEntityField(id, 2, 'TAG_NO');
    model.setEntityField(id, 7, 'isocuper');
    model.setEntityField(id, 40, 2.5);
    model.setEntityField(id, 10, [5, 12, 0]);
    model.setEntityField(id, 50, 0.25);
    model.setEntityField(id, 70, 0);
  }
  model.setEntityField('A1', 330, 'B1');
  model.setEntityField('A1', 1, 'OLD_VALUE');
  model.setEntityField('S1', 10, type === 'Instrument' ? [5, 5, 0] : [5, 12, 0]);
  model.set('*p2dwg-attribute-rules*', [['TAG_NO', 'ITEMTAG', 'tag', 'above']]);
  const sourceHandles = ['S1', 'PENDING'];
  if (type === 'Instrument') {
    model.setEntityField('S1', 1, 'PI');
    model.addEntity('N1', 'PDF_TEXT', 'TEXT');
    model.setEntityField('N1', 1, '2701');
    model.setEntityField('N1', 7, 'isocuper');
    model.setEntityField('N1', 10, [5.4, 5, 0]);
    model.setEntityField('N1', 40, 2.5);
    sourceHandles.push('N1');
    model.mockFunction('p2dwg01-selection-bounds', (selection) => {
      const id = (selection as { entities: string[] }).entities[0];
      if (id === 'S1') return [4.8, 4.6, 5.2, 5.4];
      if (id === 'N1') return [5.3, 4.6, 5.9, 5.4];
      return [0, 0, 10, 10];
    });
  }
  // Only AutoCAD boundary APIs are stubbed; generated association, value/font
  // mutation, transactions and XData code execute unchanged.
  model.mockFunction('p2dwg01-arial-style', () => 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.mockFunction('p2dwg01-attribute-definitions', () => [model.invoke('entget', ['DEF'])]);
  model.mockFunction('p2dwg01-reference-attributes', (id) => id === 'B1' ? ['A1'] : []);
  model.mockFunction('vlax-vla-object->ename', (id) => id);
  model.mockFunction('vla-get-TagString', (id) => model.entityField(id, 2));
  model.mockFunction('vla-get-TextString', (id) => model.entityField(id, 1));
  model.mockFunction('vla-get-Handle', (id) => id);
  model.mockFunction('vla-put-TextString', (id, value) => { model.setEntityField(id, 1, value); return true; });
  model.mockFunction('vlax-property-available-p', () => false);
  const record = [stableId, itemTag, type, 1, [model.invoke('cons', ['ITEMTAG', itemTag])]];
  const prepare = () => model.invoke('p2dwg01-prepare-attributes',
    ['B1', record, [0, 0, 10, 10], model.selection(...sourceHandles), 'pump-asset', 'SOURCE_01.pdf#1:G1']);
  model.invoke('p2dwg01-write-replacement-xdata',
    ['B1', stableId, 'BLOCK', 'PDF_EQUIP', 'PDF_DONE_EQUIP', 'B1', 'pump-asset', 'SAMPLE', 'PASS']);
  return { model, record, prepare };
}

test('generated attribute workflow fills an existing field from unique bounded EDE/PDF evidence without changing definition or geometry', async () => {
  const { model, record, prepare } = await attributeSample();
  const before = model.invoke('p2dwg01-text-geometry', ['A1']);
  const plan = prepare();
  assert.equal(model.entityField('A1', 1), 'P-101');
  assert.equal(model.entityField('A1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(model.entityField('DEF', 7), 'isocuper', 'shared ATTDEF is never rewritten');
  assert.deepEqual(model.invoke('p2dwg01-text-geometry', ['A1']), before);
  assert.equal(model.layer('S1'), 'PDF_TEXT', 'preparation does not hide source');
  model.invoke('p2dwg01-commit-attributes', [plan, 'B1', record, 'pump-asset', 'SOURCE_01.pdf#1:G1']);
  assert.equal(model.layer('S1'), 'PDF_DONE_TEXT');
  assert.equal(model.layer('PENDING'), 'PDF_TEXT');
  assert.match(JSON.stringify(model.appPayload('A1', 'PIDATTRRULE')), /BOUNDED_PDF_AND_CONFIRMED_EDE/);
  assert.match(JSON.stringify(model.appPayload('B1', 'PIDATTRSTATUS')), /PASS/);
  const reopened = model.reload();
  assert.equal(reopened.entityField('A1', 1), 'P-101', 'accepted TAG_NO survives save/close/reopen');
  assert.equal(reopened.entityField('A1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.match(JSON.stringify(reopened.appPayload('A1', 'PIDATTRRULE')), new RegExp(stableId));
  assert.match(JSON.stringify(reopened.appPayload('B1', 'PIDATTRSTATUS')), /PASS/);
  // Native definition lookup needs its AutoCAD API stub after modeled reload.
  reopened.mockFunction('p2dwg01-attribute-definitions', () => [reopened.invoke('entget', ['DEF'])]);
  reopened.mockFunction('p2dwg01-reference-attributes', (id) => id === 'B1' ? ['A1'] : []);
  reopened.mockFunction('vla-get-TextString', (id) => reopened.entityField(id, 1));
  reopened.set('*p2dwg-approved-text-style-name*', 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(reopened.invoke('p2dwg01-text-target-valid-p', ['S1']), true);
});

test('PI and loop number become one editable instrument TAG_NO attribute with both source links', async () => {
  const { model, record, prepare } = await attributeSample('Instrument', 'PI-2701');
  assert.equal(model.invoke('p2dwg01-tag-prefix-valid-p', ['PI']), true);
  assert.equal(model.invoke('p2dwg01-tag-number-valid-p', ['2701']), true);
  assert.equal(model.invoke('p2dwg01-text-in-zone-p', ['S1', [0, 0, 10, 10], 'inside']), true);
  assert.equal(model.invoke('p2dwg01-instrument-tag-pair-position-p',
    ['S1', 'N1', [0, 0, 10, 10]]), true);
  assert.equal(model.invoke('p2dwg01-source-layer-p', ['S1']), true);
  assert.equal(model.invoke('p2dwg01-text-source-linked-p', ['S1']), null);
  assert.equal(model.invoke('p2dwg01-text-content', ['S1']), 'PI');
  assert.equal(model.invoke('p2dwg01-text-content', ['N1']), '2701');
  assert.equal(model.invoke('wcmatch', ['PDF_TEXT', 'PDF_*']), true);
  assert.ok(model.invoke('member', ['PI', ['AI', 'DI', 'FI', 'FIC', 'FIT', 'FQI', 'LI', 'LIC', 'LS', 'LSH',
    'LSL', 'PI', 'PIC', 'PDI', 'PSH', 'PSL', 'TI', 'TIC', 'TSH', 'TSL', 'TT', 'PT', 'FT', 'LT',
    'FC', 'PC', 'TC', 'LC', 'AT', 'AIT', 'XV', 'ZSO', 'ZSC']]));
  assert.equal(model.invoke('vl-string-trim', [' ', 'PI']), 'PI');
  assert.deepEqual(model.invoke('p2dwg01-instrument-tag-source-pair',
    [model.selection('S1', 'PENDING', 'N1'), [0, 0, 10, 10], 'PI-2701']), ['S1', 'N1']);
  const plan = prepare();
  assert.equal(model.entityField('A1', 1), 'PI-2701');
  assert.equal(model.entityField('A1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.invoke('p2dwg01-commit-attributes', [plan, 'B1', record, 'pump-asset', 'SOURCE_01.pdf#1:G1']);
  for (const source of ['S1', 'N1']) {
    assert.equal(model.layer(source), 'PDF_TEXT', 'paired source text is retained for review');
    assert.match(JSON.stringify(model.appPayload(source, 'PIDTEXTASSOC')), new RegExp(stableId));
  }
  const reopened = model.reload();
  assert.equal(reopened.entityField('A1', 1), 'PI-2701');
  assert.match(JSON.stringify(reopened.appPayload('S1', 'PIDTEXTASSOC')), new RegExp(stableId));
  assert.match(JSON.stringify(reopened.appPayload('N1', 'PIDTEXTASSOC')), new RegExp(stableId));
});

async function multiAttributeSample(descriptionTexts = ['FEED PUMP'], secondDescriptionBlock = false) {
  const { model } = await sample();
  model.addLayer('0');
  model.addLayer('f_Equip', 80);
  model.addEntity('B1', 'f_Equip', 'INSERT');
  if (secondDescriptionBlock) model.addEntity('B2', 'f_Equip', 'INSERT');
  for (const [handle, tag] of [['A1', 'TAG_NO'], ['A2', 'DESCRIPTION'], ['DEF1', 'TAG_NO'], ['DEF2', 'DESCRIPTION']]) {
    model.addEntity(handle, '0', handle.startsWith('DEF') ? 'ATTDEF' : 'ATTRIB');
    model.setEntityField(handle, 2, tag);
    model.setEntityField(handle, 7, 'isocuper');
    model.setEntityField(handle, 40, 2.5);
    model.setEntityField(handle, 10, [5, 12, 0]);
    model.setEntityField(handle, 50, 0.25);
    model.setEntityField(handle, 70, 0);
    if (handle.startsWith('A')) model.setEntityField(handle, 330, 'B1');
  }
  model.setEntityField('A1', 1, 'OLD_TAG');
  model.setEntityField('A2', 1, 'OLD_DESCRIPTION');
  model.setEntityField('S1', 10, [5, 12, 0]);
  model.addEntity('D1', 'PDF_TEXT', 'TEXT');
  model.setEntityField('D1', 1, descriptionTexts[0]);
  model.setEntityField('D1', 7, 'isocuper');
  model.setEntityField('D1', 10, [5, 12, 0]);
  model.setEntityField('D1', 40, 2.5);
  for (const [index, value] of descriptionTexts.slice(1).entries()) {
    const handle = `D${index + 2}`;
    model.addEntity(handle, 'PDF_TEXT', 'TEXT');
    model.setEntityField(handle, 1, value);
    model.setEntityField(handle, 7, 'isocuper');
    model.setEntityField(handle, 10, [5.2 + index * 0.1, 12, 0]);
    model.setEntityField(handle, 40, 2.5);
  }
  model.set('*p2dwg-attribute-rules*', [
    ['TAG_NO', 'ITEMTAG', 'tag', 'above'],
    ['DESCRIPTION', 'DESCRIPTION', 'text', 'above'],
  ]);
  model.mockFunction('p2dwg01-arial-style', () => 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.mockFunction('p2dwg01-attribute-definitions', () => [
    model.invoke('entget', ['DEF1']), model.invoke('entget', ['DEF2']),
  ]);
  if (secondDescriptionBlock) {
    model.mockFunction('p2dwg01-selection-bounds', () => [0, 0, 10, 10]);
  }
  model.mockFunction('p2dwg01-reference-attributes', (id) => id === 'B1' ? ['A1', 'A2'] : []);
  model.mockFunction('vlax-vla-object->ename', (id) => id);
  model.mockFunction('vla-get-TagString', (id) => model.entityField(id, 2));
  model.mockFunction('vla-get-TextString', (id) => model.entityField(id, 1));
  model.mockFunction('vla-get-Handle', (id) => id);
  model.mockFunction('vla-put-TextString', (id, value) => { model.setEntityField(id, 1, value); return true; });
  model.mockFunction('vlax-property-available-p', () => false);
  model.mockFunction('getkword', () => 'Yes');
  const record = [stableId, 'P-101', 'Equipment', 1, [
    model.invoke('cons', ['ITEMTAG', 'P-101']),
    model.invoke('cons', ['DESCRIPTION', '']),
  ]];
  model.invoke('p2dwg01-write-replacement-xdata',
    ['B1', stableId, 'BLOCK', 'PDF_EQUIP', 'PDF_DONE_EQUIP', 'B1', 'pump-asset', 'SAMPLE', 'PASS']);
  const prepare = () => model.invoke('p2dwg01-prepare-attributes',
    ['B1', record, [0, 0, 10, 10], model.selection('S1', 'PENDING', 'D1',
      ...descriptionTexts.slice(1).map((_, index) => `D${index + 2}`)), 'pump-asset', 'SOURCE_01.pdf#1:G1']);
  return { model, record, prepare };
}

test('one equipment BlockReference receives TAG_NO and confirmed DESCRIPTION as editable attributes', async () => {
  const { model, record, prepare } = await multiAttributeSample();
  assert.equal(model.invoke('p2dwg01-attribute-source',
    [model.selection('S1', 'PENDING', 'D1'), [0, 0, 10, 10], 'P-101', 'above']), 'S1');
  const plan = prepare();
  assert.equal(model.entityField('A1', 1), 'P-101', JSON.stringify({
    plan, record, status: model.appPayload('B1', 'PIDATTRSTATUS'), events: model.events,
  }));
  assert.equal(model.entityField('A2', 1), 'FEED PUMP');
  assert.equal(model.entityField('A1', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  assert.equal(model.entityField('A2', 7), 'P2DWG_ARIAL_NARROW_GLOBAL');
  model.invoke('p2dwg01-commit-attributes', [plan, 'B1', record, 'pump-asset', 'SOURCE_01.pdf#1:G1']);
  assert.equal(model.layer('S1'), 'PDF_DONE_TEXT', 'validated EDE-exact tag text uses existing reversible archive flow');
  assert.equal(model.layer('D1'), 'PDF_TEXT', 'suggested description source stays visible');
  assert.match(JSON.stringify(model.appPayload('D1', 'PIDTEXTASSOC')), new RegExp(stableId));
  assert.match(JSON.stringify(model.appPayload('D1', 'PIDTEXTASSOC')), /DESCRIPTION/);
  const reopened = model.reload();
  assert.equal(reopened.entityField('A1', 1), 'P-101');
  assert.equal(reopened.entityField('A2', 1), 'FEED PUMP');
  assert.match(JSON.stringify(reopened.appPayload('D1', 'PIDTEXTASSOC')), new RegExp(stableId));
});

test('multiple matching descriptions stay visible and leave the block field in review', async () => {
  const { model, prepare } = await multiAttributeSample(['FEED PUMP', 'FEED PUMP']);
  prepare();
  assert.equal(model.entityField('A2', 1), 'OLD_DESCRIPTION');
  assert.equal(model.layer('D1'), 'PDF_TEXT');
  assert.equal(model.layer('D2'), 'PDF_TEXT');
  assert.equal(model.appPayload('D1', 'PIDTEXTASSOC'), null);
  assert.match(JSON.stringify(model.appPayload('B1', 'PIDATTRSTATUS')), /NEEDS_REVIEW/);
});

test('one description inside two nearby block label zones stays unassigned for review', async () => {
  const { model, prepare } = await multiAttributeSample(['FEED PUMP'], true);
  prepare();
  assert.equal(model.entityField('A2', 1), 'OLD_DESCRIPTION');
  assert.equal(model.layer('D1'), 'PDF_TEXT');
  assert.equal(model.appPayload('D1', 'PIDTEXTASSOC'), null);
  assert.match(JSON.stringify(model.appPayload('B1', 'PIDATTRSTATUS')), /NEEDS_REVIEW/);
});

test('a source text already linked to one StableID cannot be consumed again', async () => {
  const { model } = await attributeSample();
  const otherStableId = 'FEDCBA9876543210FEDCBA9876543210';
  model.invoke('p2dwg01-mark-text-association',
    ['S1', 'B1', [otherStableId, 'P-999', 'Equipment', 1, []], 'pump-asset', 'candidate-2', 'TAG_NO', 'P-999']);
  assert.equal(model.invoke('p2dwg01-text-source-linked-p', ['S1']), true);
  assert.equal(model.invoke('p2dwg01-attribute-source',
    [model.selection('S1'), [0, 0, 10, 10], 'P-101', 'above']), null);
});

test('ambiguous PDF evidence, duplicate tags and missing rules leave field values unchanged and source visible', async () => {
  for (const failure of ['ambiguous', 'duplicate', 'rule', 'definition'] as const) {
    const { model, prepare } = await attributeSample();
    if (failure === 'ambiguous') {
      model.setEntityField('PENDING', 1, 'P-101');
      model.setEntityField('PENDING', 10, [6, 12, 0]);
    }
    if (failure === 'duplicate') model.set('*p2dwg-conflicting-tags*', ['P-101']);
    if (failure === 'rule') model.set('*p2dwg-attribute-rules*', []);
    if (failure === 'definition') model.mockFunction('p2dwg01-attribute-definitions', () => []);
    prepare();
    assert.equal(model.entityField('A1', 1), 'OLD_VALUE', failure);
    assert.equal(model.layer('S1'), 'PDF_TEXT', failure);
    assert.equal(model.layerState('PDF_DONE_TEXT'), null, failure);
    assert.match(JSON.stringify(model.appPayload('B1', 'PIDATTRSTATUS')), /NEEDS_REVIEW/, failure);
  }
});
