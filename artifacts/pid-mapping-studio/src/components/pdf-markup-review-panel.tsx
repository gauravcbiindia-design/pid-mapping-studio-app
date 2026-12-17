import { useEffect, useRef, useState } from 'react';
import { Loader2, ScanSearch } from 'lucide-react';
import {
  inspectPdfPageMarkups,
  type PdfMarkupReviewReport,
} from '@/lib/pdf-markup-review';

type Props = {
  fileId: string;
  pageNumber: number;
  loadBytes: (id: string) => Promise<ArrayBuffer>;
  onReport: (report: PdfMarkupReviewReport | null) => void;
};

export default function PdfMarkupReviewPanel({
  fileId, pageNumber, loadBytes, onReport,
}: Props) {
  const [report, setReport] = useState<PdfMarkupReviewReport | null>(null);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);
  const onReportRef = useRef(onReport);
  onReportRef.current = onReport;

  useEffect(() => {
    setReport(null);
    setError('');
    onReportRef.current(null);
  }, [fileId, pageNumber]);

  const scan = async () => {
    setScanning(true);
    setError('');
    setReport(null);
    onReportRef.current(null);
    try {
      const result = await inspectPdfPageMarkups(await loadBytes(fileId), pageNumber);
      setReport(result);
      onReportRef.current(result);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'This PDF page could not be checked for markups.');
    } finally {
      setScanning(false);
    }
  };

  return (
    <section className="pdf-markup-review" aria-labelledby="pdf-markup-review-title" data-testid="panel-markup-review">
      <div className="pdf-markup-review-heading">
        <div>
          <strong id="pdf-markup-review-title">Markup Review · page {pageNumber}</strong>
          <p>Scan separate PDF annotations and vector markup graphics. All findings stay on this device.</p>
        </div>
        <button type="button" className="btn btn-small" onClick={() => void scan()} disabled={scanning}>
          {scanning ? <><Loader2 size={14} className="pdf-spin" /> Scanning…</> : <><ScanSearch size={14} /> Scan page markups</>}
        </button>
      </div>
      {error && <p className="pdf-markup-error" role="alert">{error}</p>}
      {report && (
        <div className="pdf-markup-results" aria-live="polite">
          <p className="pdf-markup-summary" data-testid="text-markup-summary">
            {report.candidates.length} PDF annotation(s) · {report.vectorMarkupEntities} separate vector markup object(s) ·
            {' '}{report.candidates.filter((item) => item.likelyBlue).length} likely blue annotation(s) · {report.blueVectorEntities} blue vector object(s)
          </p>
          <p className="pdf-markup-safety">
            Findings are review candidates only. No beam, line, symbol, or engineering instruction is added or changed automatically.
            Blue graphics flattened into the source drawing may not be separable from original geometry.
          </p>
          {report.candidates.length > 0 && (
            <ol className="pdf-markup-list">
              {report.candidates.slice(0, 80).map((candidate, index) => (
                <li key={candidate.id} data-testid={`row-markup-${candidate.id}`}>
                  <span className="pdf-markup-swatch" style={{ backgroundColor: candidate.color ?? '#64748b' }} />
                  <div>
                    <strong>{candidate.likelyBlue ? 'Blue review candidate' : 'Markup candidate'} · {candidate.subtype} {index + 1}</strong>
                    {candidate.author && <span>By {candidate.author}</span>}
                    <span>{candidate.contents || 'No comment text; inspect the highlighted source area.'}</span>
                  </div>
                  <small>Needs review</small>
                </li>
              ))}
              {report.candidates.length > 80 && (
                <li className="pdf-markup-overflow">Showing 80 of {report.candidates.length} annotations.</li>
              )}
            </ol>
          )}
          {report.warnings.map((warning, index) => (
            <p className="pdf-markup-warning" role="note" key={`${index}-${warning}`}>{warning}</p>
          ))}
        </div>
      )}
    </section>
  );
}
