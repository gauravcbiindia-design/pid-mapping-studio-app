import DxfParser, { type IDxf, type IBlock, type IEntity } from 'dxf-parser';

export type CadBlockPreviewVisual = {
  previewSvg?: string;
  nearbyLabels: string[];
  labelMatchSkipped?: boolean;
  labelMatchAmbiguous?: boolean;
  sourcePlacements?: CadBlockSourcePlacement[];
  geometryDescriptor?: CadBlockGeometryDescriptor;
};

export type CadBlockGeometryPrimitive = {
  type: 'LINE' | 'ARC' | 'CIRCLE' | 'LWPOLYLINE' | 'POLYLINE' | 'ELLIPSE' | 'SPLINE';
  transform: Matrix;
  geometry: Record<string, unknown>;
};

export type CadBlockTransformPolicy = {
  allowedRotationsDegrees: number[] | null;
  mirrorAllowed: boolean | null;
  uniformScalingAllowed: boolean | null;
  nonUniformScalingAllowed: boolean | null;
  status: 'UNSPECIFIED_REQUIRES_REVIEW';
};

export type CadBlockGeometryDescriptor = {
  schemaVersion: 1;
  blockName: string;
  unitsCode: number | null;
  basePoint: { x: number; y: number; z: number };
  bounds: { minX: number; minY: number; maxX: number; maxY: number } | null;
  width: number | null;
  height: number | null;
  aspectRatio: number | null;
  primitiveCounts: Record<string, number>;
  primitives: CadBlockGeometryPrimitive[];
  nestedInsertCount: number;
  unsupportedEntities: string[];
  transformPolicy: CadBlockTransformPolicy;
};

export type CadBlockSourcePlacement = {
  layer: string;
  rotationDegrees: number;
  count: number;
};

type Point = { x: number; y: number };
type Matrix = [number, number, number, number, number, number];
type PathShape = { points: Point[]; closed: boolean; color: string };
type TextShape = { point: Point; text: string; height: number; rotation: number; color: string };
type Geometry = {
  paths: PathShape[];
  texts: TextShape[];
  unsupported: Set<string>;
  primitives: CadBlockGeometryPrimitive[];
  nestedInsertCount: number;
};
type LooseEntity = Record<string, unknown> & { type?: string; layer?: string; visible?: boolean };

const WIDTH = 360;
const HEIGHT = 210;
const PADDING = 16;
const DEFAULT_STROKE = '#78d8b0';
const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];
const LABEL_CONTEXT_ONLY_LAYERS = new Set([
  '0',
  'PIPE_PRI',
  'F_PIPE_PRI',
  'PIPE_PRIMARY',
  'F_PIPE_PRIMARY',
  'PRIMARY PIPING',
]);

function isContextOnlyLayer(layer: unknown): boolean {
  const normalized = String(layer ?? '').trim().toUpperCase().replace(/\s+/g, ' ');
  return !normalized || LABEL_CONTEXT_ONLY_LAYERS.has(normalized);
}

export function isDirectionArrowLabelText(value: string): boolean {
  return /\barrow\b/i.test(value.replace(/[_-]+/g, ' '));
}

export function isDirectionArrowBlockName(blockName: string): boolean {
  return isDirectionArrowLabelText(blockName);
}

function point(value: unknown): Point | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as { x?: unknown; y?: unknown };
  return typeof candidate.x === 'number' && Number.isFinite(candidate.x) &&
    typeof candidate.y === 'number' && Number.isFinite(candidate.y)
    ? { x: candidate.x, y: candidate.y }
    : null;
}

function transformPoint(matrix: Matrix, value: Point): Point {
  return {
    x: matrix[0] * value.x + matrix[2] * value.y + matrix[4],
    y: matrix[1] * value.x + matrix[3] * value.y + matrix[5],
  };
}

function multiply(a: Matrix, b: Matrix): Matrix {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

function finiteNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function pointList(value: unknown): Point[] {
  if (!Array.isArray(value)) return [];
  return value.map(point).filter((item): item is Point => item !== null);
}

function pointWithZ(value: unknown): { x: number; y: number; z: number } | null {
  const xy = point(value);
  if (!xy) return null;
  const z = value as { z?: unknown };
  return { ...xy, z: finiteNumber(z.z, 0) };
}

function cadGeometryPrimitive(
  type: string,
  entity: LooseEntity,
  matrix: Matrix,
): CadBlockGeometryPrimitive | null {
  const geometry: Record<string, unknown> = {};
  const addPoint = (key: string, value: unknown) => {
    const parsed = pointWithZ(value);
    if (parsed) geometry[key] = parsed;
  };
  const addPoints = (key: string, value: unknown) => {
    if (!Array.isArray(value)) return;
    geometry[key] = value.flatMap((entry) => {
      const parsed = pointWithZ(entry);
      return parsed ? [parsed] : [];
    });
  };
  const addNumber = (key: string, value: unknown) => {
    if (typeof value === 'number' && Number.isFinite(value)) geometry[key] = value;
  };

  if (type === 'LINE') {
    addPoints('vertices', entity.vertices);
  } else if (type === 'ARC' || type === 'CIRCLE') {
    addPoint('center', entity.center);
    addNumber('radius', entity.radius);
    if (type === 'ARC') {
      addNumber('startAngle', entity.startAngle);
      addNumber('endAngle', entity.endAngle);
    }
  } else if (type === 'LWPOLYLINE' || type === 'POLYLINE') {
    if (Array.isArray(entity.vertices)) {
      geometry.vertices = entity.vertices.flatMap((entry) => {
        if (!entry || typeof entry !== 'object') return [];
        const vertex = entry as { x?: unknown; y?: unknown; z?: unknown; bulge?: unknown };
        if (typeof vertex.x !== 'number' || typeof vertex.y !== 'number' ||
          !Number.isFinite(vertex.x) || !Number.isFinite(vertex.y)) return [];
        return [{
          x: vertex.x,
          y: vertex.y,
          z: finiteNumber(vertex.z, 0),
          bulge: finiteNumber(vertex.bulge, 0),
        }];
      });
    }
    geometry.closed = entity.shape === true || (Number(entity.shape) & 1) === 1;
  } else if (type === 'ELLIPSE') {
    addPoint('center', entity.center);
    addPoint('majorAxisEndPoint', entity.majorAxisEndPoint);
    addNumber('axisRatio', entity.axisRatio);
    addNumber('startAngle', entity.startAngle);
    addNumber('endAngle', entity.endAngle);
  } else if (type === 'SPLINE') {
    addPoints('fitPoints', entity.fitPoints);
    addPoints('controlPoints', entity.controlPoints);
    for (const key of ['degreeOfSplineCurve', 'closed', 'periodic', 'knots', 'weights']) {
      const value = entity[key];
      if (typeof value === 'number' || typeof value === 'boolean' ||
        (Array.isArray(value) && value.every((entry) =>
          typeof entry === 'number' && Number.isFinite(entry)))) {
        geometry[key] = value;
      }
    }
  } else {
    return null;
  }

  return { type, transform: [...matrix], geometry } as CadBlockGeometryPrimitive;
}

function cleanCadText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\\P/gi, ' ')
    .replace(/\\[A-Za-z][^;]*;/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function colorFor(entity: LooseEntity, layerColors: Map<string, string>, inherited: string): string {
  if (entity.layer && entity.layer !== '0') return layerColors.get(entity.layer) ?? inherited;
  return inherited;
}

function rgbHex(value: number): string {
  const rgb = Math.max(0, Math.min(0xffffff, Math.trunc(value)));
  const hex = `#${rgb.toString(16).padStart(6, '0')}`;
  const red = (rgb >> 16) & 255;
  const green = (rgb >> 8) & 255;
  const blue = rgb & 255;
  return red + green + blue < 72 ? '#d5e1e8' : hex;
}

function layerColorMap(dxf: IDxf): Map<string, string> {
  const colors = new Map<string, string>();
  for (const layer of Object.values(dxf.tables?.layer?.layers ?? {})) {
    if (Number.isFinite(layer.color)) colors.set(layer.name, rgbHex(layer.color));
  }
  return colors;
}

function sampleArc(center: Point, radius: number, startAngle: number, endAngle: number): Point[] {
  const difference = endAngle - startAngle;
  if (!Number.isFinite(difference)) return [];
  const sweep = ((difference % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2;
  const count = Math.max(8, Math.min(96, Math.ceil(Math.abs(sweep) / (Math.PI / 24))));
  return Array.from({ length: count + 1 }, (_, index) => {
    const angle = startAngle + (sweep * index) / count;
    return { x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius };
  });
}

function polylinePoints(vertices: unknown, closed: boolean): Point[] {
  if (!Array.isArray(vertices)) return [];
  const parsed = vertices.map((entry) => {
    if (!entry || typeof entry !== 'object') return null;
    const item = entry as { x?: unknown; y?: unknown; bulge?: unknown };
    const p = point(item);
    return p ? { ...p, bulge: finiteNumber(item.bulge, 0) } : null;
  }).filter((item): item is Point & { bulge: number } => item !== null);
  if (parsed.length < 2) return parsed.map(({ x, y }) => ({ x, y }));

  const result: Point[] = [{ x: parsed[0].x, y: parsed[0].y }];
  const segmentCount = closed ? parsed.length : parsed.length - 1;
  for (let index = 0; index < segmentCount; index += 1) {
    const from = parsed[index];
    const to = parsed[(index + 1) % parsed.length];
    const bulge = from.bulge;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const chord = Math.hypot(dx, dy);
    if (Math.abs(bulge) < 1e-5 || chord < 1e-8) {
      result.push({ x: to.x, y: to.y });
      continue;
    }
    const sweep = 4 * Math.atan(bulge);
    const offset = chord * (1 - bulge * bulge) / (4 * bulge);
    const center = {
      x: (from.x + to.x) / 2 - (dy / chord) * offset,
      y: (from.y + to.y) / 2 + (dx / chord) * offset,
    };
    const start = Math.atan2(from.y - center.y, from.x - center.x);
    const count = Math.max(4, Math.min(48, Math.ceil(Math.abs(sweep) / (Math.PI / 16))));
    for (let step = 1; step <= count; step += 1) {
      const angle = start + (sweep * step) / count;
      result.push({ x: center.x + Math.cos(angle) * Math.hypot(from.x - center.x, from.y - center.y), y: center.y + Math.sin(angle) * Math.hypot(from.x - center.x, from.y - center.y) });
    }
  }
  if (closed && result.length > 1) result.pop();
  return result;
}

function makeInsertMatrix(entity: LooseEntity, block: IBlock): Matrix {
  const insertion = point(entity.position) ?? { x: 0, y: 0 };
  const base = point(block.position) ?? { x: 0, y: 0 };
  const scaleX = finiteNumber(entity.xScale, 1);
  const scaleY = finiteNumber(entity.yScale, 1);
  const rotation = finiteNumber(entity.rotation, 0) * Math.PI / 180;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const a = cos * scaleX;
  const b = sin * scaleX;
  const c = -sin * scaleY;
  const d = cos * scaleY;
  return [
    a, b, c, d,
    insertion.x - a * base.x - c * base.y,
    insertion.y - b * base.x - d * base.y,
  ];
}

function pushPath(
  geometry: Geometry,
  points: Point[],
  closed: boolean,
  matrix: Matrix,
  color: string,
) {
  const transformed = points.map((item) => transformPoint(matrix, item));
  if (transformed.length >= 2) geometry.paths.push({ points: transformed, closed, color });
}

function collectGeometry(
  entities: IEntity[],
  blocks: Record<string, IBlock>,
  layerColors: Map<string, string>,
  matrix: Matrix,
  inheritedColor: string,
  geometry: Geometry,
  activeBlocks = new Set<string>(),
  depth = 0,
) {
  if (depth > 8) {
    geometry.unsupported.add('nested block depth');
    return;
  }
  for (const raw of entities) {
    if (!raw) continue;
    const entity = raw as unknown as LooseEntity;
    const type = String(entity.type ?? '').toUpperCase();
    if (!type || entity.visible === false) continue;
    const stroke = colorFor(entity, layerColors, inheritedColor);

    if (type === 'INSERT') {
      const name = String(entity.name ?? '');
      const block = Object.entries(blocks).find(([key]) => key.toUpperCase() === name.toUpperCase())?.[1];
      if (!block || activeBlocks.has(name.toUpperCase())) {
        geometry.unsupported.add(type);
        continue;
      }
      geometry.nestedInsertCount += 1;
      const childMatrix = multiply(matrix, makeInsertMatrix(entity, block));
      const childColor = entity.layer && entity.layer !== '0'
        ? layerColors.get(entity.layer) ?? inheritedColor
        : inheritedColor;
      const nextActive = new Set(activeBlocks);
      nextActive.add(name.toUpperCase());
      collectGeometry(block.entities ?? [], blocks, layerColors, childMatrix, childColor, geometry, nextActive, depth + 1);
      continue;
    }

    const primitive = cadGeometryPrimitive(type, entity, matrix);
    if (primitive) geometry.primitives.push(primitive);

    if (type === 'LINE') {
      pushPath(geometry, pointList(entity.vertices), false, matrix, stroke);
      continue;
    }
    if (type === 'CIRCLE' || type === 'ARC') {
      const center = point(entity.center);
      const radius = finiteNumber(entity.radius, 0);
      if (!center || radius <= 0) continue;
      const start = type === 'ARC' ? finiteNumber(entity.startAngle, 0) : 0;
      const end = type === 'ARC' ? finiteNumber(entity.endAngle, Math.PI * 2) : Math.PI * 2;
      pushPath(geometry, sampleArc(center, radius, start, end), type === 'CIRCLE', matrix, stroke);
      continue;
    }
    if (type === 'ELLIPSE') {
      const center = point(entity.center);
      const major = point(entity.majorAxisEndPoint);
      const ratio = finiteNumber(entity.axisRatio, 1);
      if (!center || !major || ratio <= 0) continue;
      const start = finiteNumber(entity.startAngle, 0);
      const difference = finiteNumber(entity.endAngle, Math.PI * 2) - start;
      if (!Number.isFinite(difference)) continue;
      const sweep = ((difference % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2;
      const end = start + sweep;
      const count = Math.max(12, Math.min(96, Math.ceil((end - start) * 24)));
      const points = Array.from({ length: count + 1 }, (_, index) => {
        const angle = start + ((end - start) * index) / count;
        return {
          x: center.x + major.x * Math.cos(angle) - major.y * ratio * Math.sin(angle),
          y: center.y + major.y * Math.cos(angle) + major.x * ratio * Math.sin(angle),
        };
      });
      pushPath(geometry, points, Math.abs(end - start - Math.PI * 2) < 0.03, matrix, stroke);
      continue;
    }
    if (type === 'LWPOLYLINE' || type === 'POLYLINE') {
      const isClosed = entity.shape === true || (Number(entity.shape) & 1) === 1;
      const vertices = polylinePoints(entity.vertices, isClosed);
      pushPath(geometry, vertices, isClosed, matrix, stroke);
      continue;
    }
    if (type === 'SOLID' || type === '3DFACE') {
      const vertices = pointList(entity.points ?? entity.vertices);
      pushPath(geometry, vertices, true, matrix, stroke);
      continue;
    }
    if (type === 'SPLINE') {
      const points = pointList(entity.fitPoints).length >= 2
        ? pointList(entity.fitPoints)
        : pointList(entity.controlPoints);
      pushPath(geometry, points, entity.closed === true, matrix, stroke);
      if (points.length) geometry.unsupported.add('SPLINE approximation');
      continue;
    }
    if (type === 'TEXT' || type === 'MTEXT' || type === 'ATTDEF') {
      const text = cleanCadText(entity.text);
      const origin = point(entity.startPoint) ?? point(entity.position);
      if (!origin || !text) continue;
      const transformed = transformPoint(matrix, origin);
      const size = Math.max(1, finiteNumber(entity.textHeight, finiteNumber(entity.height, 2.5)));
      const scale = Math.max(
        Math.hypot(matrix[0], matrix[1]),
        Math.hypot(matrix[2], matrix[3]),
        0.1,
      );
      geometry.texts.push({
        point: transformed,
        text,
        height: size * scale,
        rotation: finiteNumber(entity.rotation, 0) - Math.atan2(matrix[1], matrix[0]) * 180 / Math.PI,
        color: stroke,
      });
      continue;
    }
    if (type === 'POINT') {
      const origin = point(entity.position);
      if (origin) {
        const size = 0.5;
        pushPath(geometry, [
          { x: origin.x - size, y: origin.y }, { x: origin.x + size, y: origin.y },
        ], false, matrix, stroke);
        pushPath(geometry, [
          { x: origin.x, y: origin.y - size }, { x: origin.x, y: origin.y + size },
        ], false, matrix, stroke);
      }
      continue;
    }
    geometry.unsupported.add(type);
  }
}

function boundsOf(geometry: Geometry) {
  const points = [
    ...geometry.paths.flatMap((path) => path.points),
    ...geometry.texts.map((text) => text.point),
  ];
  if (!points.length) return null;
  return {
    minX: Math.min(...points.map((item) => item.x)),
    minY: Math.min(...points.map((item) => item.y)),
    maxX: Math.max(...points.map((item) => item.x)),
    maxY: Math.max(...points.map((item) => item.y)),
  };
}

function svgPreview(geometry: Geometry): string | undefined {
  const bounds = boundsOf(geometry);
  if (!bounds) return undefined;
  const width = Math.max(bounds.maxX - bounds.minX, 1e-6);
  const height = Math.max(bounds.maxY - bounds.minY, 1e-6);
  const scale = Math.min((WIDTH - PADDING * 2) / width, (HEIGHT - PADDING * 2) / height);
  const x = (value: number) => PADDING + (value - bounds.minX) * scale + ((WIDTH - PADDING * 2) - width * scale) / 2;
  const y = (value: number) => HEIGHT - PADDING - (value - bounds.minY) * scale - ((HEIGHT - PADDING * 2) - height * scale) / 2;
  const safeText = (value: string) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
  const renderedPaths = geometry.paths.map((path) => {
    const commands = path.points.map((item, index) => `${index ? 'L' : 'M'}${x(item.x).toFixed(2)} ${y(item.y).toFixed(2)}`);
    if (path.closed) commands.push('Z');
    return `<path d="${commands.join(' ')}" fill="none" stroke="${path.color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  const renderedText = geometry.texts.map((text) => {
    const px = x(text.point.x);
    const py = y(text.point.y);
    const fontSize = Math.max(4, Math.min(20, text.height * scale));
    return `<text x="${px.toFixed(2)}" y="${py.toFixed(2)}" fill="${text.color}" font-family="Arial Narrow,sans-serif" font-size="${fontSize.toFixed(2)}" transform="rotate(${-text.rotation.toFixed(2)} ${px.toFixed(2)} ${py.toFixed(2)})">${safeText(text.text)}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img"><rect width="${WIDTH}" height="${HEIGHT}" fill="#0d1722"/>${renderedPaths}${renderedText}</svg>`;
}

function transformBlockBounds(
  bounds: NonNullable<ReturnType<typeof boundsOf>>,
  block: IBlock,
  insert: LooseEntity,
) {
  const insertion = point(insert.position) ?? { x: 0, y: 0 };
  const base = point(block.position) ?? { x: 0, y: 0 };
  const scaleX = finiteNumber(insert.xScale, 1);
  const scaleY = finiteNumber(insert.yScale, 1);
  const rotation = finiteNumber(insert.rotation, 0) * Math.PI / 180;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const corners = [
    { x: bounds.minX, y: bounds.minY }, { x: bounds.minX, y: bounds.maxY },
    { x: bounds.maxX, y: bounds.minY }, { x: bounds.maxX, y: bounds.maxY },
  ].map((corner) => {
    const localX = (corner.x - base.x) * scaleX;
    const localY = (corner.y - base.y) * scaleY;
    return {
      x: insertion.x + cos * localX - sin * localY,
      y: insertion.y + sin * localX + cos * localY,
    };
  });
  return {
    minX: Math.min(...corners.map((item) => item.x)),
    minY: Math.min(...corners.map((item) => item.y)),
    maxX: Math.max(...corners.map((item) => item.x)),
    maxY: Math.max(...corners.map((item) => item.y)),
  };
}

function textPosition(entity: LooseEntity): Point | null {
  return point(entity.startPoint) ?? point(entity.position);
}

function labelText(entity: LooseEntity): string {
  return cleanCadText(entity.text);
}

function matchingPlacementsForBlock(blockName: string, entities: IEntity[]): LooseEntity[] {
  return entities
    .map((raw) => raw as unknown as LooseEntity)
    .filter((entity) => entity.type?.toUpperCase() === 'INSERT' &&
      String(entity.name ?? '').toUpperCase() === blockName.toUpperCase());
}

function sourcePlacementContexts(placements: LooseEntity[]): CadBlockSourcePlacement[] {
  const contexts = new Map<string, CadBlockSourcePlacement>();
  for (const placement of placements) {
    const layer = String(placement.layer ?? '0').trim() || '0';
    const rawRotation = finiteNumber(placement.rotation, 0);
    const rotationDegrees = Math.round(((rawRotation % 360) + 360) % 360);
    const key = `${layer.toUpperCase()}|${rotationDegrees}`;
    const existing = contexts.get(key);
    if (existing) existing.count += 1;
    else contexts.set(key, { layer, rotationDegrees, count: 1 });
  }
  return [...contexts.values()].sort((a, b) =>
    a.layer.localeCompare(b.layer) || a.rotationDegrees - b.rotationDegrees,
  );
}

function nearbyLabels(
  blockName: string,
  block: IBlock,
  blockExtent: NonNullable<ReturnType<typeof boundsOf>>,
  entities: IEntity[],
): { labels: string[]; skippedContextOnly: boolean; ambiguous?: boolean } {
  const matchingPlacements = matchingPlacementsForBlock(blockName, entities);
  const placements = matchingPlacements.filter((entity) => !isContextOnlyLayer(entity.layer));
  const skippedContextOnly = matchingPlacements.length > 0 && placements.length === 0;
  if (isDirectionArrowBlockName(blockName)) {
    return { labels: [], skippedContextOnly };
  }
  const texts = entities
    .map((raw) => raw as unknown as LooseEntity)
    .filter((entity) => ['TEXT', 'MTEXT', 'ATTRIB'].includes(String(entity.type ?? '').toUpperCase()))
    .map((entity) => ({
      text: labelText(entity),
      point: textPosition(entity),
      height: Math.max(1, finiteNumber(entity.textHeight, finiteNumber(entity.height, 2.5))),
    }))
    .filter((item): item is { text: string; point: Point; height: number } =>
      Boolean(item.text && item.point) && !isDirectionArrowLabelText(item.text),
    );
  const choices: { text: string; score: number }[] = [];

  for (const placement of placements) {
    const bounds = transformBlockBounds(blockExtent, block, placement);
    const centerY = (bounds.minY + bounds.maxY) / 2;
    const blockWidth = Math.max(bounds.maxX - bounds.minX, 1);
    const blockHeight = Math.max(bounds.maxY - bounds.minY, 1);
    const candidates = texts
      .map((item) => {
        const dx = item.point.x - bounds.maxX;
        const dy = Math.abs(item.point.y - centerY);
        const maxGap = Math.max(blockWidth * 8, item.height * 40, 30);
        const maxVertical = Math.max(blockHeight * 1.1, item.height * 7);
        return { ...item, dx, dy, score: Math.max(0, dx) + dy * 1.75, maxGap, maxVertical };
      })
      .filter((item) => item.dx >= -item.height * 0.5 &&
        item.dx <= item.maxGap && item.dy <= item.maxVertical);
    const rightSide = candidates.filter((item) => item.dx >= 0).sort((a, b) => a.score - b.score);
    const pool = rightSide.length
      ? rightSide
      : texts.map((item) => ({
        ...item,
        dx: item.point.x - bounds.maxX,
        dy: Math.abs(item.point.y - centerY),
        score: Math.hypot(item.point.x - (bounds.minX + bounds.maxX) / 2, item.point.y - centerY),
        maxGap: Math.max(blockWidth * 10, item.height * 50, 40),
        maxVertical: Math.max(blockHeight * 2, item.height * 10),
      }))
        .filter((item) => item.score <= Math.max(blockWidth * 8, blockHeight * 10, item.height * 60))
        .sort((a, b) => a.score - b.score);
    const nearest = pool[0];
    if (!nearest) continue;
    const xTolerance = Math.max(nearest.height * 2, blockWidth * 0.04, 0.5);
    const lineTolerance = Math.max(nearest.height * 7, blockHeight * 0.8);
    const cluster = pool
      .filter((item) => Math.abs(item.point.x - nearest.point.x) <= xTolerance &&
        Math.abs(item.point.y - nearest.point.y) <= lineTolerance)
      .sort((a, b) => b.point.y - a.point.y)
      .slice(0, 8);
    const text = [...new Set(cluster.map((item) => item.text))].join(' · ');
    if (text) choices.push({ text, score: nearest.score });
  }

  const unique = new Map<string, { text: string; score: number }>();
  for (const choice of choices) {
    const normalized = choice.text.toLowerCase().replace(/\s+/g, ' ').trim();
    const prior = unique.get(normalized);
    if (prior === undefined || choice.score < prior.score) unique.set(normalized, choice);
  }
  const ambiguous = placements.length > 1 && unique.size > 1;
  return {
    labels: ambiguous
      ? []
      : [...unique.values()]
          .sort((a, b) => a.score - b.score)
          .slice(0, 4)
          .map((item) => item.text),
    skippedContextOnly,
    ...(ambiguous ? { ambiguous: true } : {}),
  };
}

export function buildCadBlockPreviews(
  dxfText: string,
  requestedBlockNames: string[],
): Map<string, CadBlockPreviewVisual> {
  let dxf: IDxf | null;
  try {
    dxf = new DxfParser().parseSync(dxfText);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown DXF parser error';
    throw new Error(`The overview DXF could not be read: ${message}`);
  }
  if (!dxf?.blocks || !Array.isArray(dxf.entities)) {
    throw new Error('The overview DXF does not contain readable block and model-space data.');
  }
  const layerColors = layerColorMap(dxf);
  const blockIndex = new Map(
    Object.entries(dxf.blocks).map(([name, block]) => [name.toUpperCase(), block]),
  );
  const previews = new Map<string, CadBlockPreviewVisual>();
  for (const requestedName of new Set(requestedBlockNames)) {
    const block = blockIndex.get(requestedName.toUpperCase());
    if (!block || requestedName.startsWith('*')) continue;
    const geometry: Geometry = {
      paths: [],
      texts: [],
      unsupported: new Set(),
      primitives: [],
      nestedInsertCount: 0,
    };
    collectGeometry(
      block.entities ?? [],
      dxf.blocks,
      layerColors,
      IDENTITY,
      DEFAULT_STROKE,
      geometry,
      new Set([block.name.toUpperCase()]),
    );
    const extent = boundsOf(geometry);
    const geometryPoints = geometry.paths.flatMap((path) => path.points);
    const geometryBounds = geometryPoints.length
      ? {
          minX: Math.min(...geometryPoints.map((item) => item.x)),
          minY: Math.min(...geometryPoints.map((item) => item.y)),
          maxX: Math.max(...geometryPoints.map((item) => item.x)),
          maxY: Math.max(...geometryPoints.map((item) => item.y)),
        }
      : null;
    const width = geometryBounds ? geometryBounds.maxX - geometryBounds.minX : null;
    const height = geometryBounds ? geometryBounds.maxY - geometryBounds.minY : null;
    const primitiveCounts = geometry.primitives.reduce<Record<string, number>>((counts, primitive) => {
      counts[primitive.type] = (counts[primitive.type] ?? 0) + 1;
      return counts;
    }, {});
    const rawUnits = (dxf.header as Record<string, unknown> | undefined)?.$INSUNITS;
    const geometryDescriptor: CadBlockGeometryDescriptor = {
      schemaVersion: 1,
      blockName: requestedName,
      unitsCode: typeof rawUnits === 'number' && Number.isInteger(rawUnits) ? rawUnits : null,
      basePoint: pointWithZ(block.position) ?? { x: 0, y: 0, z: 0 },
      bounds: geometryBounds,
      width,
      height,
      aspectRatio: width !== null && height !== null && height > 0 ? width / height : null,
      primitiveCounts,
      primitives: geometry.primitives,
      nestedInsertCount: geometry.nestedInsertCount,
      unsupportedEntities: [...geometry.unsupported].sort(),
      transformPolicy: {
        allowedRotationsDegrees: null,
        mirrorAllowed: null,
        uniformScalingAllowed: null,
        nonUniformScalingAllowed: null,
        status: 'UNSPECIFIED_REQUIRES_REVIEW',
      },
    };
    const previewSvg = svgPreview(geometry);
    const sourcePlacements = sourcePlacementContexts(
      matchingPlacementsForBlock(requestedName, dxf.entities),
    );
    const labelMatch = extent
      ? nearbyLabels(requestedName, block, extent, dxf.entities)
      : { labels: [], skippedContextOnly: false };
    previews.set(requestedName, {
      ...(previewSvg ? { previewSvg } : {}),
      geometryDescriptor,
      nearbyLabels: labelMatch.labels,
      ...(labelMatch.skippedContextOnly ? { labelMatchSkipped: true } : {}),
      ...(labelMatch.ambiguous ? { labelMatchAmbiguous: true } : {}),
      ...(sourcePlacements.length ? { sourcePlacements } : {}),
    });
  }
  return previews;
}
