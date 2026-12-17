import { useEffect, useMemo, useState } from 'react';
import { unzipSync } from 'fflate';
import {
  AlertTriangle, Archive, Check, ClipboardCheck, Database, Download, FileCode2, FileText,
  HardDrive, Loader2, Save, Upload,
} from 'lucide-react';
import { Link } from 'wouter';
import {
  approveCategorizedSourceCandidates,
  CAD_STANDARDS_CHANGED_EVENT,
  loadCadStandardsLibrary,
  saveCadStandardsLibrary,
} from '@/lib/cad-standards';
import type { CadReviewCandidate, CadStandardCategory } from '@/lib/cad-standards';
import { buildLocalCadExtractorPackage } from '@/lib/local-cad-extractor';
import { repairDxfBytes } from '@/lib/dxf-source-repair';
import { recoverCadSourceLayerEvidence } from '@/lib/cad-source-layer-recovery';
import { cadSourceReviewStatus, prepareDirectDxfImport } from '@/lib/cad-direct-dxf-import';
import GeometryMatchReviewPanel from '@/pages/geometry-match-review-panel';
import {
  buildCadBlockPreviews, isDirectionArrowBlockName,
  type CadBlockPreviewVisual,
} from '@/lib/cad-block-preview';
import {
  filterLocalCadSourcesForClient,
  getLocalCadBlockAsset,
  getLocalCadSourceContent,
  listLocalCadSources,
  listLocalCadBlockAssetIds,
  saveLocalCadBlockAssets,
  saveLocalCadSources,
  updateLocalCadSource,
} from '@/lib/local-cad-sources';
import type {
  CadSourceCategory,
  CadSourceDiscipline,
  CadSourceFormat,
  LocalCadBlockAsset,
  LocalCadSource,
  NewLocalCadSource,
} from '@/lib/local-cad-sources';

type StagedDrawing = NewLocalCadSource & {
  reviewFilename: string;
};

type StagedPdf = {
  id: string;
  label: string;
  file: File;
};

type SourceEdit = Pick<LocalCadSource, 'category' | 'discipline' | 'projectLabel' | 'standardsMaster'>;

const MAX_ARCHIVE_BYTES = 250 * 1024 * 1024;
const MAX_SOURCE_BYTES = 500 * 1024 * 1024;

type ExtractedKind = 'BLOCK' | 'LAYER' | 'TEXT_STYLE' | 'LINETYPE' | 'DIMENSION_STYLE';
const CATEGORY_LABELS: Record<CadSourceCategory, string> = {
  'needs-review': 'Needs review',
  'company-standard': 'Legends Library standard',
  'project-example': 'Project example',
  'markup-reference': 'Markup reference',
  ignore: 'Do not use',
};

function categoryLabel(category: CadSourceCategory, clientFolderId?: string): string {
  return clientFolderId && category === 'project-example'
    ? 'Client-specific library source'
    : CATEGORY_LABELS[category];
}

function makeId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `source-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function archiveBasename(entryPath: string): string {
  const basename = entryPath.replace(/\\/g, '/').split('/').pop() ?? '';
  const readableName = basename
    .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim()
    .slice(0, 180);
  return readableName || 'Unnamed CAD drawing';
}

export default function LocalCadLibraryPanel({
  onAddPdfs,
  discipline,
  clientFolderId,
  clientFolderLabel,
}: {
  onAddPdfs: (files: File[]) => void;
  discipline: Exclude<CadSourceDiscipline, 'Shared'>;
  clientFolderId?: string;
  clientFolderLabel?: string;
}) {
  const [sources, setSources] = useState<LocalCadSource[]>([]);
  const [sourceEdits, setSourceEdits] = useState<Record<string, SourceEdit>>({});
  const [stagedDrawings, setStagedDrawings] = useState<StagedDrawing[]>([]);
  const [stagedPdfs, setStagedPdfs] = useState<StagedPdf[]>([]);
  const [archiveSummary, setArchiveSummary] = useState('');
  const [archiveMessage, setArchiveMessage] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [pdfsAdded, setPdfsAdded] = useState(false);
  const [pendingReviewCount, setPendingReviewCount] = useState(() => {
    try {
      return loadCadStandardsLibrary().reviewCandidates.filter((candidate) => candidate.status === 'needs-review').length;
    } catch {
      return 0;
    }
  });
  const [isPreparingExtractor, setIsPreparingExtractor] = useState(false);
  const [extractionSourceId, setExtractionSourceId] = useState('');
  const [isImportingExtraction, setIsImportingExtraction] = useState(false);
  const [isApprovingCategorized, setIsApprovingCategorized] = useState(false);
  const [libraryRevision, setLibraryRevision] = useState(0);
  const [directImportSkips, setDirectImportSkips] = useState<Array<{ blockName: string; reason: string }>>([]);
  useEffect(() => {
    const refresh = () => setLibraryRevision((revision) => revision + 1);
    window.addEventListener(CAD_STANDARDS_CHANGED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener(CAD_STANDARDS_CHANGED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  const sourceStatuses = useMemo(() => {
    try {
      const library = loadCadStandardsLibrary();
      return Object.fromEntries(sources.map((source) => [source.id, cadSourceReviewStatus(library, source.id)]));
    } catch {
      return {};
    }
  }, [sources, libraryRevision]);

  useEffect(() => {
    void listLocalCadSources()
      .then((loaded) => {
        setSources(loaded);
        setSourceEdits(Object.fromEntries(loaded.map((source) => [source.id, {
          category: source.category,
          discipline: source.discipline,
          projectLabel: source.projectLabel,
        }])));
      })
      .catch((error: unknown) => {
        setStorageError(error instanceof Error ? error.message : 'The local CAD library could not be opened.');
      });
  }, []);

  const visibleSources = useMemo(
    () => filterLocalCadSourcesForClient(sources, discipline, clientFolderId),
    [sources, discipline, clientFolderId],
  );
  const eligibleSources = useMemo(() => visibleSources.filter((source) =>
    source.category === 'company-standard' ||
    (Boolean(clientFolderId) && source.category === 'project-example' && source.projectLabel === clientFolderId),
  ), [visibleSources, clientFolderId]);
  useEffect(() => {
    if (eligibleSources.some((source) => source.id === extractionSourceId)) return;
    setExtractionSourceId(eligibleSources[0]?.id ?? '');
  }, [eligibleSources, extractionSourceId]);
  const categoryCounts = useMemo(() => visibleSources.reduce<Record<CadSourceCategory, number>>((counts, source) => {
    counts[source.category] += 1;
    return counts;
  }, {
    'needs-review': 0,
    'company-standard': 0,
    'project-example': 0,
    'markup-reference': 0,
    ignore: 0,
  }), [visibleSources]);
  const stagingScopeMismatch = stagedDrawings.some((drawing) =>
    clientFolderId ? drawing.projectLabel !== clientFolderId : Boolean(drawing.projectLabel),
  );

  const readArchive = async (file: File) => {
    setIsReading(true);
    setArchiveMessage('');
    setStorageError('');
    setArchiveSummary('');
    setPdfsAdded(false);
    setStagedDrawings([]);
    setStagedPdfs([]);
    try {
      if (file.size > MAX_ARCHIVE_BYTES) {
        throw new Error('The archive is larger than the 250 MB limit for this local test.');
      }
      const entries = unzipSync(new Uint8Array(await file.arrayBuffer()));
      const allFiles = Object.entries(entries).filter(([path]) => !path.endsWith('/'));
      const drawingEntries = allFiles.filter(([path]) =>
        /\.(dwg|dxf)$/i.test(path) && !/_OVERVIEW\.dxf$/i.test(path));
      const pdfEntries = allFiles.filter(([path]) => /\.pdf$/i.test(path));
      const backupCount = allFiles.filter(([path]) => /\.bak$/i.test(path)).length;
      const totalSourceBytes = [...drawingEntries, ...pdfEntries]
        .reduce((total, [, bytes]) => total + bytes.byteLength, 0);
      if (totalSourceBytes > MAX_SOURCE_BYTES) {
        throw new Error('The PDF and CAD source files together exceed the 500 MB local test limit.');
      }
      if (drawingEntries.length === 0 && pdfEntries.length === 0) {
        throw new Error('No PDF, DWG, or source DXF files were found in this ZIP. Overview DXFs and other file types are not saved as source drawings.');
      }

      const nextDrawings = drawingEntries.map(([path, bytes], index) => ({
        id: makeId(),
        label: `Source CAD ${String(sources.length + index + 1).padStart(3, '0')}`,
        reviewFilename: archiveBasename(path),
        category: 'needs-review' as const,
        discipline,
        format: /\.dxf$/i.test(path) ? 'DXF' as CadSourceFormat : 'DWG' as CadSourceFormat,
        projectLabel: clientFolderId ?? '',
        bytes: bytes.byteLength,
        content: bytes,
      }));
      const nextPdfs = pdfEntries.map(([, bytes], index) => ({
        id: makeId(),
        label: `PDF ${String(index + 1).padStart(2, '0')}`,
        file: new File([bytes], `SOURCE_${String(index + 1).padStart(2, '0')}.pdf`, { type: 'application/pdf' }),
      }));

      setStagedDrawings(nextDrawings);
      setStagedPdfs(nextPdfs);
      setArchiveSummary(
        `Found ${drawingEntries.length} CAD drawing file(s) and ${pdfEntries.length} PDF file(s). ${backupCount} backup file(s) ignored.`,
      );
      if (drawingEntries.length) {
        setArchiveMessage('Assign a use to each CAD drawing before saving it. ZIP filenames are shown only during review; the saved library keeps generic source IDs.');
      } else {
        setArchiveMessage('No CAD drawings to add. You can add the extracted PDF to the conversion queue.');
      }
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'The ZIP could not be read. Check that it is not damaged or password-protected.');
    } finally {
      setIsReading(false);
    }
  };

  const readCadFiles = async (files: File[]) => {
    setStorageError('');
    setArchiveSummary('');
    setArchiveMessage('');
    setStagedDrawings([]);
    setStagedPdfs([]);
    setPdfsAdded(false);
    const cadFiles = files.filter((file) => /\.(dwg|dxf)$/i.test(file.name) && !/_OVERVIEW\.dxf$/i.test(file.name));
    if (cadFiles.length !== files.length) {
      setStorageError('Choose source DWG/DXF files only. Overview DXFs are not source drawings.');
      return;
    }
    const totalBytes = cadFiles.reduce((total, file) => total + file.size, 0);
    if (totalBytes > MAX_SOURCE_BYTES) {
      setStorageError('The selected CAD source files exceed the 500 MB local test limit.');
      return;
    }
    if (!cadFiles.length) {
      setStorageError('Choose at least one DWG or DXF source drawing.');
      return;
    }

    setIsReading(true);
    try {
      const staged = await Promise.all(cadFiles.map(async (file, index) => ({
        id: makeId(),
        label: `Source CAD ${String(sources.length + index + 1).padStart(3, '0')}`,
        reviewFilename: archiveBasename(file.name),
        category: 'needs-review' as const,
        discipline,
        format: /\.dxf$/i.test(file.name) ? 'DXF' as CadSourceFormat : 'DWG' as CadSourceFormat,
        projectLabel: clientFolderId ?? '',
        bytes: file.size,
        content: new Uint8Array(await file.arrayBuffer()),
      })));
      setStagedDrawings(staged);
      setArchiveSummary(`Prepared ${staged.length} CAD source file(s) for local review.`);
      setArchiveMessage('Choose the correct discipline and local library category for each file. Filenames are discarded when saved.');
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'The CAD files could not be read locally.');
    } finally {
      setIsReading(false);
    }
  };

  const saveStagedDrawings = async () => {
    if (stagingScopeMismatch) {
      setStorageError('The selected client folder changed after these files were staged. Re-select the original client folder or add the files again.');
      return;
    }
    if (stagedDrawings.some((drawing) => drawing.category === 'needs-review')) {
      setStorageError('Choose a category for every CAD drawing before saving the library.');
      return;
    }
    if (stagedDrawings.some((drawing) =>
      ['project-example', 'markup-reference'].includes(drawing.category) && !drawing.projectLabel?.trim(),
    )) {
      setStorageError('Enter a neutral project code for every project example and markup reference.');
      return;
    }
    setIsSaving(true);
    setStorageError('');
    try {
      let repairCount = 0;
      const toSave = stagedDrawings
        .filter((drawing) => drawing.category !== 'ignore')
        .map((drawing) => {
          const checked = drawing.format === 'DXF' ? repairDxfBytes(drawing.content) : null;
          repairCount += checked?.repairs.length ?? 0;
          return {
            id: drawing.id,
            label: drawing.label,
            category: drawing.category,
            discipline: drawing.discipline,
            format: drawing.format,
            projectLabel: drawing.projectLabel,
            bytes: checked?.content.byteLength ?? drawing.bytes,
            content: checked?.content ?? drawing.content,
          };
        });
      await saveLocalCadSources(toSave);
      const updated = await listLocalCadSources();
      setSources(updated);
      setSourceEdits(Object.fromEntries(updated.map((source) => [source.id, {
        category: source.category,
        discipline: source.discipline,
        projectLabel: source.projectLabel,
      }])));
      const ignored = stagedDrawings.length - toSave.length;
      setStagedDrawings([]);
      setArchiveMessage(
        `${toSave.length} source CAD drawing(s) saved in this browser's local library. ${ignored} marked “Do not use”. ` +
        `${repairCount} DXF symbol name(s) repaired in local copies; original disk files unchanged.`,
      );
    } catch (error) {
        setStorageError(error instanceof Error ? error.message : 'The CAD sources could not be saved locally.');
    } finally {
      setIsSaving(false);
    }
  };

  const patchSavedSource = (source: LocalCadSource, updates: Partial<SourceEdit>) => {
    setSourceEdits((current) => ({
      ...current,
      [source.id]: { ...source, ...current[source.id], ...updates },
    }));
  };

  const saveSavedSource = async (source: LocalCadSource) => {
    const updates = sourceEdits[source.id] ?? {
      category: source.category,
      discipline: source.discipline,
      projectLabel: source.projectLabel,
      standardsMaster: source.standardsMaster,
    };
    if (['project-example', 'markup-reference'].includes(updates.category) && !updates.projectLabel?.trim()) {
      setStorageError('Enter a neutral project code before saving this project-specific source.');
      return;
    }
    setStorageError('');
    try {
      await updateLocalCadSource(source.id, updates);
      setSources((current) => current.map((item) => item.id === source.id
        ? { ...item, ...updates, ...(updates.projectLabel?.trim() ? { projectLabel: updates.projectLabel.trim() } : { projectLabel: undefined }) }
        : item));
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'The source drawing category could not be changed.');
    }
  };

  const downloadExtractor = async () => {
    if (!eligibleSources.length || isPreparingExtractor) return;
    setIsPreparingExtractor(true);
    setStorageError('');
    try {
      const blob = await buildLocalCadExtractorPackage(eligibleSources);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'local-cad-extractor-kit.zip';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setArchiveMessage(`Local extractor kit prepared with ${eligibleSources.length} source CAD drawing(s).`);
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'The local extractor kit could not be prepared.');
    } finally {
      setIsPreparingExtractor(false);
    }
  };

  const importExtraction = async (file: File) => {
    const selectedSourceId = eligibleSources.some((item) => item.id === extractionSourceId)
      ? extractionSourceId
      : eligibleSources[0]?.id;
    const source = eligibleSources.find((item) => item.id === selectedSourceId);
    if (!source) {
      setStorageError('Choose a reviewed source drawing before importing its extraction.');
      return;
    }
    if (source.category === 'project-example' && !source.projectLabel?.trim()) {
      setStorageError('Add a neutral project code to this source drawing before importing its extraction.');
      return;
    }
    setIsImportingExtraction(true);
    setStorageError('');
    try {
      if (file.size > MAX_ARCHIVE_BYTES) {
        throw new Error('The extraction ZIP is larger than the 250 MB limit for this local test.');
      }
      const entries = unzipSync(new Uint8Array(await file.arrayBuffer()));
      const tsvEntry = Object.entries(entries).find(([path]) => /\.tsv$/i.test(path));
      if (!tsvEntry) {
        throw new Error('The ZIP must contain CAD_STANDARDS.tsv from PIDEXTRACTSTANDARDS.');
      }
      const text = new TextDecoder().decode(tsvEntry[1]);
      const rows = text.split(/\r?\n/).filter(Boolean);
      if (rows.length < 2 || !rows[0].toUpperCase().includes('KIND') || !rows[0].toUpperCase().includes('NAME')) {
        throw new Error('The ZIP contains an invalid CAD_STANDARDS.tsv extraction.');
      }
      const library = loadCadStandardsLibrary();
      const overviewEntries = Object.entries(entries).filter(([path]) => /_OVERVIEW\.dxf$/i.test(path));
      const extractionAlias = rows[1]?.split('\t')[0]?.trim() ?? '';
      const overviewEntry = overviewEntries.find(([path]) =>
        path.replaceAll('\\', '/').split('/').at(-1)?.toLowerCase() === `${extractionAlias}_OVERVIEW.dxf`.toLowerCase());
      if (overviewEntries.length && (!overviewEntry || overviewEntries.length !== 1)) {
        throw new Error('Include exactly one overview DXF for this extraction, named with the same SOURCE alias as the TSV (for example SOURCE_001_OVERVIEW.dxf).');
      }
      const blockNames = rows.slice(1).flatMap((row) => {
        const [, kind, name] = row.split('\t');
        return kind?.trim().toUpperCase() === 'BLOCK' && name?.trim() ? [name.trim()] : [];
      });
      if (overviewEntry && overviewEntry[1].byteLength > 30 * 1024 * 1024) {
        throw new Error('The overview DXF exceeds the 30 MB preview limit. Keep the original extraction unchanged and export a smaller Legends-only overview.');
      }
      let previewSourceText: string | null = null;
      let previewSourceDescription = '';
      let previewError = false;
      if (overviewEntry) {
        previewSourceText = new TextDecoder('windows-1252').decode(overviewEntry[1]);
        previewSourceDescription = 'overview DXF';
      } else if (source.format === 'DXF' && source.bytes <= 30 * 1024 * 1024) {
        try {
          previewSourceText = new TextDecoder('windows-1252')
            .decode(await getLocalCadSourceContent(source.id));
          previewSourceDescription = 'saved source DXF';
        } catch {
          previewError = true;
        }
      } else if (source.format === 'DXF') {
        previewError = true;
      }
      let previews: Map<string, CadBlockPreviewVisual> = new Map();
      if (previewSourceText) {
        try {
          previews = buildCadBlockPreviews(previewSourceText, blockNames);
        } catch {
          previewError = true;
        }
      }
      const nextCandidates: CadReviewCandidate[] = [];
      const extractedAssets: LocalCadBlockAsset[] = [];
      const missingBlockAssets: string[] = [];
      for (const row of rows.slice(1)) {
        const [, rawKind, rawName, detail = ''] = row.split('\t');
        const kind = rawKind?.trim().toUpperCase() as ExtractedKind;
        const name = rawName?.trim();
        if (!name || !extractedKinds[kind]) continue;
        const candidateCategory = kind === 'BLOCK' && isDirectionArrowBlockName(name)
          ? 'directionArrow'
          : extractedKinds[kind];
        const preview = kind === 'BLOCK' ? previews.get(name) : undefined;
        let blockAssetId: string | undefined;
        if (kind === 'BLOCK') {
          const assetName = detail.match(/(?:^|;)asset=([^;]+)/i)?.[1]?.trim();
          if (!assetName) {
            missingBlockAssets.push(name);
            continue;
          }
          const normalizedAssetName = assetName.replaceAll('\\', '/').split('/').at(-1);
          const blockEntry = Object.entries(entries).find(([path]) =>
            path.replaceAll('\\', '/').split('/').at(-1)?.toLowerCase() === normalizedAssetName?.toLowerCase(),
          );
          if (!normalizedAssetName || !blockEntry) {
            missingBlockAssets.push(name);
            continue;
          }
          blockAssetId = `${source.id}|${name}`;
          extractedAssets.push({
            id: blockAssetId,
            sourceId: source.id,
            blockName: name,
            content: blockEntry[1],
            format: 'DWG',
            ...(previewSourceText && !previewError ? {
              previewSvg: preview?.previewSvg ?? null,
              nearbyLabels: preview?.nearbyLabels ?? [],
              labelMatchSkipped: preview?.labelMatchSkipped ?? false,
              labelMatchAmbiguous: preview?.labelMatchAmbiguous ?? false,
              sourcePlacements: preview?.sourcePlacements ?? [],
              ...(preview?.geometryDescriptor
                ? { geometryDescriptor: preview.geometryDescriptor }
                : {}),
            } : {}),
          });
        }
        const id = `extract-${source.id}-${kind}-${name}`;
        const existing = library.reviewCandidates.find((candidate) => candidate.id === id);
        if (existing) continue;
        const project = source.category === 'project-example';
        const fields = [
          { label: kind === 'BLOCK' ? 'Block name' : 'CAD name', value: name },
          { label: 'Source drawing ID', value: source.id },
          { label: 'Source discipline', value: source.discipline },
          { label: 'Neutral source alias', value: 'SOURCE_LOCAL' },
          { label: 'Extracted details', value: detail.replace(/(?:^|;)asset=[^;]*/i, '').trim() || 'No additional table details' },
          ...(kind === 'BLOCK'
            ? [
                { label: 'Block asset ID', value: blockAssetId ?? '' },
                { label: 'Fallback category', value: '' },
                ...(preview?.sourcePlacements?.length
                  ? [
                      {
                        label: 'Source insert layer(s)',
                        value: [...new Set(preview.sourcePlacements.map((placement) => placement.layer))].join(', '),
                      },
                      {
                        label: 'Source insert rotation(s)',
                        value: preview.sourcePlacements.map((placement) =>
                          `${placement.rotationDegrees}° on ${placement.layer} (${placement.count})`,
                        ).join('; '),
                      },
                    ]
                  : []),
              ]
            : []),
        ];
        nextCandidates.push({
          id,
          item: {
            id,
            category: candidateCategory,
            name: `${candidateCategory === 'directionArrow' ? 'Direction Arrow' : kind === 'BLOCK' ? 'Block' : kind.replaceAll('_', ' ')} · ${name}`,
            summary: 'Extracted locally from a source CAD drawing; confirm each value before use.',
            sourceFile: source.label,
            sourceKind: 'extracted-dwg',
            scope: project ? 'project' : 'company',
            reviewStatus: 'needs-review',
            ...(project ? {
              projectId: source.projectLabel,
              projectName: source.projectLabel === clientFolderId
                ? clientFolderLabel || source.projectLabel
                : source.projectLabel,
            } : {}),
            canPromote: false,
            fields,
          },
          proposedScope: project ? 'project' : 'company',
          sourceGroup: source.id,
          ...(project ? {
            projectId: source.projectLabel,
            projectName: source.projectLabel === clientFolderId
              ? clientFolderLabel || source.projectLabel
              : source.projectLabel,
          } : {}),
          status: 'needs-review',
        });
      }
      const imported = {
        ...library,
        reviewCandidates: [...library.reviewCandidates, ...nextCandidates],
        auditTrail: nextCandidates.length
          ? [{
              id: `audit-${globalThis.crypto.randomUUID()}`,
              at: new Date().toISOString(),
              action: 'Local CAD extraction added for review',
              detail: `${nextCandidates.length} extracted records from ${source.label} were added as pending review.`,
              ...(source.projectLabel ? {
                projectName: source.projectLabel === clientFolderId
                  ? clientFolderLabel || source.projectLabel
                  : source.projectLabel,
              } : {}),
            }, ...library.auditTrail]
          : library.auditTrail,
      };
      // Re-imports repair old records in place instead of skipping their missing layer evidence.
      const updated = previewSourceText && !previewError
        ? recoverCadSourceLayerEvidence(imported, source.id, previews).library
        : imported;
      await saveLocalCadBlockAssets(extractedAssets);
      saveCadStandardsLibrary(updated);
      setPendingReviewCount(updated.reviewCandidates.filter((candidate) => candidate.status === 'needs-review').length);
      setArchiveMessage(
        (nextCandidates.length
          ? `${nextCandidates.length} extracted record(s) added to Drafting standards for review. Nothing was approved automatically.`
          : 'No new records found; the extracted names are already in the review queue or standards library.') +
        (previews.size
          ? ` ${previews.size} local block previews and source placement-layer details read from the ${previewSourceDescription}. Nearby labels remain suggestions and need confirmation.`
          : previewError
            ? ' The source preview could not be read; the valid extracted records were still imported without preview-based layer evidence.'
            : source.format === 'DWG' && !overviewEntry
              ? ' To identify DWG blocks and their placement layers, include the source *_OVERVIEW.dxf exported with PIDEXPORTOVERVIEW.'
              : '') +
        (missingBlockAssets.length
          ? ` ${missingBlockAssets.length} block asset(s) were missing and skipped: ${[...new Set(missingBlockAssets)].slice(0, 5).join(', ')}${missingBlockAssets.length > 5 ? ', …' : ''}. Other valid records were kept.`
          : ''),
      );
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'The CAD extraction could not be imported.');
    } finally {
      setIsImportingExtraction(false);
    }
  };

  const approveCategorizedCompanySymbols = async () => {
    const selectedCompanySource = eligibleSources.find((source) =>
      source.id === extractionSourceId && source.category === 'company-standard',
    );
    const companySourceIds = selectedCompanySource ? [selectedCompanySource.id] : [];
    if (!selectedCompanySource || isApprovingCategorized) return;
    setIsApprovingCategorized(true);
    setStorageError('');
    setArchiveMessage('');
    setDirectImportSkips([]);
    try {
      let library = loadCadStandardsLibrary();
      const initialLibrarySnapshot = JSON.stringify(library);
      let directImportMessage = '';
      if (selectedCompanySource.format === 'DXF') {
        setArchiveMessage(`${selectedCompanySource.label}: extracting native blocks from the saved DXF on this device…`);
        // Yield so the busy/result state paints before the local parsing work.
        await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
        const availableIds = await listLocalCadBlockAssetIds();
        const prepared = prepareDirectDxfImport(
          selectedCompanySource, await getLocalCadSourceContent(selectedCompanySource.id), library, availableIds,
        );
        if (JSON.stringify(loadCadStandardsLibrary()) !== initialLibrarySnapshot) {
          throw new Error('The library changed during DXF preparation. No records were changed; retry with the latest library.');
        }
        await saveLocalCadBlockAssets(prepared.assets, true);
        library = prepared.library;
        setDirectImportSkips(prepared.skipped);
        directImportMessage = `${prepared.addedSymbols} new symbol record(s), ${prepared.assets.length} native block file(s) saved; ${prepared.preserved} previously reviewed symbol(s) preserved. ${prepared.skipped.length} item(s) excluded or need native extraction/review. `;
      }
      const pendingSymbols = library.reviewCandidates.filter((candidate) =>
        candidate.sourceGroup === selectedCompanySource.id &&
        candidate.status === 'needs-review' && candidate.proposedScope === 'company' &&
        candidate.item.category === 'symbol' && candidate.item.sourceKind === 'extracted-dwg',
      );
      if (!pendingSymbols.length) {
        const status = cadSourceReviewStatus(library, selectedCompanySource.id);
        setArchiveMessage(`${selectedCompanySource.label}: ${directImportMessage}No pending symbols to approve. ${status.approved} already approved; ${status.dismissed} dismissed. ${selectedCompanySource.format === 'DXF'
          ? 'Only named model-space INSERTs on supported placement layers can be extracted. See excluded items below; loose geometry is not guessed into blocks.'
          : 'For DWG, import this source’s extraction ZIP with its individual block files.'}`);
        return;
      }
      let recoveryMessage = '';
      if (selectedCompanySource.format === 'DXF') {
        if (selectedCompanySource.bytes > 30 * 1024 * 1024) {
          throw new Error('This saved source DXF exceeds the 30 MB recovery limit. Import its extraction with a smaller Legends-only overview DXF.');
        }
        const sourceContent = await getLocalCadSourceContent(selectedCompanySource.id);
        const blockNames = pendingSymbols.map((candidate) =>
          candidate.item.fields.find((field) => field.label === 'Block name')?.value.trim() ?? '',
        ).filter(Boolean);
        const previews = buildCadBlockPreviews(new TextDecoder('windows-1252').decode(sourceContent), blockNames);
        const recovery = recoverCadSourceLayerEvidence(library, selectedCompanySource.id, previews);
        library = recovery.library;
        recoveryMessage = `${recovery.recoveredSymbols} pending symbol(s) have INSERT-layer evidence in the saved DXF; ${recovery.updatedRecords} existing record(s) updated. `;
      }
      const sourceIdSet = new Set(companySourceIds);
      const assetIds = new Set(
        library.reviewCandidates
          .filter((candidate) =>
            candidate.status === 'needs-review' &&
            sourceIdSet.has(candidate.sourceGroup) &&
            candidate.item.category === 'symbol',
          )
          .map((candidate) =>
            candidate.item.fields.find((field) => field.label === 'Block asset ID')?.value.trim() ?? '',
          )
          .filter(Boolean),
      );
      const availableAssets = new Set<string>();
      await Promise.all([...assetIds].map(async (id) => {
        try {
          await getLocalCadBlockAsset(id);
          availableAssets.add(id);
        } catch {
          // Missing local assets stay unapproved and appear in the batch summary.
        }
      }));

      const result = approveCategorizedSourceCandidates(
        library,
        companySourceIds,
        availableAssets,
      );
      // Persist recovered evidence even when missing assets prevent approval.
      if (JSON.stringify(loadCadStandardsLibrary()) !== initialLibrarySnapshot) {
        throw new Error('The local standards library changed while this source was being checked. No approval changes were saved; retry to use the latest records.');
      }
      saveCadStandardsLibrary(result.library);
      setPendingReviewCount(
        result.library.reviewCandidates.filter((candidate) => candidate.status === 'needs-review').length,
      );
      const skippedTotal = Object.values(result.skipped).reduce((total, count) => total + count, 0);
      setArchiveMessage(
        `${selectedCompanySource.label}: ${directImportMessage}${recoveryMessage}` + (result.approvedSymbols
          ? `${result.approvedSymbols} layer-matched symbol(s) approved for shared PFD/P&ID use; ${result.approvedLayers} placement layer(s) approved or updated.`
          : '0 symbols approved. Only exact placement layers with local block files and a matching layer record can be approved.'),
      );
      if (skippedTotal) {
        setArchiveMessage((current) =>
          `${current} ${result.skipped.missingAsset} missing asset(s), ${result.skipped.unsupportedLayer} internal/unsupported layer item(s), ${result.skipped.ambiguousLayer} ambiguous layer item(s), ${result.skipped.missingLayer} missing layer record(s), and ${result.skipped.invalidCandidate} invalid item(s) stayed unapproved.`,
        );
      }
    } catch (error) {
      setArchiveMessage('');
      setStorageError(error instanceof Error ? error.message : 'The categorized CAD mappings could not be approved locally.');
    } finally {
      setIsApprovingCategorized(false);
    }
  };

  return (
    <section className="local-cad-library" aria-labelledby="local-library-title" data-testid="panel-local-cad-library">
      <div className="local-library-heading">
        <div className="local-library-icon"><Database size={17} /></div>
        <div className="local-library-title">
          <div className="pdf-kicker">SOURCE DRAWINGS · LOCAL ONLY</div>
          <h3 id="local-library-title">{clientFolderId ? 'Client Source Library' : 'Legends Library'}</h3>
          <p>{clientFolderId
            ? `Manage CAD sources for ${clientFolderLabel || 'this client folder'}. Company standards remain the common default.`
            : 'Add common company standards here. Select a Client folder first to add client-specific sources.'}</p>
        </div>
        <label className="btn pdf-add-control" data-testid="label-add-cad-files">
          {isReading ? <Loader2 size={14} className="pdf-spin" /> : <Upload size={14} />}
          {isReading ? 'Reading…' : 'Add DWG/DXF'}
          <input
            type="file"
            accept=".dwg,.dxf,application/acad,application/x-dwg,application/dxf"
            multiple
            aria-label="Add local DWG or DXF source files"
            disabled={isReading}
            onChange={(event) => {
              const files = [...(event.currentTarget.files ?? [])];
              if (files.length) void readCadFiles(files);
              event.currentTarget.value = '';
            }}
            data-testid="input-add-cad-files"
          />
        </label>
        <label className="btn pdf-add-control" data-testid="label-add-cad-archive">
          {isReading ? <Loader2 size={14} className="pdf-spin" /> : <Archive size={14} />}
          {isReading ? 'Reading ZIP…' : 'Add ZIP'}
          <input
            type="file"
            accept=".zip,application/zip"
            aria-label="Add a ZIP with PDF and DWG/DXF source files"
            disabled={isReading}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              if (file) void readArchive(file);
              event.currentTarget.value = '';
            }}
            data-testid="input-add-cad-archive"
          />
        </label>
      </div>

      <div className="local-library-privacy">
        <HardDrive size={14} />
          <span><strong>Files stay in this browser.</strong> {clientFolderId
            ? `This client source list is separate from the company Legends Library and other client folders.`
            : 'Company-standard sources remain shared defaults; project/client examples stay separate from them.'}</span>
      </div>

      <div className="local-library-extraction">
        <div>
          <strong><FileCode2 size={14} /> Extract drawing standards locally</strong>
          <span>Package eligible DWG/DXF drawings with a Windows AutoCAD script. It exports only blocks actually inserted on approved equipment, instrument, or inline-component layers—unused internal definitions are skipped. Source drawings are not uploaded or changed.</span>
        </div>
        <button className="btn subtle" type="button" onClick={() => void downloadExtractor()}
          disabled={!eligibleSources.length || isPreparingExtractor} data-testid="button-download-cad-extractor">
          {isPreparingExtractor ? <Loader2 size={13} className="pdf-spin" /> : <Download size={13} />}
          {isPreparingExtractor ? 'Preparing…' : 'Download extractor kit'}
        </button>
      </div>

      {eligibleSources.length > 0 && (
        <div className="local-library-import">
          <label>
            <span>Import AutoCAD extraction</span>
            <select value={extractionSourceId || eligibleSources[0].id}
              disabled={isApprovingCategorized || isImportingExtraction}
              onChange={(event) => {
                setExtractionSourceId(event.target.value);
                setArchiveMessage('');
                setDirectImportSkips([]);
              }}
              aria-label="Source drawing for extracted CAD standards">
              {eligibleSources.map((source) => (
                <option value={source.id} key={source.id}>
                  {source.label} · {source.format ?? 'DWG'} · {sourceStatuses[source.id]?.pending ?? 0} pending / {sourceStatuses[source.id]?.approved ?? 0} approved{source.projectLabel ? ` · ${source.projectLabel}` : ''}
                </option>
              ))}
            </select>
          </label>
          <label className="btn subtle local-library-import-button">
            {isImportingExtraction ? <Loader2 size={13} className="pdf-spin" /> : <Upload size={13} />}
            {isImportingExtraction ? 'Importing…' : 'Import extraction ZIP'}
            <input type="file" accept=".zip,application/zip"
              aria-label="Import AutoCAD extraction ZIP" disabled={isImportingExtraction || isApprovingCategorized}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (file) void importExtraction(file);
                event.currentTarget.value = '';
              }} />
          </label>
        </div>
      )}

      {!clientFolderId && eligibleSources.some((source) => source.category === 'company-standard') && (
        <div className="local-library-approval">
          <div>
            <strong>Approve supplied company symbols by placement layer</strong>
            <span data-testid="status-selected-cad-source">
              {eligibleSources.find((source) => source.id === extractionSourceId)?.label}:&nbsp;
              {sourceStatuses[extractionSourceId]?.pending ?? 0} pending symbols ·&nbsp;
              {sourceStatuses[extractionSourceId]?.approved ?? 0} approved ·&nbsp;
              {sourceStatuses[extractionSourceId]?.dismissed ?? 0} dismissed.
              {sourceStatuses[extractionSourceId]?.layers.length
                ? ` Approved placement layers: ${sourceStatuses[extractionSourceId].layers.join(', ')}.` : ''}
            </span>
            <span>Saved DXF: this action first extracts individual native blocks locally, then approves eligible placement-layer mappings. Existing approvals, dismissed records and saved block files are not replaced. DWG: import its AutoCAD extraction ZIP first.</span>
            <span>Approves only the selected company source; repeat for each source. EQUIP/f_Equip → equipment, f_Inst → instruments, f_Pipe_Inline → inline components. Mappings are shared across PFD and P&amp;ID; internal, ambiguous, and missing-asset items stay pending.</span>
          </div>
          <button className="btn primary" type="button"
            disabled={isApprovingCategorized || isImportingExtraction || !eligibleSources.some((source) =>
              source.id === extractionSourceId && source.category === 'company-standard')}
            onClick={() => void approveCategorizedCompanySymbols()}
            data-testid="button-approve-categorized-company-symbols">
            {isApprovingCategorized ? <Loader2 size={13} className="pdf-spin" /> : <Check size={13} />}
            {isApprovingCategorized ? 'Extracting / approving locally…' : 'Approve selected source'}
          </button>
        </div>
      )}

      {storageError && (
        <div className="pdf-validation" role="alert" data-testid="status-cad-library-error">
          <AlertTriangle size={15} /><span>{storageError}</span>
        </div>
      )}
      {archiveMessage && <p className="local-library-message" role="status" aria-live="polite" data-testid="status-cad-source-action">{archiveMessage}</p>}
      {directImportSkips.length > 0 && (
        <details className="local-library-message">
          <summary>{directImportSkips.length} excluded / review-required DXF items — show reasons</summary>
          <ul>{directImportSkips.map((item) => <li key={item.blockName}>{item.blockName}: {item.reason}</li>)}</ul>
        </details>
      )}

      <div className="local-library-summary" aria-label="Local library totals">
        <span><strong>{visibleSources.length}</strong> saved CAD sources{clientFolderId
          ? ` for ${clientFolderLabel || 'this client'}`
          : ` for ${discipline}`}</span>
        <span><strong>{categoryCounts['company-standard']}</strong> Legends Library sources</span>
        <span><strong>{categoryCounts['project-example'] + categoryCounts['markup-reference']}</strong> reference drawings</span>
        {categoryCounts['needs-review'] > 0 && <span className="local-library-review-count"><strong>{categoryCounts['needs-review']}</strong> need review</span>}
      </div>

      <GeometryMatchReviewPanel discipline={discipline} />

      {pendingReviewCount > 0 && (
        <Link
          href={discipline === 'PFD' ? '/standards-review/pfd' : '/standards-review/pid'}
          className="btn primary local-library-review-link"
          data-testid="link-review-extracted-standards"
        >
          <ClipboardCheck size={15} />
          Review extracted standards
          <span>{pendingReviewCount}</span>
        </Link>
      )}

      {stagingScopeMismatch && (
        <div className="pdf-validation" role="alert" data-testid="status-cad-source-folder-mismatch">
          <AlertTriangle size={15} /><span>These staged drawings belong to a different folder. Re-select that client or add them again here.</span>
        </div>
      )}
      {archiveSummary && <div className="local-library-archive-summary" role="status">{archiveSummary}</div>}

      {stagedPdfs.length > 0 && (
        <div className="local-library-pdf-list" aria-label="PDF files found in ZIP">
          {stagedPdfs.map((pdf) => (
            <div className="local-library-pdf-row" key={pdf.id}>
              <FileText size={15} />
              <span>{pdf.label}</span>
              <span className="pdf-file-meta">{formatBytes(pdf.file.size)}</span>
            </div>
          ))}
          <button className="btn subtle" type="button" disabled={pdfsAdded}
            onClick={() => {
              onAddPdfs(stagedPdfs.map(({ file }) => file));
              setPdfsAdded(true);
            }}
            data-testid="button-add-archive-pdfs">
            {pdfsAdded ? <Check size={14} /> : <Upload size={14} />}
            {pdfsAdded ? 'PDFs added to queue' : 'Add PDF(s) to conversion queue'}
          </button>
        </div>
      )}

      {stagedDrawings.length > 0 && (
        <div className="local-library-staging">
          <div className="local-library-staging-title">
              <strong>{clientFolderId ? 'Choose how each client CAD drawing will be used' : 'Choose what each CAD drawing is for'}</strong>
            <span>Unmarked files will not be saved.</span>
          </div>
          {stagedDrawings.map((drawing) => (
            <label className="local-library-source-row" key={drawing.id}>
              <span className="local-library-source-name">
                <span className="local-library-source-id">{drawing.label}</span>
                <span className="local-library-review-filename" title={drawing.reviewFilename}>
              Selected filename: {drawing.reviewFilename}
                </span>
              </span>
              <span className="pdf-file-meta">{formatBytes(drawing.bytes)}</span>
              <div className="local-library-row-controls">
                <select
                  aria-label={`Category for ${drawing.label}`}
                  value={drawing.category}
                  onChange={(event) => {
                    const category = event.target.value as CadSourceCategory;
                    setStagedDrawings((current) => current.map((item) =>
                      item.id === drawing.id ? { ...item, category } : item,
                    ));
                  }}
                  data-testid={`select-category-${drawing.id}`}
                >
                  {Object.entries(CATEGORY_LABELS)
                    .filter(([value]) => clientFolderId
                      ? ['needs-review', 'project-example', 'markup-reference', 'ignore'].includes(value)
                      : ['needs-review', 'company-standard', 'ignore'].includes(value))
                    .map(([value, label]) => (
                    <option key={value} value={value}>{categoryLabel(value as CadSourceCategory, clientFolderId)}</option>
                  ))}
                </select>
                <select
                  aria-label={`Discipline for ${drawing.label}`}
                  value={drawing.discipline}
                  onChange={(event) => {
                    const itemDiscipline = event.target.value as CadSourceDiscipline;
                    setStagedDrawings((current) => current.map((item) =>
                      item.id === drawing.id ? { ...item, discipline: itemDiscipline } : item,
                    ));
                  }}
                  data-testid={`select-discipline-${drawing.id}`}
                >
                  {(['PFD', 'P&ID', 'Shared'] as const).map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
                {['project-example', 'markup-reference'].includes(drawing.category) && !clientFolderId && (
                  <input
                    aria-label={`Project code for ${drawing.label}`}
                    placeholder="Neutral project code"
                    value={drawing.projectLabel}
                    onChange={(event) => setStagedDrawings((current) => current.map((item) =>
                      item.id === drawing.id ? { ...item, projectLabel: event.target.value } : item,
                    ))}
                    data-testid={`input-project-${drawing.id}`}
                  />
                )}
                {clientFolderId && ['project-example', 'markup-reference'].includes(drawing.category) && (
                  <span className="local-library-scope-tag">Saved only in this client folder</span>
                )}
              </div>
            </label>
          ))}
          <button className="btn primary local-library-save" type="button" disabled={isSaving || stagingScopeMismatch ||
              stagedDrawings.some((drawing) => drawing.category === 'needs-review' ||
                (['project-example', 'markup-reference'].includes(drawing.category) && !drawing.projectLabel?.trim()))}
            onClick={() => void saveStagedDrawings()} data-testid="button-save-local-library">
            {isSaving ? <Loader2 size={14} className="pdf-spin" /> : <Save size={14} />}
            {isSaving ? 'Saving locally…' : 'Save reviewed sources locally'}
          </button>
        </div>
      )}

      {visibleSources.length > 0 && (
        <details className="local-library-saved-list">
          <summary>Saved source drawings for {discipline} ({visibleSources.length})</summary>
          <div className="local-library-saved-items">
            {visibleSources.map((source) => (
              <div className="local-library-source-row" key={source.id}>
                <span className="local-library-source-id">{source.label} · {source.format ?? 'DWG'}{clientFolderId
                  ? ` · ${source.category === 'company-standard' ? 'Company standard' : 'This client'}`
                  : source.projectLabel ? ` · ${source.projectLabel}` : ''}</span>
                <span className="pdf-file-meta">{formatBytes(source.bytes)}</span>
                <div className="local-library-row-controls">
                  <select
                    aria-label={`Change category for ${source.label}`}
                    value={(sourceEdits[source.id] ?? source).category}
                    disabled={Boolean(clientFolderId && source.category === 'company-standard')}
                    onChange={(event) => patchSavedSource(source, { category: event.target.value as CadSourceCategory })}
                    data-testid={`saved-category-${source.id}`}
                  >
                    {Object.entries(CATEGORY_LABELS)
                      .filter(([value]) => !clientFolderId || ['project-example', 'markup-reference', 'ignore'].includes(value) || (source.category === 'company-standard' && value === 'company-standard'))
                      .map(([value, label]) => (
                      <option key={value} value={value}>{categoryLabel(value as CadSourceCategory, clientFolderId)}</option>
                    ))}
                  </select>
                  <select
                    aria-label={`Change discipline for ${source.label}`}
                    value={(sourceEdits[source.id] ?? source).discipline}
                    disabled={Boolean(clientFolderId && source.category === 'company-standard')}
                    onChange={(event) => patchSavedSource(source, { discipline: event.target.value as CadSourceDiscipline })}
                    data-testid={`saved-discipline-${source.id}`}
                  >
                    {(['PFD', 'P&ID', 'Shared'] as const).map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  {!clientFolderId && source.format === 'DXF' && (sourceEdits[source.id] ?? source).category === 'company-standard' && (
                    <label>
                      <input type="checkbox"
                        aria-label={`Use ${source.label} as global Legends master`}
                        checked={Boolean((sourceEdits[source.id] ?? source).standardsMaster)}
                        onChange={(event) => patchSavedSource(source, { standardsMaster: event.target.checked })} />
                      Global Legends master · all {source.discipline === 'Shared' ? 'PFD/P&ID' : source.discipline} projects
                    </label>
                  )}
                  {!clientFolderId && ['project-example', 'markup-reference'].includes((sourceEdits[source.id] ?? source).category) && (
                    <input
                      aria-label={`Neutral project code for ${source.label}`}
                      placeholder="Neutral project code"
                      value={(sourceEdits[source.id] ?? source).projectLabel ?? ''}
                      onChange={(event) => patchSavedSource(source, { projectLabel: event.target.value })}
                      data-testid={`saved-project-${source.id}`}
                    />
                  )}
                  <button className="btn subtle local-library-save-row" type="button"
                    disabled={Boolean(clientFolderId && source.category === 'company-standard')}
                    onClick={() => void saveSavedSource(source)} data-testid={`button-save-source-${source.id}`}>
                    <Save size={12} /> Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </details>
      )}

      <p className="local-library-limit">
        Extracted records enter the standards review queue. Only approved mappings are offered to the matching PFD or P&amp;ID runner. Original DWG/DXF sources stay local; only individually exported block files are included with approved mappings.
      </p>
    </section>
  );
}

const extractedKinds: Record<ExtractedKind, CadStandardCategory> = {
  BLOCK: 'symbol',
  LAYER: 'layer',
  TEXT_STYLE: 'textStyle',
  LINETYPE: 'linetype',
  DIMENSION_STYLE: 'dimensionStyle',
};
