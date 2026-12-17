import { buildStoredZipBlob } from './zip-binary-core.ts';

export interface ZipFile {
  path: string;
  content: Uint8Array;
}

export type ZipBuildProgress = {
  fileIndex: number;
  fileCount: number;
  path: string;
  processedBytes: number;
  fileBytes: number;
};

/**
 * Build a deterministic, UTF-8 ZIP using store (no compression). Keeping this
 * small utility dependency-free allows the demo to prepare downloads entirely
 * in the user's browser.
 */
export function createStoredZip(files: ZipFile[]): Blob {
  return buildStoredZipBlob(files);
}

type WorkerZipFile = {
  path: string;
  buffer: ArrayBuffer;
  byteOffset: number;
  byteLength: number;
};

/**
 * Calculate ZIP checksums and assemble the runner away from the UI thread.
 * PDF batches can be hundreds of megabytes; the synchronous path previously
 * froze the page while calculating CRCs and copying every file into new buffers.
 */
export function createStoredZipInWorker(
  files: ZipFile[],
  onProgress?: (progress: ZipBuildProgress) => void,
): Promise<Blob> {
  if (typeof Worker === 'undefined') {
    return Promise.reject(new Error('This browser cannot prepare a large runner ZIP in the background. Open the app in current Chrome or Edge and retry.'));
  }

  return new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL('./zip-binary.worker.ts', import.meta.url), { type: 'module' });
    } catch {
      reject(new Error('The background ZIP worker could not start. Refresh the app and retry in Chrome or Edge.'));
      return;
    }

    let settled = false;
    const timeout = window.setTimeout(() => {
      finish(new Error('Runner ZIP preparation exceeded 10 minutes. The current download was not created; try a smaller PDF batch.'));
    }, 10 * 60 * 1000);

    const finish = (error?: Error, blob?: Blob) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      worker.terminate();
      if (error) reject(error);
      else if (blob) resolve(blob);
      else reject(new Error('The background ZIP worker returned no download file.'));
    };

    worker.onmessage = (event: MessageEvent<{
      type: 'progress' | 'complete' | 'error';
      progress?: ZipBuildProgress;
      blob?: Blob;
      message?: string;
    }>) => {
      if (event.data.type === 'progress' && event.data.progress) {
        onProgress?.(event.data.progress);
      } else if (event.data.type === 'complete' && event.data.blob) {
        finish(undefined, event.data.blob);
      } else if (event.data.type === 'error') {
        finish(new Error(event.data.message || 'Runner ZIP preparation failed.'));
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      finish(new Error(event.message || 'The background ZIP worker failed.'));
    };

    try {
      const buffers = new Set<ArrayBuffer>();
      const workerFiles: WorkerZipFile[] = files.map((file) => {
        let buffer: ArrayBuffer;
        let byteOffset = file.content.byteOffset;
        let byteLength = file.content.byteLength;
        if (file.content.buffer instanceof ArrayBuffer) {
          buffer = file.content.buffer;
        } else {
          const copy = new Uint8Array(file.content);
          buffer = copy.buffer;
          byteOffset = 0;
          byteLength = copy.byteLength;
        }
        buffers.add(buffer);
        return { path: file.path, buffer, byteOffset, byteLength };
      });
      worker.postMessage({ files: workerFiles }, [...buffers]);
    } catch (error) {
      finish(error instanceof Error ? error : new Error('Runner files could not be sent to the ZIP worker.'));
    }
  });
}
