import {
  APPROVABLE_SOURCE_LAYERS,
  type CadReviewCandidate,
  type CadStandardsLibrary,
} from './cad-standards';
import { buildCadBlockPreviews } from './cad-block-preview';
import { NativeDxfBlockSource } from './dxf-block-document';
import type { LocalCadBlockAsset, LocalCadSource } from './local-cad-sources';

const field = (candidate: CadReviewCandidate, label: string) =>
  candidate.item.fields.find((entry) => entry.label === label)?.value.trim() ?? '';

export function cadSourceReviewStatus(library: CadStandardsLibrary, sourceId: string) {
  const candidates = library.reviewCandidates.filter((candidate) => candidate.sourceGroup === sourceId);
  const symbols = candidates.filter((candidate) => candidate.item.category === 'symbol');
  const sourceItems = [...library.companyItems, ...Object.values(library.projects).flatMap((project) => project.items)].filter((item) =>
    item.category === 'symbol' && item.fields.some((entry) => entry.label === 'Source drawing ID' && entry.value === sourceId));
  const approved = sourceItems.filter((item) => item.reviewStatus === 'reviewed');
  const layers = [...new Set(approved.flatMap((item) => item.fields
    .filter((entry) => entry.label === 'Target CAD layer' || entry.label === 'Source insert layer(s)')
    .map((entry) => entry.value).filter(Boolean)))];
  return {
    pending: symbols.filter((candidate) => candidate.status === 'needs-review').length,
    approved: approved.length,
    dismissed: symbols.filter((candidate) => candidate.status === 'dismissed').length,
    layers,
  };
}

/**
 * Pure preparation, without writes: a failed candidate never creates an
 * approvable record. Caller commits bytes to IndexedDB before saving metadata.
 */
export function prepareDirectDxfImport(
  source: LocalCadSource,
  bytes: Uint8Array,
  library: CadStandardsLibrary,
  existingAssetIds: ReadonlySet<string> = new Set(),
) {
  if (source.format !== 'DXF' || source.category !== 'company-standard') {
    throw new Error('Select a saved DXF classified as a Legends Library standard. DWG still uses the AutoCAD extractor.');
  }
  const document = new NativeDxfBlockSource(bytes);
  const placements = document.placements();
  const eligible = [...placements].filter(([, layers]) => layers.size === 1 &&
    Boolean(APPROVABLE_SOURCE_LAYERS[[...layers][0].trim().toUpperCase()]));
  const previews = buildCadBlockPreviews(document.text, eligible.map(([name]) => name));
  const assets: LocalCadBlockAsset[] = [];
  const additions: CadReviewCandidate[] = [];
  const replacements = new Map<string, CadReviewCandidate>();
  const skipped: Array<{ blockName: string; reason: string }> = [];
  let preserved = 0;
  const layerNames = new Set<string>();
  const allCandidates = [...library.reviewCandidates];
  const makeCandidate = (
    kind: 'BLOCK' | 'LAYER', name: string, details: string,
    extra: Array<{ label: string; value: string }> = [],
  ): CadReviewCandidate => {
    const id = `extract-${source.id}-${kind}-${name}`;
    return {
      id, proposedScope: 'company', sourceGroup: source.id, status: 'needs-review',
      item: {
        id, category: kind === 'BLOCK' ? 'symbol' : 'layer',
        name: `${kind === 'BLOCK' ? 'Block' : 'LAYER'} · ${name}`,
        summary: 'Extracted from the saved DXF on this device. Only verified placement layers can be batch-approved.',
        sourceFile: source.label, sourceKind: 'extracted-dwg', scope: 'company',
        reviewStatus: 'needs-review', canPromote: false,
        fields: [
          { label: kind === 'BLOCK' ? 'Block name' : 'CAD name', value: name },
          { label: 'Source drawing ID', value: source.id },
          { label: 'Source discipline', value: source.discipline },
          { label: 'Neutral source alias', value: 'SOURCE_LOCAL' },
          { label: 'Extracted details', value: details },
          ...extra,
        ],
      },
    };
  };
  for (const [blockName, layers] of placements) {
    const layerName = [...layers][0];
    if (layers.size !== 1 || !APPROVABLE_SOURCE_LAYERS[layerName.trim().toUpperCase()]) {
      skipped.push({ blockName, reason: layers.size > 1 ? 'Mixed placement layers; review required.' : 'Internal or unsupported placement layer.' });
      continue;
    }
    const existing = allCandidates.find((candidate) => candidate.sourceGroup === source.id &&
      field(candidate, 'Block name').toUpperCase() === blockName.toUpperCase());
    const reviewed = [...library.companyItems, ...Object.values(library.projects).flatMap((project) => project.items)].some((item) =>
      item.fields.some((entry) => entry.label === 'Source drawing ID' && entry.value === source.id) &&
      item.fields.some((entry) => entry.label === 'Block name' && entry.value.trim().toUpperCase() === blockName.toUpperCase()));
    if ((existing && existing.status !== 'needs-review') || reviewed) { preserved++; continue; }
    const layerDetails = document.layerDetails(layerName);
    if (!layerDetails) { skipped.push({ blockName, reason: 'The placement layer has no LAYER table record.' }); continue; }
    const assetId = (existing && field(existing, 'Block asset ID')) || `${source.id}|${blockName}`;
    try {
      if (!existingAssetIds.has(assetId)) {
        const content = document.isolate(blockName);
        const preview = previews.get(blockName);
        assets.push({
          id: assetId, sourceId: source.id, blockName, content, format: 'DXF',
          previewSvg: preview?.previewSvg ?? null,
          nearbyLabels: preview?.nearbyLabels ?? [],
          labelMatchAmbiguous: preview?.labelMatchAmbiguous ?? false,
          labelMatchSkipped: preview?.labelMatchSkipped ?? true,
          sourcePlacements: preview?.sourcePlacements ?? [],
          ...(preview?.geometryDescriptor ? { geometryDescriptor: preview.geometryDescriptor } : {}),
        });
      }
      const candidate = makeCandidate('BLOCK', blockName, `sourceLayer=${layerName};nativeIsolatedDxf=true`, [
        { label: 'Block asset ID', value: assetId },
        { label: 'Fallback category', value: '' },
        { label: 'Source insert layer(s)', value: layerName },
      ]);
      if (existing) {
        // Refresh evidence for pending rows only; preserve reviewer-entered fields.
        const evidence = new Set(['Extracted details', 'Source insert layer(s)', 'Block asset ID']);
        replacements.set(existing.id, {
          ...existing,
          item: {
            ...existing.item,
            fields: [...existing.item.fields.filter((entry) => !evidence.has(entry.label)),
              ...candidate.item.fields.filter((entry) => evidence.has(entry.label))],
          },
        });
      } else additions.push(candidate);
      layerNames.add(layerName);
    } catch (error) {
      skipped.push({ blockName, reason: error instanceof Error ? error.message : 'Native DXF isolation failed.' });
    }
  }
  for (const name of layerNames) {
    const exists = allCandidates.some((candidate) => candidate.sourceGroup === source.id &&
      candidate.item.category === 'layer' && field(candidate, 'CAD name').toUpperCase() === name.toUpperCase());
    const reviewed = library.companyItems.some((item) => item.category === 'layer' &&
      item.fields.some((entry) => entry.label === 'Source drawing ID' && entry.value === source.id) &&
      item.fields.some((entry) => entry.label === 'CAD name' && entry.value.toUpperCase() === name.toUpperCase()));
    // A dismissed layer is not reintroduced or auto-approved.
    if (!exists && !reviewed) additions.push(makeCandidate('LAYER', name, document.layerDetails(name)!));
  }
  return {
    library: {
      ...library,
      reviewCandidates: [
        ...library.reviewCandidates.map((candidate) => replacements.get(candidate.id) ?? candidate), ...additions,
      ],
    },
    assets, skipped, preserved, prepared: layerNames.size ? assets.length : 0,
    eligibleSymbols: eligible.length,
    addedSymbols: additions.filter((candidate) => candidate.item.category === 'symbol').length,
    updatedSymbols: replacements.size,
    detectedLayers: [...new Set([...placements.values()].flatMap((layers) => [...layers]))],
  };
}
