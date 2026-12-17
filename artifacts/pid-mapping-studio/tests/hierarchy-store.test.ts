import assert from 'node:assert/strict';
import test from 'node:test';
import {
  flattenClientOptions, flattenGroupOptions, isValidHierarchy, migrateLegacyHierarchy, upsertClientPath,
} from '../src/lib/hierarchy-store.ts';

test('flattenGroupOptions keeps group IDs and adds readable parent paths', () => {
  const options = flattenGroupOptions([
    {
      id: 'test-work',
      name: 'Ethylene',
      kind: 'technology',
      expanded: true,
      children: [
        {
          id: 'projects-folder',
          name: 'Projects',
          kind: 'projects',
          expanded: true,
          children: [{
            id: 'process-unit',
            name: 'Process unit',
            kind: 'project',
            expanded: true,
            children: [{
              id: 'client-one',
              name: 'Client One',
              kind: 'client',
              expanded: true,
              children: [],
            }],
          }],
        },
        { id: 'proposal-group', name: 'Proposals', kind: 'proposals', expanded: false, children: [] },
      ],
    },
    {
      id: 'utilities',
      name: 'Utilities',
      kind: 'legacy',
      expanded: false,
      children: [],
    },
  ]);

  assert.deepEqual(options, [
    { id: 'test-work', label: 'Ethylene' },
    { id: 'projects-folder', label: 'Ethylene / Projects' },
    { id: 'process-unit', label: 'Ethylene / Projects / Process unit' },
    { id: 'client-one', label: 'Ethylene / Projects / Process unit / Client One' },
    { id: 'proposal-group', label: 'Ethylene / Proposals' },
    { id: 'utilities', label: 'Utilities' },
  ]);
});

test('flattenGroupOptions handles an empty discipline hierarchy', () => {
  assert.deepEqual(flattenGroupOptions([]), []);
});

test('flattenClientOptions only returns client folders and preserved legacy groups', () => {
  const options = flattenClientOptions([{
    id: 'technology',
    name: 'Ethylene',
    kind: 'technology',
    expanded: true,
    children: [{
      id: 'projects',
      name: 'Projects',
      kind: 'projects',
      expanded: true,
      children: [{
        id: 'project',
        name: 'Project A',
        kind: 'project',
        expanded: true,
        children: [{
          id: 'client',
          name: 'Client A',
          kind: 'client',
          expanded: true,
          children: [],
        }],
      }],
    }, {
      id: 'proposals',
      name: 'Proposals',
      kind: 'proposals',
      expanded: true,
      children: [],
    }],
  }]);

  assert.deepEqual(options, [{
    id: 'client',
    label: 'Ethylene / Projects / Project A / Client A',
  }]);
});

test('legacy hierarchies migrate without changing saved folder IDs', () => {
  const migrated = migrateLegacyHierarchy({
    version: 1,
    pfd: [{
      id: 'old-group',
      name: 'Test work',
      expanded: true,
      children: [{
        id: 'old-child',
        name: 'Process unit',
        expanded: false,
        children: [],
      }],
    }],
    pid: [],
  });

  assert.equal(migrated.version, 2);
  assert.deepEqual(flattenClientOptions(migrated.pfd), [
    { id: 'old-group', label: 'Test work' },
    { id: 'old-child', label: 'Test work / Process unit' },
  ]);
  assert.equal(isValidHierarchy(migrated), true);
});

test('typed hierarchy validation rejects a client outside a project folder', () => {
  assert.equal(isValidHierarchy({
    version: 2,
    pfd: [{
      id: 'technology',
      name: 'Ethylene',
      kind: 'technology',
      expanded: true,
      children: [
        {
          id: 'projects',
          name: 'Projects',
          kind: 'projects',
          expanded: true,
          children: [],
        },
        {
          id: 'proposals',
          name: 'Proposals',
          kind: 'proposals',
          expanded: true,
          children: [],
        },
        {
          id: 'client',
          name: 'Client',
          kind: 'client',
          expanded: true,
          children: [],
        },
      ],
    }],
    pid: [],
  }), false);
});

test('quick client-folder creation creates a valid P&ID hierarchy path and can reuse it', () => {
  let nextId = 0;
  const createId = () => `created-${++nextId}`;
  const created = upsertClientPath([], {
    technology: 'Utilities',
    project: 'Cooling water',
    client: 'Test work',
  }, createId);
  const store = { version: 2 as const, pfd: [], pid: created.groups };

  assert.equal(isValidHierarchy(store), true);
  assert.deepEqual(flattenClientOptions(created.groups), [{
    id: created.clientId,
    label: 'Utilities / Projects / Cooling water / Test work',
  }]);

  const reused = upsertClientPath(created.groups, {
    technology: 'utilities',
    project: 'COOLING WATER',
    client: 'test work',
  }, createId);
  assert.equal(reused.clientId, created.clientId);
  assert.equal(reused.groups, created.groups);
  assert.equal(nextId, 5);
});
