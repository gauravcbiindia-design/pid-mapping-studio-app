import { strToU8, zipSync } from 'fflate';

export type DiagnosticBundleFile = {
  name: string;
  mimeType?: string;
  bytes: Uint8Array;
};

const README_NAME = 'DIAGNOSTIC_README.txt';

function safeFileName(name: string): string {
  const basename = name.split(/[\\/]/).pop() ?? '';
  const safe = basename
    .replace(/[\u0000-\u001f<>:"/\\|?*]/g, '_')
    .trim()
    .replace(/^[. ]+|[. ]+$/g, '');
  return safe || 'diagnostic-file';
}

function uniqueName(name: string, used: Set<string>): string {
  const dot = name.lastIndexOf('.');
  const base = dot > 0 ? name.slice(0, dot) : name;
  const extension = dot > 0 ? name.slice(dot) : '';
  let candidate = name;
  let suffix = 2;
  while (used.has(candidate.toLocaleLowerCase())) {
    candidate = `${base}-${suffix}${extension}`;
    suffix += 1;
  }
  used.add(candidate.toLocaleLowerCase());
  return candidate;
}

export function createDiagnosticBundle(files: readonly DiagnosticBundleFile[]): Uint8Array {
  if (files.length === 0) {
    throw new Error('Add at least one diagnostic file before downloading the ZIP.');
  }

  const entries: Record<string, Uint8Array> = Object.create(null) as Record<string, Uint8Array>;
  const usedNames = new Set([README_NAME.toLocaleLowerCase()]);
  const manifest: string[] = [];

  files.forEach((file, index) => {
    const archiveName = uniqueName(safeFileName(file.name), usedNames);
    entries[archiveName] = file.bytes;
    manifest.push(
      `${String(index + 1).padStart(2, '0')}. ${archiveName} | ${file.bytes.byteLength} bytes | ${file.mimeType || 'type not provided'}`,
    );
  });

  entries[README_NAME] = strToU8([
    'P&ID Mapping Studio diagnostic bundle',
    'Files were selected locally. The app did not upload them to a server.',
    '',
    'Files included:',
    ...manifest,
    '',
  ].join('\n'));

  return zipSync(entries, { level: 1 });
}
