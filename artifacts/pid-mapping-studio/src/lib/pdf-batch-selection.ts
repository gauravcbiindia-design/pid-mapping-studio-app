export type PdfBatchSelection = ReadonlySet<string> | null;

export function isPdfSelectedForBatch(selection: PdfBatchSelection, pdfId: string): boolean {
  return selection === null || selection.has(pdfId);
}

export function getSelectedPdfIds(
  availableIds: readonly string[],
  selection: PdfBatchSelection,
): string[] {
  return selection === null
    ? [...availableIds]
    : availableIds.filter((id) => selection.has(id));
}

export function togglePdfBatchSelection(
  selection: PdfBatchSelection,
  availableIds: readonly string[],
  pdfId: string,
): Set<string> {
  const next = new Set(selection ?? availableIds);
  if (next.has(pdfId)) next.delete(pdfId);
  else next.add(pdfId);
  return next;
}

export function reconcilePdfBatchSelection(
  selection: PdfBatchSelection,
  previouslyAvailableIds: ReadonlySet<string>,
  availableIds: readonly string[],
): PdfBatchSelection {
  if (selection === null) return null;

  const available = new Set(availableIds);
  const next = new Set([...selection].filter((id) => available.has(id)));
  for (const id of availableIds) {
    if (!previouslyAvailableIds.has(id)) next.add(id);
  }
  return next;
}
