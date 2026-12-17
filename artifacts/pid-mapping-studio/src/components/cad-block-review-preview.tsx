import { useEffect, useState } from 'react';
import { getLocalCadBlockPreview } from '@/lib/local-cad-sources';
import { isDirectionArrowLabelText } from '@/lib/cad-block-preview';

type Props = {
  assetId: string;
  candidateId: string;
  blockName: string;
  entityType: 'symbol' | 'directionArrow';
  description: string;
  disabled: boolean;
  onDescriptionChange(value: string): void;
};

export function CadBlockReviewPreview({
  assetId, candidateId, blockName, entityType, description, disabled, onDescriptionChange,
}: Props) {
  const [visual, setVisual] = useState<Awaited<ReturnType<typeof getLocalCadBlockPreview>> | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setVisual(null);
    setError('');
    getLocalCadBlockPreview(assetId).then(
      (result) => { if (active) setVisual(result); },
      (cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Preview could not be read.'); },
    );
    return () => { active = false; };
  }, [assetId]);
  const nearbyLabels = entityType === 'directionArrow'
    ? []
    : (visual?.nearbyLabels ?? []).filter((label) => !isDirectionArrowLabelText(label));

  return (
    <section className="cad-block-review-visual" aria-label={`Identify block ${blockName}`} data-testid={`preview-block-${candidateId}`}>
      <div className="cad-block-review-image">
        {visual?.previewSvg ? (
          <img
            src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(visual.previewSvg)}`}
            alt={`DXF geometry preview of block ${blockName}`}
            data-testid={`img-block-${candidateId}`}
          />
        ) : (
          <div className="cad-block-preview-empty" role="status">
            <strong>{error ? 'Preview could not load' : visual ? 'Overview DXF needed' : 'Loading local preview…'}</strong>
            <span>{error || (visual ? 'Run PIDEXPORTOVERVIEW on the original SOURCE drawing. Add its *_OVERVIEW.dxf to the existing extraction ZIP and import again. Do not repeat the full block extraction.' : '')}</span>
          </div>
        )}
        <small>Visual aid only—not a fidelity check. Fonts, hatches, masks and some CAD entities may be simplified or absent.</small>
      </div>
      <div className="cad-block-review-labels">
        <strong>{entityType === 'directionArrow' ? 'Direction Arrow' : 'Nearby legend text'}</strong>
        <small>{entityType === 'directionArrow'
          ? 'Kept as its own P&ID entity; no equipment, instrument, or component name is inferred from nearby text.'
          : 'Suggested by position, not confirmed identity. Multiple parts may share one assembly description.'}</small>
        {nearbyLabels.length ? (
          <div className="cad-block-label-choices">
            {nearbyLabels.map((label, index) => (
              <button
                type="button"
                className="btn subtle"
                key={`${label}-${index}`}
                disabled={disabled}
                onClick={() => onDescriptionChange(label)}
                data-testid={`button-use-label-${candidateId}-${index}`}
              >{label}</button>
            ))}
          </div>
        ) : <p data-testid={`status-no-label-${candidateId}`}>{entityType === 'directionArrow'
          ? visual?.sourcePlacements?.length
            ? `Source insert context retained: ${visual.sourcePlacements.map((entry) =>
              `${entry.layer}, ${entry.rotationDegrees}° (${entry.count})`,
            ).join('; ')}.`
            : 'Source rotation and layer context will be used if an overview DXF is available.'
          : visual?.labelMatchAmbiguous
          ? 'Ambiguous: this block is used beside different legend labels. No item name is suggested; verify it from the source.'
          : visual?.labelMatchSkipped
          ? 'Skipped: this insert is on layer 0 or a primary process-pipe layer, so its nearby label is not used as an item mapping.'
          : visual?.previewSvg
            ? 'No nearby label found. Verify the source drawing and enter the description below.'
            : 'Label suggestions appear after an overview DXF is imported.'}</p>}
        <label>
          <span>Confirmed item description</span>
          <input
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            placeholder="Verify the source, then enter the real item name"
            disabled={disabled}
            data-testid={`input-item-description-${candidateId}`}
          />
        </label>
        <small>Saved only when you approve this record. A label does not automatically choose a category or CAD layer.</small>
      </div>
    </section>
  );
}
