import { extractPdfVectorPage } from './pdf-dxf-geometry';
import type { PdfSourceLocation } from './engineering-data';

const MARKUP_SUBTYPES = new Set([
  'Caret', 'Circle', 'FreeText', 'Highlight', 'Ink', 'Line', 'Polygon',
  'PolyLine', 'Redact', 'Square', 'Squiggly', 'Stamp', 'StrikeOut',
  'Underline',
]);

export type PdfMarkupCandidate = {
  id: string;
  pageNumber: number;
  subtype: string;
  contents: string;
  author: string;
  color: string | null;
  likelyBlue: boolean;
  location: PdfSourceLocation;
};

export type PdfMarkupReviewReport = {
  pageNumber: number;
  candidates: PdfMarkupCandidate[];
  vectorMarkupEntities: number;
  blueVectorEntities: number;
  warnings: string[];
};

export function isLikelyBlueMarkupColor(color: unknown): boolean {
  if (!Array.isArray(color) && !ArrayBuffer.isView(color)) return false;
  const values = Array.from(color as ArrayLike<number>);
  if (values.length < 3 || values.slice(0, 3).some((value) => !Number.isFinite(value))) return false;
  const [red, green, blue] = values;
  return blue >= 96 && blue - Math.max(red, green) >= 40 &&
    blue >= red * 1.35 && blue >= green * 1.15;
}

function annotationString(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (value && typeof value === 'object' && 'str' in value &&
      typeof (value as { str?: unknown }).str === 'string') {
    return (value as { str: string }).str.trim();
  }
  return '';
}

function cssColor(value: unknown): string | null {
  if (!Array.isArray(value) && !ArrayBuffer.isView(value)) return null;
  const values = Array.from(value as ArrayLike<number>);
  if (values.length < 3 || values.slice(0, 3).some((channel) =>
    !Number.isFinite(channel) || channel < 0 || channel > 255)) return null;
  return `#${values.slice(0, 3).map((channel) =>
    Math.round(channel).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

function normalizedLocation(
  rect: unknown,
  page: { getViewport: (options: { scale: number }) => {
    width: number; height: number; convertToViewportRectangle: (rect: number[]) => number[];
  } },
  pageNumber: number,
): PdfSourceLocation | null {
  if (!Array.isArray(rect) || rect.length !== 4 ||
      rect.some((value) => typeof value !== 'number' || !Number.isFinite(value))) return null;
  const viewport = page.getViewport({ scale: 1 });
  const transformed = viewport.convertToViewportRectangle(rect);
  if (transformed.length !== 4 || transformed.some((value) => !Number.isFinite(value))) return null;
  const left = Math.min(transformed[0], transformed[2]);
  const top = Math.min(transformed[1], transformed[3]);
  const right = Math.max(transformed[0], transformed[2]);
  const bottom = Math.max(transformed[1], transformed[3]);
  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const x = clamp(left / viewport.width);
  const y = clamp(top / viewport.height);
  const maxX = clamp(right / viewport.width);
  const maxY = clamp(bottom / viewport.height);
  if (maxX <= x || maxY <= y) return null;
  return { pageNumber, x, y, width: maxX - x, height: maxY - y };
}

/** Inspect only the selected local PDF page. Nothing is sent to a server. */
export async function inspectPdfPageMarkups(
  bytes: ArrayBuffer,
  pageNumber: number,
): Promise<PdfMarkupReviewReport> {
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    throw new Error('Select a valid PDF page before scanning markups.');
  }
  const [pdfjs, worker] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const loading = pdfjs.getDocument({ data: new Uint8Array(bytes.slice(0)) });
  const pdf = await loading.promise;
  try {
    if (pageNumber > pdf.numPages) throw new Error('The selected PDF page no longer exists.');
    const page = await pdf.getPage(pageNumber);
    const warnings: string[] = [];
    const candidates: PdfMarkupCandidate[] = [];
    let vectorMarkupEntities = 0;
    let blueVectorEntities = 0;
    try {
      const annotations = await page.getAnnotations();
      let index = 0;
      for (const annotation of annotations as Array<Record<string, unknown>>) {
        const subtype = typeof annotation.subtype === 'string' ? annotation.subtype : '';
        if (!MARKUP_SUBTYPES.has(subtype)) continue;
        const location = normalizedLocation(annotation.rect, page, pageNumber);
        if (!location) continue;
        const rawColor = annotation.color;
        candidates.push({
          id: `pdf-${pageNumber}-annotation-${index++}`,
          pageNumber,
          subtype,
          contents: annotationString(annotation.contentsObj) || annotationString(annotation.contents),
          author: annotationString(annotation.titleObj) || annotationString(annotation.title),
          color: cssColor(rawColor),
          likelyBlue: isLikelyBlueMarkupColor(rawColor),
          location,
        });
      }
    } catch (error) {
      warnings.push(error instanceof Error
        ? `PDF annotation records could not be read: ${error.message}`
        : 'PDF annotation records could not be read.');
    }
    try {
      const operators = await page.getOperatorList({ annotationMode: pdfjs.AnnotationMode.ENABLE });
      const vectorPage = extractPdfVectorPage(operators, pdfjs.OPS, page.getViewport({ scale: 1 }));
      const markupEntities = vectorPage.entities.filter((entity) => entity.layer.startsWith('PDF_MARKUP_'));
      vectorMarkupEntities = markupEntities.length;
      blueVectorEntities = markupEntities.filter((entity) => isLikelyBlueMarkupColor(
        entity.color.match(/^#(..)(..)(..)$/)?.slice(1).map((channel) => parseInt(channel, 16)),
      )).length;
      warnings.push(...vectorPage.warnings);
    } catch (error) {
      warnings.push(error instanceof Error
        ? `Vector markup graphics could not be separated: ${error.message}`
        : 'Vector markup graphics could not be separated.');
    } finally {
      page.cleanup();
    }
    if (!candidates.length && !vectorMarkupEntities) {
      warnings.push('No separate PDF markup annotations were identified. Markups flattened into ordinary page geometry cannot be safely distinguished from the original drawing.');
    }
    return { pageNumber, candidates, vectorMarkupEntities, blueVectorEntities, warnings };
  } finally {
    await pdf.destroy().catch(() => undefined);
  }
}
