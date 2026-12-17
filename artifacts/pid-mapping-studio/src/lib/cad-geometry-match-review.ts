import type { CadBlockGeometryDescriptor, CadBlockGeometryPrimitive } from '@/lib/cad-block-preview';

type LispPair = { kind: 'pair'; first: LispValue; rest: LispValue };
type LispValue = null | boolean | number | string | LispValue[] | LispPair;
type Point = { x: number; y: number };

export type GeometryScanEntity = {
  handle: string;
  type: string;
  descriptor: LispValue;
};

export type GeometryScanCandidate = {
  id: string;
  sourceAlias: string;
  page: number;
  handles: string[];
  bounds: [number, number, number, number] | null;
  primitiveCounts: Record<string, number>;
};

export type ParsedGeometryScan = {
  entities: Map<string, GeometryScanEntity>;
  candidates: GeometryScanCandidate[];
  pages: number;
};

export type GeometryMatch = {
  blockAssetId: string;
  blockName: string;
  category: string;
  targetLayer: string;
  score: number;
  geometryResidual: number;
  primitiveSimilarity: number;
  aspectSimilarity: number;
  rotationDegrees: number;
  estimatedUniformScale: number | null;
  indexStatus: string;
};

export type GeometryCandidateMatch = GeometryScanCandidate & {
  best: GeometryMatch | null;
  second: GeometryMatch | null;
  status: 'HIGH_CANDIDATE_REVIEW' | 'REVIEW' | 'AMBIGUOUS_REVIEW' | 'UNMATCHED' | 'NO_INDEXED_BLOCKS';
  reason: string;
};

type IndexedBlock = {
  blockAssetId?: unknown;
  blockName?: unknown;
  category?: unknown;
  discipline?: unknown;
  targetLayer?: unknown;
  indexStatus?: unknown;
  geometry?: unknown;
};

const MAX_SCAN_BYTES = 40 * 1024 * 1024;
const MAX_INDEX_BYTES = 40 * 1024 * 1024;
const MAX_POINT_COUNT = 48;
const ROTATION_STEP_DEGREES = 15;
const MAX_GEOMETRY_SHORTLIST = 32;

function tokenizeLisp(input: string): string[] {
  const tokens: string[] = [];
  let index = 0;
  while (index < input.length) {
    const char = input[index];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    if (char === '(' || char === ')') {
      tokens.push(char);
      index += 1;
      continue;
    }
    if (char === '.' && (index + 1 === input.length || /[\s)]/.test(input[index + 1]))) {
      tokens.push(char);
      index += 1;
      continue;
    }
    if (char === '"') {
      let value = '';
      index += 1;
      while (index < input.length && input[index] !== '"') {
        if (input[index] === '\\' && index + 1 < input.length) {
          index += 1;
          const escaped = input[index];
          value += escaped === 'n' ? '\n' : escaped === 'r' ? '\r' : escaped;
          index += 1;
        } else {
          value += input[index];
          index += 1;
        }
      }
      if (input[index] !== '"') throw new Error('The AutoCAD geometry log contains an unfinished string value.');
      index += 1;
      tokens.push(JSON.stringify(value));
      continue;
    }
    const start = index;
    while (index < input.length && !/[\s()]/.test(input[index])) index += 1;
    if (start === index) throw new Error('The AutoCAD geometry log contains an invalid value.');
    tokens.push(input.slice(start, index));
  }
  return tokens;
}

function parseLispValue(tokens: string[], state: { index: number }, depth = 0): LispValue {
  if (depth > 40) throw new Error('The AutoCAD geometry log nesting is too deep to read safely.');
  const token = tokens[state.index++];
  if (token === undefined) throw new Error('The AutoCAD geometry log contains an incomplete geometry record.');
  if (token !== '(') {
    if (token === ')') throw new Error('The AutoCAD geometry log contains an unexpected closing bracket.');
    if (token.startsWith('"')) return JSON.parse(token) as string;
    if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(token)) return Number(token);
    if (token.toLowerCase() === 'nil') return null;
    if (token.toUpperCase() === 'T') return true;
    return token;
  }
  const values: LispValue[] = [];
  while (state.index < tokens.length && tokens[state.index] !== ')') {
    if (tokens[state.index] === '.') {
      if (values.length !== 1) throw new Error('The AutoCAD geometry log contains a malformed pair.');
      state.index += 1;
      const rest = parseLispValue(tokens, state, depth + 1);
      if (tokens[state.index++] !== ')') throw new Error('The AutoCAD geometry log contains a malformed pair.');
      return { kind: 'pair', first: values[0], rest };
    }
    values.push(parseLispValue(tokens, state, depth + 1));
  }
  if (tokens[state.index++] !== ')') throw new Error('The AutoCAD geometry log contains an incomplete list.');
  return values;
}

function parseLisp(input: string): LispValue {
  const tokens = tokenizeLisp(input);
  const state = { index: 0 };
  const result = parseLispValue(tokens, state);
  if (state.index !== tokens.length) throw new Error('The AutoCAD geometry log has trailing geometry data.');
  return result;
}

function alistValue(value: LispValue, key: string): LispValue | undefined {
  if (!Array.isArray(value)) return undefined;
  for (const entry of value) {
    if (entry && typeof entry === 'object' && !Array.isArray(entry) && 'kind' in entry &&
      String((entry as LispPair).first) === key) {
      return (entry as LispPair).rest;
    }
    if (Array.isArray(entry) && entry.length >= 2 && entry[0] === key) {
      return entry.length === 2 ? entry[1] : entry.slice(1);
    }
  }
  return undefined;
}

function asNumber(value: LispValue | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function asString(value: LispValue | undefined): string | null {
  return typeof value === 'string' ? value : null;
}

function asNumberList(value: LispValue | undefined, length: number): number[] | null {
  if (!Array.isArray(value) || value.length < length ||
    value.slice(0, length).some((part) => typeof part !== 'number' || !Number.isFinite(part))) return null;
  return value.slice(0, length) as number[];
}

function safePrimitiveCounts(value: LispValue | undefined): Record<string, number> {
  if (!Array.isArray(value)) return {};
  const counts: Record<string, number> = {};
  for (const entry of value) {
    if (entry && typeof entry === 'object' && !Array.isArray(entry) && 'kind' in entry) {
      const pair = entry as LispPair;
      if (typeof pair.first === 'string' && typeof pair.rest === 'number' && Number.isFinite(pair.rest)) {
        counts[pair.first] = pair.rest;
      }
      continue;
    }
    if (!Array.isArray(entry) || typeof entry[0] !== 'string' ||
      typeof entry[1] !== 'number' || !Number.isFinite(entry[1])) continue;
    counts[entry[0]] = entry[1];
  }
  return counts;
}

function parseHandles(value: string): string[] {
  const parsed = parseLisp(value);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === 'string');
}

export function parseGeometryScanLog(text: string): ParsedGeometryScan {
  if (new TextEncoder().encode(text).byteLength > MAX_SCAN_BYTES) {
    throw new Error('The AutoCAD geometry log is over the 40 MB local review limit.');
  }
  const entities = new Map<string, GeometryScanEntity>();
  const candidates: GeometryScanCandidate[] = [];
  const scannedPages = new Set<string>();
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('SCAN|')) {
      const columns = line.split('|');
      if (columns[1] && Number.isInteger(Number(columns[2]))) {
        scannedPages.add(`${columns[1]}:${Number(columns[2])}`);
      }
      continue;
    }
    if (line.startsWith('ENTITY|')) {
      const normalizedStart = line.indexOf('|NORMALIZED=');
      if (normalizedStart < 0) continue;
      const columns = line.slice(0, normalizedStart).split('|');
      const handle = columns[3]?.trim();
      const type = columns[4]?.trim().toUpperCase();
      if (!handle || !type) continue;
      const descriptor = parseLisp(line.slice(normalizedStart + '|NORMALIZED='.length));
      entities.set(handle, { handle, type, descriptor });
      continue;
    }
    if (!line.startsWith('CANDIDATE|')) continue;
    const columns = line.split('|');
    const field = (name: string) => columns.find((column) => column.startsWith(`${name}=`))?.slice(name.length + 1);
    const id = columns[3]?.trim();
    const sourceAlias = columns[1]?.trim();
    const page = Number(columns[2]);
    const handlesText = field('SOURCE_HANDLES');
    const boundsText = field('BOUNDS');
    const countsText = field('PRIMITIVE_COUNTS');
    if (!id || !sourceAlias || !Number.isInteger(page) || !handlesText) continue;
    const boundsValue = boundsText ? parseLisp(boundsText) : null;
    const bounds = asNumberList(boundsValue, 4) as [number, number, number, number] | null;
    candidates.push({
      id,
      sourceAlias,
      page,
      handles: parseHandles(handlesText),
      bounds,
      primitiveCounts: countsText ? safePrimitiveCounts(parseLisp(countsText)) : {},
    });
  }
  if (entities.size === 0 || scannedPages.size === 0) {
    throw new Error('This log has no readable geometry scans. Use AUTOCAD_GEOMETRY_SCAN.log from a current runner.');
  }
  return {
    entities,
    candidates,
    pages: scannedPages.size,
  };
}

type DxfProperty = { code: number; values: number[] };

function numberValues(value: LispValue): number[] {
  if (typeof value === 'number' && Number.isFinite(value)) return [value];
  if (!Array.isArray(value)) return [];
  return value.flatMap(numberValues);
}

function propertyListEntries(properties: LispValue | undefined): DxfProperty[] {
  if (!Array.isArray(properties)) return [];
  return properties.flatMap((entry) => {
    if (entry && typeof entry === 'object' && !Array.isArray(entry) && 'kind' in entry) {
      const pair = entry as LispPair;
      return typeof pair.first === 'number' && Number.isFinite(pair.first)
        ? [{ code: pair.first, values: numberValues(pair.rest) }]
        : [];
    }
    return Array.isArray(entry) && typeof entry[0] === 'number'
      ? [{ code: entry[0], values: entry.slice(1).flatMap(numberValues) }]
      : [];
  });
}

function propertyEntries(descriptor: LispValue): DxfProperty[] {
  return propertyListEntries(alistValue(descriptor, 'properties'));
}

function propertyPoint(properties: DxfProperty[], code: number, offset = 0): Point | null {
  const entry = properties.filter((item) => item.code === code)[offset];
  if (!entry || entry.values.length < 2) return null;
  return { x: entry.values[0], y: entry.values[1] };
}

function sampleBulgeSegment(from: Point, to: Point, bulge: number): Point[] {
  if (!Number.isFinite(bulge) || Math.abs(bulge) < 1e-5) return [from, to];
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const chord = Math.hypot(dx, dy);
  if (chord < 1e-9) return [from, to];
  const sweep = 4 * Math.atan(bulge);
  const offset = chord * (1 - bulge * bulge) / (4 * bulge);
  const center = {
    x: (from.x + to.x) / 2 - (dy / chord) * offset,
    y: (from.y + to.y) / 2 + (dx / chord) * offset,
  };
  const start = Math.atan2(from.y - center.y, from.x - center.x);
  const radius = Math.hypot(from.x - center.x, from.y - center.y);
  const count = Math.max(4, Math.min(32, Math.ceil(Math.abs(sweep) / (Math.PI / 12))));
  return Array.from({ length: count + 1 }, (_, index) => {
    const angle = start + (sweep * index) / count;
    return { x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius };
  });
}

function sampleEntity(entity: GeometryScanEntity): Point[] {
  const properties = propertyEntries(entity.descriptor);
  const type = entity.type;
  if (type === 'LINE') {
    const from = propertyPoint(properties, 10);
    const to = propertyPoint(properties, 11);
    return from && to ? [from, to] : [];
  }
  if (type === 'CIRCLE' || type === 'ARC') {
    const center = propertyPoint(properties, 10);
    const radius = properties.find((item) => item.code === 40)?.values[0] ?? 0;
    if (!center || radius <= 0) return [];
    const startRaw = properties.find((item) => item.code === 50)?.values[0] ?? 0;
    const endRaw = properties.find((item) => item.code === 51)?.values[0] ?? Math.PI * 2;
    const toRadians = (value: number) => Math.abs(value) > Math.PI * 2 + 0.1 ? value * Math.PI / 180 : value;
    const start = type === 'CIRCLE' ? 0 : toRadians(startRaw);
    let sweep = type === 'CIRCLE' ? Math.PI * 2 : toRadians(endRaw) - start;
    while (sweep <= 0) sweep += Math.PI * 2;
    const count = Math.max(12, Math.min(48, Math.ceil(sweep / (Math.PI / 12))));
    return Array.from({ length: count + 1 }, (_, index) => {
      const angle = start + (sweep * index) / count;
      return { x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius };
    });
  }
  if (type === 'LWPOLYLINE') {
    const vertices: { point: Point; bulge: number }[] = [];
    let current: { point: Point; bulge: number } | null = null;
    for (const item of properties) {
      if (item.code === 10 && item.values.length >= 2) {
        current = { point: { x: item.values[0], y: item.values[1] }, bulge: 0 };
        vertices.push(current);
      } else if (item.code === 42 && current) {
        current.bulge = item.values[0] ?? 0;
      }
    }
    const closedValue = alistValue(entity.descriptor, 'closed') === true;
    if (vertices.length < 2) return vertices.map((entry) => entry.point);
    const points: Point[] = [];
    const segments = closedValue ? vertices.length : vertices.length - 1;
    for (let index = 0; index < segments; index += 1) {
      const from = vertices[index];
      const to = vertices[(index + 1) % vertices.length];
      const sampled = sampleBulgeSegment(from.point, to.point, from.bulge);
      points.push(...(index ? sampled.slice(1) : sampled));
    }
    if (!closedValue) points.push(vertices[vertices.length - 1].point);
    return points;
  }
  if (type === 'POLYLINE') {
    const rawVertices = alistValue(entity.descriptor, 'polylineVertices');
    if (!Array.isArray(rawVertices)) return [];
    const vertices = rawVertices.flatMap((vertex) => {
      const vertexProps = propertyListEntries(vertex);
      const point = propertyPoint(vertexProps, 10);
      if (!point) return [];
      return [{
        point,
        bulge: vertexProps.find((entry) => entry.code === 42)?.values[0] ?? 0,
      }];
    });
    if (vertices.length < 2) return vertices.map((vertex) => vertex.point);
    const closed = alistValue(entity.descriptor, 'closed') === true;
    const segmentCount = closed ? vertices.length : vertices.length - 1;
    const points: Point[] = [];
    for (let index = 0; index < segmentCount; index += 1) {
      const from = vertices[index];
      const to = vertices[(index + 1) % vertices.length];
      const segment = sampleBulgeSegment(from.point, to.point, from.bulge);
      points.push(...(index ? segment.slice(1) : segment));
    }
    if (!closed) points.push(vertices[vertices.length - 1].point);
    return points;
  }
  if (type === 'ELLIPSE') {
    const center = propertyPoint(properties, 10);
    const majorAxis = propertyPoint(properties, 11);
    const ratio = properties.find((entry) => entry.code === 40)?.values[0] ?? 0;
    if (!center || !majorAxis || ratio <= 0) return [];
    const start = properties.find((entry) => entry.code === 41)?.values[0] ?? 0;
    const end = properties.find((entry) => entry.code === 42)?.values[0] ?? (Math.PI * 2);
    let sweep = end - start;
    while (sweep <= 0) sweep += Math.PI * 2;
    if (!Number.isFinite(sweep) || sweep > Math.PI * 2 + 1e-6) return [];
    const count = Math.max(12, Math.min(96, Math.ceil(sweep / (Math.PI / 24))));
    return Array.from({ length: count + 1 }, (_, index) => {
      const angle = start + (sweep * index) / count;
      const major = Math.cos(angle);
      const minor = Math.sin(angle) * ratio;
      return {
        x: center.x + majorAxis.x * major - majorAxis.y * minor,
        y: center.y + majorAxis.y * major + majorAxis.x * minor,
      };
    });
  }
  if (type === 'SPLINE') {
    // Fit points lie on the actual curve. Control points alone describe a
    // control polygon, not the spline, so those candidates are withheld below.
    return properties
      .filter((entry) => entry.code === 11 && entry.values.length >= 2)
      .map((entry) => ({ x: entry.values[0], y: entry.values[1] }));
  }
  return [];
}

function sampleBlockPrimitive(primitive: CadBlockGeometryPrimitive): Point[] {
  const geometry = primitive.geometry as Record<string, unknown>;
  const transform = primitive.transform;
  const transformPoint = (point: Point): Point => ({
    x: transform[0] * point.x + transform[2] * point.y + transform[4],
    y: transform[1] * point.x + transform[3] * point.y + transform[5],
  });
  const points = (geometry.vertices ?? geometry.fitPoints ?? geometry.controlPoints) as
    | { x: number; y: number; bulge?: number }[] | undefined;
  if ((primitive.type === 'LINE' || primitive.type === 'SPLINE') && points?.length) {
    return points.map(transformPoint);
  }
  if (primitive.type === 'LWPOLYLINE' || primitive.type === 'POLYLINE') {
    if (!points?.length) return [];
    const closed = geometry.closed === true;
    const result: Point[] = [];
    const segmentCount = closed ? points.length : points.length - 1;
    for (let index = 0; index < segmentCount; index += 1) {
      const from = points[index];
      const to = points[(index + 1) % points.length];
      const segment = sampleBulgeSegment(from, to, from.bulge ?? 0).map(transformPoint);
      result.push(...(index ? segment.slice(1) : segment));
    }
    if (!closed) result.push(transformPoint(points[points.length - 1]));
    return result;
  }
  if (primitive.type === 'CIRCLE' || primitive.type === 'ARC') {
    const center = geometry.center as Point | undefined;
    const radius = Number(geometry.radius);
    if (!center || !Number.isFinite(radius) || radius <= 0) return [];
    const start = primitive.type === 'ARC' ? Number(geometry.startAngle ?? 0) : 0;
    let sweep = primitive.type === 'ARC'
      ? Number(geometry.endAngle ?? (start + Math.PI * 2)) - start
      : Math.PI * 2;
    while (sweep <= 0) sweep += Math.PI * 2;
    const count = Math.max(12, Math.min(48, Math.ceil(sweep / (Math.PI / 12))));
    return Array.from({ length: count + 1 }, (_, index) => {
      const angle = start + (sweep * index) / count;
      return transformPoint({ x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius });
    });
  }
  if (primitive.type === 'ELLIPSE') {
    const center = geometry.center as Point | undefined;
    const major = geometry.majorAxisEndPoint as Point | undefined;
    const ratio = Number(geometry.axisRatio);
    if (!center || !major || !Number.isFinite(ratio) || ratio <= 0) return [];
    const start = Number(geometry.startAngle ?? 0);
    const end = Number(geometry.endAngle ?? (Math.PI * 2));
    let sweep = end - start;
    while (sweep <= 0) sweep += Math.PI * 2;
    if (!Number.isFinite(sweep) || sweep > Math.PI * 2 + 1e-6) return [];
    const count = Math.max(12, Math.min(96, Math.ceil(sweep / (Math.PI / 24))));
    return Array.from({ length: count + 1 }, (_, index) => {
      const angle = start + (sweep * index) / count;
      return transformPoint({
        x: center.x + major.x * Math.cos(angle) - major.y * ratio * Math.sin(angle),
        y: center.y + major.y * Math.cos(angle) + major.x * ratio * Math.sin(angle),
      });
    });
  }
  return [];
}

function evenlySample(points: Point[], maxCount = MAX_POINT_COUNT): Point[] {
  if (points.length <= maxCount) return points;
  return Array.from({ length: maxCount }, (_, index) =>
    points[Math.floor((index * (points.length - 1)) / (maxCount - 1))],
  );
}

function normalizeCloud(points: Point[]): Point[] {
  const sampled = evenlySample(points.filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y)));
  if (sampled.length < 2) return [];
  const center = {
    x: sampled.reduce((sum, point) => sum + point.x, 0) / sampled.length,
    y: sampled.reduce((sum, point) => sum + point.y, 0) / sampled.length,
  };
  const rms = Math.sqrt(sampled.reduce((sum, point) =>
    sum + (point.x - center.x) ** 2 + (point.y - center.y) ** 2, 0) / sampled.length);
  if (!Number.isFinite(rms) || rms < 1e-9) return [];
  return sampled.map((point) => ({ x: (point.x - center.x) / rms, y: (point.y - center.y) / rms }));
}

function boundsOf(points: Point[]) {
  if (!points.length) return null;
  return {
    minX: Math.min(...points.map((point) => point.x)),
    minY: Math.min(...points.map((point) => point.y)),
    maxX: Math.max(...points.map((point) => point.x)),
    maxY: Math.max(...points.map((point) => point.y)),
  };
}

function diagonal(bounds: ReturnType<typeof boundsOf>) {
  return bounds ? Math.hypot(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY) : 0;
}

function primitiveTypeSimilarity(left: Record<string, number>, right: Record<string, number>): number {
  const names = new Set([...Object.keys(left), ...Object.keys(right)]);
  let total = 0;
  let difference = 0;
  for (const name of names) {
    const a = left[name] ?? 0;
    const b = right[name] ?? 0;
    total += Math.max(a, b);
    difference += Math.abs(a - b);
  }
  if (total === 0) return 0;
  return Math.max(0, 1 - difference / (2 * total));
}

function aspectSimilarity(left: ReturnType<typeof boundsOf>, right: CadBlockGeometryDescriptor['bounds']): number {
  if (!left || !right) return 0;
  const aWidth = Math.max(left.maxX - left.minX, 1e-9);
  const aHeight = Math.max(left.maxY - left.minY, 1e-9);
  const bWidth = Math.max(right.maxX - right.minX, 1e-9);
  const bHeight = Math.max(right.maxY - right.minY, 1e-9);
  const a = Math.max(aWidth / aHeight, aHeight / aWidth);
  const b = Math.max(bWidth / bHeight, bHeight / bWidth);
  return Math.exp(-Math.abs(Math.log(a / b)));
}

function nearestMeanSquared(from: Point[], to: Point[]): number {
  let sum = 0;
  for (const point of from) {
    let nearest = Number.POSITIVE_INFINITY;
    for (const other of to) {
      const distance = (point.x - other.x) ** 2 + (point.y - other.y) ** 2;
      if (distance < nearest) nearest = distance;
    }
    sum += nearest;
  }
  return sum / from.length;
}

function pointCloudResidual(left: Point[], right: Point[]): { residual: number; rotation: number } {
  let bestResidual = Number.POSITIVE_INFINITY;
  let bestRotation = 0;
  for (let rotation = 0; rotation < 360; rotation += ROTATION_STEP_DEGREES) {
    const radians = rotation * Math.PI / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const rotated = right.map((point) => ({ x: cos * point.x - sin * point.y, y: sin * point.x + cos * point.y }));
    const residual = Math.sqrt((nearestMeanSquared(left, rotated) + nearestMeanSquared(rotated, left)) / 2);
    if (residual < bestResidual) {
      bestResidual = residual;
      bestRotation = rotation;
    }
  }
  return { residual: bestResidual, rotation: bestRotation };
}

function candidateCloud(candidate: GeometryScanCandidate, entities: Map<string, GeometryScanEntity>): Point[] {
  return candidate.handles.flatMap((handle) => {
    const entity = entities.get(handle);
    return entity ? sampleEntity(entity) : [];
  });
}

function unsampledCandidateTypes(
  candidate: GeometryScanCandidate,
  entities: Map<string, GeometryScanEntity>,
): string[] {
  const unsupported = new Set<string>();
  for (const handle of candidate.handles) {
    const entity = entities.get(handle);
    if (!entity || sampleEntity(entity).length < 2) {
      unsupported.add(entity?.type ?? 'MISSING_ENTITY');
    }
  }
  return [...unsupported].sort();
}

function blockCloud(descriptor: CadBlockGeometryDescriptor): Point[] {
  return descriptor.primitives.flatMap(sampleBlockPrimitive);
}

export type CadAutoPlacementSignature = {
  points: [number, number][];
  primitiveClasses: { PATH: number; CURVE: number };
  aspectRatio: number;
};

/**
 * Build a small, local-only signature for the AutoCAD worker. Placement is
 * withheld if any primitive is missing or unsupported; nested block geometry
 * is accepted only when the extraction descriptor contains its full geometry.
 */
export function createCadAutoPlacementSignature(
  descriptor: CadBlockGeometryDescriptor,
): CadAutoPlacementSignature | null {
  const supportedTypes = new Set(['LINE', 'ARC', 'CIRCLE', 'ELLIPSE', 'LWPOLYLINE', 'POLYLINE']);
  const annotationOnly = new Set([
    'TEXT', 'MTEXT', 'ATTRIB', 'ATTDEF', 'HATCH', 'DIMENSION', 'LEADER', 'MLEADER',
  ]);
  const blockingUnsupported = descriptor.unsupportedEntities.filter((type) =>
    !annotationOnly.has(type.toUpperCase()),
  );
  const geometry = descriptor.primitives.filter((primitive) => supportedTypes.has(primitive.type));
  if (blockingUnsupported.length > 0 || geometry.length === 0) return null;

  for (const primitive of geometry) {
    if ((primitive.type === 'LWPOLYLINE' || primitive.type === 'POLYLINE') &&
      ((primitive.geometry.vertices as { bulge?: number }[] | undefined) ?? [])
        .some((vertex) => Math.abs(vertex.bulge ?? 0) > 1e-6)) return null;
  }

  const rawPoints = geometry.flatMap(sampleBlockPrimitive);
  const normalized = evenlySample(normalizeCloud(rawPoints), 24);
  if (normalized.length < 2) return null;
  const geometryBounds = boundsOf(rawPoints);
  if (!geometryBounds) return null;

  const classes = { PATH: 0, CURVE: 0 };
  for (const primitive of geometry) {
    if (primitive.type === 'LINE' || primitive.type === 'LWPOLYLINE' || primitive.type === 'POLYLINE') {
      classes.PATH += 1;
    } else {
      classes.CURVE += 1;
    }
  }

  const width = geometryBounds.maxX - geometryBounds.minX;
  const height = geometryBounds.maxY - geometryBounds.minY;
  if (width <= 1e-9 || height <= 1e-9) return null;

  return {
    points: normalized.map((point) => [point.x, point.y]),
    primitiveClasses: classes,
    aspectRatio: Math.max(width / height, height / width),
  };
}

function getIndexedBlocks(indexJson: string, discipline: 'PFD' | 'P&ID'): IndexedBlock[] {
  if (new TextEncoder().encode(indexJson).byteLength > MAX_INDEX_BYTES) {
    throw new Error('The CAD block geometry index is over the 40 MB local review limit.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(indexJson) as unknown;
  } catch {
    throw new Error('The selected file is not valid CAD_BLOCK_GEOMETRY_INDEX.json.');
  }
  if (!parsed || typeof parsed !== 'object' || (parsed as { localOnly?: unknown }).localOnly !== true ||
    !Array.isArray((parsed as { blocks?: unknown }).blocks)) {
    throw new Error('This is not a local-only CAD block geometry index from the runner package.');
  }
  return ((parsed as { blocks: IndexedBlock[] }).blocks).filter((block) =>
    block.indexStatus === 'INDEXED' &&
    (block.discipline === discipline || block.discipline === 'Shared') &&
    typeof block.blockName === 'string' &&
    typeof block.blockAssetId === 'string' &&
    block.geometry && typeof block.geometry === 'object',
  );
}

export function rankGeometryScanCandidates(
  scanText: string,
  indexJson: string,
  discipline: 'PFD' | 'P&ID',
): { scan: ParsedGeometryScan; candidates: GeometryCandidateMatch[]; indexedBlockCount: number } {
  const scan = parseGeometryScanLog(scanText);
  const blocks = getIndexedBlocks(indexJson, discipline);
  const preparedBlocks = blocks.flatMap((block) => {
    const geometry = block.geometry as CadBlockGeometryDescriptor;
    const cloud = normalizeCloud(blockCloud(geometry));
    if (!cloud.length || !geometry.bounds) return [];
    return [{
      block,
      geometry,
      cloud,
      bounds: boundsOf(blockCloud(geometry)),
      primitiveCounts: geometry.primitiveCounts ?? {},
    }];
  });

  const candidates = scan.candidates.map((candidate): GeometryCandidateMatch => {
    const unsampledTypes = unsampledCandidateTypes(candidate, scan.entities);
    if (unsampledTypes.length) {
      return {
        ...candidate,
        best: null,
        second: null,
        status: 'UNMATCHED',
        reason: `Matching withheld because candidate geometry is incomplete or unsupported: ${unsampledTypes.join(', ')}.`,
      };
    }
    const rawCloud = candidateCloud(candidate, scan.entities);
    const cloud = normalizeCloud(rawCloud);
    const candidateBounds = candidate.bounds
      ? { minX: candidate.bounds[0], minY: candidate.bounds[1], maxX: candidate.bounds[2], maxY: candidate.bounds[3] }
      : boundsOf(rawCloud);
    if (preparedBlocks.length === 0) {
      return { ...candidate, best: null, second: null, status: 'NO_INDEXED_BLOCKS', reason: 'No indexed approved blocks for this discipline.' };
    }
    if (cloud.length < 2 || !candidateBounds) {
      return { ...candidate, best: null, second: null, status: 'UNMATCHED', reason: 'Candidate has too little supported geometry to compare.' };
    }

    const shortlist = preparedBlocks.map((prepared) => ({
      prepared,
      coarse:
        aspectSimilarity(candidateBounds, prepared.geometry.bounds) * 0.75 +
        primitiveTypeSimilarity(candidate.primitiveCounts, prepared.primitiveCounts) * 0.25,
    }))
      .sort((left, right) => right.coarse - left.coarse)
      .slice(0, MAX_GEOMETRY_SHORTLIST)
      .map(({ prepared }) => prepared);

    const ranked = shortlist.map((prepared) => {
      const typeScore = primitiveTypeSimilarity(candidate.primitiveCounts, prepared.primitiveCounts);
      const aspectScore = aspectSimilarity(candidateBounds, prepared.geometry.bounds);
      const aligned = pointCloudResidual(cloud, prepared.cloud);
      const geometryScore = Math.exp(-aligned.residual * 2.5);
      const score = Math.max(0, Math.min(1, geometryScore * 0.70 + typeScore * 0.20 + aspectScore * 0.10));
      const candidateSize = diagonal(candidateBounds);
      const blockSize = diagonal(prepared.geometry.bounds);
      const category = String(prepared.block.category ?? '');
      const variableSizeEquipment = /\b(equipment|tower|vessel|tank|exchanger|column|drum)\b/i.test(category);
      const result: GeometryMatch = {
        blockAssetId: String(prepared.block.blockAssetId),
        blockName: String(prepared.block.blockName),
        category,
        targetLayer: String(prepared.block.targetLayer ?? ''),
        score,
        geometryResidual: aligned.residual,
        primitiveSimilarity: typeScore,
        aspectSimilarity: aspectScore,
        rotationDegrees: aligned.rotation,
        estimatedUniformScale: variableSizeEquipment || blockSize <= 1e-9 ? null : candidateSize / blockSize,
        indexStatus: String(prepared.block.indexStatus),
      };
      return result;
    }).sort((left, right) => right.score - left.score || left.blockName.localeCompare(right.blockName));

    const best = ranked[0] ?? null;
    const second = ranked[1] ?? null;
    const gap = best && second ? best.score - second.score : Number.POSITIVE_INFINITY;
    const status: GeometryCandidateMatch['status'] = !best || best.score < 0.90
      ? 'UNMATCHED'
      : gap < 0.02
        ? 'AMBIGUOUS_REVIEW'
        : best.score >= 0.97
          ? 'HIGH_CANDIDATE_REVIEW'
          : 'REVIEW';
    const reason = status === 'AMBIGUOUS_REVIEW'
      ? 'Top library shapes are too close to identify safely.'
      : status === 'UNMATCHED'
        ? 'No geometry match reached the initial review threshold.'
        : 'Experimental shape score only; human confirmation is required.';
    return { ...candidate, best, second, status, reason };
  });

  return { scan, candidates, indexedBlockCount: preparedBlocks.length };
}

export function geometryMatchReportJson(
  report: ReturnType<typeof rankGeometryScanCandidates>,
  discipline: 'PFD' | 'P&ID',
): string {
  return JSON.stringify({
    schemaVersion: 1,
    localOnly: true,
    discipline,
    generatedAt: new Date().toISOString(),
    note: 'Experimental geometry similarity rankings. Scores are not probabilities or approvals. Source geometry was not changed; every candidate requires human review.',
    pagesScanned: report.scan.pages,
    indexedBlocks: report.indexedBlockCount,
    candidates: report.candidates,
  }, null, 2);
}
