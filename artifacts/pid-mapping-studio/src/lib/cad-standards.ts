import { parseValveMaskBoundary } from './valve-mask';

export type CadStandardCategory =
  | 'titleBlock'
  | 'layer'
  | 'textStyle'
  | 'linetype'
  | 'dimensionStyle'
  | 'symbol'
  | 'directionArrow'
  | 'legend';

export type CadPurpose = 'PFD' | 'P&ID' | 'Data sheet';
export type CadSheetSize = 'A0' | 'A1' | 'A2' | 'A3' | 'A4';
export type CadReviewStatus = 'reviewed' | 'needs-review';
export type CadCandidateStatus = 'needs-review' | 'approved' | 'dismissed';
export type CadProposedScope = 'company' | 'project' | 'unclassified';
export type CadStandardScope = 'company' | 'project';
export type CadSourceKind = 'extracted-dwg' | 'approved-source-drawing' | 'synthetic-demo';

export interface CadLibraryField {
  label: string;
  value: string;
}

export interface CadLibraryItem {
  id: string;
  category: CadStandardCategory;
  name: string;
  summary: string;
  sourceFile: string;
  sourceKind: CadSourceKind;
  scope: CadStandardScope;
  reviewStatus: CadReviewStatus;
  projectId?: string;
  projectName?: string;
  sheetSize?: CadSheetSize;
  canPromote: boolean;
  fields: CadLibraryField[];
}

export interface CadReviewCandidate {
  id: string;
  item: CadLibraryItem;
  proposedScope: CadProposedScope;
  sourceGroup: string;
  projectId?: string;
  projectName?: string;
  status: CadCandidateStatus;
}

export interface CadAuditEntry {
  id: string;
  at: string;
  action: string;
  detail: string;
  projectName?: string;
}

export interface CadProjectLibrary {
  projectName: string;
  defaults: Partial<Record<CadPurpose, CadSheetSize>>;
  items: CadLibraryItem[];
}

export interface CadStandardsLibrary {
  schemaVersion: '1.0.0';
  companyDefaults: Record<CadPurpose, CadSheetSize>;
  companyItems: CadLibraryItem[];
  projects: Record<string, CadProjectLibrary>;
  reviewCandidates: CadReviewCandidate[];
  auditTrail: CadAuditEntry[];
}

export interface ApprovedCadMapping {
  id: string;
  name: string;
  category: 'symbol' | 'legend';
  summary: string;
  sourceFile: string;
  sourceKind: 'approved-source-drawing' | 'synthetic-demo';
  fields: CadLibraryField[];
  reviewStatus: CadReviewStatus;
}

export const CAD_PURPOSES: CadPurpose[] = ['PFD', 'P&ID', 'Data sheet'];
export const CAD_SHEET_SIZES: CadSheetSize[] = ['A0', 'A1', 'A2', 'A3', 'A4'];
export const CAD_STANDARDS_STORAGE_KEY = 'pid-mapping-studio:cad-standards:v1';

function createCompanySeed(): CadStandardsLibrary {
  return {
    schemaVersion: '1.0.0',
    companyDefaults: {
      PFD: 'A1',
      'P&ID': 'A1',
      'Data sheet': 'A4',
    },
    // Start empty until the user supplies and approves company CAD standards.
    companyItems: [],
    projects: {},
    reviewCandidates: [],
    auditTrail: [],
  };
}

export function createCadStandardsLibrarySeed(): CadStandardsLibrary {
  return createCompanySeed();
}

function newAuditEntry(
  action: string,
  detail: string,
  projectName?: string,
): CadAuditEntry {
  return {
    id: `audit-${globalThis.crypto.randomUUID()}`,
    at: new Date().toISOString(),
    action,
    detail,
    ...(projectName ? { projectName } : {}),
  };
}

function validItem(value: unknown): value is CadLibraryItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<CadLibraryItem>;
  return Boolean(
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.summary === 'string' &&
    typeof item.sourceFile === 'string' &&
    ['titleBlock', 'layer', 'textStyle', 'linetype', 'dimensionStyle', 'symbol', 'directionArrow', 'legend'].includes(String(item.category)) &&
    ['extracted-dwg', 'approved-source-drawing', 'synthetic-demo'].includes(String(item.sourceKind)) &&
    ['company', 'project'].includes(String(item.scope)) &&
    ['reviewed', 'needs-review'].includes(String(item.reviewStatus)) &&
    typeof item.canPromote === 'boolean' &&
    Array.isArray(item.fields) &&
    item.fields.every((field) => typeof field?.label === 'string' && typeof field?.value === 'string') &&
    (item.sheetSize === undefined || CAD_SHEET_SIZES.includes(item.sheetSize)) &&
    (item.scope !== 'project' || (typeof item.projectId === 'string' && typeof item.projectName === 'string')),
  );
}

function validCandidate(value: unknown): value is CadReviewCandidate {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<CadReviewCandidate>;
  return Boolean(
    typeof candidate.id === 'string' &&
    validItem(candidate.item) &&
    ['company', 'project', 'unclassified'].includes(String(candidate.proposedScope)) &&
    typeof candidate.sourceGroup === 'string' &&
    ['needs-review', 'approved', 'dismissed'].includes(String(candidate.status)) &&
    (candidate.proposedScope === 'company' ||
      (typeof candidate.projectId === 'string' && typeof candidate.projectName === 'string')),
  );
}

export function validateCadStandardsLibrary(input: unknown): input is CadStandardsLibrary {
  if (!input || typeof input !== 'object') return false;
  const library = input as Partial<CadStandardsLibrary>;
  if (
    library.schemaVersion !== '1.0.0' ||
    !library.companyDefaults ||
    !library.companyItems ||
    !Array.isArray(library.companyItems) ||
    !library.projects ||
    typeof library.projects !== 'object' ||
    (library.reviewCandidates !== undefined && !Array.isArray(library.reviewCandidates)) ||
    !Array.isArray(library.auditTrail)
  ) {
    return false;
  }

  if (
    !CAD_PURPOSES.every((purpose) => CAD_SHEET_SIZES.includes(library.companyDefaults![purpose])) ||
    !library.companyItems.every((item) => validItem(item) && item.scope === 'company') ||
    !(library.reviewCandidates ?? []).every((candidate) => validCandidate(candidate)) ||
    !library.auditTrail.every((entry) =>
      Boolean(
        entry &&
        typeof entry.id === 'string' &&
        typeof entry.at === 'string' &&
        typeof entry.action === 'string' &&
        typeof entry.detail === 'string',
      ),
    )
  ) {
    return false;
  }

  return Object.entries(library.projects).every(([projectId, project]) =>
    Boolean(
      projectId &&
      project &&
      typeof project.projectName === 'string' &&
      project.defaults &&
      Object.entries(project.defaults).every(([purpose, size]) =>
        CAD_PURPOSES.includes(purpose as CadPurpose) && CAD_SHEET_SIZES.includes(size),
      ) &&
      Array.isArray(project.items) &&
      project.items.every((item) => validItem(item) && item.scope === 'project' && item.projectId === projectId),
    ),
  );
}

export const CAD_STANDARDS_CHANGED_EVENT = 'cad-standards-changed';

export function saveCadStandardsLibrary(library: CadStandardsLibrary): void {
  if (!validateCadStandardsLibrary(library)) {
    throw new Error('CAD standards could not be saved because the library data is invalid.');
  }
  try {
    window.localStorage.setItem(CAD_STANDARDS_STORAGE_KEY, JSON.stringify(library));
  } catch {
    throw new Error('This browser could not save the CAD standards locally. Export or back up the library before leaving this page.');
  }
  // The native storage event does not fire in the tab that performed the save.
  if (typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(CAD_STANDARDS_CHANGED_EVENT));
  }
}

export function loadCadStandardsLibrary(): CadStandardsLibrary {
  let serialized: string | null;
  try {
    serialized = window.localStorage.getItem(CAD_STANDARDS_STORAGE_KEY);
  } catch {
    throw new Error('This browser could not read its local CAD standards library.');
  }
  if (serialized === null) {
    const seed = createCompanySeed();
    saveCadStandardsLibrary(seed);
    return seed;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    throw new Error('The locally saved CAD standards library is not valid JSON. It was left unchanged.');
  }
  if (!validateCadStandardsLibrary(parsed)) {
    throw new Error('The locally saved CAD standards library has invalid fields. It was left unchanged.');
  }

  const normalized: CadStandardsLibrary = {
    ...parsed,
    reviewCandidates: parsed.reviewCandidates ?? [],
  };
  const seed = createCompanySeed();
  const missingSeedItems = seed.companyItems.filter(
    (seedItem) => !normalized.companyItems.some((item) => item.id === seedItem.id),
  );
  const existingCandidateIds = new Set(normalized.reviewCandidates.map((candidate) => candidate.id));
  const missingCandidates = seed.reviewCandidates.filter((candidate) => !existingCandidateIds.has(candidate.id));
  if (!missingSeedItems.length && !missingCandidates.length) return normalized;
  const merged: CadStandardsLibrary = {
    ...normalized,
    companyItems: [...normalized.companyItems, ...missingSeedItems],
    reviewCandidates: [...normalized.reviewCandidates, ...missingCandidates],
    auditTrail: [
      ...normalized.auditTrail,
      newAuditEntry(
        'Source mappings added to review queue',
        `${missingCandidates.length} anonymized source mappings were added as pending review. Existing approvals, dismissals, and project settings were preserved.`,
      ),
    ],
  };
  saveCadStandardsLibrary(merged);
  return merged;
}

export function getProjectCadDefaults(
  library: CadStandardsLibrary,
  projectId: string,
): Partial<Record<CadPurpose, CadSheetSize>> {
  return library.projects[projectId]?.defaults ?? {};
}

export function getEffectiveCadDefault(
  library: CadStandardsLibrary,
  projectId: string,
  purpose: CadPurpose,
): CadSheetSize {
  return library.projects[projectId]?.defaults[purpose] ?? library.companyDefaults[purpose];
}

export function getCadLibraryItems(
  library: CadStandardsLibrary,
  projectId: string,
): CadLibraryItem[] {
  return [
    ...library.companyItems,
    ...(library.projects[projectId]?.items ?? []),
  ];
}

export function resolveCadRunnerStandards(
  library: CadStandardsLibrary,
  projectId: string | undefined,
  discipline: 'PFD' | 'P&ID',
): CadLibraryItem[] {
  const scopedItems = [
    ...library.companyItems.map((item) => ({ item, scopePriority: 0 })),
    ...(projectId
      ? (library.projects[projectId]?.items ?? []).map((item) => ({ item, scopePriority: 2 }))
      : []),
  ];
  const candidates = new Map<string, Array<{
    item: CadLibraryItem;
    priority: number;
    cadName: string;
    sourceDiscipline: string;
    detail: string;
  }>>();

  for (const { item, scopePriority } of scopedItems) {
    if (!['layer', 'textStyle', 'linetype', 'dimensionStyle'].includes(item.category) ||
      item.sourceKind !== 'extracted-dwg' || item.reviewStatus !== 'reviewed') continue;
    const fieldValue = (label: string) =>
      item.fields.find((field) => field.label === label)?.value?.trim() ?? '';
    const cadName = fieldValue('CAD name');
    const sourceDiscipline = fieldValue('Source discipline');
    if (!cadName) {
      throw new Error(
        `Reviewed Legends Library ${item.category} standard "${item.name}" has no CAD name. Re-extract it before generating the runner.`,
      );
    }
    if (!['Shared', discipline].includes(sourceDiscipline)) continue;
    const detail = fieldValue('Extracted details');
    const key = `${item.category}:${cadName.toUpperCase()}`;
    const options = candidates.get(key) ?? [];
    options.push({
      item,
      priority: scopePriority + (sourceDiscipline === discipline ? 1 : 0),
      cadName,
      sourceDiscipline,
      detail,
    });
    candidates.set(key, options);
  }

  const resolved: CadLibraryItem[] = [];
  for (const options of candidates.values()) {
    const bestPriority = Math.max(...options.map((option) => option.priority));
    const best = options
      .filter((option) => option.priority === bestPriority)
      .sort((left, right) => left.item.id.localeCompare(right.item.id));
    const signatures = new Set(best.map((option) => option.detail));
    if (signatures.size > 1) {
      const standard = best[0];
      throw new Error(
        `Conflicting reviewed Legends Library ${standard.item.category} standards named "${standard.cadName}" ` +
        `for ${standard.sourceDiscipline}. Resolve the duplicate before generating the runner.`,
      );
    }
    resolved.push(best[0].item);
  }

  return resolved.sort((left, right) =>
    left.category.localeCompare(right.category) || left.name.localeCompare(right.name),
  );
}

/** Company approvals are inherited automatically; only explicit local overrides differ. */
export function assertCadRunnerLibraryReady(
  library: CadStandardsLibrary,
  projectId: string | undefined,
  discipline: 'PFD' | 'P&ID',
): CadLibraryItem[] {
  const standards = resolveCadRunnerStandards(library, projectId, discipline);
  const field = (item: CadLibraryItem, label: string) =>
    item.fields.find((entry) => entry.label === label)?.value?.trim() ?? '';
  if (!standards.some((item) => item.category === 'layer') ||
      !standards.some((item) => item.category === 'textStyle' &&
        /(?:^|;)font=(?:[^;]*[\\/])?arial(?:n|narrow)(?:\.ttf)?(?:;|$)/i.test(field(item, 'Extracted details')))) {
    throw new Error(
      'LEGENDS_LIBRARY_INCOMPLETE: reviewed CAD layers and Arial Narrow text styles are required. ' +
      'Import/review the private Legends Library once in this browser; company approvals then apply to every project automatically. No approximate runner was downloaded.',
    );
  }
  const sources = new Set(standards.map((item) => field(item, 'Source drawing ID')).filter(Boolean));
  const pending = library.reviewCandidates.filter((candidate) =>
    candidate.status === 'needs-review' &&
    ['layer', 'textStyle', 'linetype', 'dimensionStyle'].includes(candidate.item.category) &&
    sources.has(field(candidate.item, 'Source drawing ID')) &&
    (candidate.proposedScope !== 'project' || candidate.projectId === projectId) &&
    ['Shared', discipline].includes(field(candidate.item, 'Source discipline')));
  if (pending.length) {
    throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: ${pending.length} standard record(s) from the active Legends source still need review. Existing approvals were preserved; no partial standards runner was downloaded.`);
  }
  return standards;
}

function hasReviewedTitleBlock(items: CadLibraryItem[], sheetSize: CadSheetSize): boolean {
  return items.some((item) =>
    item.category === 'titleBlock' &&
    item.reviewStatus === 'reviewed' &&
    (item.sheetSize === sheetSize || item.fields.some((field) =>
      field.label === 'Sheet size' && field.value === sheetSize,
    )),
  );
}

export function setCompanyCadDefault(
  library: CadStandardsLibrary,
  purpose: CadPurpose,
  sheetSize: CadSheetSize,
): CadStandardsLibrary {
  if (library.companyDefaults[purpose] === sheetSize) return library;
  if (!hasReviewedTitleBlock(library.companyItems, sheetSize)) {
    throw new Error(`Approve a company title-block mapping for ${sheetSize} before making it a company default.`);
  }
  return {
    ...library,
    companyDefaults: { ...library.companyDefaults, [purpose]: sheetSize },
    auditTrail: [
      newAuditEntry(
        'Company sheet-size default changed',
        `${purpose} changed to ${sheetSize} after an approved company title-block mapping was available.`,
      ),
      ...library.auditTrail,
    ],
  };
}

export function approveCadReviewCandidate(
  library: CadStandardsLibrary,
  candidateId: string,
  targetScope: 'company' | 'project',
  additionalFields: CadLibraryField[] = [],
  categoryOverride?: CadStandardCategory,
): CadStandardsLibrary {
  const candidate = library.reviewCandidates.find((entry) => entry.id === candidateId);
  if (!candidate || candidate.status !== 'needs-review') {
    throw new Error('The selected source mapping is no longer awaiting review.');
  }
  if (targetScope === 'company' && candidate.proposedScope !== 'company') {
    throw new Error('Only a source classified for the Legends Library can be approved there.');
  }
  if (targetScope === 'project' && candidate.proposedScope === 'company') {
    throw new Error('Legends Library source mappings must be approved to the Legends Library.');
  }
  if (categoryOverride && !(
    candidate.item.sourceKind === 'extracted-dwg' &&
    ['symbol', 'directionArrow'].includes(candidate.item.category) &&
    ['symbol', 'directionArrow'].includes(categoryOverride)
  )) {
    throw new Error('Only an extracted CAD block can be reviewed as a Direction Arrow or a standard symbol.');
  }
  const category = categoryOverride ?? candidate.item.category;
  let fields = [
    ...candidate.item.fields.filter((field) =>
      !additionalFields.some((extra) => extra.label === field.label),
    ),
    ...additionalFields,
  ];
  if (category === 'directionArrow') {
    fields = fields.filter((field) =>
      !['Fallback category', 'Target CAD layer', 'Wipeout mask boundary'].includes(field.label),
    );
  }
  if (
    category === 'symbol' &&
    candidate.item.sourceKind === 'extracted-dwg' &&
    (!fields.some((field) => field.label === 'Fallback category' && field.value.trim()) ||
      !fields.some((field) => field.label === 'Block asset ID' && field.value.trim()))
  ) {
    throw new Error('A fallback category and locally extracted block file are required before approving this symbol.');
  }
  if (
    category === 'symbol' &&
    candidate.item.sourceKind === 'extracted-dwg' &&
    (fields.find((field) => field.label === 'Fallback category')?.value.trim().toLowerCase() === 'valve')
  ) {
    const mask = fields.find((field) => field.label === 'Wipeout mask boundary')?.value ?? '';
    try {
      parseValveMaskBoundary(mask);
    } catch (error) {
      throw new Error(
        `A reviewed valve-body mask outline is required before approving this valve. ${
          error instanceof Error ? error.message : 'Check the X,Y point list.'
        }`,
      );
    }
  }
  if (category === 'symbol' && candidate.item.sourceKind === 'extracted-dwg') {
    const targetLayer = fields.find((field) => field.label === 'Target CAD layer')?.value.trim() ?? '';
    const sourceDiscipline = fields.find((field) => field.label === 'Source discipline')?.value.trim() ?? '';
    const targetItems = targetScope === 'company'
      ? library.companyItems
      : [
          ...(candidate.projectId ? library.projects[candidate.projectId]?.items ?? [] : []),
          ...library.companyItems,
        ];
    const compatibleLayer = targetItems.some((item) => {
      if (item.category !== 'layer' || item.sourceKind !== 'extracted-dwg' ||
        item.reviewStatus !== 'reviewed') return false;
      const layerName = item.fields.find((field) => field.label === 'CAD name')?.value.trim() ?? '';
      const layerDiscipline = item.fields.find((field) => field.label === 'Source discipline')?.value.trim() ?? '';
      const disciplineMatches = sourceDiscipline === 'Shared'
        ? layerDiscipline === 'Shared'
        : layerDiscipline === 'Shared' || layerDiscipline === sourceDiscipline;
      return targetLayer && targetLayer.toUpperCase() !== '0' &&
        layerName.toLowerCase() === targetLayer.toLowerCase() &&
        disciplineMatches;
    });
    if (!compatibleLayer) {
      throw new Error('Approve a compatible non-zero CAD layer before approving this symbol. Layer 0 cannot be used for block placement.');
    }
  }

  const reviewed: CadLibraryItem = {
    ...candidate.item,
    category,
    fields,
    scope: targetScope,
    reviewStatus: 'reviewed',
    canPromote: false,
    ...(targetScope === 'project'
      ? { projectId: candidate.projectId, projectName: candidate.projectName }
      : { projectId: undefined, projectName: undefined }),
  };
  let companyItems = library.companyItems;
  let projects = library.projects;
  if (targetScope === 'company') {
    companyItems = [
      ...library.companyItems.filter((item) => item.id !== reviewed.id),
      reviewed,
    ];
  } else {
    const projectId = candidate.projectId;
    const projectName = candidate.projectName;
    if (!projectId || !projectName) throw new Error('The isolated project scope is not available for this mapping.');
    const existing = library.projects[projectId] ?? { projectName, defaults: {}, items: [] };
    projects = {
      ...library.projects,
      [projectId]: {
        ...existing,
        projectName,
        items: [...existing.items.filter((item) => item.id !== reviewed.id), reviewed],
      },
    };
  }

  const reviewCandidates = library.reviewCandidates.map((entry) =>
    entry.id === candidateId ? { ...entry, status: 'approved' as const } : entry,
  );
  const scopeLabel = targetScope === 'company' ? 'Legends Library' : `isolated ${candidate.projectName} library`;
  return {
    ...library,
    companyItems,
    projects,
    reviewCandidates,
    auditTrail: [
      newAuditEntry('Source mapping approved', `${category} mapping ${candidate.item.name} was approved to ${scopeLabel}.`, candidate.projectName),
      ...library.auditTrail,
    ],
  };
}

export type CategorizedSourceApprovalResult = {
  library: CadStandardsLibrary;
  approvedLayers: number;
  approvedSymbols: number;
  skipped: {
    unsupportedLayer: number;
    ambiguousLayer: number;
    missingAsset: number;
    missingLayer: number;
    invalidCandidate: number;
  };
};

export const APPROVABLE_SOURCE_LAYERS: Record<string, { layerName: string; fallbackCategory: string }> = {
  EQUIP: { layerName: 'EQUIP', fallbackCategory: 'equipment' },
  F_EQUIP: { layerName: 'f_Equip', fallbackCategory: 'equipment' },
  F_INST: { layerName: 'f_Inst', fallbackCategory: 'instrument' },
  F_PIPE_INLINE: { layerName: 'f_Pipe_Inline', fallbackCategory: 'inline component' },
};

function candidateField(candidate: CadReviewCandidate, label: string): string {
  return candidate.item.fields.find((field) => field.label === label)?.value.trim() ?? '';
}

function withField(fields: CadLibraryField[], label: string, value: string): CadLibraryField[] {
  return [
    ...fields.filter((field) => field.label !== label),
    { label, value },
  ];
}

function extractedSourceLayers(candidate: CadReviewCandidate): string[] {
  const details = candidateField(candidate, 'Extracted details');
  const detailLayer = details.match(/(?:^|;)sourceLayer=([^;]*)/i)?.[1];
  const value = detailLayer ?? candidateField(candidate, 'Source insert layer(s)');
  return [...new Set(value.split(',').map((layer) => layer.trim().toUpperCase()).filter(Boolean))];
}

function sourceLayerName(item: CadLibraryItem): string {
  return item.fields.find((field) => field.label === 'CAD name')?.value.trim() ?? '';
}

function sourceDrawingId(item: CadLibraryItem): string {
  return item.fields.find((field) => field.label === 'Source drawing ID')?.value.trim() ?? '';
}

function extractedDetails(item: CadLibraryItem): string {
  return item.fields.find((field) => field.label === 'Extracted details')?.value.trim() ?? '';
}

function sourceDiscipline(item: CadLibraryItem): string {
  return item.fields.find((field) => field.label === 'Source discipline')?.value.trim() ?? '';
}

function isSharedCompanyLayer(item: CadLibraryItem, layerName: string): boolean {
  return item.category === 'layer' &&
    item.sourceKind === 'extracted-dwg' &&
    item.reviewStatus === 'reviewed' &&
    item.scope === 'company' &&
    sourceLayerName(item).toUpperCase() === layerName.toUpperCase() &&
    sourceDiscipline(item).toUpperCase() === 'SHARED';
}

/**
 * Approves only inserted symbol records whose extracted sourceLayer identifies
 * an explicitly supported placement layer. Internal, unknown, and ambiguous
 * layers remain pending. This is used only after the user explicitly chooses
 * the local batch-approval action.
 */
export function approveCategorizedSourceCandidates(
  library: CadStandardsLibrary,
  sourceIds: string[],
  availableBlockAssetIds: ReadonlySet<string>,
): CategorizedSourceApprovalResult {
  const selectedSources = new Set(sourceIds);
  const skipped = {
    unsupportedLayer: 0,
    ambiguousLayer: 0,
    missingAsset: 0,
    missingLayer: 0,
    invalidCandidate: 0,
  };
  const initiallyPending = library.reviewCandidates.filter((candidate) =>
    candidate.status === 'needs-review' &&
    candidate.proposedScope === 'company' &&
    selectedSources.has(candidate.sourceGroup),
  );
  const layerCounts = new Map<string, { sourceId: string; layerName: string }>();
  const eligibleSymbols: Array<{
    candidateId: string;
    sourceId: string;
    layerKey: string;
    fallbackCategory: string;
    blockAssetId: string;
  }> = [];

  for (const candidate of initiallyPending) {
    if (candidate.item.category !== 'symbol' || candidate.item.sourceKind !== 'extracted-dwg') continue;
    const layers = extractedSourceLayers(candidate);
    if (layers.length !== 1) {
      skipped.ambiguousLayer += layers.length > 1 ? 1 : 0;
      skipped.unsupportedLayer += layers.length === 0 ? 1 : 0;
      continue;
    }
    const normalizedLayer = layers[0].toUpperCase();
    const profile = APPROVABLE_SOURCE_LAYERS[normalizedLayer];
    if (!profile) {
      skipped.unsupportedLayer += 1;
      continue;
    }
    const blockAssetId = candidateField(candidate, 'Block asset ID');
    if (!blockAssetId || !availableBlockAssetIds.has(blockAssetId)) {
      skipped.missingAsset += 1;
      continue;
    }
    const layerKey = `${candidate.sourceGroup}|${normalizedLayer}`;
    layerCounts.set(layerKey, { sourceId: candidate.sourceGroup, layerName: profile.layerName });
    eligibleSymbols.push({
      candidateId: candidate.id,
      sourceId: candidate.sourceGroup,
      layerKey,
      fallbackCategory: profile.fallbackCategory,
      blockAssetId,
    });
  }

  let updated = library;
  const approvedLayerNames = new Map<string, string>();
  let approvedLayers = 0;

  for (const [layerKey, source] of layerCounts) {
    const existingSourceLayer = updated.companyItems.find((item) =>
      item.category === 'layer' &&
      item.sourceKind === 'extracted-dwg' &&
      item.reviewStatus === 'reviewed' &&
      sourceDrawingId(item) === source.sourceId &&
      sourceLayerName(item).toUpperCase() === source.layerName.toUpperCase(),
    );

    if (existingSourceLayer) {
      const promoted = {
        ...existingSourceLayer,
        fields: withField(existingSourceLayer.fields, 'Source discipline', 'Shared'),
      };
      updated = {
        ...updated,
        companyItems: updated.companyItems.map((item) =>
          item.id === existingSourceLayer.id ? promoted : item,
        ),
        reviewCandidates: updated.reviewCandidates.map((candidate) =>
          candidate.id === existingSourceLayer.id ? { ...candidate, item: promoted } : candidate,
        ),
      };
      if (sourceDiscipline(existingSourceLayer).toUpperCase() !== 'SHARED') approvedLayers += 1;
      approvedLayerNames.set(layerKey, sourceLayerName(promoted));
      continue;
    }

    const layerCandidate = updated.reviewCandidates.find((candidate) =>
      candidate.status === 'needs-review' &&
      candidate.proposedScope === 'company' &&
      candidate.sourceGroup === source.sourceId &&
      candidate.item.category === 'layer' &&
      candidate.item.sourceKind === 'extracted-dwg' &&
      sourceLayerName(candidate.item).toUpperCase() === source.layerName.toUpperCase(),
    );
    const existingSharedLayer = updated.companyItems.find((item) =>
      isSharedCompanyLayer(item, source.layerName),
    );
    if (existingSharedLayer) {
      const sourceDetails = layerCandidate ? extractedDetails(layerCandidate.item) : '';
      const approvedDetails = extractedDetails(existingSharedLayer);
      if (!layerCandidate || (sourceDetails && sourceDetails === approvedDetails)) {
        approvedLayerNames.set(layerKey, sourceLayerName(existingSharedLayer));
        continue;
      }
      skipped.invalidCandidate += 1;
      continue;
    }
    if (!layerCandidate) {
      skipped.missingLayer += 1;
      continue;
    }

    try {
      updated = approveCadReviewCandidate(
        updated,
        layerCandidate.id,
        'company',
        [{ label: 'Source discipline', value: 'Shared' }],
      );
      const approvedLayer = updated.companyItems.find((item) => item.id === layerCandidate.item.id);
      const actualName = approvedLayer ? sourceLayerName(approvedLayer) : sourceLayerName(layerCandidate.item);
      approvedLayerNames.set(layerKey, actualName);
      approvedLayers += 1;
    } catch {
      skipped.invalidCandidate += 1;
    }
  }

  let approvedSymbols = 0;
  for (const symbol of eligibleSymbols) {
    const targetLayer = approvedLayerNames.get(symbol.layerKey);
    if (!targetLayer) {
      skipped.missingLayer += 1;
      continue;
    }
    try {
      updated = approveCadReviewCandidate(updated, symbol.candidateId, 'company', [
        { label: 'Source discipline', value: 'Shared' },
        { label: 'Fallback category', value: symbol.fallbackCategory },
        { label: 'Target CAD layer', value: targetLayer },
      ]);
      approvedSymbols += 1;
    } catch {
      skipped.invalidCandidate += 1;
    }
  }

  if (approvedLayers || approvedSymbols) {
    updated = {
      ...updated,
      auditTrail: [
        newAuditEntry(
          'Categorized CAD source batch approved',
          `${approvedLayers} placement layer(s) and ${approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use.`,
        ),
        ...library.auditTrail,
      ],
    };
  }

  return { library: updated, approvedLayers, approvedSymbols, skipped };
}

export function updateReviewedCadLibraryItem(
  library: CadStandardsLibrary,
  itemId: string,
  additionalFields: CadLibraryField[],
): CadStandardsLibrary {
  const companyItem = library.companyItems.find((item) => item.id === itemId);
  const projectEntry = Object.entries(library.projects).find(([, project]) =>
    project.items.some((item) => item.id === itemId),
  );
  const current = companyItem ?? projectEntry?.[1].items.find((item) => item.id === itemId);
  if (!current || current.reviewStatus !== 'reviewed') {
    throw new Error('The selected approved CAD mapping is no longer available.');
  }
  if (current.category !== 'symbol' || current.sourceKind !== 'extracted-dwg') {
    throw new Error('Only reviewed extracted symbol mappings can be updated here.');
  }
  const fields = [
    ...current.fields.filter((field) =>
      !additionalFields.some((extra) => extra.label === field.label),
    ),
    ...additionalFields,
  ];
  if (fields.find((field) => field.label === 'Fallback category')?.value.trim().toLowerCase() === 'valve') {
    try {
      parseValveMaskBoundary(fields.find((field) => field.label === 'Wipeout mask boundary')?.value ?? '');
    } catch (error) {
      throw new Error(
        `A reviewed valve-body mask outline is required. ${
          error instanceof Error ? error.message : 'Check the X,Y point list.'
        }`,
      );
    }
  }

  const updated = { ...current, fields };
  const companyItems = companyItem
    ? library.companyItems.map((item) => item.id === itemId ? updated : item)
    : library.companyItems;
  const projects = projectEntry
    ? {
        ...library.projects,
        [projectEntry[0]]: {
          ...projectEntry[1],
          items: projectEntry[1].items.map((item) => item.id === itemId ? updated : item),
        },
      }
    : library.projects;
  return {
    ...library,
    companyItems,
    projects,
    auditTrail: [
      newAuditEntry(
        'Reviewed valve mask updated',
        `The approved symbol mapping ${current.name} received a reviewed Wipeout mask outline.`,
        current.projectName,
      ),
      ...library.auditTrail,
    ],
  };
}

export function dismissCadReviewCandidate(
  library: CadStandardsLibrary,
  candidateId: string,
): CadStandardsLibrary {
  const candidate = library.reviewCandidates.find((entry) => entry.id === candidateId);
  if (!candidate || candidate.status !== 'needs-review') {
    throw new Error('The selected source mapping is no longer awaiting review.');
  }
  return {
    ...library,
    reviewCandidates: library.reviewCandidates.map((entry) =>
      entry.id === candidateId ? { ...entry, status: 'dismissed' as const } : entry,
    ),
    auditTrail: [
      newAuditEntry('Source mapping dismissed', `${candidate.item.category} mapping ${candidate.item.name} was dismissed from the review queue.`, candidate.projectName),
      ...library.auditTrail,
    ],
  };
}

export function saveProjectCadDefault(
  library: CadStandardsLibrary,
  projectId: string,
  projectName: string,
  purpose: CadPurpose,
  sheetSize: CadSheetSize,
): CadStandardsLibrary {
  if (!projectId.trim() || !projectName.trim()) {
    throw new Error('Choose a project before saving its title-block override.');
  }
  const existing = library.projects[projectId] ?? {
    projectName,
    defaults: {},
    items: [],
  };
  const defaults = { ...existing.defaults, [purpose]: sheetSize };
  const sourceItem = [
    ...(library.projects[projectId]?.items ?? []),
    ...library.companyItems,
  ].find((item) =>
    item.category === 'titleBlock' &&
    item.reviewStatus === 'reviewed' &&
    (item.sheetSize === sheetSize || item.fields.some((field) =>
      field.label === 'Sheet size' && field.value === sheetSize,
    )),
  );
  if (!sourceItem) throw new Error(`Approve a title-block mapping for ${sheetSize} before saving this project default.`);

  const overrideId = `project-default-${purpose.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const overrideItem: CadLibraryItem = {
    ...sourceItem,
    id: overrideId,
    name: `${sheetSize} · ${purpose} project default`,
    summary: `Project-only choice for ${purpose}. The company default remains ${library.companyDefaults[purpose]}.`,
    scope: 'project',
    projectId,
    projectName,
    canPromote: false,
    fields: [
      ...sourceItem.fields,
      { label: 'Override purpose', value: purpose },
      { label: 'Project choice', value: sheetSize },
      { label: 'Company default', value: library.companyDefaults[purpose] },
    ],
  };
  const next: CadStandardsLibrary = {
    ...library,
    projects: {
      ...library.projects,
      [projectId]: {
        projectName,
        defaults,
        items: [
          ...existing.items.filter((item) => item.id !== overrideId),
          overrideItem,
        ],
      },
    },
    auditTrail: [
      newAuditEntry(
        'Project title-block override saved',
        `${purpose} set to ${sheetSize}; company default remains ${library.companyDefaults[purpose]}. Other project libraries are unchanged.`,
        projectName,
      ),
      ...library.auditTrail,
    ],
  };
  return next;
}

export function promoteProjectCadDefault(
  library: CadStandardsLibrary,
  projectId: string,
  purpose: CadPurpose,
): CadStandardsLibrary {
  const project = library.projects[projectId];
  const sheetSize = project?.defaults[purpose];
  if (!project || !sheetSize) {
    throw new Error(`There is no ${purpose} override to promote from this project.`);
  }
  const projects = { ...library.projects };
  const defaults = { ...project.defaults };
  delete defaults[purpose];
  projects[projectId] = {
    ...project,
    defaults,
    items: project.items.filter(
      (item) => item.id !== `project-default-${purpose.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    ),
  };
  return {
    ...library,
    companyDefaults: { ...library.companyDefaults, [purpose]: sheetSize },
    projects,
    auditTrail: [
      newAuditEntry(
        'Project default explicitly promoted to company',
        `${project.projectName} ${purpose} choice ${sheetSize} is now the company default. The originating project returned to inheritance.`,
        project.projectName,
      ),
      ...library.auditTrail,
    ],
  };
}

export function saveApprovedCadMapping(
  library: CadStandardsLibrary,
  projectId: string,
  projectName: string,
  mapping: ApprovedCadMapping,
): CadStandardsLibrary {
  if (mapping.reviewStatus !== 'reviewed') {
    throw new Error('Only a human-reviewed mapping can be saved to a project library.');
  }
  if (!projectId.trim() || !projectName.trim() || !mapping.id.trim() || !mapping.sourceFile.trim()) {
    throw new Error('Project, mapping, and source identifiers are required.');
  }
  const existing = library.projects[projectId] ?? {
    projectName,
    defaults: {},
    items: [],
  };
  const item: CadLibraryItem = {
    id: mapping.id,
    category: mapping.category,
    name: mapping.name,
    summary: mapping.summary,
    sourceFile: mapping.sourceFile,
    sourceKind: mapping.sourceKind,
    scope: 'project',
    reviewStatus: mapping.reviewStatus,
    projectId,
    projectName,
    canPromote: mapping.sourceKind === 'approved-source-drawing',
    fields: mapping.fields,
  };
  return {
    ...library,
    projects: {
      ...library.projects,
      [projectId]: {
        ...existing,
        projectName,
        items: [...existing.items.filter((entry) => entry.id !== item.id), item],
      },
    },
    auditTrail: [
      newAuditEntry(
        'Reviewed mapping saved to project library',
        `${mapping.name} saved in ${projectName}; the Legends Library and other projects were not changed${mapping.sourceKind === 'synthetic-demo' ? ' (synthetic preview item; Legends Library promotion disabled)' : ''}.`,
        projectName,
      ),
      ...library.auditTrail,
    ],
  };
}

export function promoteProjectCadItem(
  library: CadStandardsLibrary,
  projectId: string,
  itemId: string,
): CadStandardsLibrary {
  const project = library.projects[projectId];
  const item = project?.items.find((entry) => entry.id === itemId);
  if (!project || !item) throw new Error('The selected project library item no longer exists.');
  if (
    !item.canPromote ||
    item.reviewStatus !== 'reviewed' ||
    item.sourceKind !== 'approved-source-drawing' ||
    !['symbol', 'legend'].includes(item.category)
  ) {
    throw new Error('Only a human-reviewed symbol or legend mapped from a real source drawing can be promoted to the Legends Library.');
  }
  const promotedId = `company-${item.id}`;
  if (library.companyItems.some((entry) => entry.id === promotedId)) {
    throw new Error('This mapping is already present in the Legends Library.');
  }
  const promoted: CadLibraryItem = {
    ...item,
    id: promotedId,
    scope: 'company',
    projectId: undefined,
    projectName: undefined,
    canPromote: false,
  };
  return {
    ...library,
    companyItems: [...library.companyItems, promoted],
    auditTrail: [
      newAuditEntry(
        'Reviewed project mapping promoted to company',
        `${item.name} from ${project.projectName} was explicitly promoted to the Legends Library from ${item.sourceFile}.`,
        project.projectName,
      ),
      ...library.auditTrail,
    ],
  };
}
