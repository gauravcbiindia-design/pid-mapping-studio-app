import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import {
  AlertTriangle, Download, FilePlus2, FileText, HardDrive, Loader2, Trash2, X, Eye, Monitor, RefreshCw, Wrench,
} from 'lucide-react';
import PdfPagePreview from '@/components/pdf-page-preview';
import PdfMarkupReviewPanel from '@/components/pdf-markup-review-panel';
import DiagnosticUploadPanel from '@/components/diagnostic-upload-panel';
import DxfRepairControl from '@/components/dxf-repair-control';
import CadAttributeRules from '@/components/cad-attribute-rules';
import { conflictingCadTags, EDE_ATTRIBUTE_FIELDS, loadEffectiveAttributeRules } from '@/lib/cad-attribute-policy';
import LocalCadLibraryPanel from '@/pages/local-cad-library-panel';
import {
  MAX_FILE_BYTES, MAX_TOTAL_BYTES, StoreError, clearDiscipline, deletePdfs, getPdfBytes,
  getPdfExtractedText, listPdfs, savePdf, savePdfExtractedText, sha256Hex, totalStoredBytes,
  updatePdfMeta, type PdfMeta,
} from '@/lib/local-pdf-store';
import {
  extractPdfEngineeringTags,
  extractPdfNoteCandidates,
  hasCompleteReviewTextIndex,
} from '@/lib/pdf-engineering-extraction';
import { extractionFailureMessage } from '@/lib/pdf-extraction-error';
import { getEngineeringDrawings, savePdfExtraction } from '@/lib/engineering-data';
import { buildAutoCadDwgRunnerPackage, buildAutoCadDwgRunnerPackageInWorker } from '@/lib/pdf-dwg-runner';
import type { ApprovedRunnerStandard, ApprovedRunnerSymbol, RunnerBlockAsset, RunnerEdeRecord, RunnerTitleBlockAsset } from '@/lib/pdf-dwg-runner';
import { CAD_BATCH_RUNNER_BUILD_VERSION, CAD_BATCH_RUNNER_DOWNLOAD_FILENAME } from '@/lib/cad-batch-controller';
import type { PdfPageSizePoints } from '@/lib/pdf-page-calibration';
import { extractPositionedDrawingName, type DrawingTextItem } from '@/lib/pdf-drawing-filenames';
import {
  getSelectedPdfIds,
  isPdfSelectedForBatch,
  reconcilePdfBatchSelection,
  togglePdfBatchSelection,
  type PdfBatchSelection,
} from '@/lib/pdf-batch-selection';
import { buildCadBlockPreviews } from '@/lib/cad-block-preview';
import { flattenClientOptions } from '@/lib/hierarchy-store';
import type { GroupNode } from '@/lib/hierarchy-store';
import {
  deleteProjectTitleBlock, getLocalCadBlockAsset, getLocalCadBlockPreview, getLocalCadSourceContent,
  getProjectTitleBlock, getProjectTitleBlockAsset, listLocalCadSources, MAX_PROJECT_TITLE_BLOCK_BYTES,
  saveLocalCadBlockAssets, saveProjectTitleBlock,
  type ProjectTitleBlockMeta,
} from '@/lib/local-cad-sources';
import {
  CAD_STANDARDS_CHANGED_EVENT,
  loadCadStandardsLibrary,
} from '@/lib/cad-standards';
import { loadPrivateLegendsStandards } from '@/lib/cad-native-standards';
import { getRunnerMappingInventory } from '@/lib/cad-runner-inventory';
import type { CadLibraryItem } from '@/lib/cad-standards';
import { parseValveMaskBoundary, type ValveMaskPoint } from '@/lib/valve-mask';
import type { PdfMarkupReviewReport } from '@/lib/pdf-markup-review';
import './pdf-input-panel.css';

type Discipline = 'PFD' | 'P&ID';
type Note = { id: number; kind: 'error' | 'info'; text: string };
type Task = { id: number; file: File; cancelled: boolean; state: 'queued' | 'working' | 'done' | 'failed' };
type Progress = {
  total: number;
  done: number;
  pagesDone: number;
  active: number;
  phase: 'checking' | 'extracting';
  currentAlias?: string;
  pageNow?: number;
  pageTotal?: number;
} | null;
type PreparedRunnerDownload = {
  url: string;
  blob: Blob;
  filename: string;
  version: string;
  bytes: number;
  sourceCount: number;
  pageCount: number;
  inputSignature: string;
};

const MB = 1024 * 1024;
const MAX_RUNNER_BATCH_BYTES = 500 * MB;
function fmt(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < MB) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
}
function looksPdf(file: File): boolean {
  const mediaType = file.type.split(';', 1)[0].trim().toLowerCase();
  const hasPdfExtension = file.name.trim().toLowerCase().endsWith('.pdf');
  // Mobile file providers can label a real PDF as application/octet-stream.
  // validatePdf parses the file bytes before anything is saved.
  return mediaType === 'application/pdf' || hasPdfExtension;
}

async function validatePdf(bytes: ArrayBuffer): Promise<number> {
  const [lib, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
  lib.GlobalWorkerOptions.workerSrc = worker.default;
  const task = lib.getDocument({ data: new Uint8Array(bytes.slice(0)) });
  try {
    const pdf = await task.promise;
    return pdf.numPages;
  } finally {
    await task.destroy().catch(() => undefined);
  }
}

async function inspectPdfPageSizes(
  bytes: ArrayBuffer,
  onProgress?: (pageNumber: number, pageCount: number) => void,
): Promise<{ pageSizes: PdfPageSizePoints[]; pageDrawingNames: (string | null)[] }> {
  const [lib, worker] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);
  lib.GlobalWorkerOptions.workerSrc = worker.default;
  const loading = lib.getDocument({ data: new Uint8Array(bytes.slice(0)) });
  const pdf = await loading.promise;
  try {
    const pageSizes: PdfPageSizePoints[] = [];
    const pageDrawingNames: (string | null)[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      onProgress?.(pageNumber, pdf.numPages);
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      pageSizes.push({ width: viewport.width, height: viewport.height });
      const content = await page.getTextContent();
      const items: DrawingTextItem[] = [];
      for (const item of content.items) {
        if (!('str' in item)) continue;
        items.push({ text: item.str, x: item.transform[4], y: item.transform[5],
          width: item.width, height: item.height || Math.hypot(item.transform[2], item.transform[3]) });
      }
      // Bluebeam numbers can be annotation contents rather than page text.
      // This only proposes a number; every page still requires user review.
      for (const annotation of await page.getAnnotations()) {
        const text = annotation.contentsObj?.str?.trim();
        const rect = annotation.rect;
        if (text && Array.isArray(rect) && rect.length === 4) {
          items.push({ text, x: rect[0], y: rect[1],
            width: Math.abs(rect[2] - rect[0]), height: Math.abs(rect[3] - rect[1]) || 1 });
        }
      }
      pageDrawingNames.push(extractPositionedDrawingName(items));
      page.cleanup();
    }
    return { pageSizes, pageDrawingNames };
  } finally {
    await pdf.destroy().catch(() => undefined);
  }
}

export default function PdfInputPanel({
  discipline,
  groups,
  selectedClientId,
  selectedClientLabel,
  onSelectClient,
  onCreateClientFolder,
}: {
  discipline: Discipline;
  groups: GroupNode[];
  selectedClientId: string;
  selectedClientLabel: string;
  onSelectClient: (id: string) => void;
  onCreateClientFolder: (names: { technology: string; project: string; client: string }) => void;
}) {
  const [saved, setSaved] = useState<PdfMeta[]>([]);
  const [batchPdfSelection, setBatchPdfSelection] = useState<PdfBatchSelection>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [usedBytes, setUsedBytes] = useState(0);
  const [notes, setNotes] = useState<Note[]>([]);
  const [progress, setProgress] = useState<Progress>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [targetRecordId, setTargetRecordId] = useState<string | null>(null);
  const [sourceRevision, setSourceRevision] = useState(0);
  const [page, setPage] = useState(1);
  const [markupReview, setMarkupReview] = useState<{
    sourceId: string;
    pageNumber: number;
    report: PdfMarkupReviewReport;
  } | null>(null);
  const [confirm, setConfirm] = useState<{ type: 'one'; id: string } | { type: 'all' } | null>(null);
  const [mappingProjectId, setMappingProjectId] = useState('');
  const [runnerMode, setRunnerMode] = useState<'basic' | 'mapped'>('mapped');
  const [titleBlockGroupId, setTitleBlockGroupId] = useState('');
  const [projectOptions, setProjectOptions] = useState<Array<{ id: string; label: string }>>([]);
  const [libraryRevision, setLibraryRevision] = useState(0);
  const [mappingCheckedAt, setMappingCheckedAt] = useState('');
  const [mappingInventory, setMappingInventory] = useState<ReturnType<typeof getRunnerMappingInventory> | null>(null);
  const [projectTitleBlock, setProjectTitleBlock] = useState<ProjectTitleBlockMeta | null>(null);
  const [isLoadingProjectTitleBlock, setIsLoadingProjectTitleBlock] = useState(false);
  const [isSavingProjectTitleBlock, setIsSavingProjectTitleBlock] = useState(false);
  const [titleBlockMessage, setTitleBlockMessage] = useState('');
  const [showClientFolderForm, setShowClientFolderForm] = useState(false);
  const [clientFolderNames, setClientFolderNames] = useState({ technology: '', project: '', client: '' });
  const [isPreparingRunner, setIsPreparingRunner] = useState(false);
  const [runnerMessage, setRunnerMessage] = useState('');
  const [preparedRunnerDownload, setPreparedRunnerDownload] = useState<PreparedRunnerDownload | null>(null);
  const [isPreparingDxf, setIsPreparingDxf] = useState(false);
  const [dxfMessage, setDxfMessage] = useState('');
  const [dxfScale, setDxfScale] = useState('1');
  const tasksRef = useRef<Task[]>([]);
  const titleBlockInputRef = useRef<HTMLInputElement>(null);
  const runnerDownloadRef = useRef<HTMLAnchorElement>(null);
  const runnerMessageRef = useRef<HTMLParagraphElement>(null);
  const downloadedRunnerUrlRef = useRef<string | null>(null);
  const mounted = useRef(true);
  const sourceTargetHandled = useRef(false);
  const noteSeq = useRef(0);
  const knownBatchPdfIds = useRef<Set<string>>(new Set());
  const disciplineRef = useRef(discipline);
  disciplineRef.current = discipline;

  const hashSupported = typeof globalThis.crypto?.subtle !== 'undefined';
  const clientOptions = useMemo(() => flattenClientOptions(groups), [groups]);
  const selectedBatchPdfs = useMemo(() => {
    const selectedIds = new Set(getSelectedPdfIds(saved.map((item) => item.id), batchPdfSelection));
    return saved.filter((item) => selectedIds.has(item.id));
  }, [batchPdfSelection, saved]);
  const runnerInputSignature = useMemo(() => JSON.stringify({
    discipline,
    runnerMode,
    mappingProjectId,
    titleBlockGroupId,
    titleBlockId: projectTitleBlock?.titleBlockId ?? null,
    titleBlockVersion: projectTitleBlock?.version ?? null,
    sourceRevision,
    sources: selectedBatchPdfs.map((item) => [item.id, item.hash, item.alias, item.originalName]),
  }), [
    discipline, runnerMode, mappingProjectId, titleBlockGroupId, projectTitleBlock?.titleBlockId,
    projectTitleBlock?.version, selectedBatchPdfs, sourceRevision,
  ]);

  useEffect(() => {
    if (!preparedRunnerDownload || preparedRunnerDownload.inputSignature === runnerInputSignature) return;
    setPreparedRunnerDownload(null);
    setRunnerMessage('Runner inputs changed. Prepare a new ZIP before downloading the current selection.');
  }, [preparedRunnerDownload, runnerInputSignature]);

  useEffect(() => () => {
    if (preparedRunnerDownload) URL.revokeObjectURL(preparedRunnerDownload.url);
  }, [preparedRunnerDownload]);

  const readyRunnerDownload = preparedRunnerDownload?.inputSignature === runnerInputSignature
    ? preparedRunnerDownload
    : null;

  useEffect(() => {
    if (!readyRunnerDownload || downloadedRunnerUrlRef.current === readyRunnerDownload.url) return;
    downloadedRunnerUrlRef.current = readyRunnerDownload.url;
    runnerDownloadRef.current?.click();
    setRunnerMessage(
      `Runner ZIP download started: ${readyRunnerDownload.filename} (${fmt(readyRunnerDownload.bytes)}). Check your browser’s Downloads list.`,
    );
  }, [readyRunnerDownload]);

  const selectAllBatchPdfs = () => setBatchPdfSelection(null);
  const deselectAllBatchPdfs = () => setBatchPdfSelection(new Set());
  const toggleBatchPdf = (id: string) => {
    setBatchPdfSelection((selection) =>
      togglePdfBatchSelection(selection, saved.map((item) => item.id), id));
  };
  const submitClientFolder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      onCreateClientFolder(clientFolderNames);
      setShowClientFolderForm(false);
      setClientFolderNames({ technology: '', project: '', client: '' });
      setRunnerMessage(`${discipline} client folder created and selected. Upload its title block DWG below.`);
    } catch (error) {
      setRunnerMessage(error instanceof Error ? error.message : 'The client folder could not be created.');
    }
  };

  useEffect(() => {
    setTitleBlockGroupId(selectedClientId);
    if (!selectedClientId) {
      setMappingProjectId('');
      return;
    }
    try {
      const library = loadCadStandardsLibrary();
      setMappingProjectId(library.projects[selectedClientId] ? selectedClientId : '');
    } catch {
      setMappingProjectId('');
    }
  }, [selectedClientId]);

  const addNote = useCallback((kind: Note['kind'], text: string) => {
    if (!mounted.current) return;
    noteSeq.current += 1;
    const id = noteSeq.current;
    setNotes((n) => [...n.slice(-5), { id, kind, text }]);
  }, []);

  useEffect(() => {
    const refresh = () => {
      try {
        const library = loadCadStandardsLibrary();
        const scopedProjectIds = selectedClientId && library.projects[selectedClientId]
          ? [selectedClientId]
          : [];
        setProjectOptions(scopedProjectIds.map((id, index) => ({
          id,
          label: clientOptions.find((client) => client.id === id)?.label ?? `Project ${String(index + 1).padStart(2, '0')}`,
        })));
        setMappingInventory(getRunnerMappingInventory([
          ...library.companyItems,
          ...(mappingProjectId ? library.projects[mappingProjectId]?.items ?? [] : []),
        ], discipline, mappingProjectId));
        setMappingCheckedAt(new Date().toLocaleTimeString());
      } catch (error) {
        setMappingInventory(null);
        addNote('error', error instanceof Error ? error.message : 'The approved CAD library could not be loaded.');
      }
    };
    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', refresh);
    window.addEventListener(CAD_STANDARDS_CHANGED_EVENT, refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', refresh);
      window.removeEventListener(CAD_STANDARDS_CHANGED_EVENT, refresh);
    };
  }, [addNote, clientOptions, discipline, mappingProjectId, libraryRevision, selectedClientId]);

  useEffect(() => {
    let active = true;
    setProjectTitleBlock(null);
    setTitleBlockMessage('');
    if (!titleBlockGroupId) {
      setIsLoadingProjectTitleBlock(false);
      return () => { active = false; };
    }
    setIsLoadingProjectTitleBlock(true);
    getProjectTitleBlock(titleBlockGroupId, discipline)
      .then((asset) => { if (active) setProjectTitleBlock(asset); })
      .catch((error) => {
        if (active) setTitleBlockMessage(error instanceof Error ? error.message : 'The local project title block could not be read.');
      })
      .finally(() => { if (active) setIsLoadingProjectTitleBlock(false); });
    return () => { active = false; };
  }, [discipline, titleBlockGroupId]);

  useEffect(() => {
    if (titleBlockGroupId && !clientOptions.some((client) => client.id === titleBlockGroupId)) {
      setTitleBlockGroupId('');
      setProjectTitleBlock(null);
      setTitleBlockMessage('');
    }
  }, [clientOptions, titleBlockGroupId]);

  const refresh = useCallback(async () => {
    try {
      const [items, total] = await Promise.all([listPdfs(discipline), totalStoredBytes()]);
      if (!mounted.current || disciplineRef.current !== discipline) return;
      const availableIds = items.map((item) => item.id);
      const previouslyAvailableIds = knownBatchPdfIds.current;
      setBatchPdfSelection((selection) =>
        reconcilePdfBatchSelection(selection, previouslyAvailableIds, availableIds));
      knownBatchPdfIds.current = new Set(availableIds);
      setSaved(items);
      setUsedBytes(total);
      setLoadError('');
    } catch (e) {
      if (mounted.current) setLoadError(e instanceof Error ? e.message : 'Saved PDFs could not be loaded.');
    } finally {
      if (mounted.current) setLoading(false);
    }
  }, [discipline]);

  const runEdeExtraction = async (
    meta: PdfMeta,
    bytes: ArrayBuffer,
    shouldContinue: () => boolean,
    reportPage: (page: number, total: number, method: 'PDF text' | 'OCR') => void,
  ) => {
    await updatePdfMeta(meta.id, {
      analysisStatus: 'extracting',
      analysisPagesDone: 0,
      analysisRecordCount: 0,
      analysisMessage: '',
      autocadStatus: 'not-connected',
    });
    if (mounted.current) await refresh();
    let result;
    try {
      result = await extractPdfEngineeringTags(bytes, reportPage, shouldContinue);
    } catch (error) {
      if (!shouldContinue()) throw new StoreError('cancelled', 'EDE extraction paused.');
      throw error;
    }
    if (!shouldContinue()) throw new StoreError('cancelled', 'EDE extraction paused.');
    await savePdfExtractedText(meta.id, result.pageText);
    const noteCandidates = extractPdfNoteCandidates(result.pageText);
    const ede = savePdfExtraction(discipline === 'PFD' ? 'pfd' : 'pid', {
      id: meta.id,
      alias: meta.alias,
    }, [...result.candidates, ...noteCandidates]);
    if (mounted.current) setSourceRevision((revision) => revision + 1);
    const hasReadableText = result.pageText.some((pageText) =>
      pageText.searchableText.trim() || pageText.ocrTiles.some((text) => text.trim()),
    );
    const status = ede.recordCount || hasReadableText ? 'needs-review' : 'no-tags';
    await updatePdfMeta(meta.id, {
      analysisStatus: status,
      analysisPagesDone: result.pages,
      analysisRecordCount: ede.recordCount,
      analysisMessage: result.ocrPages
        ? `Page text and OCR from ${result.ocrPages} page(s) are saved locally. ${result.candidates.length} tag candidate(s) and ${noteCandidates.length} note(s) need review.`
        : `Page text is saved locally. ${result.candidates.length} tag candidate(s) and ${noteCandidates.length} note(s) need review.`,
      autocadStatus: 'not-connected',
    });
    return {
      ...ede,
      tagCount: result.candidates.length,
      noteCount: noteCandidates.length,
    };
  };

  useEffect(() => {
    mounted.current = true;
    setLoading(true);
    setSelectedId(null);
    setPage(1);
    void refresh();
    const onFocus = () => void refresh();
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('focus', onFocus);
      mounted.current = false;
      tasksRef.current.forEach((t) => { t.cancelled = true; });
      tasksRef.current = [];
    };
  }, [refresh]);

  useEffect(() => {
    if (sourceTargetHandled.current) return;
    const targetId = new URLSearchParams(window.location.search).get('pdf');
    const target = saved.find((item) => item.id === targetId);
    if (!target) return;
    const recordId = new URLSearchParams(window.location.search).get('record');
    if (recordId) setTargetRecordId(recordId);
    sourceTargetHandled.current = true;
    setSelectedId(target.id);
    const targetPage = Number(new URLSearchParams(window.location.search).get('page'));
    setPage(Number.isInteger(targetPage) && targetPage >= 1 && targetPage <= target.pageCount ? targetPage : 1);
    window.setTimeout(() => document.querySelector('[data-testid="panel-source-page"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }, [saved]);

  const processTask = async (task: Task, counters: { done: number; pagesDone: number }, total: number) => {
    const taskDiscipline = discipline;
    const alive = () => !task.cancelled && mounted.current && disciplineRef.current === taskDiscipline;
    task.state = 'working';
    try {
      if (task.file.size > MAX_FILE_BYTES) throw new StoreError('too-large', 'A PDF is larger than 100 MB and was skipped.');
      const bytes = await task.file.arrayBuffer();
      if (!alive()) return;
      let pages: number;
      try {
        pages = await validatePdf(bytes);
      } catch (e) {
        const name = (e as { name?: string })?.name;
        if (name === 'PasswordException') throw new Error('A PDF is password-protected. Remove the password and add it again.');
        if (name === 'InvalidPDFException' || name === 'FormatError') throw new Error('A file is not a valid PDF, or it is damaged.');
        throw new Error('A PDF could not be read. It may be damaged.');
      }
      if (!alive()) return;
      if (pages < 1) throw new Error('A PDF has no pages.');
      let hash: string;
      try {
        hash = await sha256Hex(bytes);
      } catch {
        throw new Error('Duplicate check is not supported in this browser, so the PDF was not saved.');
      }
      if (!alive()) return;
      const meta = await savePdf({
        discipline: taskDiscipline,
        bytes,
        pageCount: pages,
        hash,
        originalName: task.file.name,
      }, alive);
      counters.pagesDone += pages;
      if (mounted.current) {
        setProgress({ total, done: counters.done, pagesDone: counters.pagesDone, active: 1, phase: 'extracting', currentAlias: meta.alias, pageNow: 0, pageTotal: pages });
        await refresh();
      }
      try {
        const ede = await runEdeExtraction(meta, bytes, alive, (pageNumber, pageTotal) => {
          if (mounted.current) setProgress((current) => current
            ? { ...current, phase: 'extracting', currentAlias: meta.alias, pageNow: pageNumber, pageTotal }
            : current);
        });
        if (alive()) addNote('info', `${meta.alias}: ${ede.tagCount} tag candidate(s) and ${ede.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`);
      } catch (e) {
        const cancelled = e instanceof StoreError && e.code === 'cancelled';
        const message = cancelled ? 'Extraction paused. Resume it from this saved PDF.' : extractionFailureMessage(e);
        await updatePdfMeta(meta.id, {
          analysisStatus: cancelled ? 'paused' : 'failed',
          analysisMessage: message,
        }).catch(() => undefined);
        if (!cancelled && alive()) addNote('error', `${meta.alias}: ${message}`);
      }
      task.state = 'done';
      if (mounted.current) await refresh();
    } catch (e) {
      task.state = 'failed';
      if (!(e instanceof StoreError && e.code === 'cancelled') && alive()) {
        addNote('error', e instanceof Error ? e.message : 'A PDF could not be added.');
      }
    } finally {
      counters.done += 1;
      if (mounted.current) {
        setProgress((current) => current
          ? { ...current, total, done: counters.done, pagesDone: counters.pagesDone, active: 0 }
          : current);
      }
    }
  };

  const addFiles = (selected: File[]) => {
    if (progress || loading || loadError) return;
    if (!selected.length) return;
    const accepted = selected.filter(looksPdf);
    if (accepted.length < selected.length) addNote('error', `${selected.length - accepted.length} file(s) skipped. Choose PDF files only.`);
    if (!accepted.length) return;
    const tasks: Task[] = accepted.map((file) => ({ id: ++noteSeq.current, file, cancelled: false, state: 'queued' }));
    tasksRef.current = [...tasksRef.current, ...tasks];
    const counters = { done: 0, pagesDone: 0 };
    setProgress({ total: tasks.length, done: 0, pagesDone: 0, active: 0, phase: 'checking' });
    let next = 0;
    const worker = async () => {
      while (next < tasks.length && mounted.current) {
        const t = tasks[next++];
        if (t.cancelled) { counters.done += 1; continue; }
        await processTask(t, counters, tasks.length);
      }
    };
    // One OCR job at a time keeps browser memory and CPU use predictable on large batches.
    void worker().then(() => {
      tasksRef.current = tasksRef.current.filter((t) => !tasks.includes(t));
      if (!mounted.current) return;
      const ok = tasks.filter((t) => t.state === 'done').length;
      if (ok) addNote('info', `${ok} PDF(s) saved on this device. Check each PDF's EDE status below; AutoCAD is not connected.`);
      setProgress(null);
    });
  };

  const processSavedPdf = async (meta: PdfMeta) => {
    if (progress || processingId) return;
    setProcessingId(meta.id);
    setProgress({ total: 1, done: 0, pagesDone: 0, active: 1, phase: 'extracting', currentAlias: meta.alias, pageNow: 0, pageTotal: meta.pageCount });
    try {
      const bytes = await getPdfBytes(meta.id);
      const ede = await runEdeExtraction(meta, bytes, () => mounted.current, (pageNumber, pageTotal) => {
        if (mounted.current) setProgress((current) => current
          ? { ...current, phase: 'extracting', pageNow: pageNumber, pageTotal }
          : current);
      });
      addNote('info', `${meta.alias}: ${ede.tagCount} tag candidate(s) and ${ede.noteCount} PDF note(s) were added to EDE for review. Full page text is saved locally; AutoCAD is not connected.`);
    } catch (error) {
      const message = extractionFailureMessage(error);
      await updatePdfMeta(meta.id, {
        analysisStatus: 'failed',
        analysisMessage: message,
      }).catch(() => undefined);
      addNote('error', `${meta.alias}: ${message}`);
    } finally {
      setProgress(null);
      setProcessingId(null);
      await refresh();
    }
  };

  const cancelBatch = () => {
    tasksRef.current.forEach((t) => { if (t.state !== 'done') t.cancelled = true; });
    addNote('info', 'Remaining imports were cancelled. Finished files stay saved.');
  };

  const remove = async (id: string) => {
    setConfirm(null);
    try {
      await deletePdfs([id]);
      if (selectedId === id) setSelectedId(null);
      await refresh();
    } catch { addNote('error', 'The PDF could not be deleted from local storage.'); }
  };

  const clearAll = async () => {
    setConfirm(null);
    tasksRef.current.forEach((t) => { t.cancelled = true; });
    try {
      await clearDiscipline(discipline);
      setSelectedId(null);
      await refresh();
    } catch { addNote('error', 'Saved PDFs could not be cleared.'); }
  };

  const download = async (meta: PdfMeta) => {
    try {
      const bytes = await getPdfBytes(meta.id);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `original-source-${discipline === 'PFD' ? 'pfd' : 'pid'}-pdf-${meta.aliasNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch { addNote('error', 'The original PDF could not be read for download.'); }
  };

  const handleProjectTitleBlockUpload = async (file: File | undefined) => {
    if (!file || !titleBlockGroupId) return;
    if (file.size > MAX_PROJECT_TITLE_BLOCK_BYTES) {
      setTitleBlockMessage('The project title block is larger than the 100 MB local upload limit.');
      if (titleBlockInputRef.current) titleBlockInputRef.current.value = '';
      return;
    }
    if (projectTitleBlock && !window.confirm(
      'Replace the saved title block for this project in this browser? The previous local file will be replaced.',
    )) {
      if (titleBlockInputRef.current) titleBlockInputRef.current.value = '';
      return;
    }
    setIsSavingProjectTitleBlock(true);
    setTitleBlockMessage('');
    try {
      await saveProjectTitleBlock(titleBlockGroupId, discipline, file.name, new Uint8Array(await file.arrayBuffer()));
      setProjectTitleBlock(await getProjectTitleBlock(titleBlockGroupId, discipline));
      setTitleBlockMessage('Title block saved for this group in this browser.');
    } catch (error) {
      setTitleBlockMessage(error instanceof Error ? error.message : 'The project title block could not be saved locally.');
    } finally {
      setIsSavingProjectTitleBlock(false);
      if (titleBlockInputRef.current) titleBlockInputRef.current.value = '';
    }
  };

  const removeProjectTitleBlock = async () => {
    if (!titleBlockGroupId || !projectTitleBlock) return;
    if (!window.confirm('Remove this client folder title block from this browser? Existing generated DWGs are not changed.')) return;
    setTitleBlockMessage('');
    try {
      await deleteProjectTitleBlock(titleBlockGroupId, discipline);
      setProjectTitleBlock(null);
      setTitleBlockMessage('Group title block removed from this browser.');
    } catch (error) {
      setTitleBlockMessage(error instanceof Error ? error.message : 'The project title block could not be removed.');
    }
  };

  const downloadRunner = async () => {
    if (!selectedBatchPdfs.length) {
      setRunnerMessage('Select at least one PDF to include in the AutoCAD runner.');
      return;
    }
    if (!titleBlockGroupId) {
      setRunnerMessage('Choose the project folder and its saved title block. Every drawing page needs the shared title-block XREF for automatic scaling.');
      return;
    }
    if (progress !== null || isPreparingRunner || isSavingProjectTitleBlock || loading || loadError) return;
    setIsPreparingRunner(true);
    setPreparedRunnerDownload(null);
    const showRunnerStage = async (message: string) => {
      if (!mounted.current) return;
      setRunnerMessage(message);
      await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
    };
    try {
      await showRunnerStage('Checking selected PDFs and project title block…');
      const totalBytes = selectedBatchPdfs.reduce((total, item) => total + item.size, 0);
      await showRunnerStage('Reading the saved project title block…');
      const savedTitleBlock = titleBlockGroupId
        ? await getProjectTitleBlockAsset(titleBlockGroupId, discipline)
        : null;
      if (!savedTitleBlock) {
        throw new Error('Upload a standalone DWG title block for the selected client folder before preparing its AutoCAD runner.');
      }
      if (totalBytes + (savedTitleBlock?.bytes ?? 0) > MAX_RUNNER_BATCH_BYTES) {
        throw new Error('The saved source PDFs and client title block exceed the 500 MB limit for this local AutoCAD runner package.');
      }
      const basic = runnerMode === 'basic';
      let approvedSymbols: ApprovedRunnerSymbol[] = [];
      let approvedStandards: ApprovedRunnerStandard[] = [];
      const blockAssets: RunnerBlockAsset[] = [];
      if (basic) {
        await showRunnerStage('Basic mode: loading approved exact-name layer colours and confirmed valve masks…');
        try {
          const standards = loadCadStandardsLibrary();
          const loadedStandards = await loadPrivateLegendsStandards(
            standards,
            mappingProjectId || undefined,
            discipline,
            await listLocalCadSources(),
            getLocalCadSourceContent,
          );
          approvedStandards = loadedStandards.filter((standard) => standard.category === 'layer');
          const candidateItems: CadLibraryItem[] = [
            ...standards.companyItems,
            ...(mappingProjectId ? standards.projects[mappingProjectId]?.items ?? [] : []),
          ];
          const reviewedValves = candidateItems.filter((item) =>
            item.category === 'symbol' &&
            item.reviewStatus === 'reviewed' &&
            item.sourceKind === 'extracted-dwg' &&
            [discipline, 'Shared'].includes(item.fields.find((field) => field.label === 'Source discipline')?.value?.trim() ?? '') &&
            (item.fields.find((field) => field.label === 'Fallback category')?.value?.trim().toLowerCase() ?? '') === 'valve'
          );
          for (const item of reviewedValves) {
            const fieldValue = (label: string) => item.fields.find((field) => field.label === label)?.value?.trim() ?? '';
            const sourceId = fieldValue('Source drawing ID');
            const blockAssetId = fieldValue('Block asset ID');
            const blockName = fieldValue('Block name');
            const targetLayer = fieldValue('Target CAD layer');
            const sourceDiscipline = fieldValue('Source discipline');
            const savedBoundary = fieldValue('Wipeout mask boundary');
            if (!sourceId || !blockAssetId || !blockName || !savedBoundary ||
              (sourceDiscipline !== 'PFD' && sourceDiscipline !== 'P&ID' && sourceDiscipline !== 'Shared')) continue;
            try {
              const wipeoutBoundary = parseValveMaskBoundary(savedBoundary);
              const preview = await getLocalCadBlockPreview(blockAssetId);
              if (!preview.geometryDescriptor?.primitives.length || !preview.geometryDescriptor.bounds) continue;
              approvedSymbols.push({
                sourceId,
                blockAssetId,
                blockName,
                fallbackCategory: 'valve',
                targetLayer: targetLayer || '0',
                discipline: sourceDiscipline,
                wipeoutBoundary,
                ...(item.scope === 'project' && item.projectId ? { projectId: item.projectId } : {}),
              });
              blockAssets.push({
                id: blockAssetId,
                content: new Uint8Array(0),
                format: preview.format ?? 'DWG',
                geometryDescriptor: preview.geometryDescriptor,
              });
            } catch {
              // Basic mode never blocks on an incomplete or unreadable valve mask.
            }
          }
        } catch {
          // Basic mode never blocks if Legends Library is unavailable or incomplete.
        }
      }
      if (!basic) {
      await showRunnerStage('Loading approved Legends and project mappings…');
      const standards = loadCadStandardsLibrary();
      if (mappingProjectId && !standards.projects[mappingProjectId]) {
        throw new Error('That project library is no longer available. Select a current project mapping or use Legends Library only.');
      }
      const candidateItems: CadLibraryItem[] = [
        ...standards.companyItems,
        ...(mappingProjectId ? standards.projects[mappingProjectId]?.items ?? [] : []),
      ];
      const approved = candidateItems.filter((item) =>
        item.category === 'symbol' &&
        item.reviewStatus === 'reviewed' &&
        item.sourceKind === 'extracted-dwg' &&
        [discipline, 'Shared'].includes(item.fields.find((field) => field.label === 'Source discipline')?.value?.trim() ?? '')
      );
      approvedSymbols = approved.flatMap((item) => {
        const fieldValue = (label: string) => item.fields.find((field) => field.label === label)?.value?.trim() ?? '';
        const sourceId = fieldValue('Source drawing ID');
        const blockAssetId = fieldValue('Block asset ID');
        const blockName = fieldValue('Block name');
        const fallbackCategory = fieldValue('Fallback category');
        const targetLayer = fieldValue('Target CAD layer');
        const sourceDiscipline = fieldValue('Source discipline');
        if (!sourceId || !blockAssetId || !blockName || !fallbackCategory ||
          (sourceDiscipline !== 'PFD' && sourceDiscipline !== 'P&ID' && sourceDiscipline !== 'Shared')) return [];
        if (!targetLayer || targetLayer.toUpperCase() === '0') {
          throw new Error(`Approved block "${blockName}" has no valid target CAD layer. Re-review it and select an approved non-zero layer.`);
        }
        let wipeoutBoundary: ValveMaskPoint[] | undefined;
        if (fallbackCategory.toLowerCase() === 'valve') {
          const savedBoundary = fieldValue('Wipeout mask boundary');
          try {
            wipeoutBoundary = parseValveMaskBoundary(savedBoundary);
          } catch (error) {
            throw new Error(
              `Approved valve "${blockName}" has no valid reviewed body mask. Re-review the valve outline before preparing the AutoCAD runner. ${
                error instanceof Error ? error.message : ''
              }`,
            );
          }
        }
        return [{
          sourceId,
          blockAssetId,
          blockName,
          fallbackCategory,
          targetLayer,
          discipline: sourceDiscipline,
          ...(wipeoutBoundary ? { wipeoutBoundary } : {}),
          ...(item.scope === 'project' && item.projectId ? { projectId: item.projectId } : {}),
        }];
      });
      await showRunnerStage('Checking the approved Legends layer, text, and linetype standards…');
      approvedStandards = await loadPrivateLegendsStandards(
        standards,
        mappingProjectId || undefined,
        discipline,
        await listLocalCadSources(),
        getLocalCadSourceContent,
      );
      const uniqueAssetIds = [...new Set(approvedSymbols.map((symbol) => symbol.blockAssetId))];
      for (const [index, id] of uniqueAssetIds.entries()) {
        await showRunnerStage(`Loading approved CAD block ${index + 1} of ${uniqueAssetIds.length}…`);
        const [content, preview] = await Promise.all([
          getLocalCadBlockAsset(id),
          getLocalCadBlockPreview(id),
        ]);
        blockAssets.push({
          id,
          content,
          format: preview.format ?? 'DWG',
          ...(preview.geometryDescriptor ? { geometryDescriptor: preview.geometryDescriptor } : {}),
        });
      }
      const blockAssetById = new Map(blockAssets.map((asset) => [asset.id, asset]));
      const localSourcesById = new Map((await listLocalCadSources()).map((source) => [source.id, source]));
      const symbolsBySourceId = new Map<string, ApprovedRunnerSymbol[]>();
      for (const symbol of approvedSymbols) {
        const savedGeometry = blockAssetById.get(symbol.blockAssetId)?.geometryDescriptor;
        if (savedGeometry?.primitives.length && savedGeometry.bounds) continue;
        const sourceSymbols = symbolsBySourceId.get(symbol.sourceId) ?? [];
        sourceSymbols.push(symbol);
        symbolsBySourceId.set(symbol.sourceId, sourceSymbols);
      }
      const derivedBlockAssets: Array<{
        id: string;
        sourceId: string;
        blockName: string;
        content: Uint8Array;
        geometryDescriptor: NonNullable<RunnerBlockAsset['geometryDescriptor']>;
      }> = [];
      for (const [sourceId, sourceSymbols] of symbolsBySourceId) {
        await showRunnerStage('Checking approved block geometry against its local source drawing…');
        const source = localSourcesById.get(sourceId);
        const sourceAssets = sourceSymbols
          .map((symbol) => blockAssetById.get(symbol.blockAssetId))
          .filter((asset): asset is RunnerBlockAsset => Boolean(asset));
        if (!source || source.format !== 'DXF') {
          for (const asset of sourceAssets) {
            asset.geometryIndexError = source ? 'SOURCE_DWG_REQUIRES_OVERVIEW_DXF' : 'SOURCE_NOT_AVAILABLE';
          }
          continue;
        }
        try {
          const sourceBytes = await getLocalCadSourceContent(sourceId);
          if (sourceBytes.byteLength > 50 * 1024 * 1024) {
            for (const asset of sourceAssets) asset.geometryIndexError = 'SOURCE_DXF_TOO_LARGE';
            continue;
          }
          const sourceText = new TextDecoder('windows-1252').decode(sourceBytes);
          const blockPreviews = buildCadBlockPreviews(
            sourceText,
            [...new Set(sourceSymbols.map((symbol) => symbol.blockName))],
          );
          for (const symbol of sourceSymbols) {
            const asset = blockAssetById.get(symbol.blockAssetId);
            if (!asset) continue;
            const descriptor = blockPreviews.get(symbol.blockName)?.geometryDescriptor;
            if (!descriptor || !descriptor.primitives.length || !descriptor.bounds) {
              asset.geometryIndexError = 'BLOCK_NOT_FOUND_OR_UNSUPPORTED';
              continue;
            }
            asset.geometryDescriptor = descriptor;
            derivedBlockAssets.push({
              id: asset.id,
              sourceId,
              blockName: symbol.blockName,
              content: asset.content,
              geometryDescriptor: descriptor,
            });
          }
        } catch {
          for (const asset of sourceAssets) asset.geometryIndexError = 'SOURCE_DXF_UNREADABLE';
        }
      }
      if (derivedBlockAssets.length) {
        await showRunnerStage('Saving verified block geometry locally…');
        await saveLocalCadBlockAssets(derivedBlockAssets);
      }
      }
      const edeRecordsByPdf = new Map<string, RunnerEdeRecord[]>();
      await showRunnerStage(basic ? 'Basic mode: retaining PDF source layers; only exact approved layer-name colour matches and confirmed valve masks can apply…' : 'Linking reviewed EDE records to the selected PDFs…');
      const engineeringDrawings = basic ? [] : getEngineeringDrawings(discipline === 'PFD' ? 'pfd' : 'pid');
      // Conservative conflict check across this discipline; the same StableID may
      // occur on several pages without being a second engineering identity.
      const conflictingTags = conflictingCadTags(engineeringDrawings.flatMap((drawing) =>
        drawing.rows.map((row) => ({ stableId: row.id, itemTag: row.itemTag }))));
      const attributeRules = basic ? [] : loadEffectiveAttributeRules(discipline, mappingProjectId || undefined);
      for (const drawing of engineeringDrawings) {
        for (const row of drawing.rows) {
          if (!row.sourcePdfId) continue;
          const pageNumbers = new Set([
            Number(row.sourcePage),
            ...(row.sourceLocations ?? []).map((location) => location.pageNumber),
          ].filter((pageNumber) => Number.isInteger(pageNumber) && pageNumber > 0));
          for (const pageNumber of pageNumbers) {
            const records = edeRecordsByPdf.get(row.sourcePdfId) ?? [];
            if (records.some((record) => record.stableId === row.id && record.pageNumber === pageNumber)) continue;
            records.push({
              stableId: row.id,
              itemTag: row.itemTag,
              type: row.type,
              pageNumber,
              fields: Object.fromEntries(EDE_ATTRIBUTE_FIELDS.map((field) => [field, row[field]])),
            });
            edeRecordsByPdf.set(row.sourcePdfId, records);
          }
        }
      }
      const runnerJobs: Parameters<typeof buildAutoCadDwgRunnerPackage>[0] = [];
      for (const [index, meta] of selectedBatchPdfs.entries()) {
        await showRunnerStage(`Reading PDF ${index + 1} of ${selectedBatchPdfs.length}: ${meta.alias}…`);
        const pdfBytes = await getPdfBytes(meta.id);
        const actualHash = await sha256Hex(pdfBytes);
        if (actualHash.toLowerCase() !== meta.hash.toLowerCase()) {
          throw new Error(`${meta.alias} changed in local storage. Re-upload it before creating the AutoCAD runner.`);
        }
        const detected = await inspectPdfPageSizes(pdfBytes, (pageNumber, pageCount) => {
          if (mounted.current) setRunnerMessage(`Reading ${meta.alias} · page ${pageNumber} of ${pageCount} · detecting drawing number…`);
        });
        if (detected.pageSizes.length !== meta.pageCount) {
          throw new Error(`${meta.alias} page count changed. Re-upload it before preparing the runner.`);
        }
        let reviewPages = await getPdfExtractedText(meta.id);
        if (!hasCompleteReviewTextIndex(reviewPages, meta.pageCount)) {
          await showRunnerStage(`Refreshing local page text and OCR for ${meta.alias} before packaging…`);
          const refreshed = await extractPdfEngineeringTags(
            pdfBytes,
            (pageNumber, pageTotal, method) => {
              if (mounted.current) {
                setRunnerMessage(
                  `Refreshing local text/OCR · ${meta.alias} · page ${pageNumber} of ${pageTotal} · ${method}`,
                );
              }
            },
          );
          if (refreshed.pages !== meta.pageCount ||
              !hasCompleteReviewTextIndex(refreshed.pageText, meta.pageCount)) {
            throw new Error(`${meta.alias} did not produce a complete page text/OCR index. The runner was not packaged.`);
          }
          await savePdfExtractedText(meta.id, refreshed.pageText);
          reviewPages = refreshed.pageText;
        }
        runnerJobs.push({
          pageCount: meta.pageCount,
          pageSizesPoints: detected.pageSizes,
          reviewTextSpansByPage: Array.from({ length: meta.pageCount }, (_, pageIndex) =>
            reviewPages.find((pageText) => pageText.pageNumber === pageIndex + 1)?.reviewTextSpans ?? []),
          pageDrawingNames: detected.pageDrawingNames,
          pdfBytes: new Uint8Array(pdfBytes),
          sourceHash: actualHash,
          sourceId: meta.id,
          sourceName: meta.alias,
          originalName: meta.originalName ?? meta.alias,
          discipline,
          edeRecords: edeRecordsByPdf.get(meta.id) ?? [],
          attributeRules,
          conflictingTags,
          conversionMode: runnerMode,
          requireLegendsLibrary: !basic,
          ...(mappingProjectId ? { projectId: mappingProjectId } : {}),
          ...(titleBlockGroupId ? { titleBlockGroupId } : {}),
        });
      }
      await showRunnerStage('Building the runner and packaging PDFs in the background…');
      const blob = await buildAutoCadDwgRunnerPackageInWorker(
        runnerJobs,
        approvedSymbols,
        blockAssets,
        approvedStandards,
        savedTitleBlock ? {
          groupId: savedTitleBlock.projectId,
          workspaceType: savedTitleBlock.workspaceType,
          titleBlockId: savedTitleBlock.titleBlockId,
          titleBlockPath: savedTitleBlock.titleBlockPath,
          xrefName: savedTitleBlock.xrefName,
          expectedSize: savedTitleBlock.expectedSize,
          version: savedTitleBlock.version,
          content: savedTitleBlock.content,
        } satisfies RunnerTitleBlockAsset : undefined,
        (progress) => {
          if (!mounted.current) return;
          setRunnerMessage(
            `Packaging runner ZIP · file ${progress.fileIndex} of ${progress.fileCount} · ${progress.path} · ${fmt(progress.processedBytes)} of ${fmt(progress.fileBytes)}`,
          );
        },
      );
      const url = URL.createObjectURL(blob);
      const runnerPageTotal = selectedBatchPdfs.reduce((total, item) => total + item.pageCount, 0);
      const conflictingStandardCount = approvedStandards.filter((standard) => standard.conflictSourceIds?.length).length;
      setPreparedRunnerDownload({
        url,
        blob,
        filename: CAD_BATCH_RUNNER_DOWNLOAD_FILENAME,
        version: CAD_BATCH_RUNNER_BUILD_VERSION,
        bytes: blob.size,
        sourceCount: selectedBatchPdfs.length,
        pageCount: runnerPageTotal,
        inputSignature: runnerInputSignature,
      });
      setRunnerMessage(
        `Runner ${CAD_BATCH_RUNNER_BUILD_VERSION} is being downloaded. It contains ${selectedBatchPdfs.length} selected PDF(s) and can create ${runnerPageTotal} separate DWG file(s). ` +
        'DWG filenames use automatically detected PDF drawing numbers. Unreadable numbers use temporary names marked FALLBACK_REVIEW in batch_manifest.json; duplicate numbers receive a unique page suffix. ' +
        (basic ? 'BASIC PDF mode: original imported geometry and selected title block. Approved colours apply only to source layers whose names exactly match an approved Legends layer; this mode does not create semantic layer mappings. Confirmed valve body masks may apply. No tracing/linetype setup, text restyling or block replacement. Visual review remains required. ' :
        `${approvedSymbols.filter((symbol) => (symbol.discipline === discipline || symbol.discipline === 'Shared') && (!symbol.projectId || symbol.projectId === mappingProjectId)).length} reviewed symbol mapping(s) and ` +
        `${approvedStandards.length} approved-source Legends layer/text/linetype/dimension standard(s) are included; exact records are in CAD_STANDARDS_MANIFEST.json. No generic layer defaults were substituted.` +
        (conflictingStandardCount
          ? ` ${conflictingStandardCount} duplicate standard definition(s) were merged consistently: discipline-specific sources override Shared, and same-scope conflicts use the later saved source. See conflictSourceIds in CAD_STANDARDS_MANIFEST.json.`
          : '')) +
        ' Each page is uniformly calibrated to the shared title-block XREF frame; no calibration input is requested.' +
        (savedTitleBlock ? ' The selected client title block is included for 1:1 XREF attachment; keep its output companion DWG beside the generated pages.' : '')
      );
    } catch (error) {
      setRunnerMessage(error instanceof Error ? error.message : 'The AutoCAD runner could not be prepared. Try a smaller PDF batch.');
      window.setTimeout(() => runnerMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
    } finally {
      setIsPreparingRunner(false);
    }
  };

  const downloadDxf = async (onlyPdf?: PdfMeta) => {
    const scale = Number(dxfScale);
    if (!Number.isFinite(scale) || scale <= 0) {
      setDxfMessage('Enter a scale multiplier greater than zero.');
      return;
    }
    setIsPreparingDxf(true);
    setDxfMessage('Reading PDF vector geometry…');
    try {
      const { buildPdfDxfPackage } = await import('@/lib/pdf-dxf-export');
      const result = await buildPdfDxfPackage(
        (onlyPdf ? [onlyPdf] : saved).map((meta) => ({ aliasNumber: meta.aliasNumber, bytes: () => getPdfBytes(meta.id) })),
        scale,
        (pdf, page, total) => { if (mounted.current) setDxfMessage(`Creating DXF: PDF ${pdf} · page ${page} of ${total}…`); },
        () => mounted.current && disciplineRef.current === discipline,
      );
      if (!mounted.current || disciplineRef.current !== discipline) return;
      const url = URL.createObjectURL(result.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'pdf-dxf-pages.zip';
      document.body.append(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const skipped = result.reports.length - result.exported;
      setDxfMessage(`${result.exported} DXF page(s) created${skipped ? `; ${skipped} page(s) skipped—read the report` : ''}. Raw vector output—not a verified exact PDF match. Compare each page with its source; library replacement and engineering scale are not verified.`);
    } catch (error) {
      if (mounted.current) setDxfMessage(error instanceof Error ? error.message : 'DXF export failed; no CAD output was confirmed.');
    } finally {
      if (mounted.current) setIsPreparingDxf(false);
    }
  };

  const selected = useMemo(() => saved.find((m) => m.id === selectedId) ?? null, [saved, selectedId]);
  const sourceMarkers = useMemo(() => {
    if (!selectedId || !targetRecordId) return [];
    try {
      const workspace = getEngineeringDrawings(discipline === 'PFD' ? 'pfd' : 'pid');
      const drawing = workspace.find((item) => item.sourcePdfId === selectedId);
      const row = drawing?.rows.find((item) => item.id === targetRecordId);
      return (row?.sourceLocations ?? [])
        .filter((location) => location.pageNumber === page)
        .map((location) => ({ id: row!.id, label: row!.itemTag, location }));
    } catch {
      return [];
    }
  }, [discipline, page, selectedId, sourceRevision, targetRecordId]);
  const activeMarkupReport = markupReview?.sourceId === selectedId &&
    markupReview.pageNumber === page ? markupReview.report : null;
  const totalPages = saved.reduce((t, m) => t + m.pageCount, 0);
  const busy = progress !== null;
  const pct = Math.min(100, (usedBytes / MAX_TOTAL_BYTES) * 100);
  const runnerBlockedReason = loadError
    ? 'The saved PDF list could not be loaded. Resolve the storage warning before preparing the runner.'
    : loading
      ? 'Wait for the saved PDF list to finish loading.'
      : busy
        ? 'Finish the current PDF operation before preparing the runner.'
        : isLoadingProjectTitleBlock
          ? 'Loading the selected project title block…'
          : isSavingProjectTitleBlock
            ? 'Wait for the project title block to finish saving.'
            : !selectedBatchPdfs.length
              ? 'Select at least one PDF in “Choose PDFs for AutoCAD” using its Process checkbox (not the delete checkbox).'
              : !titleBlockGroupId
                ? 'Select the project/client folder that owns the saved title block.'
                : !projectTitleBlock
                  ? 'Upload and save a standalone DWG title block for the selected project/client folder.'
                  : null;

  return (
    <section className="pdf-workflow" aria-labelledby="pdf-workflow-title" data-testid="panel-pdf-workflow">
      <div className="pdf-panel-heading">
        <div>
          <div className="pdf-kicker">PDF INPUT · LOCAL SOURCE FILES · {discipline}</div>
          <h2 id="pdf-workflow-title">Source PDF files</h2>
          <p>Add PDFs for this {discipline} workspace. They stay in this browser and appear as PDF 1, PDF 2, and so on.</p>
        </div>
        <div className="pdf-actions">
          <label className="btn primary pdf-add-control" data-testid="label-add-pdfs">
            <FilePlus2 size={15} /> Add PDFs
            <input type="file" accept="application/pdf,.pdf" multiple aria-label="Add PDF files"
              disabled={busy || loading || !!loadError || !hashSupported}
              onChange={(e) => { addFiles(Array.from(e.currentTarget.files ?? [])); e.currentTarget.value = ''; }}
              data-testid="input-add-pdfs" />
          </label>
          <button className="btn subtle" type="button" onClick={() => setConfirm({ type: 'all' })}
            disabled={!saved.length} aria-label="Clear all saved PDFs" data-testid="button-clear-pdfs">
            <Trash2 size={14} /> Clear all
          </button>
        </div>
      </div>

      <div className="pdf-trust-note" data-testid="text-pdf-local-only">
        <HardDrive size={15} />
        <div className="pdf-trust-copy">
          <span>
            <strong>Saved on this device only.</strong> PDFs are not uploaded, backed up, or synced. Clearing browser data removes them.
            {!hashSupported && ' New PDFs cannot be added in this browser because duplicate checking needs a secure connection.'}
          </span>
          <details className="pdf-privacy-details">
            <summary>Privacy and scanned PDFs</summary>
            <p>
              Original PDFs are not changed. Searchable text and scanned pages are read in this browser. The OCR code and language files may be downloaded, but the PDF itself is not sent. PDF aliases hide file names only; names and logos printed inside the pages remain visible.
              {' '}Download an original if you need a separate copy.
            </p>
          </details>
        </div>
      </div>

      <DiagnosticUploadPanel />

      <div className="pdf-storage-line" data-testid="text-pdf-storage">
        <span>{fmt(usedBytes)} of {fmt(MAX_TOTAL_BYTES)} used (all disciplines)</span>
        <span>Limit {fmt(MAX_FILE_BYTES)} per PDF</span>
      </div>
      <div className="pdf-meter" role="progressbar" aria-label="Local storage used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <span style={{ width: `${pct}%` }} />
      </div>

      <div style={{ height: 12 }} />

      {progress && (
        <div className="pdf-progress" role="status" aria-live="polite" data-testid="status-pdf-progress">
          <div className="pdf-progress-top">
            <span><Loader2 size={12} className="pdf-spin" /> {progress.phase === 'checking'
              ? `Checking and saving: ${progress.done} of ${progress.total} file(s) finished · ${progress.pagesDone} page(s) verified`
              : `${progress.currentAlias ?? 'PDF'} · reading page ${progress.pageNow ?? 0} of ${progress.pageTotal ?? 0} for EDE`}</span>
            <button type="button" className="btn" onClick={cancelBatch} data-testid="button-cancel-import" aria-label="Cancel remaining imports">Cancel</button>
          </div>
          <div className="pdf-meter"><span style={{ width: `${progress.phase === 'checking'
            ? (progress.done / progress.total) * 100
            : ((progress.done + (progress.pageTotal ? (progress.pageNow ?? 0) / progress.pageTotal : 0)) / progress.total) * 100}%` }} /></div>
        </div>
      )}

      {notes.length > 0 && (
        <ul className="pdf-notes" aria-live="polite" data-testid="list-pdf-notes">
          {notes.map((n) => (
            <li key={n.id} className={n.kind === 'info' ? 'info' : ''} role={n.kind === 'error' ? 'alert' : undefined} data-testid={`status-pdf-note-${n.id}`}>
              {n.kind === 'error' ? <AlertTriangle size={14} /> : <FileText size={14} />}
              <span>{n.text}</span>
              <button type="button" aria-label="Dismiss message" onClick={() => setNotes((l) => l.filter((x) => x.id !== n.id))}><X size={13} /></button>
            </li>
          ))}
        </ul>
      )}

      {saved.length > 0 && (
        <div className="pdf-batch-controls" data-testid="pdf-batch-controls">
          <div className="pdf-batch-controls-copy">
            <strong>Choose PDFs for AutoCAD</strong>
            <span aria-live="polite" data-testid="text-pdf-batch-selection-count">
              {selectedBatchPdfs.length} of {saved.length} selected
            </span>
            <small>Only checked PDFs go into the runner. Select one or several.</small>
          </div>
          <div className="pdf-batch-control-actions">
            <button type="button" className="btn" onClick={selectAllBatchPdfs}
              disabled={busy || isPreparingRunner} data-testid="button-select-all-pdfs">Select all</button>
            <button type="button" className="btn" onClick={deselectAllBatchPdfs}
              disabled={busy || isPreparingRunner} data-testid="button-deselect-all-pdfs">Deselect all</button>
          </div>
        </div>
      )}
      {saved.length > 0 && selectedBatchPdfs.length === 0 && (
        <p className="pdf-batch-empty" role="status" data-testid="status-no-pdfs-selected">
          No PDFs selected. Use Select all or tick a PDF row before downloading the runner.
        </p>
      )}
      <div className="pdf-queue" aria-label="Saved PDF files">
        {confirm && (
          <div className="pdf-confirm" role="alertdialog" aria-label="Confirm delete" data-testid="dialog-confirm-delete">
            <span>
              {confirm.type === 'all'
                ? `Delete all ${saved.length} saved ${discipline} PDF(s) from this device? This cannot be undone.`
                : 'Delete this PDF from this device? This cannot be undone.'}
            </span>
            <button type="button" className="btn danger" data-testid="button-confirm-delete"
              onClick={() => (confirm.type === 'all' ? void clearAll() : void remove(confirm.id))}>Delete</button>
            <button type="button" className="btn" data-testid="button-cancel-delete" onClick={() => setConfirm(null)}>Keep</button>
          </div>
        )}
        {loading ? (
          <div className="pdf-queue-empty" role="status" data-testid="status-pdf-loading"><Loader2 size={16} className="pdf-spin" /> Loading saved PDFs</div>
        ) : loadError ? (
          <div className="pdf-queue-empty" role="alert" data-testid="status-pdf-load-error">
            <AlertTriangle size={16} /> {loadError}
            <button type="button" className="btn" onClick={() => { setLoading(true); void refresh(); }} data-testid="button-retry-load">Try again</button>
          </div>
        ) : saved.length ? saved.map((m) => (
          <div className={`pdf-file-row${m.id === selectedId ? ' is-selected' : ''}`} key={m.id} data-testid={`row-pdf-file-${m.id}`}>
            <button type="button" className="pdf-select" onClick={() => { setSelectedId(m.id); setTargetRecordId(null); setPage(1); }}
              aria-label={`Preview ${m.alias}`} aria-pressed={m.id === selectedId} data-testid={`button-select-pdf-${m.id}`}>
              <span className="pdf-file-icon"><FileText size={17} /></span>
              <span className="pdf-file-details">
                <strong className="pdf-filename" data-testid={`text-pdf-name-${m.id}`}>{m.alias}</strong>
                <span className="pdf-file-meta">{m.pageCount} page(s) · {fmt(m.size)} · saved locally</span>
                <span className="pdf-analysis-state" data-testid={`status-ede-${m.id}`}>
                  EDE: {m.analysisStatus === 'needs-review'
                    ? `${m.analysisRecordCount ?? 0} candidate(s) · review required`
                    : m.analysisStatus === 'no-tags'
                      ? 'No tag candidates found'
                      : m.analysisStatus === 'extracting'
                        ? processingId === m.id ? 'Extraction in progress' : 'Paused · resume available'
                        : m.analysisStatus === 'failed'
                          ? 'Extraction failed'
                          : m.analysisStatus === 'paused'
                            ? 'Paused · resume available'
                            : 'Not extracted yet'}
                  {' · AutoCAD: not connected'}
                </span>
                {m.analysisStatus === 'failed' && m.analysisMessage && (
                  <span className="pdf-analysis-state" role="status">{m.analysisMessage}</span>
                )}
              </span>
            </button>
            <span className="pdf-row-actions">
              <label className="pdf-batch-choice">
                <input type="checkbox"
                  checked={isPdfSelectedForBatch(batchPdfSelection, m.id)}
                  disabled={busy || isPreparingRunner}
                  onChange={() => toggleBatchPdf(m.id)}
                  aria-label={`Process ${m.alias} in the AutoCAD batch`}
                  data-testid={`checkbox-batch-pdf-${m.id}`} />
                <span>Process</span>
              </label>
              {m.analysisStatus !== 'needs-review' && processingId !== m.id && (
                <button type="button" className="btn pdf-extract-btn" disabled={busy}
                  onClick={() => void processSavedPdf(m)} data-testid={`button-extract-ede-${m.id}`}>
                  <FileText size={13} /> {m.analysisStatus === 'failed' ? 'Retry EDE' : m.analysisStatus === 'paused' || m.analysisStatus === 'extracting' ? 'Resume EDE' : 'Create EDE data'}
                </button>
              )}
              {(m.analysisStatus === 'needs-review' || m.analysisStatus === 'no-tags') && (
                <Link className="btn pdf-extract-btn" href={`/workspace/${discipline === 'PFD' ? 'pfd' : 'pid'}/engineering-data?source=${encodeURIComponent(m.id)}`}>
                  Open EDE
                </Link>
              )}
              {m.analysisStatus === 'needs-review' && (
                <button type="button" className="btn pdf-extract-btn" disabled={busy}
                  onClick={() => void processSavedPdf(m)} data-testid={`button-refresh-source-links-${m.id}`}>
                  <RefreshCw size={13} /> Recheck tags &amp; locations
                </button>
              )}
              {processingId === m.id && <span className="pdf-running-label"><Loader2 size={13} className="pdf-spin" /> Reading</span>}
              <button type="button" className="pdf-icon-btn" aria-label={`Preview ${m.alias}`} onClick={() => { setSelectedId(m.id); setTargetRecordId(null); setPage(1); }} data-testid={`button-preview-pdf-${m.id}`}><Eye size={15} /></button>
              <button type="button" className="pdf-icon-btn" aria-label={`Download original source ${m.alias}`} onClick={() => void download(m)} data-testid={`button-download-pdf-${m.id}`}><Download size={15} /></button>
              <button type="button" className="pdf-icon-btn danger" aria-label={`Remove ${m.alias}`} onClick={() => setConfirm({ type: 'one', id: m.id })} data-testid={`button-remove-pdf-${m.id}`}><X size={15} /></button>
            </span>
          </div>
        )) : (
          <div className="pdf-queue-empty" data-testid="empty-pdf-queue">
            <FileText size={18} />
            <span>No saved PDFs for {discipline}</span>
            <small>Add PDFs to keep them on this device. You can add several at once.</small>
          </div>
        )}
      </div>

      <div className="pdf-page-summary" style={{ marginTop: 10 }} data-testid="text-pdf-page-summary">
        {saved.length ? `${saved.length} PDF(s) · ${totalPages} total page(s)` : busy ? 'Working on your files' : 'No readable PDFs saved yet'}
      </div>
      {saved.length >= 100 && (
        <div className="pdf-trust-note" role="note" data-testid="text-large-batch-resume">
          <HardDrive size={15} />
          <span>
            This batch contains {saved.length} PDFs and {totalPages} pages. The AutoCAD runner tracks every page in a local journal beside the DWGs, so you can resume later with the same unchanged kit and output name. Progress is recorded on the Windows workstation, not in this browser.
          </span>
        </div>
      )}

      {selected && (
        <div className="pdf-source-box" data-testid="panel-source-page">
          <div className="pdf-page-select">
            <label htmlFor="pdf-page-picker">Source page</label>
            <select id="pdf-page-picker" value={page} onChange={(e) => setPage(Number(e.target.value))} data-testid="select-source-page" aria-label="Select source page">
              {Array.from({ length: selected.pageCount }, (_, i) => <option key={i + 1} value={i + 1}>Page {i + 1}</option>)}
            </select>
            <span>of {selected.pageCount} in {selected.alias}</span>
          </div>
          <PdfPagePreview fileId={selected.id} alias={selected.alias} pageCount={selected.pageCount}
            page={page} onPageChange={setPage} loadBytes={getPdfBytes} markers={sourceMarkers}
            markupCandidates={activeMarkupReport?.candidates}
            onMarkerClick={(recordId) => {
              const route = discipline === 'PFD' ? 'pfd' : 'pid';
              window.location.assign(`/workspace/${route}/engineering-data?source=${encodeURIComponent(selected.id)}&record=${encodeURIComponent(recordId)}`);
            }} />
          <PdfMarkupReviewPanel
            fileId={selected.id}
            pageNumber={page}
            loadBytes={getPdfBytes}
            onReport={(report) => setMarkupReview(report
              ? { sourceId: selected.id, pageNumber: page, report }
              : null)}
          />
        </div>
      )}

      <div className="pdf-capabilities">
        <div className="pdf-capability-storage pdf-dxf-export">
          <div className="capability-heading"><strong>Create DXF — no AutoCAD needed</strong></div>
          <label className="runner-project-choice">
            <span>Scale multiplier · 1 = PDF paper size in mm</span>
            <input type="number" min="0.000001" step="any" value={dxfScale}
              onChange={(event) => setDxfScale(event.target.value)} aria-label="DXF scale multiplier" />
          </label>
          <button className="btn primary" type="button" disabled={!saved.length || busy || loading || isPreparingDxf || isPreparingRunner || !!loadError}
            onClick={() => void downloadDxf(selected ?? undefined)} data-testid="button-export-dxf">
            {isPreparingDxf ? <><Loader2 size={14} className="pdf-spin" /> Creating DXF…</> : <><Download size={14} /> {selected ? `${selected.alias} · Download DXF pages` : 'Download all DXF pages'}</>}
          </button>
          {selected && saved.length > 1 && <button className="btn" type="button"
            disabled={busy || loading || isPreparingDxf || isPreparingRunner || !!loadError}
            onClick={() => void downloadDxf()} data-testid="button-export-all-dxf">All PDFs · Download DXF pages</button>}
          <p>One editable DXF per vector PDF page. Scanned pages are not automatically traced. This exports raw PDF geometry, not library-standard symbols. Source details may remain—review/redact before sharing.</p>
          {dxfMessage && <p role="status" className="pdf-runner-message">{dxfMessage}</p>}
          <DxfRepairControl />
        </div>
        <div className="pdf-capability-convert">
          <div className="capability-heading"><span className="capability-number">01</span><strong>Page check</strong></div>
          <div className="pdf-page-summary" data-testid="text-pdf-page-summary">
            {saved.length ? `${saved.length} PDF(s) · ${totalPages} total page(s)` : 'Add PDFs to prepare an AutoCAD runner.'}
          </div>
        </div>
        <div className="pdf-capability-storage">
          <div className="capability-heading"><span className="capability-number">02</span><strong>Local AutoCAD runner</strong></div>
          <label className="runner-project-choice">
            <span>Conversion mode</span>
            <select value={runnerMode} disabled={isPreparingRunner || isSavingProjectTitleBlock}
              onChange={(event) => setRunnerMode(event.target.value as 'basic' | 'mapped')}
              aria-label="AutoCAD conversion mode">
              <option value="basic">Basic PDF + title block</option>
              <option value="mapped">Approved Legends mapping</option>
            </select>
          </label>
          <p className="runner-group-hint" role="status">{runnerMode === 'basic'
            ? 'Basic mode keeps raw PDF layers, colours and geometry. It does not map objects to Legends layers or replace symbols. High-confidence OCR text is added to an off review layer; original outlines stay untouched.'
            : 'Mapped mode applies reviewed Legends layers, colours, linetypes and block matches. High-confidence OCR text is added to an off Arial Narrow review layer; original PDF geometry and markups stay recoverable.'}</p>
          {runnerMode === 'mapped' && <>
          <label className="runner-project-choice">
            <span>Approved CAD mappings</span>
            <select value={mappingProjectId} disabled={isSavingProjectTitleBlock} onChange={(event) => setMappingProjectId(event.target.value)} aria-label="Approved CAD mappings for this runner">
              <option value="">Legends Library only</option>
              {projectOptions.map((project) => <option value={project.id} key={project.id}>{project.label}</option>)}
            </select>
          </label>
          <div className="runner-group-hint" aria-live="polite" data-testid="runner-mapping-inventory">
            {mappingInventory ? (
              <>
                <strong>{mappingInventory.symbols} usable approved blocks · {mappingInventory.layers} layers · {mappingInventory.textStyles} Legends text styles for {discipline}</strong>
                {mappingInventory.symbols === 0 && <p role="status">No compatible approved blocks: this kit cannot convert PDF symbols into approved CAD blocks. Approve {discipline} or Shared symbols with an approved target layer first. Other-discipline symbols are not reused automatically.</p>}
                {mappingInventory.textStyles === 0 && <p>The runner uses the fixed global Arial Narrow style automatically; imported text height and position stay unchanged. Unconfirmed PDF text stays visible for review, and loose text needs an approved final text layer after review.</p>}
                {mappingInventory.otherDisciplineSymbols > 0 && <p>{mappingInventory.otherDisciplineSymbols} approved symbol(s) belong to the other discipline and are excluded.</p>}
              </>
            ) : <p>The mapping library could not be checked. Do not assume blocks or text formatting are available.</p>}
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setLibraryRevision((value) => value + 1)}>Refresh mapping counts</button>
            {mappingCheckedAt && <p role="status">Local mapping counts checked at {mappingCheckedAt}. Refresh recounts saved approvals; it does not approve symbols.</p>}
          </div>
          </>}
          <label className="runner-group-choice">
            <span>{discipline} client folder for this batch</span>
            <select
              value={titleBlockGroupId}
              disabled={isSavingProjectTitleBlock || isPreparingRunner}
              onChange={(event) => onSelectClient(event.target.value)}
              aria-label={`${discipline} client folder for title block`}
            >
              <option value="">{clientOptions.length ? `Choose a ${discipline} client folder` : `No ${discipline} client folders yet`}</option>
              {clientOptions.map((client) => <option value={client.id} key={client.id}>{client.label}</option>)}
            </select>
          </label>
          {!clientOptions.length && (
            <div className="runner-group-hint" data-testid="create-client-folder">
              <p>No {discipline} client folder is saved in this browser yet. PFD and P&amp;ID folders are separate.</p>
              {!showClientFolderForm ? (
                <button type="button" className="btn btn-small" onClick={() => setShowClientFolderForm(true)}>
                  Create {discipline} client folder
                </button>
              ) : (
                <form className="runner-client-folder-form" onSubmit={submitClientFolder}>
                  <label>Technology
                    <input required maxLength={80} value={clientFolderNames.technology}
                      onChange={(event) => setClientFolderNames((current) => ({ ...current, technology: event.target.value }))} />
                  </label>
                  <label>Project
                    <input required maxLength={80} value={clientFolderNames.project}
                      onChange={(event) => setClientFolderNames((current) => ({ ...current, project: event.target.value }))} />
                  </label>
                  <label>Client folder
                    <input required maxLength={80} value={clientFolderNames.client}
                      onChange={(event) => setClientFolderNames((current) => ({ ...current, client: event.target.value }))} />
                  </label>
                  <div className="runner-title-block-actions">
                    <button type="submit" className="btn primary">Create and select folder</button>
                    <button type="button" className="btn" onClick={() => setShowClientFolderForm(false)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}
          <p className="runner-group-hint">Choose the client folder for this batch. All selected PDFs will use its title block, so select PDFs from one project.</p>
          {titleBlockGroupId ? (
            <div className="runner-title-block" aria-label="Project title block">
              <div className="runner-title-block-heading">
                <strong>Client title block{selectedClientLabel && titleBlockGroupId === selectedClientId ? ` · ${selectedClientLabel}` : ''}</strong>
                {isLoadingProjectTitleBlock ? <span>Checking this browser…</span> : projectTitleBlock
                  ? <span>Saved locally · {fmt(projectTitleBlock.bytes)}</span>
                  : <span>Required for this project</span>}
              </div>
              {!isLoadingProjectTitleBlock && !projectTitleBlock && (
                <p>Upload a standalone .DWG for this project. The runner attaches it as a model-space XREF at (0,0,0), rotation 0, scale 1:1, preserving its layers. Use matching drawing units.</p>
              )}
              <input
                ref={titleBlockInputRef}
                className="runner-title-block-file"
                type="file"
                accept=".dwg,application/acad"
                aria-label="Choose project title block DWG"
                onChange={(event) => void handleProjectTitleBlockUpload(event.currentTarget.files?.[0])}
              />
              <div className="runner-title-block-actions">
                <button className="btn" type="button"
                  disabled={isLoadingProjectTitleBlock || isSavingProjectTitleBlock || isPreparingRunner}
                  onClick={() => titleBlockInputRef.current?.click()}>
                  {isSavingProjectTitleBlock ? <><Loader2 size={14} className="pdf-spin" /> Saving locally…</> : <><FilePlus2 size={14} /> {projectTitleBlock ? 'Replace title block DWG' : 'Upload title block DWG'}</>}
                </button>
                {projectTitleBlock && <button className="btn" type="button"
                  disabled={isSavingProjectTitleBlock || isPreparingRunner}
                  onClick={() => void removeProjectTitleBlock()}>Remove</button>}
              </div>
              <p className="runner-title-block-note">The file stays in this browser and is added only to this {discipline} workspace’s local runner. Use the same project output folder for future batches: all page DWGs reuse one PROJECT_TITLE_BLOCK.dwg by relative XREF. The runner keeps a local scope marker beside it; upload the shared DWG once, not the marker. Existing numbered copies are only reported, never deleted.</p>
              {titleBlockMessage && <p role="status" className="pdf-runner-message">{titleBlockMessage}</p>}
            </div>
          ) : (
            <p className="runner-title-block-empty">
              {clientOptions.length
                ? `Select a ${discipline} client folder above to upload or use its title block.`
                : `Create and select a ${discipline} client folder above to upload its title block.`}
            </p>
          )}
          {runnerMode === 'mapped' && <CadAttributeRules key={`${discipline}:${mappingProjectId}`}
            scope={`${discipline}:${mappingProjectId || 'legends-default'}`} />}
          <p className="runner-group-hint">Drawing numbers are detected automatically; unreadable numbers use temporary filenames without blocking download. {runnerMode === 'basic' ? 'Basic mode does not load Legends line styles.' : 'Global tracing codes EP, EW, HW, TI, TM, TW are deferred until a separate approved tracing source is supplied; no replacement line style is invented.'}</p>
          <button className="btn primary" type="button"
              disabled={!selectedBatchPdfs.length || !titleBlockGroupId || !projectTitleBlock || busy || loading || isPreparingRunner || isLoadingProjectTitleBlock || isSavingProjectTitleBlock || !!loadError}
            aria-describedby="runner-description" onClick={() => void downloadRunner()} data-testid="button-convert-to-dwg">
            {isPreparingRunner ? <><Loader2 size={14} className="pdf-spin" /> Preparing…</> : <><Wrench size={14} /> Prepare and download runner ZIP</>}
          </button>
          {runnerBlockedReason && !isPreparingRunner && (
            <p className="runner-requirement-hint" role="note">{runnerBlockedReason}</p>
          )}
          <p id="runner-description">{runnerMode === 'basic'
            ? 'The basic ZIP contains the checked PDFs and selected project’s shared title-block DWG XREF. It imports original PDF geometry without company mapping or block replacement.'
            : 'The ZIP contains the checked PDFs, individually exported approved blocks and selected project’s shared title-block DWG XREF. Unmatched symbols retain source geometry or use an approved same-category fallback with a red review cloud.'} A project folder and saved title block are required for automatic 841 × 594 mm scaling. Run in Windows AutoCAD. A local journal tracks each page and resumes an unchanged batch without overwriting completed DWGs. A downloaded ZIP is not a verified DWG result.</p>
          <a
            ref={runnerDownloadRef}
            href={readyRunnerDownload?.url}
            download={readyRunnerDownload?.filename}
            aria-hidden="true"
            tabIndex={-1}
            style={{ display: 'none' }}
            data-testid="runner-auto-download"
          />
          {runnerMessage && <p ref={runnerMessageRef} role="status" aria-live="polite" className="pdf-runner-message">{runnerMessage}</p>}
        </div>
      </div>

      <div className="pdf-final-status" role="note" data-testid="text-conversion-unavailable">
        <strong><Monitor size={13} style={{ verticalAlign: '-2px' }} /> AutoCAD 2020 is not connected to this browser.</strong>{' '}
        DXF vector export runs directly in this browser. Native DWG still requires the downloaded helper to run in Windows AutoCAD; the browser does not connect to AutoCAD.
      </div>

      <LocalCadLibraryPanel
        discipline={discipline}
        onAddPdfs={addFiles}
        clientFolderId={selectedClientId || undefined}
        clientFolderLabel={selectedClientLabel || undefined}
      />
    </section>
  );
}
