import { useRef, useState } from 'react';
import { repairDxfBytes } from '@/lib/dxf-source-repair';

export default function DxfRepairControl() {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  async function repair(file: File) {
    setBusy(true);
    setError(false);
    setMessage('');
    try {
      const result = repairDxfBytes(new Uint8Array(await file.arrayBuffer()));
      const blob = new Blob([new Uint8Array(result.content)], { type: 'application/dxf' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'REPAIRED_DRAWING.dxf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setMessage(`${result.repairs.length} symbol-table name(s) repaired; validated copy downloaded. Original file unchanged. AutoCAD open test still required.`);
    } catch (cause) {
      setError(true);
      setMessage(cause instanceof Error ? cause.message : 'DXF repair failed. No download was created.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="dxf-repair-control">
    <button className="btn" type="button" disabled={busy} onClick={() => fileInput.current?.click()}>
      {busy ? 'Checking DXF…' : 'Repair an existing DXF'}
    </button>
      <input ref={fileInput} type="file" accept=".dxf" disabled={busy} aria-label="DXF to repair"
        hidden
        onChange={event => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) void repair(file);
        }} />
    <p>Local only · Repairs blank ordinary STYLE/DIMSTYLE names and preserves anonymous SHX shape-font STYLE records as DXF requires. Geometry, layers and SHX definitions stay unchanged. Maximum 50 MB.</p>
    {message && <p role={error ? 'alert' : 'status'}>{message}</p>}
  </div>;
}
