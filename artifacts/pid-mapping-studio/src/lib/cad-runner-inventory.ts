import type { CadLibraryItem } from './cad-standards';

/** Counts usable, reviewed mappings without relaxing discipline/project isolation. */
export function getRunnerMappingInventory(
  items: CadLibraryItem[],
  discipline: 'PFD' | 'P&ID',
  projectId = '',
) {
  const reviewed = items.filter((item) =>
    item.reviewStatus === 'reviewed' && item.sourceKind === 'extracted-dwg' &&
    (item.scope !== 'project' || Boolean(projectId && item.projectId === projectId)));
  const field = (item: CadLibraryItem, name: string) =>
    item.fields.find((entry) => entry.label === name)?.value?.trim() ?? '';
  const compatible = reviewed.filter((item) =>
    [discipline, 'Shared'].includes(field(item, 'Source discipline')));
  const layers = compatible.filter((item) => item.category === 'layer' &&
    field(item, 'CAD name') && field(item, 'CAD name').toUpperCase() !== '0');
  const layerNames = new Set(layers.map((item) => field(item, 'CAD name').toLowerCase()));
  const symbols = compatible.filter((item) => item.category === 'symbol' &&
    ['Source drawing ID', 'Block asset ID', 'Block name', 'Fallback category'].every((key) => field(item, key)) &&
    layerNames.has(field(item, 'Target CAD layer').toLowerCase()));
  return {
    symbols: symbols.length,
    layers: layers.length,
    textStyles: compatible.filter((item) => item.category === 'textStyle').length,
    otherDisciplineSymbols: reviewed.filter((item) => item.category === 'symbol' &&
      ['PFD', 'P&ID'].includes(field(item, 'Source discipline')) &&
      field(item, 'Source discipline') !== discipline).length,
  };
}
