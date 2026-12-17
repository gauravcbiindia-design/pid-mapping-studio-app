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

const ZIP32_MAX = 0xffffffff;
const CRC_REPORT_INTERVAL = 8 * 1024 * 1024;

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < table.length; index += 1) {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[index] = value >>> 0;
  }
  return table;
})();

function zipChunk(length: number, write: (view: DataView) => void): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(length);
  write(new DataView(bytes.buffer));
  return bytes;
}

function asBlobPart(bytes: Uint8Array): BlobPart {
  if (bytes.buffer instanceof ArrayBuffer) {
    return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength) as Uint8Array<ArrayBuffer>;
  }
  return bytes.slice().buffer;
}

export function buildStoredZipBlob(
  files: ZipFile[],
  onProgress?: (progress: ZipBuildProgress) => void,
): Blob {
  if (files.length === 0) throw new Error('The runner ZIP contains no files.');
  if (files.length > 65_535) throw new Error('The local ZIP cannot contain more than 65,535 files.');

  const encoder = new TextEncoder();
  const localParts: BlobPart[] = [];
  const directoryParts: Uint8Array[] = [];
  let localOffset = 0;
  let directorySize = 0;

  for (const [index, file] of files.entries()) {
    const name = encoder.encode(file.path);
    const size = file.content.byteLength;
    if (!name.length || name.length > 65_535) {
      throw new Error(`A runner ZIP path is empty or too long: ${file.path || '(empty path)'}`);
    }
    if (size > ZIP32_MAX) {
      throw new Error(`A file is too large for a standard ZIP archive: ${file.path}`);
    }
    if (localOffset + 30 + name.length + size > ZIP32_MAX) {
      throw new Error('The runner ZIP is larger than the supported 4 GB ZIP limit.');
    }

    let crc = 0xffffffff;
    let lastReport = 0;
    for (let offset = 0; offset < size; offset += 1) {
      const byte = file.content[offset];
      crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
      const processedBytes = offset + 1;
      if (
        onProgress &&
        (processedBytes - lastReport >= CRC_REPORT_INTERVAL || processedBytes === size)
      ) {
        lastReport = processedBytes;
        onProgress({
          fileIndex: index + 1,
          fileCount: files.length,
          path: file.path,
          processedBytes,
          fileBytes: size,
        });
      }
    }
    const checksum = (crc ^ 0xffffffff) >>> 0;

    const localHeader = zipChunk(30 + name.length, (view) => {
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0x0800, true);
      view.setUint16(8, 0, true);
      view.setUint16(10, 0, true);
      view.setUint16(12, 0x0021, true);
      view.setUint32(14, checksum, true);
      view.setUint32(18, size, true);
      view.setUint32(22, size, true);
      view.setUint16(26, name.length, true);
      view.setUint16(28, 0, true);
      new Uint8Array(view.buffer, 30, name.length).set(name);
    });
    localParts.push(localHeader, asBlobPart(file.content));

    const directoryHeader = zipChunk(46 + name.length, (view) => {
      view.setUint32(0, 0x02014b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 20, true);
      view.setUint16(8, 0x0800, true);
      view.setUint16(10, 0, true);
      view.setUint16(12, 0, true);
      view.setUint16(14, 0x0021, true);
      view.setUint32(16, checksum, true);
      view.setUint32(20, size, true);
      view.setUint32(24, size, true);
      view.setUint16(28, name.length, true);
      view.setUint16(30, 0, true);
      view.setUint16(32, 0, true);
      view.setUint16(34, 0, true);
      view.setUint16(36, 0, true);
      view.setUint32(38, 0, true);
      view.setUint32(42, localOffset, true);
      new Uint8Array(view.buffer, 46, name.length).set(name);
    });
    directoryParts.push(directoryHeader);
    directorySize += directoryHeader.length;
    localOffset += localHeader.length + size;
    if (directorySize > ZIP32_MAX) {
      throw new Error('The runner ZIP index is larger than the supported 4 GB ZIP limit.');
    }
  }

  const endRecord = zipChunk(22, (view) => {
    view.setUint32(0, 0x06054b50, true);
    view.setUint16(4, 0, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, files.length, true);
    view.setUint16(10, files.length, true);
    view.setUint32(12, directorySize, true);
    view.setUint32(16, localOffset, true);
    view.setUint16(20, 0, true);
  });

  return new Blob([
    ...localParts,
    ...directoryParts.map(asBlobPart),
    endRecord,
  ], { type: 'application/zip' });
}
