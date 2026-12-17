import assert from 'node:assert/strict';
import test from 'node:test';
import { filterLocalCadSourcesForClient } from '../src/lib/local-cad-sources.ts';
import type { LocalCadSource } from '../src/lib/local-cad-sources.ts';

function source(
  id: string,
  category: LocalCadSource['category'],
  discipline: LocalCadSource['discipline'],
  projectLabel?: string,
): LocalCadSource {
  return {
    id,
    label: id,
    category,
    discipline,
    bytes: 100,
    ...(projectLabel ? { projectLabel } : {}),
  };
}

const sources: LocalCadSource[] = [
  source('company-pfd', 'company-standard', 'PFD'),
  source('client-a-pfd', 'project-example', 'PFD', 'client-a'),
  source('client-b-pfd', 'project-example', 'PFD', 'client-b'),
  source('shared-company', 'company-standard', 'Shared'),
  source('pid-client-a', 'project-example', 'P&ID', 'client-a'),
];

test('client source scope includes company defaults and only the selected client sources', () => {
  assert.deepEqual(
    filterLocalCadSourcesForClient(sources, 'PFD', 'client-a').map((item) => item.id),
    ['company-pfd', 'client-a-pfd', 'shared-company'],
  );
});

test('unselected source view preserves discipline-wide legacy browsing', () => {
  assert.deepEqual(
    filterLocalCadSourcesForClient(sources, 'PFD').map((item) => item.id),
    ['company-pfd', 'client-a-pfd', 'client-b-pfd', 'shared-company'],
  );
});
