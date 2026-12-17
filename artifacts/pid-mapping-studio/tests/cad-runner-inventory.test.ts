import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getRunnerMappingInventory } from '../src/lib/cad-runner-inventory.ts';
import type { CadLibraryItem } from '../src/lib/cad-standards.ts';

function item(category: CadLibraryItem['category'], discipline = 'PFD'): CadLibraryItem {
  return {
    id: `${category}-${discipline}`, category, name: 'Reviewed sample', summary: '',
    sourceFile: 'local source', sourceKind: 'extracted-dwg', reviewStatus: 'reviewed',
    scope: 'company', canPromote: false,
    fields: [
      { label: 'Source discipline', value: discipline },
      { label: 'CAD name', value: 'EQUIPMENT' },
      { label: 'Source drawing ID', value: 'local-drawing' },
      { label: 'Block asset ID', value: 'block-1' },
      { label: 'Block name', value: 'sample' },
      { label: 'Fallback category', value: 'vessel' },
      { label: 'Target CAD layer', value: 'EQUIPMENT' },
    ],
  };
}

test('inventory shows zero usable blocks for an isolated other-discipline library', () => {
  assert.deepEqual(getRunnerMappingInventory([item('layer', 'P&ID'), item('symbol', 'P&ID')], 'PFD'), {
    symbols: 0, layers: 0, textStyles: 0, otherDisciplineSymbols: 1,
  });
});

test('usable symbols require a compatible reviewed non-zero layer and complete asset identity', () => {
  const symbol = item('symbol');
  assert.equal(getRunnerMappingInventory([symbol], 'PFD').symbols, 0);
  assert.equal(getRunnerMappingInventory([symbol, item('layer')], 'PFD').symbols, 1);
  const incomplete = { ...symbol, fields: symbol.fields.filter((field) => field.label !== 'Block asset ID') };
  assert.equal(getRunnerMappingInventory([incomplete, item('layer')], 'PFD').symbols, 0);
  assert.equal(getRunnerMappingInventory([{ ...symbol, reviewStatus: 'needs-review' }, item('layer')], 'PFD').symbols, 0);
});

test('shared standards are allowed but another project never contributes symbols or text styles', () => {
  const symbols = { ...item('symbol', 'Shared'), scope: 'project' as const, projectId: 'project-a' };
  const styles = { ...item('textStyle'), scope: 'project' as const, projectId: 'project-a' };
  const items = [symbols, styles, item('layer', 'Shared')];
  assert.equal(getRunnerMappingInventory(items, 'PFD', 'project-b').symbols, 0);
  assert.equal(getRunnerMappingInventory(items, 'PFD', 'project-b').textStyles, 0);
  assert.equal(getRunnerMappingInventory(items, 'PFD', 'project-a').symbols, 1);
  assert.equal(getRunnerMappingInventory(items, 'PFD', 'project-a').textStyles, 1);
});
