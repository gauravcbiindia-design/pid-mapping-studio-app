import type { CadBlockPreviewVisual } from './cad-block-preview';
import type { CadStandardsLibrary } from './cad-standards';

/** Refresh legacy pending records from INSERT evidence, never from block internals or names. */
export function recoverCadSourceLayerEvidence(
  library: CadStandardsLibrary,
  sourceId: string,
  previews: ReadonlyMap<string, CadBlockPreviewVisual>,
) {
  let updatedRecords = 0;
  let recoveredSymbols = 0;
  const byName = new Map([...previews].map(([name, preview]) => [name.toUpperCase(), preview]));
  const reviewCandidates = library.reviewCandidates.map((candidate) => {
    if (candidate.sourceGroup !== sourceId || candidate.status !== 'needs-review' ||
        candidate.proposedScope !== 'company' || candidate.item.category !== 'symbol' ||
        candidate.item.sourceKind !== 'extracted-dwg') return candidate;
    const fields = candidate.item.fields;
    const name = fields.find((field) => field.label === 'Block name')?.value.trim() ?? '';
    if (!name) return candidate;
    const placements = byName.get(name.toUpperCase())?.sourcePlacements ?? [];
    const layers = [...new Set(placements.map((placement) => placement.layer.trim()).filter(Boolean))];
    if (layers.length) recoveredSymbols += 1;
    const detail = fields.find((field) => field.label === 'Extracted details')?.value ?? '';
    const cleanDetail = detail.split(';').filter((part) => !/^\s*sourceLayer=/i.test(part)).join(';');
    const refreshed = [
      ...fields.filter((field) => ![
        'Extracted details', 'Source insert layer(s)', 'Source insert rotation(s)',
      ].includes(field.label)),
      { label: 'Extracted details', value: cleanDetail + (layers.length ? `;sourceLayer=${layers.join(', ')}` : '') },
      ...(layers.length ? [
        { label: 'Source insert layer(s)', value: layers.join(', ') },
        { label: 'Source insert rotation(s)', value: placements.map((placement) =>
          `${placement.rotationDegrees}° on ${placement.layer} (${placement.count})`,
        ).join('; ') },
      ] : []),
    ];
    if (JSON.stringify(fields) === JSON.stringify(refreshed)) return candidate;
    updatedRecords += 1;
    return { ...candidate, item: { ...candidate.item, fields: refreshed } };
  });
  return {
    library: updatedRecords ? { ...library, reviewCandidates } : library,
    updatedRecords,
    recoveredSymbols,
  };
}
