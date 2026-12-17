import { useMemo, useState } from 'react';
import { Archive, FileText, HardDrive, Loader2, Trash2, Upload, X } from 'lucide-react';
import { createDiagnosticBundle } from '@/lib/diagnostic-bundle';
import './diagnostic-upload-panel.css';

const MAX_BUNDLE_BYTES = 200 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DiagnosticUploadPanel() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const totalBytes = useMemo(() => files.reduce((total, file) => total + file.size, 0), [files]);

  const addFiles = (incoming: File[]) => {
    setMessage('');
    setError('');
    if (incoming.length === 0) return;

    const existing = new Set(files.map((file) => `${file.name}:${file.size}:${file.lastModified}`));
    const additions = incoming.filter((file) => {
      const key = `${file.name}:${file.size}:${file.lastModified}`;
      if (existing.has(key)) return false;
      existing.add(key);
      return true;
    });
    const nextSize = totalBytes + additions.reduce((total, file) => total + file.size, 0);

    if (nextSize > MAX_BUNDLE_BYTES) {
      setError('The selected files exceed the 200 MB bundle limit. Remove some files and try again.');
      return;
    }

    setFiles((current) => [...current, ...additions]);
    if (additions.length < incoming.length) {
      setMessage(`${incoming.length - additions.length} duplicate file(s) were skipped.`);
    }
  };

  const removeFile = (target: File) => {
    setFiles((current) => current.filter((file) => file !== target));
    setMessage('');
    setError('');
  };

  const downloadBundle = async () => {
    if (files.length === 0 || busy) return;
    setBusy(true);
    setMessage('');
    setError('');
    try {
      const inputs = await Promise.all(files.map(async (file) => ({
        name: file.name,
        mimeType: file.type,
        bytes: new Uint8Array(await file.arrayBuffer()),
      })));
      const archive = createDiagnosticBundle(inputs);
      const archiveBytes = new Uint8Array(archive.byteLength);
      archiveBytes.set(archive);
      const blob = new Blob([archiveBytes.buffer], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'pid-mapping-diagnostics.zip';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      setMessage(`ZIP ready with ${files.length} file(s). Attach pid-mapping-diagnostics.zip to the chat.`);
    } catch (bundleError) {
      setError(bundleError instanceof Error ? bundleError.message : 'The diagnostic ZIP could not be created.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="diagnostic-upload-panel" aria-labelledby="diagnostic-upload-title" data-testid="panel-diagnostic-upload">
      <div className="diagnostic-upload-heading">
        <div className="diagnostic-upload-copy">
          <span className="diagnostic-upload-kicker">LOCAL DIAGNOSTICS</span>
          <h3 id="diagnostic-upload-title">Share run files</h3>
          <p>Select AutoCAD logs, DXF/DWG, ZIP, JSON, scripts, screenshots, or other files.</p>
        </div>
        <div className="diagnostic-upload-actions">
          <label className="btn primary diagnostic-upload-select" data-testid="label-add-diagnostic-files">
            <Upload size={16} /> Add files
            <input
              type="file"
              multiple
              aria-label="Choose diagnostic files from this device"
              data-testid="input-add-diagnostic-files"
              onChange={(event) => {
                addFiles(Array.from(event.currentTarget.files ?? []));
                event.currentTarget.value = '';
              }}
            />
          </label>
          <button
            className="btn primary"
            type="button"
            onClick={() => void downloadBundle()}
            disabled={files.length === 0 || busy}
            data-testid="button-download-diagnostic-zip"
          >
            {busy ? <Loader2 size={16} className="diagnostic-upload-spin" /> : <Archive size={16} />}
            {busy ? 'Preparing ZIP…' : 'Download one ZIP'}
          </button>
          <button
            className="btn subtle"
            type="button"
            onClick={() => { setFiles([]); setMessage(''); setError(''); }}
            disabled={files.length === 0 || busy}
            data-testid="button-clear-diagnostic-files"
          >
            <Trash2 size={15} /> Clear
          </button>
        </div>
      </div>

      <div className="diagnostic-upload-privacy" data-testid="text-diagnostic-local-only">
        <HardDrive size={15} />
        <span><strong>Files stay on this device.</strong> Nothing is sent to a server. Download one ZIP, then attach it to the chat to share it.</span>
      </div>

      <div className="diagnostic-upload-count" data-testid="text-diagnostic-file-count">
        {files.length} file(s) selected · {formatBytes(totalBytes)} of 200 MB
      </div>

      {files.length > 0 && (
        <ul className="diagnostic-upload-list" aria-label="Selected diagnostic files" data-testid="list-diagnostic-files">
          {files.map((file, index) => (
            <li key={`${file.name}:${file.size}:${file.lastModified}:${index}`} data-testid={`row-diagnostic-file-${index}`}>
              <FileText size={15} aria-hidden="true" />
              <span className="diagnostic-upload-file-name" title={file.name}>{file.name}</span>
              <span className="diagnostic-upload-file-size">{formatBytes(file.size)}</span>
              <button
                type="button"
                className="diagnostic-upload-remove"
                onClick={() => removeFile(file)}
                aria-label={`Remove ${file.name}`}
                data-testid={`button-remove-diagnostic-file-${index}`}
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {message && <p className="diagnostic-upload-status" role="status" data-testid="status-diagnostic-upload">{message}</p>}
      {error && <p className="diagnostic-upload-error" role="alert" data-testid="error-diagnostic-upload">{error}</p>}
    </section>
  );
}
