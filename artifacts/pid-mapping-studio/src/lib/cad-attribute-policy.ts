export const EDE_ATTRIBUTE_FIELDS = [
  'itemTag', 'description', 'equipmentName', 'equipmentType', 'nominalDiameter',
  'fluidService', 'lineSpec', 'fromTag', 'toTag', 'notes',
] as const;
export type EdeAttributeField = typeof EDE_ATTRIBUTE_FIELDS[number];
export type CadAttributeRule = {
  attributeTag: string;
  edeField: EdeAttributeField;
  valueType: 'tag' | 'text' | 'number';
  textZone: 'inside' | 'above' | 'below';
};
export type CadTagIdentity = { stableId: string; itemTag: string };

export function validateAttributeRules(input: unknown): CadAttributeRule[] {
  if (!Array.isArray(input) || input.length > 64) throw new Error('Use at most 64 explicit attribute rules.');
  const seen = new Set<string>();
  return input.map((value) => {
    const rule = value as CadAttributeRule;
    const tag = typeof rule?.attributeTag === 'string' ? rule.attributeTag.trim().toUpperCase() : '';
    if (!/^[A-Z][A-Z0-9_-]{0,63}$/.test(tag) || seen.has(tag)) {
      throw new Error('Attribute tags must be unique, nonblank CAD field names (for example TAG_NO).');
    }
    if (!EDE_ATTRIBUTE_FIELDS.includes(rule.edeField) ||
        !['tag', 'text', 'number'].includes(rule.valueType) ||
        !['inside', 'above', 'below'].includes(rule.textZone)) {
      throw new Error(`Attribute rule ${tag} has an unsupported field, value type or text zone.`);
    }
    seen.add(tag);
    return { attributeTag: tag, edeField: rule.edeField, valueType: rule.valueType, textZone: rule.textZone };
  });
}

export function conflictingCadTags(records: CadTagIdentity[]): string[] {
  const tags = new Map<string, Set<string>>();
  for (const record of records) {
    const tag = record.itemTag.trim().toUpperCase();
    if (!tag) continue;
    const ids = tags.get(tag) ?? new Set<string>();
    ids.add(record.stableId.toUpperCase());
    tags.set(tag, ids);
  }
  return [...tags].filter(([, ids]) => ids.size > 1).map(([tag]) => tag).sort();
}

export const attributeRuleStorageKey = (scope: string) => `pid-cad-attribute-rules:v1:${scope || 'legends-default'}`;
export function loadAttributeRules(scope: string): CadAttributeRule[] {
  const stored = localStorage.getItem(attributeRuleStorageKey(scope));
  return stored ? validateAttributeRules(JSON.parse(stored)) : [];
}

export function mergeAttributeRules(
  globalRules: CadAttributeRule[],
  projectRules: CadAttributeRule[],
): CadAttributeRule[] {
  const merged = new Map(validateAttributeRules(globalRules).map((rule) => [rule.attributeTag, rule]));
  for (const rule of validateAttributeRules(projectRules)) merged.set(rule.attributeTag, rule);
  return validateAttributeRules([...merged.values()]);
}

/** A new project inherits reviewed global rules without copying or resetting them. */
export function loadEffectiveAttributeRules(discipline: 'PFD' | 'P&ID', projectId?: string): CadAttributeRule[] {
  return mergeAttributeRules(
    loadAttributeRules(`${discipline}:legends-default`),
    projectId ? loadAttributeRules(`${discipline}:${projectId}`) : [],
  );
}
