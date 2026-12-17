import { NativeDxfBlockSource } from './dxf-block-document';
import { assertCadRunnerLibraryReady, resolveCadRunnerStandards, type CadStandardsLibrary } from './cad-standards';
import type { LocalCadSource } from './local-cad-sources';
import type { ApprovedRunnerStandard } from './pdf-dwg-runner';
import { isDeferredGlobalStandard } from './cad-deferred-standards';

type Pair = { code: number; value: string };
const value = (record: Pair[], code: number, fallback = '') =>
  record.find((pair) => pair.code === code)?.value.trim() ?? fallback;
const quote = (text: string) => `"${text.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
const basename = (text: string) => text.replaceAll('\\', '/').split('/').at(-1) ?? text;
const number = (text: string) => {
  const parsed = Number(text);
  if (!text.trim() || !Number.isFinite(parsed)) throw new Error('Legends DXF contains an invalid numeric table property.');
  return parsed;
};
const scalarCode = (code: number) =>
  (code >= 40 && code <= 99 && code !== 70) || (code >= 140 && code <= 149) ||
  (code >= 170 && code <= 179) || (code >= 270 && code <= 299) ||
  (code >= 370 && code <= 389) || (code >= 420 && code <= 429) || (code >= 440 && code <= 459);
const numericValue = (pair: Pair) => pair.code >= 50 && pair.code <= 58
  ? number(pair.value) * Math.PI / 180 : number(pair.value);
const numericPair = (pair: Pair) => `(${pair.code} . ${numericValue(pair)})`;

/** Reads the already-private native DXF. No geometry or source filenames enter the public app bundle. */
export function extractNativeDxfStandards(
  bytes: Uint8Array,
  source: Pick<LocalCadSource, 'id' | 'discipline'>,
): ApprovedRunnerStandard[] {
  const document = new NativeDxfBlockSource(bytes);
  const records = [...document.tables.values()].flatMap((table) => table.records);
  const byHandle = new Map(records.map((record) =>
    [value(record, value(record, 0) === 'DIMSTYLE' ? 105 : 5).toUpperCase(), record]));
  const standards: ApprovedRunnerStandard[] = [];
  const add = (category: ApprovedRunnerStandard['category'], name: string, detail: string) => {
    standards.push({ category, name, detail, discipline: source.discipline, sourceId: source.id });
  };
  for (const row of document.tables.get('LAYER')?.records ?? []) {
    const name = value(row, 2);
    const trueColor = value(row, 420);
    if (trueColor) throw new Error(`Legends layer "${name}" uses TrueColor; explicit ACI conversion approval is required instead of silently dropping its color.`);
    add('layer', name, document.layerDetails(name)!);
  }
  for (const row of document.tables.get('STYLE')?.records ?? []) {
    const name = value(row, 2);
    // Anonymous SHX records are referenced through the complete linetype data;
    // the runner creates its own valid helper style without renaming source bytes.
    if (!name) continue;
    add('textStyle', name, `font=${basename(value(row, 3))};bigfont=${basename(value(row, 4))};height=${value(row, 40, '0')};width=${value(row, 41, '1')};oblique=${number(value(row, 50, '0')) * Math.PI / 180}`);
  }
  for (const row of document.tables.get('LTYPE')?.records ?? []) {
    if (isDeferredGlobalStandard({ category: 'linetype', name: value(row, 2) })) continue;
    const pattern = row.filter((pair) => pair.code === 49).map((pair) => number(pair.value));
    const flags = row.filter((pair) => pair.code === 74).map((pair) => number(pair.value));
    const complex = row.filter((pair) => [9, 40, 44, 45, 46, 49, 50, 73, 74, 75, 340].includes(pair.code))
      .map((pair) => [9, 340].includes(pair.code) ? `(${pair.code} . ${quote(pair.value.trim())})` : numericPair(pair));
    const fonts = row.filter((pair) => pair.code === 340).map((pair) => {
      const style = byHandle.get(pair.value.trim().toUpperCase());
       if (!style) throw new Error(`Legends linetype "${value(row, 2)}" has an unresolved complex-linetype style reference.`);
      return `(${quote(pair.value.trim())} . ${quote(basename(value(style, 3)))})`;
    });
    add('linetype', value(row, 2),
      `description=${value(row, 3).replaceAll(';', ' ')};patternLength=${value(row, 40, '0')};pattern=(${pattern.join(' ')});patternFlags=(${flags.join(' ')});complexData=(${complex.join(' ')});shapeFonts=(${fonts.join(' ')})`);
  }
  for (const row of document.tables.get('DIMSTYLE')?.records ?? []) {
    const properties: string[] = [];
    const resources: string[] = [];
    const unsupported: number[] = [];
    let inXdata = false;
    for (const pair of row) {
      // Drawing-specific XDATA (for example AcadAnnotative metadata) is not a
      // DIMSTYLE property and must not block or leak into the generated runner.
      // Keep rejecting unknown native table properties outside the XDATA block.
      if (pair.code === 1001) {
        inXdata = true;
        continue;
      }
      if (inXdata && pair.code >= 1000 && pair.code <= 1071) continue;
      inXdata = false;
      if ([-1, 0, 2, 5, 70, 100, 102, 105, 330].includes(pair.code)) continue;
      if (scalarCode(pair.code)) properties.push(numericPair(pair));
      else if ([3, 4].includes(pair.code)) properties.push(`(${pair.code} . ${quote(pair.value)})`);
      else if (pair.code >= 340 && pair.code <= 347) {
        const record = byHandle.get(pair.value.trim().toUpperCase());
        const name = record ? value(record, 2) : '';
        if (!name) unsupported.push(pair.code);
        else resources.push(`(${pair.code} . ${quote(name)})`);
      } else unsupported.push(pair.code);
    }
    add('dimensionStyle', value(row, 2),
      `format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=(${properties.join(' ')});resources=(${resources.join(' ')});unsupportedCodes=(${unsupported.join(' ')})`);
  }
  return standards;
}

export async function loadPrivateLegendsStandards(
  library: CadStandardsLibrary,
  projectId: string | undefined,
  discipline: 'PFD' | 'P&ID',
  sources: LocalCadSource[],
  readSource: (id: string) => Promise<Uint8Array>,
): Promise<ApprovedRunnerStandard[]> {
  const candidates = sources.filter((source) => source.category === 'company-standard' &&
    source.format === 'DXF' && ['Shared', discipline].includes(source.discipline));
  const explicit = candidates.filter((source) => source.standardsMaster);
  const selectedSources = explicit.length ? explicit : candidates.length === 1 ? candidates : [];
  const reviewed = resolveCadRunnerStandards(
    selectedSources.length ? { ...library, companyItems: [] } : library, projectId, discipline,
  ).map((item) => {
    const field = (label: string) => item.fields.find((entry) => entry.label === label)?.value.trim() ?? '';
    return {
      name: field('CAD name'), category: item.category as ApprovedRunnerStandard['category'],
      detail: field('Extracted details'), discipline: field('Source discipline') as ApprovedRunnerStandard['discipline'],
      libraryItemId: item.id, sourceId: field('Source drawing ID'),
      ...(item.projectId ? { projectId: item.projectId } : {}),
    };
  });
  if (!selectedSources.length) {
    if (candidates.length > 1) {
      throw new Error(
        'LEGENDS_SOURCE_REQUIRED: select one or more saved DXFs as global Legends masters once in the Legends Library. ' +
        'The selected standards will be combined for every matching project.',
      );
    }
    assertCadRunnerLibraryReady(library, projectId, discipline);
    return reviewed.filter((standard) => !isDeferredGlobalStandard(standard));
  }
  const nativeByKey = new Map<string, ApprovedRunnerStandard>();
  const key = (standard: ApprovedRunnerStandard) => `${standard.category}:${standard.name.toUpperCase()}`;
  const precedence = (standard: ApprovedRunnerStandard) =>
    standard.discipline === discipline ? 1 : 0;
  for (const source of selectedSources) {
    if (source.bytes > 50 * 1024 * 1024) {
      throw new Error(`The selected Legends DXF "${source.label}" exceeds the supported 50 MB table-reader limit.`);
    }
    const native = extractNativeDxfStandards(await readSource(source.id), source);
    for (const standard of native) {
      const standardKey = key(standard);
      const previous = nativeByKey.get(standardKey);
      if (previous) {
        const hasConflict = previous.detail !== standard.detail;
        const conflictSourceIds = hasConflict ? [...new Set([
          ...(previous.conflictSourceIds ?? []),
          ...(previous.sourceId ? [previous.sourceId] : []),
          source.id,
        ])] : previous.conflictSourceIds;
        // A discipline-specific DXF overrides Shared; when two sources have the
        // same scope, the later source in the saved list is the stable winner.
        const winner = precedence(standard) >= precedence(previous) ? standard : previous;
        nativeByKey.set(standardKey, {
          ...winner,
          ...(conflictSourceIds?.length ? { conflictSourceIds } : {}),
        });
      } else {
        nativeByKey.set(standardKey, standard);
      }
    }
  }
  const merged = new Map(nativeByKey);
  // Selected native sources are authoritative; only an explicit selected-project
  // override may replace one. Stale company summaries never overwrite the sources.
  for (const standard of reviewed) {
    if (projectId && standard.projectId === projectId) merged.set(key(standard), standard);
  }
  return [...merged.values()];
}
