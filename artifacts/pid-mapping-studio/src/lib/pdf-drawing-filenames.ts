/** Only explicit drawing labels are used; equipment tags are not drawing IDs. */
export function extractDrawingName(text: string): string | null {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  for (const label of [
    /^(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#)\s*[:：-]?\s*(.*)$/i,
    /^(?:drawing\s*(?:title|name)|title)\s*[:：-]?\s*(.*)$/i,
  ]) {
    const values = new Set<string>();
    lines.forEach((line, index) => {
      const match = line.match(label);
      if (!match) return;
      const value = (match[1] || lines[index + 1] || '').trim();
      if (value && value.length <= 120 &&
          !/^(?:rev(?:ision)?|scale|sheet|date|drawn|checked|drawing|dwg|title)\b/i.test(value)) {
        values.add(value);
      }
    });
    if (values.size === 1) return [...values][0];
    if (values.size > 1) return null;
  }
  return null;
}

export function safeDrawingStem(value: string): string {
  const stem = value.normalize('NFKC').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ').replace(/[. ]+$/g, '').trim().slice(0, 120).replace(/[. ]+$/g, '');
  return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem) ? `_${stem}` : stem;
}

/** Interactive runs may never silently replace a missing reviewed number with a generic name. */
export function assertReviewedDrawingNumbers(documents: {
  pageCount: number;
  pageDrawingNames?: (string | null)[];
  drawingNumbersReviewed?: boolean;
}[]): void {
  for (const [index, doc] of documents.entries()) {
    if (!doc.drawingNumbersReviewed) continue;
    if (doc.pageDrawingNames?.length !== doc.pageCount ||
        doc.pageDrawingNames.some(name => typeof name !== 'string' || !safeDrawingStem(name))) {
      throw new Error(`PDF ${index + 1}: enter and confirm a drawing number for every page. Generic output filenames are not allowed.`);
    }
  }
}

export type DrawingTextItem = { text: string; x: number; y: number; width: number; height: number };

/** Resolve split title-block fields locally, rather than joining an entire drawing row. */
export function extractPositionedDrawingName(items: DrawingTextItem[]): string | null {
  const resolved: string[] = [];
  const label = /^(?:(?:drawing|dwg|drg)\.?\s*(?:number|no\.?|#|title|name)|title)\s*[:：-]?\s*$/i;
  const drawingIdToken = (value: string) =>
    value.match(/\b(?:[A-Z]{1,6}\d{0,4}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*|\d{3,}[-_/][A-Z0-9]+(?:[-_/][A-Z0-9]+)*)\b/i)?.[0] ?? null;
  for (const item of items) {
    const direct = extractDrawingName(item.text);
    if (direct) {
      resolved.push(item.text);
      continue;
    }
    if (!label.test(item.text.trim())) continue;
    const height = Math.max(item.height, 1);
    const candidateMatches = (other: DrawingTextItem, sameLine: boolean) => {
      if (other === item || !other.text.trim() || label.test(other.text.trim())) return false;
      const right = other.x - (item.x + item.width);
      const below = item.y - other.y;
      return sameLine
        ? Math.abs(other.y - item.y) <= height * 0.6 && right >= -height && right <= height * 10
        : below > height * 0.6 && below <= height * 3 && Math.abs(other.x - item.x) <= height * 3;
    };
    // Prefer the value on the label's own row. Title blocks often repeat the
    // drawing number in a footer row; considering both rows made that valid
    // label look ambiguous and fell back to generic page filenames.
    const sameLineCandidates = items.filter(other => candidateMatches(other, true))
      .sort((a, b) => a.x - b.x);
    if (sameLineCandidates.length) {
      const combined = `${item.text}\n${sameLineCandidates.map(candidate => candidate.text).join(' ')}`;
      const value = extractDrawingName(combined);
      const valueToken = value && drawingIdToken(value);
      const conflictingBelow = items.filter(other =>
        candidateMatches(other, false) && !/\b(?:last\s+saved|date|revision|rev)\b/i.test(other.text))
        .map(other => drawingIdToken(other.text))
        .some(token => token && valueToken && token.toUpperCase() !== valueToken.toUpperCase());
      if (value && !conflictingBelow) resolved.push(combined);
      continue;
    }
    const belowCandidates = items.filter(other => candidateMatches(other, false));
    if (belowCandidates.length === 1) resolved.push(`${item.text}\n${belowCandidates[0].text}`);
  }
  return extractDrawingName(resolved.join('\n'));
}

/** Reserve every name across the whole selected batch, including fallbacks. */
export function planDrawingFilenames(documents: { pageCount: number; pageDrawingNames?: (string | null)[] }[]): string[][] {
  const used = new Set<string>(['project_title_block']);
  return documents.map((doc, di) => Array.from({ length: doc.pageCount }, (_, pi) => {
    const suffix = `doc-${String(di + 1).padStart(2, '0')}_page-${String(pi + 1).padStart(3, '0')}`;
    let stem = safeDrawingStem(doc.pageDrawingNames?.[pi] ?? '') || `drawing-batch_${suffix}`;
    if (/_working-\d+$/i.test(stem)) stem = `sheet_${stem}`;
    let candidate = stem;
    let collision = 0;
    while (used.has(candidate.toLowerCase())) {
      candidate = `${stem}_${suffix}${collision ? `_${collision}` : ''}`;
      collision++;
    }
    used.add(candidate.toLowerCase());
    return `${candidate}.dwg`;
  }));
}
