import DxfParser from 'dxf-parser';
import { repairDxfBytes } from './dxf-source-repair';
import { validateDxfSymbolTableNames } from './dxf-writer';

type Pair = { code: number; value: string };
type RecordData = Pair[];
type Block = { name: string; records: RecordData[] };
type Table = { name: string; header: RecordData; records: RecordData[] };
const value = (record: RecordData, code: number) => record.find((p) => p.code === code)?.value.trim() ?? '';
const type = (record: RecordData) => value(record, 0).toUpperCase();
const handle = (record: RecordData) => value(record, type(record) === 'DIMSTYLE' ? 105 : 5).toUpperCase();
const pairs = (...items: Array<string | number>): RecordData => {
  const result: RecordData = [];
  for (let i = 0; i < items.length; i += 2) result.push({ code: Number(items[i]), value: String(items[i + 1]) });
  return result;
};
const pointer = (code: number) => (code >= 330 && code <= 369) || (code >= 390 && code <= 399) ||
  code === 480 || code === 481 || code === 1005;
const dictionary = (record: RecordData) => ['DICTIONARY', 'ACDBDICTIONARYWDFLT'].includes(type(record));
const supportedEntities = new Set([
  'BLOCK', 'ENDBLK', 'LINE', 'ARC', 'CIRCLE', 'ELLIPSE', 'LWPOLYLINE', 'POLYLINE', 'VERTEX',
  'SEQEND', 'SPLINE', 'POINT', 'SOLID', 'TRACE', '3DFACE', 'TEXT', 'MTEXT', 'ATTDEF', 'ATTRIB',
  'INSERT', 'HATCH', 'DIMENSION', 'LEADER', 'TOLERANCE',
]);
const REQUIRED_BLOCK_DXF_TABLES = [
  'VPORT', 'LTYPE', 'LAYER', 'STYLE', 'VIEW', 'UCS', 'APPID', 'DIMSTYLE', 'BLOCK_RECORD',
];

function splitRecords(input: RecordData): RecordData[] {
  const records: RecordData[] = [];
  for (const pair of input) {
    if (pair.code === 0) records.push([]);
    if (!records.length) throw new Error('Invalid DXF record boundary.');
    records[records.length - 1].push(pair);
  }
  return records;
}

/** BLKREFS tracks placements in the source drawing, not geometry belonging to this block. */
function withoutSourceBlockReferences(record: RecordData): RecordData {
  let depth = 0;
  return record.filter((pair) => {
    if (pair.code === 102 && pair.value.trim() === '{BLKREFS') { depth = 1; return false; }
    if (depth) {
      if (pair.code === 102 && pair.value.trim().startsWith('{')) depth++;
      if (pair.code === 102 && pair.value.trim() === '}') depth--;
      return false;
    }
    return true;
  });
}

export class NativeDxfBlockSource {
  readonly sections = new Map<string, RecordData>();
  readonly tables = new Map<string, Table>();
  readonly blocks = new Map<string, Block>();
  readonly modelRecords: RecordData[];
  readonly text: string;
  private readonly objects: RecordData[];
  private readonly recordsByHandle = new Map<string, RecordData>();
  private readonly blockForRecord = new Map<RecordData, string>();
  private readonly tableForRecord = new Map<RecordData, Table>();
  private readonly tableHandles = new Set<string>();
  private maxHandle = 0;

  constructor(bytes: Uint8Array) {
    const checked = repairDxfBytes(bytes);
    // Latin-1 here is a byte mapping, not a text re-encoding. Original ANSI/UTF-8
    // strings are copied byte-for-byte into derived files.
    let text = '';
    for (let i = 0; i < checked.content.length; i += 16384) {
      text += String.fromCharCode(...checked.content.subarray(i, i + 16384));
    }
    this.text = text;
    const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/);
    while (lines.length && lines.at(-1) === '') lines.pop();
    if (lines.length % 2) throw new Error('DXF has an incomplete group-code/value pair.');
    const input: RecordData = [];
    for (let i = 0; i < lines.length; i += 2) {
      const code = Number(lines[i].trim());
      if (!Number.isInteger(code)) throw new Error('DXF has an invalid group code.');
      input.push({ code, value: lines[i + 1] });
    }
    let section = '';
    for (let i = 0; i < input.length; i++) {
      const pair = input[i];
      if (pair.code === 0 && pair.value.trim() === 'SECTION') {
        if (section || input[i + 1]?.code !== 2) throw new Error('Invalid DXF section.');
        section = input[++i].value.trim().toUpperCase();
        if (this.sections.has(section)) throw new Error('Duplicate DXF section.');
        this.sections.set(section, []);
      } else if (pair.code === 0 && pair.value.trim() === 'ENDSEC') section = '';
      else if (section) this.sections.get(section)!.push(pair);
    }
    if (section || !this.sections.has('BLOCKS') || !this.sections.has('ENTITIES')) {
      throw new Error('A complete ASCII source DXF with BLOCKS and ENTITIES is required.');
    }
    const tableRecords = splitRecords(this.sections.get('TABLES') ?? []);
    let current: Table | undefined;
    for (const record of tableRecords) {
      if (type(record) === 'TABLE') {
        current = { name: value(record, 2).toUpperCase(), header: record, records: [] };
        this.tables.set(current.name, current);
        this.tableHandles.add(handle(record));
      } else if (type(record) === 'ENDTAB') current = undefined;
      else if (current) {
        const clean = type(record) === 'BLOCK_RECORD' ? withoutSourceBlockReferences(record) : record;
        current.records.push(clean);
        this.tableForRecord.set(clean, current);
      }
    }
    let block: Block | undefined;
    for (const record of splitRecords(this.sections.get('BLOCKS')!)) {
      if (type(record) === 'BLOCK') {
        const name = value(record, 2);
        block = { name, records: [] };
        if (this.blocks.has(name.toUpperCase())) throw new Error('Duplicate source block definition.');
        this.blocks.set(name.toUpperCase(), block);
      }
      if (!block) throw new Error('DXF block definition is incomplete.');
      block.records.push(record);
      this.blockForRecord.set(record, block.name.toUpperCase());
      if (type(record) === 'ENDBLK') block = undefined;
    }
    if (block) throw new Error('DXF block definition has no ENDBLK.');
    this.modelRecords = splitRecords(this.sections.get('ENTITIES')!);
    this.objects = splitRecords(this.sections.get('OBJECTS') ?? []);
    for (const record of [
      ...[...this.tables.values()].flatMap((table) => table.records),
      ...[...this.blocks.values()].flatMap((entry) => entry.records),
      ...this.modelRecords, ...this.objects,
    ]) {
      const id = handle(record);
      if (!id) continue;
      if (this.recordsByHandle.has(id)) throw new Error('Duplicate DXF entity handle.');
      this.recordsByHandle.set(id, record);
      this.maxHandle = Math.max(this.maxHandle, parseInt(id, 16) || 0);
    }
    for (const id of this.tableHandles) this.maxHandle = Math.max(this.maxHandle, parseInt(id, 16) || 0);
  }

  placements(): Map<string, Set<string>> {
    const result = new Map<string, Set<string>>();
    for (const record of this.modelRecords) {
      if (type(record) !== 'INSERT' || value(record, 67) === '1' ||
          (value(record, 410) && value(record, 410).toUpperCase() !== 'MODEL')) continue;
      const name = value(record, 2);
      if (!name || name.startsWith('*')) continue;
      const actual = this.blocks.get(name.toUpperCase())?.name ?? name;
      const layers = result.get(actual) ?? new Set<string>();
      layers.add(value(record, 8) || '0');
      result.set(actual, layers);
    }
    return result;
  }

  layerDetails(name: string): string | null {
    const record = this.tables.get('LAYER')?.records.find((entry) =>
      value(entry, 2).toUpperCase() === name.toUpperCase());
    if (!record) return null;
    return `color=${Math.abs(Number(value(record, 62) || '7'))};lineweight=${value(record, 370) || '-3'};linetype=${value(record, 6) || 'CONTINUOUS'}`;
  }

  nativeAssetInfo() {
    const entities = this.modelRecords.filter((record) => !['ATTRIB', 'VERTEX', 'SEQEND'].includes(type(record)));
    const firstHandle = entities.length ? handle(entities[0]) : '';
    if (!entities.length || !firstHandle) throw new Error('Native symbol DXF has no verifiable model-space geometry.');
    const fonts = this.tables.get('STYLE')?.records.flatMap((record) => [value(record, 3), value(record, 4)]
      .filter(Boolean).flatMap((font) => {
        if (/\.shx$/i.test(font)) return [font];
        if (!font.includes('.')) return [`${font}.shx`];
        return [];
      })) ?? [];
    return { entityCount: entities.length, firstHandle, requiredShapeFonts: [...new Set(fonts)] };
  }

  /** Dependency-closed native DXF: never copy model geometry or unrelated library blocks. */
  isolate(blockName: string): Uint8Array {
    let next = this.maxHandle + 1;
    const allocate = () => (next++).toString(16).toUpperCase();
    const selected = new Set<RecordData>();
    const selectedBlocks = new Set<string>();
    const fullDictionaries = new Set<RecordData>();
    const tableSet = new Set<Table>();
    const queue: RecordData[] = [];
    const add = (record: RecordData, full = true) => {
      if (dictionary(record) && full && !fullDictionaries.has(record)) {
        fullDictionaries.add(record);
        if (selected.has(record)) queue.push(record);
      }
      if (!selected.has(record)) { selected.add(record); queue.push(record); }
      const table = this.tableForRecord.get(record);
      if (table) tableSet.add(table);
    };
    const addBlock = (name: string) => {
      const key = name.toUpperCase();
      if (selectedBlocks.has(key)) return;
      const block = this.blocks.get(key);
      if (!block || key.startsWith('*MODEL_SPACE') || key.startsWith('*PAPER_SPACE')) {
        throw new Error(`Missing or external block dependency: ${name}`);
      }
      if (Number(value(block.records[0], 70)) & (4 | 8 | 16)) throw new Error('External-reference blocks require native AutoCAD extraction.');
      selectedBlocks.add(key);
      block.records.forEach((record) => {
        if (!supportedEntities.has(type(record))) throw new Error(`Unsupported native block entity: ${type(record)}`);
        add(record);
      });
      const blockRecord = this.tables.get('BLOCK_RECORD')?.records.find((r) => value(r, 2).toUpperCase() === key);
      if (!blockRecord) throw new Error('Source block has no BLOCK_RECORD; save a modern ASCII DXF first.');
      add(blockRecord);
    };
    const addNamed = (tableName: string, name: string, required = true) => {
      const record = this.tables.get(tableName)?.records.find((r) => value(r, 2).toUpperCase() === name.toUpperCase());
      if (!record) {
        if (required) throw new Error(`Missing ${tableName} dependency: ${name}`);
      } else if (tableName === 'BLOCK_RECORD') addBlock(value(record, 2));
      else add(record);
    };
    addBlock(blockName);
    for (const name of REQUIRED_BLOCK_DXF_TABLES) {
      const table = this.tables.get(name);
      if (!table) {
        throw new Error(`Native symbol DXF is missing required ${name} table after safe repair.`);
      }
      tableSet.add(table);
      if (name === 'VPORT') {
        const active = table.records.find((record) => value(record, 2).toUpperCase() === '*ACTIVE');
        if (!active) throw new Error('Native symbol DXF has no active *ACTIVE VPORT record after safe repair.');
        add(active);
      }
    }
    addNamed('LAYER', '0');
    for (const name of ['CONTINUOUS', 'BYLAYER', 'BYBLOCK']) addNamed('LTYPE', name, false);
    addNamed('STYLE', 'STANDARD', false);
    addNamed('APPID', 'ACAD', false);
    addNamed('DIMSTYLE', 'STANDARD', false);
    while (queue.length) {
      const record = queue.shift()!;
      const kind = type(record);
      if (/IMAGEDEF|UNDERLAY|PDFDEFINITION|DGNDEFINITION|DWFDEFINITION|PROXY/.test(kind)) {
        throw new Error(`External/proxy dependency ${kind} requires native AutoCAD extraction.`);
      }
      if (kind === 'INSERT' || kind === 'DIMENSION') addBlock(value(record, 2));
      if (kind === 'DIMENSION') addNamed('DIMSTYLE', value(record, 3) || 'STANDARD');
      for (let i = 0; i < record.length; i++) {
        const pair = record[i];
        if (pair.code === 8) addNamed('LAYER', pair.value.trim() || '0');
        if (pair.code === 6 && !['BYLAYER', 'BYBLOCK', ''].includes(pair.value.trim().toUpperCase())) addNamed('LTYPE', pair.value.trim());
        if (pair.code === 7 && pair.value.trim()) addNamed('STYLE', pair.value.trim());
        if (pair.code === 1001) addNamed('APPID', pair.value.trim());
        if (!pointer(pair.code) || !pair.value.trim() || pair.value.trim() === '0') continue;
        if (dictionary(record) && [350, 360].includes(pair.code) && record[i - 1]?.code === 3 &&
            !fullDictionaries.has(record)) continue;
        const id = pair.value.trim().toUpperCase();
        if (this.tableHandles.has(id)) continue;
        const target = this.recordsByHandle.get(id);
        if (!target) throw new Error(`Unresolved native DXF handle reference (${pair.code}).`);
        const targetBlock = this.blockForRecord.get(target);
        if (targetBlock && !selectedBlocks.has(targetBlock)) {
          throw new Error('Block metadata references unrelated drawing geometry; use native AutoCAD extraction.');
        }
        if (this.modelRecords.includes(target)) throw new Error('Block metadata references source model-space geometry; use native AutoCAD extraction.');
        if (type(target) === 'BLOCK_RECORD') addBlock(value(target, 2));
        else add(target, pair.code !== 330);
      }
    }
    const visiting = new Set<string>();
    const visited = new Set<string>();
    const visit = (name: string) => {
      if (visiting.has(name)) throw new Error('Circular block references cannot be isolated safely.');
      if (visited.has(name)) return;
      visiting.add(name);
      for (const record of this.blocks.get(name)!.records) {
        if (['INSERT', 'DIMENSION'].includes(type(record))) visit(value(record, 2).toUpperCase());
      }
      visiting.delete(name);
      visited.add(name);
    };
    visit(blockName.toUpperCase());
    if ([...selected].some((r) => /BLOCK.*(?:PARAMETER|ACTION)|BLOCKREPRESENTATION|EVALUATION_GRAPH/.test(type(r)) ||
        r.some((p) => p.code === 3 && /ACAD_ENHANCEDBLOCK/i.test(p.value)))) {
      throw new Error('Dynamic blocks require native AutoCAD extraction; their behavior is not approximated.');
    }
    const blockTable = this.tables.get('BLOCK_RECORD')!;
    tableSet.add(blockTable);
    const root = this.blocks.get(blockName.toUpperCase())!;
    const rootRecord = blockTable.records.find((r) => value(r, 2).toUpperCase() === blockName.toUpperCase())!;
    const paperId = allocate();
    const makeSpaceRecord = (name: string, id: string) => pairs(
      0, 'BLOCK_RECORD', 5, id, 330, handle(blockTable.header), 100, 'AcDbSymbolTableRecord',
      100, 'AcDbBlockTableRecord', 2, name, 70, 0, 280, 1, 281, 0,
    );
    const renameSpace = (record: RecordData) => record.map((pair) =>
      [2, 3].includes(pair.code) ? { ...pair, value: '*Model_Space' } :
        type(record) === 'BLOCK' && [10, 20, 30, 70].includes(pair.code) ? { ...pair, value: '0' } : pair);
    const tableOutput: RecordData = [];
    for (const table of [...tableSet].sort((a, b) => a.name === 'BLOCK_RECORD' ? 1 : b.name === 'BLOCK_RECORD' ? -1 : 0)) {
      const records = table.records.filter((r) => selected.has(r)).map((r) => r === rootRecord ? renameSpace(r) : r);
      if (table.name === 'BLOCK_RECORD') records.push(makeSpaceRecord('*Paper_Space', paperId));
      tableOutput.push(...pairs(0, 'TABLE', 2, table.name, 5, handle(table.header), 330, '0',
        100, 'AcDbSymbolTable', 70, records.length),
      ...(table.name === 'DIMSTYLE' ? pairs(100, 'AcDbDimStyleTable') : []),
      ...records.flat(), ...pairs(0, 'ENDTAB'));
    }
    // Native WBLOCK-style drawing: the root's body (including ATTDEFs) becomes
    // model space, so AutoCAD creates real attributes when inserting its DWG.
    const blockOutput: RecordData = [
      ...renameSpace(root.records[0]), ...root.records.at(-1)!,
      ...pairs(0, 'BLOCK', 5, allocate(), 330, paperId, 100, 'AcDbEntity', 8, '0',
        100, 'AcDbBlockBegin', 2, '*Paper_Space', 70, 0, 10, 0, 20, 0, 30, 0, 3, '*Paper_Space', 1, '',
        0, 'ENDBLK', 5, allocate(), 330, paperId, 100, 'AcDbEntity', 8, '0', 100, 'AcDbBlockEnd'),
    ];
    for (const key of selectedBlocks) {
      if (key !== blockName.toUpperCase()) blockOutput.push(...this.blocks.get(key)!.records.flat());
    }
    const objects = this.objects.filter((r) => selected.has(r)).map((record) => {
      if (!dictionary(record) || fullDictionaries.has(record)) return record;
      return record.filter((pair, index) => {
        if (pair.code === 3 && [350, 360].includes(record[index + 1]?.code)) {
          return selected.has(this.recordsByHandle.get(record[index + 1].value.trim().toUpperCase())!);
        }
        if ([350, 360].includes(pair.code) && record[index - 1]?.code === 3) {
          return selected.has(this.recordsByHandle.get(pair.value.trim().toUpperCase())!);
        }
        return true;
      });
    }).flat();
    const body = root.records.slice(1, -1).flat();
    if (!body.length) throw new Error('The selected block contains no native entities.');
    const keepHeader = new Set(['$ACADVER', '$DWGCODEPAGE', '$INSUNITS', '$MEASUREMENT', '$LTSCALE', '$CELTSCALE', '$PSLTSCALE']);
    const header: RecordData = [];
    let keep = false;
    for (const pair of this.sections.get('HEADER') ?? []) {
      if (pair.code === 9) keep = keepHeader.has(pair.value.trim());
      if (keep) header.push(pair);
    }
    header.push(...pairs(9, '$HANDSEED', 5, allocate(), 9, '$INSBASE',
      10, value(root.records[0], 10) || '0', 20, value(root.records[0], 20) || '0', 30, value(root.records[0], 30) || '0'));
    const classNames = new Set([...selected].map((r) => type(r)));
    const classes = splitRecords(this.sections.get('CLASSES') ?? []).filter((r) => classNames.has(value(r, 1).toUpperCase())).flat();
    const section = (name: string, data: RecordData) => [...pairs(0, 'SECTION', 2, name), ...data, ...pairs(0, 'ENDSEC')];
    const outputPairs = [
      ...section('HEADER', header), ...(classes.length ? section('CLASSES', classes) : []),
      ...section('TABLES', tableOutput), ...section('BLOCKS', blockOutput),
      ...section('ENTITIES', body), ...(objects.length ? section('OBJECTS', objects) : []), ...pairs(0, 'EOF'),
    ];
    const emittedHandles = new Set<string>();
    for (const record of [
      ...splitRecords(tableOutput), ...splitRecords(blockOutput), ...splitRecords(body), ...splitRecords(objects),
    ]) {
      const id = handle(record);
      if (!id) continue;
      if (emittedHandles.has(id)) throw new Error('Duplicate handle in isolated DXF.');
      emittedHandles.add(id);
    }
    for (const pair of outputPairs) {
      if (pointer(pair.code) && pair.value.trim() && pair.value.trim() !== '0' &&
          !emittedHandles.has(pair.value.trim().toUpperCase())) {
        throw new Error(`A required DXF reference was not retained (${pair.code}).`);
      }
    }
    const output = outputPairs.map((p) => `${p.code}\r\n${p.value}\r\n`).join('');
    const outputBytes = new Uint8Array(output.length);
    for (let i = 0; i < output.length; i++) outputBytes[i] = output.charCodeAt(i);
    const checkedBytes = repairDxfBytes(outputBytes).content;
    let checkedText = '';
    for (let i = 0; i < checkedBytes.length; i += 16384) {
      checkedText += String.fromCharCode(...checkedBytes.subarray(i, i + 16384));
    }
    validateDxfSymbolTableNames(checkedText);
    const parsed = new DxfParser().parseSync(checkedText);
    if (!parsed?.entities.length || !parsed.blocks?.['*Model_Space']) {
      throw new Error('The isolated block DXF failed its structural round-trip validation.');
    }
    return checkedBytes;
  }
}
