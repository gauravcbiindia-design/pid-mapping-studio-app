import { useState } from 'react';
import {
  attributeRuleStorageKey, EDE_ATTRIBUTE_FIELDS, loadAttributeRules,
  validateAttributeRules, type CadAttributeRule,
} from '@/lib/cad-attribute-policy';

/** Small, local-only project rule editor; no implicit nearest-text mapping. */
export default function CadAttributeRules({ scope }: { scope: string }) {
  const [rules, setRules] = useState<CadAttributeRule[]>(() => {
    try { return loadAttributeRules(scope); } catch { return []; }
  });
  const [message, setMessage] = useState('');
  const [dirty, setDirty] = useState(false);
  function change(index: number, patch: Partial<CadAttributeRule>) {
    setRules((current) => current.map((rule, i) => i === index ? { ...rule, ...patch } : rule));
    setDirty(true);
    setMessage('Unsaved changes: save these rules before downloading a runner.');
  }
  return <details className="runner-group-hint">
    <summary>Block attributes · Arial Narrow text</summary>
    <p>Final text keeps its imported height and position. AutoCAD must have Arial Narrow installed.
      Global Legends attribute rules are inherited by every project automatically.
      Rules saved here override the same attribute tags only for this scope. No proven value means review—not guessing.</p>
    {rules.map((rule, index) => <fieldset key={index} style={{ marginBlock: 8 }}>
      <legend>Attribute rule {index + 1}</legend>
      <label>Block field <input aria-label={`Attribute tag ${index + 1}`} value={rule.attributeTag}
        onChange={(e) => change(index, { attributeTag: e.target.value })} /></label>
      <label>EDE value <select value={rule.edeField}
        onChange={(e) => change(index, { edeField: e.target.value as CadAttributeRule['edeField'] })}>
        {EDE_ATTRIBUTE_FIELDS.map((field) => <option key={field}>{field}</option>)}
      </select></label>
      <label>Expected type <select value={rule.valueType}
        onChange={(e) => change(index, { valueType: e.target.value as CadAttributeRule['valueType'] })}>
        <option value="tag">Tag</option><option value="text">Text</option><option value="number">Number</option>
      </select></label>
      <label>PDF text location <select value={rule.textZone}
        onChange={(e) => change(index, { textZone: e.target.value as CadAttributeRule['textZone'] })}>
        <option value="inside">Inside symbol</option><option value="above">Above symbol</option><option value="below">Below symbol</option>
      </select></label>
      <button className="btn subtle danger" type="button" onClick={() => {
        setRules((current) => current.filter((_, i) => i !== index));
        setDirty(true); setMessage('Save to apply the removal.');
      }}>Remove rule</button>
    </fieldset>)}
    <button className="btn subtle" type="button" onClick={() => {
      setRules((current) => [...current, { attributeTag: 'TAG_NO', edeField: 'itemTag', valueType: 'tag', textZone: 'above' }]);
      setDirty(true); setMessage('Save rules before downloading a runner.');
    }} disabled={rules.length >= 64}>Add attribute rule</button>{' '}
    <button className="btn primary" type="button" disabled={!dirty} onClick={() => {
      try {
        const valid = validateAttributeRules(rules);
        localStorage.setItem(attributeRuleStorageKey(scope), JSON.stringify(valid));
        setRules(valid); setDirty(false); setMessage('Rules saved locally for this mapping scope.');
      } catch (error) { setMessage(error instanceof Error ? error.message : 'Rules could not be saved.'); }
    }}>Save rules</button>
    {message && <p role="status">{message}</p>}
  </details>;
}
