import { buildStoredZipBlob, type ZipBuildProgress, type ZipFile } from './zip-binary-core.ts';

type WorkerFile = {
  path: string;
  buffer: ArrayBuffer;
  byteOffset: number;
  byteLength: number;
};

type WorkerScope = {
  onmessage: ((event: MessageEvent<{ files: WorkerFile[] }>) => void) | null;
  postMessage: (message: unknown) => void;
};

const scope = self as unknown as WorkerScope;

scope.onmessage = (event) => {
  try {
    const files: ZipFile[] = event.data.files.map((file) => ({
      path: file.path,
      content: new Uint8Array(file.buffer, file.byteOffset, file.byteLength),
    }));
    const blob = buildStoredZipBlob(files, (progress: ZipBuildProgress) => {
      scope.postMessage({ type: 'progress', progress });
    });
    scope.postMessage({ type: 'complete', blob });
  } catch (error) {
    scope.postMessage({
      type: 'error',
      message: error instanceof Error ? error.message : 'Runner ZIP preparation failed.',
    });
  }
};
