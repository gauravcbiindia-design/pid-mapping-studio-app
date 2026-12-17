export type Discipline = 'pfd' | 'pid';
export type GroupKind =
  | 'technology'
  | 'projects'
  | 'proposals'
  | 'project'
  | 'proposal'
  | 'client'
  | 'legacy';
export type GroupNode = {
  id: string;
  name: string;
  kind: GroupKind;
  expanded: boolean;
  children: GroupNode[];
};
export type GroupOption = { id: string; label: string };
export type HierarchyStore = { version: 2; pfd: GroupNode[]; pid: GroupNode[] };

export const HIERARCHY_STORAGE_KEY = 'pid-mapping-studio:hierarchies:v2';
export const LEGACY_HIERARCHY_STORAGE_KEY = 'pid-mapping-studio:hierarchies:v1';
export const MAX_GROUP_NAME_LENGTH = 80;
const MAX_GROUP_ID_LENGTH = 128;
const MAX_GROUP_COUNT = 5000;
const MAX_TREE_DEPTH = 64;

export class HierarchyLoadError extends Error {
  readonly rawValue: string | null;
  constructor(message: string, rawValue: string | null = null) {
    super(message);
    this.name = 'HierarchyLoadError';
    this.rawValue = rawValue;
  }
}

export function emptyHierarchy(): HierarchyStore {
  return { version: 2, pfd: [], pid: [] };
}

function hasExactKeys(value: Record<string, unknown>, expected: string[]): boolean {
  const keys = Object.keys(value);
  return keys.length === expected.length && expected.every((key) => Object.prototype.hasOwnProperty.call(value, key));
}

function isValidTree(nodes: unknown[], allowKinds: boolean, ids = new Set<string>()): boolean {
  let nodeCount = 0;
  const validateNodes = (candidates: unknown[], depth: number): boolean => {
    if (depth > MAX_TREE_DEPTH) return false;
    for (const candidate of candidates) {
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return false;
      const node = candidate as Record<string, unknown>;
      const expected = allowKinds
        ? ['id', 'name', 'kind', 'expanded', 'children']
        : ['id', 'name', 'expanded', 'children'];
      if (!hasExactKeys(node, expected) ||
          typeof node.id !== 'string' || node.id.length === 0 || node.id.length > MAX_GROUP_ID_LENGTH ||
          typeof node.name !== 'string' || node.name.trim().length === 0 ||
          node.name !== node.name.trim() || node.name.length > MAX_GROUP_NAME_LENGTH ||
          (allowKinds && !['technology', 'projects', 'proposals', 'project', 'proposal', 'client', 'legacy'].includes(String(node.kind))) ||
          typeof node.expanded !== 'boolean' || !Array.isArray(node.children) || ids.has(node.id)) return false;
      ids.add(node.id);
      nodeCount += 1;
      if (nodeCount > MAX_GROUP_COUNT || !validateNodes(node.children, depth + 1)) return false;
    }
    return true;
  };
  return validateNodes(nodes, 0);
}

function validateTypedNode(node: GroupNode, parentKind: GroupKind | null): boolean {
  if (node.kind === 'legacy') {
    return (parentKind === null || parentKind === 'legacy') &&
      node.children.every((child) => validateTypedNode(child, 'legacy'));
  }
  const expectedParent: Record<Exclude<GroupKind, 'legacy'>, GroupKind | null> = {
    technology: null,
    projects: 'technology',
    proposals: 'technology',
    project: 'projects',
    proposal: 'proposals',
    client: 'project',
  };
  if (node.kind === 'client' && parentKind !== 'project' && parentKind !== 'proposal') return false;
  if (node.kind !== 'client' && expectedParent[node.kind] !== parentKind) return false;
  if (node.kind === 'technology') {
    return node.children.filter((child) => child.kind === 'projects').length === 1 &&
      node.children.filter((child) => child.kind === 'proposals').length === 1 &&
      node.children.every((child) => validateTypedNode(child, 'technology'));
  }
  if (node.kind === 'projects' || node.kind === 'proposals') {
    return node.children.every((child) => validateTypedNode(child, node.kind));
  }
  if (node.kind === 'project' || node.kind === 'proposal') {
    return node.children.every((child) => validateTypedNode(child, node.kind));
  }
  return node.children.length === 0;
}

export function isValidHierarchy(value: unknown): value is HierarchyStore {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const store = value as Record<string, unknown>;
  if (!hasExactKeys(store, ['version', 'pfd', 'pid']) || store.version !== 2 ||
      !Array.isArray(store.pfd) || !Array.isArray(store.pid)) return false;
  const ids = new Set<string>();
  return isValidTree(store.pfd, true, ids) && isValidTree(store.pid, true, ids) &&
    [...store.pfd, ...store.pid].every((node) => validateTypedNode(node as GroupNode, null));
}

function isValidLegacyHierarchy(value: unknown): value is { version: 1; pfd: Array<Record<string, unknown>>; pid: Array<Record<string, unknown>> } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const store = value as Record<string, unknown>;
  if (!hasExactKeys(store, ['version', 'pfd', 'pid']) || store.version !== 1 ||
      !Array.isArray(store.pfd) || !Array.isArray(store.pid)) return false;
  const ids = new Set<string>();
  return isValidTree(store.pfd, false, ids) && isValidTree(store.pid, false, ids);
}

function migrateLegacyNodes(nodes: Array<Record<string, unknown>>): GroupNode[] {
  return nodes.map((node) => ({
    id: node.id as string,
    name: node.name as string,
    kind: 'legacy',
    expanded: node.expanded as boolean,
    children: migrateLegacyNodes(node.children as Array<Record<string, unknown>>),
  }));
}

export function migrateLegacyHierarchy(store: { version: 1; pfd: Array<Record<string, unknown>>; pid: Array<Record<string, unknown>> }): HierarchyStore {
  return {
    version: 2,
    pfd: migrateLegacyNodes(store.pfd),
    pid: migrateLegacyNodes(store.pid),
  };
}

export function loadHierarchy(): HierarchyStore {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(HIERARCHY_STORAGE_KEY);
    if (raw === null) raw = window.localStorage.getItem(LEGACY_HIERARCHY_STORAGE_KEY);
  } catch {
    throw new HierarchyLoadError('Saved groups could not be read from browser storage.');
  }
  if (raw === null) return emptyHierarchy();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new HierarchyLoadError('Saved group data is not valid JSON.', raw);
  }
  if (isValidHierarchy(parsed)) return parsed;
  if (isValidLegacyHierarchy(parsed)) return migrateLegacyHierarchy(parsed);
  throw new HierarchyLoadError('Saved group data is malformed or uses an unsupported format.', raw);
}

export function writeHierarchy(store: HierarchyStore): void {
  if (!isValidHierarchy(store)) throw new Error('Groups could not be saved because the hierarchy is invalid.');
  window.localStorage.setItem(HIERARCHY_STORAGE_KEY, JSON.stringify(store));
}

export function updateGroupTree(
  nodes: GroupNode[],
  id: string,
  update: (node: GroupNode) => GroupNode,
): GroupNode[] {
  return nodes.map((node) => node.id === id
    ? update(node)
    : { ...node, children: updateGroupTree(node.children, id, update) });
}

export function removeGroupTree(nodes: GroupNode[], id: string): GroupNode[] {
  return nodes.filter((node) => node.id !== id)
    .map((node) => ({ ...node, children: removeGroupTree(node.children, id) }));
}

export function subtreeContains(node: GroupNode, id: string | null): boolean {
  if (!id) return false;
  return node.id === id || node.children.some((child) => subtreeContains(child, id));
}

export function countGroups(nodes: GroupNode[]): number {
  return nodes.reduce((total, node) => total + 1 + countGroups(node.children), 0);
}

export function findGroupNode(nodes: GroupNode[], id: string | null): GroupNode | null {
  if (!id) return null;
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = findGroupNode(node.children, id);
    if (found) return found;
  }
  return null;
}

function flattenOptions(
  nodes: GroupNode[],
  parentLabel: string,
  shouldInclude: (node: GroupNode) => boolean,
): GroupOption[] {
  return nodes.flatMap((node) => {
    const label = parentLabel ? `${parentLabel} / ${node.name}` : node.name;
    return [
      ...(shouldInclude(node) ? [{ id: node.id, label }] : []),
      ...flattenOptions(node.children, label, shouldInclude),
    ];
  });
}

export function flattenGroupOptions(nodes: GroupNode[], parentLabel = ''): GroupOption[] {
  return nodes.flatMap((node) => {
    const label = parentLabel ? `${parentLabel} / ${node.name}` : node.name;
    return [
      { id: node.id, label },
      ...flattenGroupOptions(node.children, label),
    ];
  });
}

export function flattenClientOptions(nodes: GroupNode[]): GroupOption[] {
  return flattenOptions(nodes, '', (node) => node.kind === 'client' || node.kind === 'legacy');
}

export function upsertClientPath(
  nodes: GroupNode[],
  names: { technology: string; project: string; client: string },
  createId: () => string,
): { groups: GroupNode[]; clientId: string } {
  const technologyName = names.technology.trim();
  const projectName = names.project.trim();
  const clientName = names.client.trim();
  if (!technologyName || !projectName || !clientName ||
      [technologyName, projectName, clientName].some((name) => name.length > MAX_GROUP_NAME_LENGTH)) {
    throw new Error(`Technology, project and client names must each be 1–${MAX_GROUP_NAME_LENGTH} characters.`);
  }
  const sameName = (left: string, right: string) => left.localeCompare(right, undefined, { sensitivity: 'accent' }) === 0;
  const technology = nodes.find((node) => node.kind === 'technology' && sameName(node.name, technologyName));
  const projects = technology?.children.find((node) => node.kind === 'projects');
  const project = projects?.children.find((node) => node.kind === 'project' && sameName(node.name, projectName));
  const existingClient = project?.children.find((node) => node.kind === 'client' && sameName(node.name, clientName));
  if (existingClient) return { groups: nodes, clientId: existingClient.id };

  const clientNode: GroupNode = {
    id: createId(), name: clientName, kind: 'client', expanded: true, children: [],
  };
  if (!technology) {
    const projectNode: GroupNode = {
      id: createId(), name: projectName, kind: 'project', expanded: true, children: [clientNode],
    };
    const technologyNode: GroupNode = {
      id: createId(),
      name: technologyName,
      kind: 'technology',
      expanded: true,
      children: [
        { id: createId(), name: 'Projects', kind: 'projects', expanded: true, children: [projectNode] },
        { id: createId(), name: 'Proposals', kind: 'proposals', expanded: true, children: [] },
      ],
    };
    return { groups: [...nodes, technologyNode], clientId: clientNode.id };
  }

  if (!projects) throw new Error('The selected technology is missing its Projects folder.');
  const nextProject: GroupNode = project
    ? { ...project, expanded: true, children: [...project.children, clientNode] }
    : { id: createId(), name: projectName, kind: 'project', expanded: true, children: [clientNode] };
  const nextProjects = {
    ...projects,
    expanded: true,
    children: project
      ? projects.children.map((node) => node.id === project.id ? nextProject : node)
      : [...projects.children, nextProject],
  };
  const nextTechnology = {
    ...technology,
    expanded: true,
    children: technology.children.map((node) => node.id === projects.id ? nextProjects : node),
  };
  return {
    groups: nodes.map((node) => node.id === technology.id ? nextTechnology : node),
    clientId: clientNode.id,
  };
}

export function flattenProjectOptions(nodes: GroupNode[]): GroupOption[] {
  return flattenOptions(nodes, '', (node) => node.kind === 'project' || node.kind === 'proposal');
}
