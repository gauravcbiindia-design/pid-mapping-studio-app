export type CadPageIdentity = {
  jobId: string;
  sourceId: string;
  sourceFile: string;
  sourceName: string;
  sourceSha256: string;
  pageNumber: number;
};

export const CAD_PAGE_IDENTITY_XDATA_CHECKS = [
  { field: 'sourceFile', xdataIndex: 1, global: '*p2dwg-source-alias*' },
  { field: 'pageNumber', xdataIndex: 2, global: '*p2dwg-source-page*' },
  { field: 'jobId', xdataIndex: 3, global: '*p2dwg-job-id*' },
  { field: 'sourceId', xdataIndex: 4, global: '*p2dwg-source-id*' },
  { field: 'sourceSha256', xdataIndex: 5, global: '*p2dwg-source-hash*' },
  { field: 'sourceName', xdataIndex: 6, global: '*p2dwg-source-name*' },
] as const;

export function matchesCadPageIdentity(
  expected: CadPageIdentity,
  actual: Partial<CadPageIdentity> | null | undefined,
): boolean {
  if (!actual) return false;
  return CAD_PAGE_IDENTITY_XDATA_CHECKS.every(({ field }) => {
    const key = field as keyof CadPageIdentity;
    if (key === 'sourceSha256') {
      return typeof actual[key] === 'string' &&
        actual[key]!.toLowerCase() === expected[key].toLowerCase();
    }
    return actual[key] === expected[key];
  });
}
