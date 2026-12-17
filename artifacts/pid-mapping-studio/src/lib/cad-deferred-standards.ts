export const DEFERRED_GLOBAL_TRACING_CODES = ['EP', 'EW', 'HW', 'TI', 'TM', 'TW'] as const;

/** User deferred the complete global tracing-code group pending a separate tracing DXF.
 * Apply at native extraction AND package resolution: re-reading checked masters
 * must not resurrect the withdrawn record. Explicit project overrides remain scoped.
 */
export function isDeferredGlobalStandard(standard: {
  name: string;
  category: string;
  projectId?: string;
}): boolean {
  return !standard.projectId && standard.category === 'linetype' &&
    DEFERRED_GLOBAL_TRACING_CODES.some((code) => code === standard.name.trim().toUpperCase());
}
