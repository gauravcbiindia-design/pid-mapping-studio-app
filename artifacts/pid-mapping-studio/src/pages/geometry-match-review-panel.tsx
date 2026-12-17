import { useState } from 'react';
import { Download, FileSearch, ShieldCheck, Upload } from 'lucide-react';
import {
  geometryMatchReportJson,
  rankGeometryScanCandidates,
  type GeometryCandidateMatch,
} from '@/lib/cad-geometry-match-review';
import './geometry-match-review-panel.css';

type ReviewState = {
  scanName: string;
  indexName: string;
  discipline: 'PFD' | 'P&ID';
  indexedBlockCount: number;
  pagesScanned: number;
  candidates: GeometryCandidateMatch[];
};

function formatScore(value: number | undefined) {
  return value === undefined ? '—' : `${(value * 100).toFixed(1)}%`;
}

function formatScale(value: number | null | undefined) {
  return value === undefined || value === null ? 'Review' : `${value.toFixed(3)}×`;
}

export default function GeometryMatchReviewPanel({
  discipline,
}: {
  discipline: 'PFD' | 'P&ID';
}) {
  const [scanFile, setScanFile] = useState<File | null>(null);
  const [indexFile, setIndexFile] = useState<File | null>(null);
  const [review, setReview] = useState<ReviewState | null>(null);
  const [error, setError] = useState('');
  const [isReading, setIsReading] = useState(false);

  const buildReport = async () => {
    if (!scanFile || !indexFile) {
      setError('Choose both AUTOCAD_GEOMETRY_SCAN.log and CAD_BLOCK_GEOMETRY_INDEX.json.');
      return;
    }
    setIsReading(true);
    setError('');
    setReview(null);
    try {
      const [scanText, indexText] = await Promise.all([scanFile.text(), indexFile.text()]);
      const result = rankGeometryScanCandidates(scanText, indexText, discipline);
      setReview({
        scanName: scanFile.name,
        indexName: indexFile.name,
        discipline,
        indexedBlockCount: result.indexedBlockCount,
        pagesScanned: result.scan.pages,
        candidates: result.candidates,
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The local geometry report could not be compared.');
    } finally {
      setIsReading(false);
    }
  };

  const downloadReport = () => {
    if (!review) return;
    const json = geometryMatchReportJson({
      scan: { entities: new Map(), candidates: [], pages: review.pagesScanned },
      candidates: review.candidates,
      indexedBlockCount: review.indexedBlockCount,
    }, review.discipline);
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'LOCAL_GEOMETRY_MATCH_REVIEW.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="geometry-match-review" aria-labelledby="geometry-match-title" data-testid="panel-geometry-match-review">
      <div className="geometry-match-heading">
        <span className="geometry-match-icon"><FileSearch size={16} /></span>
        <div>
          <h3 id="geometry-match-title">Review geometry matches</h3>
          <p>Compare a local AutoCAD scan with indexed approved blocks. Source drawings are not changed.</p>
        </div>
      </div>

      <div className="geometry-match-privacy"><ShieldCheck size={14} /> Both files are read and compared in this browser; nothing is uploaded.</div>
      <p className="geometry-match-instructions">
        Use the scan log from AutoCAD and the index file from that same runner kit. The result is a local review aid only.
      </p>

      <div className="geometry-match-inputs">
        <label>
          <span>AutoCAD geometry scan log</span>
          <input
            type="file"
            accept=".log,.txt"
            aria-label="Select AutoCAD geometry scan log"
            onChange={(event) => {
              setScanFile(event.currentTarget.files?.[0] ?? null);
              setReview(null);
              setError('');
            }}
            data-testid="input-geometry-scan-log"
          />
        </label>
        <label>
          <span>CAD block geometry index</span>
          <input
            type="file"
            accept=".json,application/json"
            aria-label="Select CAD block geometry index"
            onChange={(event) => {
              setIndexFile(event.currentTarget.files?.[0] ?? null);
              setReview(null);
              setError('');
            }}
            data-testid="input-cad-geometry-index"
          />
        </label>
        <button
          className="btn primary"
          type="button"
          onClick={() => void buildReport()}
          disabled={isReading || !scanFile || !indexFile}
          data-testid="button-build-geometry-match-report"
        >
          <Upload size={14} />{isReading ? 'Comparing…' : 'Compare geometry'}
        </button>
      </div>

      {error && <p className="geometry-match-error" role="alert">{error}</p>}

      {review && (
        <div className="geometry-match-results" data-testid="geometry-match-results">
          <div className="geometry-match-summary" role="status">
            {review.discipline}: {review.candidates.length} candidate group(s) across {review.pagesScanned} page(s); {review.indexedBlockCount} indexed approved block(s).
          </div>
          {review.indexedBlockCount === 0 && (
            <p className="geometry-match-warning">No matching indexed blocks were found for this discipline. Check that the selected index came from the same local runner package.</p>
          )}
          {review.indexedBlockCount > 0 && review.candidates.length === 0 && (
            <p className="geometry-match-warning">AutoCAD found no geometry candidate groups on the scanned pages. No blocks were inserted or drawings changed.</p>
          )}
          {review.candidates.map((candidate) => (
            <article className="geometry-match-card" key={`${candidate.sourceAlias}-${candidate.page}-${candidate.id}`}>
              <div className="geometry-match-card-head">
                <strong>{candidate.id}</strong>
                <span className={`geometry-match-status status-${candidate.status.toLowerCase()}`}>{candidate.status.replaceAll('_', ' ')}</span>
              </div>
              <div className="geometry-match-card-meta">
                Page {candidate.page} · {candidate.handles.length} source entities · {candidate.sourceAlias}
              </div>
              <div className="geometry-match-ranking">
                <div>
                  <span>Best shape match</span>
                  <strong>{candidate.best?.blockName ?? 'No match'}</strong>
                  <small>
                    {formatScore(candidate.best?.score)} · {candidate.best?.targetLayer || 'no target layer'} ·
                    {' '}{candidate.best?.rotationDegrees ?? '—'}° · scale {formatScale(candidate.best?.estimatedUniformScale)}
                  </small>
                </div>
                <div>
                  <span>Second match</span>
                  <strong>{candidate.second?.blockName ?? '—'}</strong>
                  <small>{formatScore(candidate.second?.score)}</small>
                </div>
              </div>
              <p>{candidate.reason}</p>
            </article>
          ))}
          <div className="geometry-match-foot">
            <span>Experimental shape scores are not probabilities or approvals. Every result needs a person to verify it.</span>
            <button className="btn subtle" type="button" onClick={downloadReport} data-testid="button-download-geometry-match-report">
              <Download size={13} /> Download local report
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
