import {
  repairDxfSymbolTables,
  validateDxfSymbolTableNames,
  type DxfSymbolRepair,
} from './dxf-writer';

type Pair = { code: number; value: string };
type TableRange = { start: number; end: number; name: string };

const CORE_TABLES = ['LTYPE', 'LAYER', 'STYLE', 'APPID', 'DIMSTYLE', 'BLOCK_RECORD'];

function parsePairs(dxf: string): Pair[] {
  const lines = dxf.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/);
  while (lines.at(-1) === '') lines.pop();
  if (!lines.length || lines.length % 2 !== 0) {
    throw new Error('DXF structural repair rejected: incomplete group-code/value pairs.');
  }
  const pairs: Pair[] = [];
  for (let index = 0; index < lines.length; index += 2) {
    const code = Number(lines[index].trim());
    if (!/^\d+$/.test(lines[index].trim()) || !Number.isInteger(code)) {
      throw new Error(`DXF structural repair rejected: invalid group code at line ${index + 1}.`);
    }
    pairs.push({ code, value: lines[index + 1] });
  }
  return pairs;
}

function serializePairs(pairs: Pair[]): string {
  return `${pairs.flatMap(({ code, value }) => [String(code), value]).join('\r\n')}\r\n`;
}

function repairCoreTables(dxf: string): { dxf: string; addedTables: string[] } {
  const pairs = parsePairs(dxf);
  const tables = new Map<string, TableRange>();
  let section = '';
  let tablesEnd = -1;

  for (let index = 0; index < pairs.length; index += 1) {
    const pair = pairs[index];
    if (pair.code === 0 && pair.value.trim().toUpperCase() === 'SECTION' && pairs[index + 1]?.code === 2) {
      section = pairs[++index].value.trim().toUpperCase();
      continue;
    }
    if (pair.code === 0 && pair.value.trim().toUpperCase() === 'ENDSEC') {
      if (section === 'TABLES') tablesEnd = index;
      section = '';
      continue;
    }
    if (section !== 'TABLES' || pair.code !== 0 || pair.value.trim().toUpperCase() !== 'TABLE') continue;

    const name = pairs[index + 1]?.code === 2 ? pairs[index + 1].value.trim().toUpperCase() : '';
    if (!name) throw new Error('DXF structural repair rejected: a TABLES record has no table name.');
    let end = index + 1;
    while (end < pairs.length && !(pairs[end].code === 0 && pairs[end].value.trim().toUpperCase() === 'ENDTAB')) end += 1;
    if (end >= pairs.length) throw new Error(`DXF structural repair rejected: ${name} table is missing ENDTAB.`);
    tables.set(name, { start: index, end, name });
  }

  if (tablesEnd < 0) throw new Error('DXF structural repair rejected: TABLES section is missing ENDSEC.');
  for (const required of CORE_TABLES) {
    if (!tables.has(required)) {
      throw new Error(`DXF structural repair rejected: required ${required} symbol table is missing; re-save the source as a modern ASCII DXF.`);
    }
  }

  const usedHandles = new Set(pairs
    .filter((pair) => pair.code === 5 || pair.code === 105)
    .map((pair) => pair.value.trim().toUpperCase())
    .filter((handle) => /^[0-9A-F]+$/.test(handle)));
  let nextHandle = 0n;
  for (const handle of usedHandles) {
    const value = BigInt(`0x${handle}`);
    if (value > nextHandle) nextHandle = value;
  }
  const allocateHandle = () => {
    do { nextHandle += 1n; } while (usedHandles.has(nextHandle.toString(16).toUpperCase()));
    const handle = nextHandle.toString(16).toUpperCase();
    usedHandles.add(handle);
    return handle;
  };
  const pairList = (...items: Array<string | number>): Pair[] => {
    const output: Pair[] = [];
    for (let index = 0; index < items.length; index += 2) {
      output.push({ code: Number(items[index]), value: String(items[index + 1]) });
    }
    return output;
  };
  const addedTables: string[] = [];
  const makeEmptyTable = (name: string) => pairList(
    0, 'TABLE', 2, name, 5, allocateHandle(), 330, '0', 100, 'AcDbSymbolTable', 70, 0,
    0, 'ENDTAB',
  );
  const makeActiveViewportTable = () => {
    const tableHandle = allocateHandle();
    return pairList(
      0, 'TABLE', 2, 'VPORT', 5, tableHandle, 330, '0', 100, 'AcDbSymbolTable', 70, 1,
      0, 'VPORT', 5, allocateHandle(), 330, tableHandle, 100, 'AcDbSymbolTableRecord',
      100, 'AcDbViewportTableRecord', 2, '*ACTIVE', 70, 0,
      10, 0, 20, 0, 11, 1, 21, 1, 12, 0, 22, 0, 13, 0, 23, 0,
      14, 10, 24, 10, 15, 10, 25, 10, 16, 0, 26, 0, 36, 1,
      17, 0, 27, 0, 37, 0, 40, 1000, 41, 1, 42, 50, 43, 0, 44, 0,
      50, 0, 51, 0, 71, 0, 72, 1000, 73, 1, 74, 3,
      75, 0, 76, 0, 77, 0, 78, 0, 281, 0,
      0, 'ENDTAB',
    );
  };

  const missing = ['VPORT', 'VIEW', 'UCS'].filter((name) => !tables.has(name));
  for (const name of missing) {
    const addition = name === 'VPORT' ? makeActiveViewportTable() : makeEmptyTable(name);
    pairs.splice(tablesEnd, 0, ...addition);
    tablesEnd += addition.length;
    addedTables.push(name);
  }

  const viewport = tables.get('VPORT');
  if (viewport) {
    let hasActive = false;
    for (let index = viewport.start + 1; index < viewport.end; index += 1) {
      if (pairs[index].code !== 0 || pairs[index].value.trim().toUpperCase() !== 'VPORT') continue;
      let recordEnd = index + 1;
      while (recordEnd < viewport.end && pairs[recordEnd].code !== 0) recordEnd += 1;
      if (pairs.slice(index, recordEnd).some((pair) =>
        pair.code === 2 && pair.value.trim().toUpperCase() === '*ACTIVE')) {
        hasActive = true;
        break;
      }
      index = recordEnd - 1;
    }
    if (!hasActive) {
      const headerEnd = pairs.findIndex((pair, index) =>
        index > viewport.start && index < viewport.end && pair.code === 0);
      const tableHandle = pairs.slice(viewport.start + 1, headerEnd).find((pair) => pair.code === 5)?.value.trim();
      if (!tableHandle) throw new Error('DXF structural repair rejected: VPORT table header has no handle.');
      const headerCount = pairs.findIndex((pair, index) =>
        index > viewport.start && index < headerEnd && pair.code === 70);
      if (headerCount < 0) pairs.splice(headerEnd, 0, { code: 70, value: '1' });
      else pairs[headerCount].value = String(Number(pairs[headerCount].value) + 1);
      const active = pairList(
        0, 'VPORT', 5, allocateHandle(), 330, tableHandle,
        100, 'AcDbSymbolTableRecord', 100, 'AcDbViewportTableRecord',
        2, '*ACTIVE', 70, 0, 10, 0, 20, 0, 11, 1, 21, 1, 12, 0, 22, 0,
        13, 0, 23, 0, 14, 10, 24, 10, 15, 10, 25, 10, 16, 0, 26, 0,
        36, 1, 17, 0, 27, 0, 37, 0, 40, 1000, 41, 1, 42, 50, 43, 0,
        44, 0, 50, 0, 51, 0, 71, 0, 72, 1000, 73, 1, 74, 3,
        75, 0, 76, 0, 77, 0, 78, 0, 281, 0,
      );
      const endTab = pairs.findIndex((pair, index) =>
        index > viewport.start && pair.code === 0 && pair.value.trim().toUpperCase() === 'ENDTAB');
      pairs.splice(endTab, 0, ...active);
      addedTables.push('VPORT:*ACTIVE');
    }
  }

  if (!addedTables.length) return { dxf, addedTables };
  const repaired = serializePairs(pairs);
  validateDxfSymbolTableNames(repaired);
  return { dxf: repaired, addedTables };
}

/** Byte-preserving ASCII-DXF repair. Never decode source CAD as UTF-8 and lose SHX/ANSI text. */
export function repairDxfBytes(input: Uint8Array): {
  content: Uint8Array;
  repairs: DxfSymbolRepair[];
  addedTables: string[];
} {
  if (input.byteLength > 50 * 1024 * 1024) throw new Error('DXF repair limit is 50 MB per file. The original file was not changed.');
  let text = '';
  const offset = input[0] === 0xef && input[1] === 0xbb && input[2] === 0xbf ? 3 : 0;
  for (let index = offset; index < input.length; index += 16384) {
    text += String.fromCharCode(...input.subarray(index, index + 16384));
  }
  if (text.startsWith('AutoCAD Binary DXF')) {
    throw new Error('Binary DXF cannot be repaired in this browser. Save an ASCII DXF copy in AutoCAD first.');
  }
  const namesResult = repairDxfSymbolTables(text);
  const tablesResult = repairCoreTables(namesResult.dxf);
  // No repair needed: preserve the entire original byte stream, including encoding and whitespace.
  if (!namesResult.repairs.length && !tablesResult.addedTables.length) {
    return { content: input, repairs: [], addedTables: [] };
  }
  const output = tablesResult.addedTables.length ? tablesResult.dxf : namesResult.dxf;
  const content = new Uint8Array(output.length);
  for (let index = 0; index < output.length; index += 1) content[index] = output.charCodeAt(index);
  return { content, repairs: namesResult.repairs, addedTables: tablesResult.addedTables };
}
