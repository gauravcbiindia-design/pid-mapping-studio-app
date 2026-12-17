import type { CadBlockGeometryDescriptor, CadBlockSourcePlacement } from '@/lib/cad-block-preview';

export type CadSourceCategory =
  | 'needs-review'
  | 'company-standard'
  | 'project-example'
  | 'markup-reference'
  | 'ignore';

export type CadSourceDiscipline = 'PFD' | 'P&ID' | 'Shared';
export type CadSourceFormat = 'DWG' | 'DXF';

export type LocalCadSource = {
  id: string;
  label: string;
  category: CadSourceCategory;
  discipline: CadSourceDiscipline;
  format?: CadSourceFormat;
  bytes: number;
  projectLabel?: string;
  /** One private source supplies global tables to every project in its discipline. */
  standardsMaster?: boolean;
};

export type NewLocalCadSource = LocalCadSource & {
  content: Uint8Array;
};

export function filterLocalCadSourcesForClient(
  sources: LocalCadSource[],
  discipline: Exclude<CadSourceDiscipline, 'Shared'>,
  clientFolderId?: string,
): LocalCadSource[] {
  return sources.filter((source) =>
    (source.discipline === discipline || source.discipline === 'Shared') &&
    (!clientFolderId || source.category === 'company-standard' || source.projectLabel === clientFolderId),
  );
}

export type LocalCadBlockAsset = {
  id: string;
  sourceId: string;
  blockName: string;
  content: Uint8Array;
  /** Legacy extraction assets are DWG; direct native DXF assets retain their real format. */
  format?: CadSourceFormat;
  previewSvg?: string | null;
  nearbyLabels?: string[];
  labelMatchSkipped?: boolean;
  labelMatchAmbiguous?: boolean;
  sourcePlacements?: CadBlockSourcePlacement[];
  geometryDescriptor?: CadBlockGeometryDescriptor;
};

export type TitleBlockWorkspaceType = 'PFD' | 'P&ID';

export type ProjectTitleBlockMeta = {
  projectId: string;
  workspaceType: TitleBlockWorkspaceType;
  titleBlockId: string;
  titleBlockPath: 'PROJECT_TITLE_BLOCK.dwg';
  xrefName: 'P2DWG_PROJECT_TITLE_BLOCK';
  expectedSize: { widthMm: number; heightMm: number };
  version: number;
  bytes: number;
  uploadedAt: string;
};

export type ProjectTitleBlockAsset = ProjectTitleBlockMeta & {
  content: Uint8Array;
};

type StoredCadSource = LocalCadSource & {
  content: ArrayBuffer;
  createdAt: string;
};

type StoredCadBlockAsset = Omit<LocalCadBlockAsset, 'content'> & {
  content: ArrayBuffer;
};

type StoredProjectTitleBlock = {
  projectId: string;
  workspaceType?: TitleBlockWorkspaceType;
  titleBlockId?: string;
  titleBlockPath?: 'PROJECT_TITLE_BLOCK.dwg';
  xrefName?: 'P2DWG_PROJECT_TITLE_BLOCK';
  expectedSize?: { widthMm: number; heightMm: number };
  version?: number;
  bytes: number;
  uploadedAt: string;
  content: ArrayBuffer;
};

const DATABASE_NAME = 'pid-mapping-studio-local-cad-library';
const DATABASE_VERSION = 3;
const STORE_NAME = 'source-drawings';
const BLOCK_ASSET_STORE_NAME = 'extracted-block-assets';
const PROJECT_TITLE_BLOCK_STORE_NAME = 'project-title-blocks';
export const MAX_PROJECT_TITLE_BLOCK_BYTES = 100 * 1024 * 1024;

export function validateProjectTitleBlockUpload(fileName: string, content: Uint8Array): void {
  if (!/\.dwg$/i.test(fileName.trim())) {
    throw new Error('Upload a standalone AutoCAD DWG title block. Save a DWT as DWG first.');
  }
  if (content.byteLength > MAX_PROJECT_TITLE_BLOCK_BYTES) {
    throw new Error('The project title block is larger than the 100 MB local upload limit.');
  }
  const signature = new TextDecoder().decode(content.subarray(0, 6));
  if (!/^AC10\d{2}$/.test(signature)) {
    throw new Error('This file does not have a recognized AutoCAD DWG header.');
  }
}

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('This browser does not support local drawing-library storage.'));
  }
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains(BLOCK_ASSET_STORE_NAME)) {
        database.createObjectStore(BLOCK_ASSET_STORE_NAME, { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains(PROJECT_TITLE_BLOCK_STORE_NAME)) {
        database.createObjectStore(PROJECT_TITLE_BLOCK_STORE_NAME, { keyPath: 'projectId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('The local drawing library could not be opened.'));
    request.onblocked = () => reject(new Error('The local drawing library is busy in another browser tab. Close the other tab and try again.'));
  });
}

export async function listLocalCadSources(): Promise<LocalCadSource[]> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => {
        const records = request.result as StoredCadSource[];
        resolve(records
          .map(({ id, label, category, discipline, format, bytes, projectLabel, standardsMaster }) => ({
            id, label, category, discipline: discipline ?? 'Shared', format: format ?? 'DWG', bytes,
            ...(projectLabel ? { projectLabel } : {}),
            ...(standardsMaster ? { standardsMaster: true } : {}),
          }))
          .sort((left, right) => left.label.localeCompare(right.label)));
      };
      request.onerror = () => reject(request.error ?? new Error('The local drawing library could not be read.'));
    });
  } finally {
    database.close();
  }
}

export async function getLocalCadSourceContent(id: string): Promise<Uint8Array> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(id);
      request.onsuccess = () => {
        const source = request.result as StoredCadSource | undefined;
        if (!source) {
          reject(new Error('An approved mapping refers to a source DWG that is no longer in the local library.'));
          return;
        }
        resolve(new Uint8Array(source.content));
      };
      request.onerror = () => reject(request.error ?? new Error('The local source drawing could not be read.'));
    });
  } finally {
    database.close();
  }
}

export async function saveLocalCadBlockAssets(assets: LocalCadBlockAsset[], onlyIfMissing = false): Promise<void> {
  if (!assets.length) return;
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(BLOCK_ASSET_STORE_NAME, 'readwrite');
      const store = transaction.objectStore(BLOCK_ASSET_STORE_NAME);
      for (const asset of assets) {
        const request = store.get(asset.id);
        request.onsuccess = () => {
          const previous = request.result as StoredCadBlockAsset | undefined;
          if (onlyIfMissing && previous) return;
          const record: StoredCadBlockAsset = {
            id: asset.id,
            sourceId: asset.sourceId,
            blockName: asset.blockName,
            content: asset.content.slice().buffer,
            format: asset.format ?? previous?.format ?? 'DWG',
            ...(asset.previewSvg === null
              ? {}
              : asset.previewSvg !== undefined
                ? { previewSvg: asset.previewSvg }
                : previous?.previewSvg
                  ? { previewSvg: previous.previewSvg }
                  : {}),
            ...(asset.nearbyLabels !== undefined
              ? { nearbyLabels: asset.nearbyLabels }
              : previous?.nearbyLabels
                ? { nearbyLabels: previous.nearbyLabels }
                : {}),
            ...(asset.labelMatchSkipped !== undefined
              ? { labelMatchSkipped: asset.labelMatchSkipped }
              : previous?.labelMatchSkipped !== undefined
                ? { labelMatchSkipped: previous.labelMatchSkipped }
                : {}),
            ...(asset.labelMatchAmbiguous !== undefined
              ? { labelMatchAmbiguous: asset.labelMatchAmbiguous }
              : previous?.labelMatchAmbiguous !== undefined
                ? { labelMatchAmbiguous: previous.labelMatchAmbiguous }
                : {}),
            ...(asset.sourcePlacements !== undefined
              ? { sourcePlacements: asset.sourcePlacements }
              : previous?.sourcePlacements
                ? { sourcePlacements: previous.sourcePlacements }
                : {}),
            ...(asset.geometryDescriptor !== undefined
              ? { geometryDescriptor: asset.geometryDescriptor }
              : previous?.geometryDescriptor
                ? { geometryDescriptor: previous.geometryDescriptor }
                : {}),
          };
          store.put(record);
        };
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('Extracted symbol blocks could not be saved locally.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Saving extracted symbol blocks was cancelled.'));
    });
  } finally {
    database.close();
  }
}

/** Read keys only, without loading every stored CAD drawing into memory. */
export async function listLocalCadBlockAssetIds(): Promise<Set<string>> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(BLOCK_ASSET_STORE_NAME, 'readonly')
        .objectStore(BLOCK_ASSET_STORE_NAME).getAllKeys();
      request.onsuccess = () => resolve(new Set(request.result.map(String)));
      request.onerror = () => reject(request.error ?? new Error('Local block availability could not be checked.'));
    });
  } finally {
    database.close();
  }
}

export async function getLocalCadBlockPreview(id: string): Promise<{
  format?: CadSourceFormat;
  previewSvg?: string;
  nearbyLabels: string[];
  labelMatchSkipped: boolean;
  labelMatchAmbiguous?: boolean;
  sourcePlacements?: CadBlockSourcePlacement[];
  geometryDescriptor?: CadBlockGeometryDescriptor;
}> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(BLOCK_ASSET_STORE_NAME, 'readonly')
        .objectStore(BLOCK_ASSET_STORE_NAME).get(id);
      request.onsuccess = () => {
        const asset = request.result as StoredCadBlockAsset | undefined;
        if (!asset) {
          resolve({ nearbyLabels: [], labelMatchSkipped: false });
          return;
        }
        resolve({
          format: asset.format ?? 'DWG',
          ...(asset.previewSvg ? { previewSvg: asset.previewSvg } : {}),
          nearbyLabels: asset.nearbyLabels ?? [],
          labelMatchSkipped: asset.labelMatchSkipped ?? false,
          ...(asset.labelMatchAmbiguous ? { labelMatchAmbiguous: true } : {}),
          ...(asset.sourcePlacements ? { sourcePlacements: asset.sourcePlacements } : {}),
          ...(asset.geometryDescriptor ? { geometryDescriptor: asset.geometryDescriptor } : {}),
        });
      };
      request.onerror = () => reject(request.error ?? new Error('The local block preview could not be read.'));
    });
  } finally {
    database.close();
  }
}

export async function getLocalCadBlockAsset(id: string): Promise<Uint8Array> {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(BLOCK_ASSET_STORE_NAME, 'readonly')
        .objectStore(BLOCK_ASSET_STORE_NAME).get(id);
      request.onsuccess = () => {
        const asset = request.result as StoredCadBlockAsset | undefined;
        if (!asset) {
          reject(new Error('An approved symbol block is missing from this browser’s local CAD library. Re-import its extraction package.'));
          return;
        }
        resolve(new Uint8Array(asset.content));
      };
      request.onerror = () => reject(request.error ?? new Error('The approved symbol block could not be read locally.'));
    });
  } finally {
    database.close();
  }
}

async function getStoredProjectTitleBlock(projectId: string): Promise<StoredProjectTitleBlock | null> {
  if (!projectId.trim()) return null;
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(PROJECT_TITLE_BLOCK_STORE_NAME, 'readonly')
        .objectStore(PROJECT_TITLE_BLOCK_STORE_NAME).get(projectId);
      request.onsuccess = () => resolve((request.result as StoredProjectTitleBlock | undefined) ?? null);
      request.onerror = () => reject(request.error ?? new Error('The project title block could not be read locally.'));
    });
  } finally {
    database.close();
  }
}

function titleBlockMetaForWorkspace(
  record: StoredProjectTitleBlock,
  workspaceType: TitleBlockWorkspaceType,
): ProjectTitleBlockMeta {
  if (record.workspaceType && record.workspaceType !== workspaceType) {
    throw new Error(
      `This title block belongs to ${record.workspaceType}, not ${workspaceType}. Upload a separate title block for each workspace.`,
    );
  }
  return {
    projectId: record.projectId,
    workspaceType,
    titleBlockId: record.titleBlockId ?? `legacy-${record.projectId}-${record.uploadedAt}`,
    titleBlockPath: record.titleBlockPath ?? 'PROJECT_TITLE_BLOCK.dwg',
    xrefName: record.xrefName ?? 'P2DWG_PROJECT_TITLE_BLOCK',
    expectedSize: record.expectedSize ?? { widthMm: 841, heightMm: 594 },
    version: record.version ?? 1,
    bytes: record.bytes,
    uploadedAt: record.uploadedAt,
  };
}

export async function getProjectTitleBlock(
  projectId: string,
  workspaceType: TitleBlockWorkspaceType,
): Promise<ProjectTitleBlockMeta | null> {
  const record = await getStoredProjectTitleBlock(projectId);
  if (!record) return null;
  return titleBlockMetaForWorkspace(record, workspaceType);
}

export async function getProjectTitleBlockAsset(
  projectId: string,
  workspaceType: TitleBlockWorkspaceType,
): Promise<ProjectTitleBlockAsset | null> {
  const record = await getStoredProjectTitleBlock(projectId);
  if (!record) return null;
  return {
    ...titleBlockMetaForWorkspace(record, workspaceType),
    content: new Uint8Array(record.content),
  };
}

export async function saveProjectTitleBlock(
  projectId: string,
  workspaceType: TitleBlockWorkspaceType,
  fileName: string,
  content: Uint8Array,
): Promise<ProjectTitleBlockMeta> {
  if (!projectId.trim()) throw new Error('Select a project before uploading its title block.');
  if (!['PFD', 'P&ID'].includes(workspaceType)) {
    throw new Error('Choose either a PFD or P&ID workspace for this title block.');
  }
  validateProjectTitleBlockUpload(fileName, content);
  const previous = await getStoredProjectTitleBlock(projectId);
  if (previous?.workspaceType && previous.workspaceType !== workspaceType) {
    throw new Error(
      `This folder already has a ${previous.workspaceType} title block. Keep PFD and P&ID title blocks in separate workspaces.`,
    );
  }
  const uploadedAt = new Date().toISOString();
  const version = (previous?.version ?? (previous ? 1 : 0)) + 1;
  const record: StoredProjectTitleBlock = {
    projectId,
    workspaceType,
    titleBlockId: globalThis.crypto?.randomUUID?.() ?? `title-block-${Date.now()}`,
    titleBlockPath: 'PROJECT_TITLE_BLOCK.dwg',
    xrefName: 'P2DWG_PROJECT_TITLE_BLOCK',
    expectedSize: { widthMm: 841, heightMm: 594 },
    version,
    bytes: content.byteLength,
    uploadedAt,
    content: content.slice().buffer,
  };
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(PROJECT_TITLE_BLOCK_STORE_NAME, 'readwrite');
      transaction.objectStore(PROJECT_TITLE_BLOCK_STORE_NAME).put(record);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('The project title block could not be saved locally.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Saving the project title block was cancelled.'));
    });
  } finally {
    database.close();
  }
  return {
    ...titleBlockMetaForWorkspace(record, workspaceType),
  };
}

export async function deleteProjectTitleBlock(
  projectId: string,
  workspaceType: TitleBlockWorkspaceType,
): Promise<void> {
  if (!projectId.trim()) return;
  const existing = await getStoredProjectTitleBlock(projectId);
  if (existing?.workspaceType && existing.workspaceType !== workspaceType) {
    throw new Error(`This title block belongs to ${existing.workspaceType}; it was not removed from the ${workspaceType} workspace.`);
  }
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(PROJECT_TITLE_BLOCK_STORE_NAME, 'readwrite');
      transaction.objectStore(PROJECT_TITLE_BLOCK_STORE_NAME).delete(projectId);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('The project title block could not be removed locally.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Removing the project title block was cancelled.'));
    });
  } finally {
    database.close();
  }
}

export async function saveLocalCadSources(sources: NewLocalCadSource[]): Promise<void> {
  if (!sources.length) return;
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      for (const source of sources) {
        const exactBuffer = source.content.slice().buffer;
        const { content: _content, ...metadata } = source;
        store.put({ ...metadata, content: exactBuffer, createdAt: new Date().toISOString() } satisfies StoredCadSource);
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('The local drawing library could not be saved.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('The local drawing library save was cancelled.'));
    });
  } finally {
    database.close();
  }
}

export async function updateLocalCadSource(
  id: string,
  updates: Pick<LocalCadSource, 'category' | 'discipline' | 'projectLabel' | 'standardsMaster'>,
): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(id);
      request.onsuccess = () => {
        const current = request.result as StoredCadSource | undefined;
        if (!current) {
          transaction.abort();
          reject(new Error('That source drawing is no longer in the local library.'));
          return;
        }
        store.put({
          ...current,
          ...updates,
          standardsMaster: updates.category === 'company-standard' && current.format === 'DXF'
            ? updates.standardsMaster ?? current.standardsMaster : false,
          projectLabel: updates.projectLabel?.trim() || undefined,
        });
      };
      request.onerror = () => reject(request.error ?? new Error('The source drawing could not be updated.'));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('The source drawing update failed.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('The source drawing update was cancelled.'));
    });
  } finally {
    database.close();
  }
}
