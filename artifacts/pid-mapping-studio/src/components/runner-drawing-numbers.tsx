import React from 'react';
import { planDrawingFilenames, safeDrawingStem } from '@/lib/pdf-drawing-filenames';
import type { PdfPageSizePoints } from '@/lib/pdf-page-calibration';

export type RunnerDrawingNumberDocument = {
  sourceId: string;
  alias: string;
  pageCount: number;
  pageSizes: PdfPageSizePoints[];
  pageDrawingNames: string[];
};
export type RunnerDrawingNumberReview = {
  signature: string;
  documents: RunnerDrawingNumberDocument[];
  confirmed: boolean;
};

export function drawingNumbersComplete(documents: RunnerDrawingNumberDocument[]): boolean {
  return documents.length > 0 && documents.every(doc =>
    doc.pageDrawingNames.length === doc.pageCount &&
    doc.pageDrawingNames.every(name => Boolean(safeDrawingStem(name))));
}

export default function RunnerDrawingNumbers({ review, disabled, onChange }: {
  review: RunnerDrawingNumberReview;
  disabled: boolean;
  onChange: (review: RunnerDrawingNumberReview) => void;
}) {
  const filenames = planDrawingFilenames(review.documents);
  const complete = drawingNumbersComplete(review.documents);
  return (
    <fieldset className="pdf-trust-note" style={{ display: 'block', marginBottom: 12 }}
      disabled={disabled} data-testid="runner-drawing-number-review">
      <legend>DWG filenames · verify each PDF drawing number</legend>
      <p>Copy the actual number printed on each PDF page. Bluebeam markup or outlined text may not be readable automatically.
        No generic filename will be used. Duplicate numbers get a unique page suffix.</p>
      <div style={{ maxHeight: 320, overflowY: 'auto' }}>
        {review.documents.map((doc, di) => (
          <div key={doc.sourceId}>
            <strong>{doc.alias}</strong>
            {doc.pageDrawingNames.map((name, pi) => (
              <label key={pi} style={{ display: 'block', margin: '8px 0' }}>
                Page {pi + 1} · drawing number
                <input className="input" value={name} maxLength={120} required
                  aria-label={`${doc.alias} page ${pi + 1} drawing number`}
                  aria-invalid={!safeDrawingStem(name)}
                  placeholder="Enter the drawing number printed on this page"
                  style={{ display: 'block', width: '100%', marginTop: 4 }}
                  onChange={event => onChange({ ...review, confirmed: false,
                    documents: review.documents.map((entry, index) => index === di
                      ? { ...entry, pageDrawingNames: entry.pageDrawingNames.map((value, pageIndex) =>
                        pageIndex === pi ? event.target.value : value) } : entry) })} />
                <small>{safeDrawingStem(name) ? `Output: ${filenames[di][pi]}` : 'Drawing number required — ZIP preparation is blocked.'}</small>
              </label>
            ))}
          </div>
        ))}
      </div>
      <label style={{ display: 'flex', alignItems: 'start', gap: 8, marginTop: 12 }}>
        <input type="checkbox" checked={review.confirmed} disabled={!complete}
          onChange={event => onChange({ ...review, confirmed: event.target.checked })} />
        I checked these numbers against the PDF pages.
      </label>
    </fieldset>
  );
}
