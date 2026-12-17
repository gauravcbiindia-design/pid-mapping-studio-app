import { createStoredZip, createStoredZipInWorker, type ZipBuildProgress, type ZipFile } from './zip-binary.ts';
import { parseValveMaskBoundary, valveMaskPointsToLisp, type ValveMaskPoint } from './valve-mask.ts';
import {
  CAD_BATCH_RUNNER_BUILD_VERSION,
  createCadBatchController,
  type CadBatchSource,
  type CadPageScaleAssignment,
} from './cad-batch-controller.ts';
import { createCadPageExecution } from './cad-page-execution.ts';
import {
  approvedPdfLayerAliases,
  createCadPdfLayerNormalization,
  PRIMARY_PROCESS_PIPE_COLOR,
  PRIMARY_PROCESS_PIPE_LAYER,
} from './cad-pdf-layer-normalization.ts';
import {
  FIXED_SHEET_SIZE_MM,
  planPdfPageScale,
  verifyPdfPageScalePlan,
  type PdfPageSizePoints,
} from './pdf-page-calibration.ts';
import { CAD_ENTITY_MAPPING_STATUSES } from './cad-mapping-status.ts';
import { createCadAutoPlacementSignature, type CadAutoPlacementSignature } from './cad-geometry-match-review.ts';
import { createApprovedBlockReview } from './cad-approved-block-review.ts';
import { createCadTextReview } from './cad-text-review.ts';
import { createCadTextCore } from './cad-text-core.ts';
import { createCadTextSnapshot } from './cad-text-snapshot.ts';
import { createCadBlockAttributes } from './cad-block-attributes.ts';
import { EDE_ATTRIBUTE_FIELDS, validateAttributeRules, type CadAttributeRule, type EdeAttributeField } from './cad-attribute-policy.ts';
import type { CadBlockGeometryDescriptor } from './cad-block-preview.ts';
import { NativeDxfBlockSource } from './dxf-block-document';
import { repairDxfBytes } from './dxf-source-repair';
import { assertReviewedDrawingNumbers, planDrawingFilenames } from './pdf-drawing-filenames.ts';
import { createCadMappedAppearance } from './cad-mapped-appearance.ts';
import { DEFERRED_GLOBAL_TRACING_CODES, isDeferredGlobalStandard } from './cad-deferred-standards.ts';
import { createCadDimensionStandards, parseDimensionStyleDefinition } from './cad-dimension-standards.ts';
import type { PdfReviewTextSpan } from './local-pdf-store.ts';

export type PdfPageJob = {
  pageCount: number;
  pdfBytes: Uint8Array;
  pageSizesPoints?: PdfPageSizePoints[];
  reviewTextSpansByPage?: PdfReviewTextSpan[][];
  sourceHash?: string;
  sourceId?: string;
  sourceName?: string;
  originalName?: string;
  pageDrawingNames?: (string | null)[];
  drawingNumbersReviewed?: boolean;
  discipline: 'PFD' | 'P&ID';
  titleBlockGroupId?: string;
  projectId?: string;
  edeRecords?: RunnerEdeRecord[];
  attributeRules?: CadAttributeRule[];
  conflictingTags?: string[];
  /** Basic preserves PDF appearance and bypasses all Legends mapping/setup. */
  conversionMode?: 'basic' | 'mapped';
  /** Mapped UI enables this. Basic mode never substitutes compatibility defaults. */
  requireLegendsLibrary?: boolean;
};

export type RunnerEdeRecord = {
  stableId: string;
  itemTag: string;
  type: string;
  pageNumber: number;
  fields?: Partial<Record<EdeAttributeField, string>>;
};

export type ApprovedRunnerSymbol = {
  blockName: string;
  blockAssetId: string;
  requiredShapeFonts?: string[];
  fallbackCategory: string;
  targetLayer: string;
  discipline: 'PFD' | 'P&ID' | 'Shared';
  sourceId: string;
  projectId?: string;
  wipeoutBoundary?: ValveMaskPoint[];
  autoPlacementSignature?: CadAutoPlacementSignature | null;
};

export type RunnerTitleBlockAsset = {
  groupId: string;
  workspaceType: 'PFD' | 'P&ID';
  titleBlockId: string;
  titleBlockPath: 'PROJECT_TITLE_BLOCK.dwg';
  xrefName: 'P2DWG_PROJECT_TITLE_BLOCK';
  expectedSize: { widthMm: number; heightMm: number };
  version: number;
  content: Uint8Array;
};

function projectTitleBlockScopeText(titleBlock: RunnerTitleBlockAsset): string {
  return [
    'PROJECT_TITLE_BLOCK_SCOPE_V1',
    `workspaceType=${titleBlock.workspaceType}`,
    `projectId=${titleBlock.groupId}`,
    `titleBlockId=${titleBlock.titleBlockId}`,
    `titleBlockPath=${titleBlock.titleBlockPath}`,
    `xrefName=${titleBlock.xrefName}`,
    `expectedSizeMm=${FIXED_SHEET_SIZE_MM.width}x${FIXED_SHEET_SIZE_MM.height}`,
    `version=${titleBlock.version}`,
    '',
  ].join('\n');
}

function cadDetailValue(detail: string, key: string): string | null {
  return detail.match(new RegExp(`(?:^|;)${key}=([^;]*)`, 'i'))?.[1]?.trim() ?? null;
}

function resolveApprovedArialNarrowStyle(standards: ApprovedRunnerStandard[]): string | null {
  const candidates = standards.flatMap((standard) => {
    if (standard.category !== 'textStyle') return [];
    const font = cadDetailValue(standard.detail, 'font');
    const fontFile = font?.split(/[\\/]/).pop()?.replace(/\.(ttf|shx|otf)$/i, '') ?? '';
    const normalizedFont = fontFile.replace(/[\s_-]/g, '').toUpperCase();
    const heightValue = cadDetailValue(standard.detail, 'height');
    const widthValue = cadDetailValue(standard.detail, 'width');
    const obliqueValue = cadDetailValue(standard.detail, 'oblique');
    if (!['ARIALN', 'ARIALNARROW'].includes(normalizedFont) || heightValue === null ||
      widthValue === null || obliqueValue === null || Number(heightValue) !== 0) return [];
    const width = Number(widthValue);
    const oblique = Number(obliqueValue);
    if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(oblique)) return [];
    return [{
      name: standard.name.trim(),
      signature: `${normalizedFont}|${width}|${oblique}|${cadDetailValue(standard.detail, 'bigfont') ?? ''}`,
    }];
  });
  if (candidates.length === 0) return null;
  const signatures = new Set(candidates.map((candidate) => candidate.signature));
  if (signatures.size > 1) {
    throw new Error(
      'Legends Library has conflicting variable-height Arial Narrow text styles. Keep one approved general style or resolve the conflicting standards before downloading the runner.',
    );
  }
  return candidates.map((candidate) => candidate.name)
    .sort((left, right) => left.localeCompare(right))[0];
}

function requiredShapeTextStyles(standards: ApprovedRunnerStandard[]): ApprovedRunnerStandard[] {
  return standards.filter((standard) => {
    if (standard.category !== 'textStyle') return false;
    const font = cadDetailValue(standard.detail, 'font') ?? '';
    const bigFont = cadDetailValue(standard.detail, 'bigfont') ?? '';
    return /\.shx$/i.test(font) || /\.shx$/i.test(bigFont);
  });
}

function validateTextStyleStandards(standards: ApprovedRunnerStandard[]): void {
  for (const standard of standards) {
    if (standard.category !== 'textStyle') continue;
    if (!cadDetailValue(standard.detail, 'font')) {
      throw new Error(`Approved text style "${standard.name}" has no font.`);
    }
    for (const key of ['height', 'width', 'oblique'] as const) {
      const value = cadDetailValue(standard.detail, key);
      if (value === null) continue;
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue) ||
        (key === 'height' && numericValue < 0) ||
        (key === 'width' && numericValue <= 0)) {
        throw new Error(`Approved text style "${standard.name}" has an invalid ${key}.`);
      }
    }
  }
}

const GLOBAL_ARIAL_NARROW_STYLE: ApprovedRunnerStandard = {
  name: 'P2DWG_ARIAL_NARROW_GLOBAL',
  category: 'textStyle',
  detail: 'font=arialn.ttf;height=0;width=1;oblique=0;bigfont=',
  discipline: 'Shared',
};

function resolveRunnerTextStyle(standards: ApprovedRunnerStandard[], strict = false): {
  standards: ApprovedRunnerStandard[];
  styleName: string;
  source: 'LEGENDS_LIBRARY' | 'GLOBAL_USER_APPROVED_DEFAULT';
} {
  const legendsStyleName = resolveApprovedArialNarrowStyle(standards);
  const supportingShapeStyles = requiredShapeTextStyles(standards);
  const completeStandards = [...standards, ...supportingShapeStyles.filter((style) =>
    !standards.some((standard) => standard.category === 'textStyle' &&
      standard.name.toUpperCase() === style.name.toUpperCase()))];
  if (legendsStyleName) {
    return {
      standards: completeStandards,
      styleName: legendsStyleName,
      source: 'LEGENDS_LIBRARY',
    };
  }
  if (strict) {
    throw new Error('LEGENDS_LIBRARY_INCOMPLETE: the active Legends Library has no reviewed variable-height Arial Narrow style. The runner will not replace its text standards with a generic style.');
  }
  if (standards.some((standard) =>
    standard.category === 'textStyle' &&
    standard.name.trim().toUpperCase() === GLOBAL_ARIAL_NARROW_STYLE.name.toUpperCase())) {
    throw new Error(
      `Legends Library text style "${GLOBAL_ARIAL_NARROW_STYLE.name}" conflicts with the fixed Arial Narrow default.`,
    );
  }
  return {
    standards: [
      ...completeStandards,
      GLOBAL_ARIAL_NARROW_STYLE,
    ],
    styleName: GLOBAL_ARIAL_NARROW_STYLE.name,
    source: 'GLOBAL_USER_APPROVED_DEFAULT',
  };
}

function resolveApprovedGeneralTextLayer(standards: ApprovedRunnerStandard[]): string | null {
  const candidates = standards.flatMap((standard) => {
    if (standard.category !== 'layer') return [];
    const name = standard.name.trim();
    const upper = name.toUpperCase();
    if (!name || upper === '0' || /^(PDF|P2DWG)|TITLE|LOGO|BORDER|FRAME/.test(upper)) return [];
    const normalized = upper.replace(/[^A-Z0-9]/g, '');
    const priority = normalized === 'FGENTEXT'
      ? 100
      : normalized === 'GENTEXT'
        ? 90
        : /TEXT|ANNOT|NOTE/.test(upper)
          ? 50
          : 0;
    return priority ? [{ name, priority }] : [];
  });
  if (candidates.length === 0) return null;
  const highestPriority = Math.max(...candidates.map((candidate) => candidate.priority));
  const best = candidates.filter((candidate) => candidate.priority === highestPriority);
  if (best.length > 1) {
    throw new Error(
      `Legends Library has multiple equally suitable general text layers: ${best.map((item) => item.name).join(', ')}. Resolve the default text layer before downloading the runner.`,
    );
  }
  return best[0].name;
}

function pageRunner(
  documentNumber: number,
  pageCount: number,
  symbols: Array<ApprovedRunnerSymbol & { sourcePath: string }>,
  standards: ApprovedRunnerStandard[],
  edeRecords: RunnerEdeRecord[] = [],
  attributeRules: CadAttributeRule[] = [],
  conflictingTags: string[] = [],
  strictLegends = false,
  basic = false,
  basicValveMasks: Array<ApprovedRunnerSymbol & {
    sourcePath: string;
    normalizedMaskBoundary: ValveMaskPoint[];
  }> = [],
  reviewTextSpansByPage: PdfReviewTextSpan[][] = [],
): string {
  const token = String(documentNumber).padStart(2, '0');
  const commandName = `PDF2DWG${token}`;
  const helperPrefix = `p2dwg${token}`;
  const mappingStatusList = CAD_ENTITY_MAPPING_STATUSES.map(lispString).join(' ');
  const reviewTextPageList = reviewTextSpansByPage.map((spans, index) => {
    const entries = spans.map((span) =>
      `(${lispString(span.text
        .replace(/[\u0000-\u001f]+/g, ' ')
        .replaceAll('\\', '\\\\')
        .replaceAll('{', '\\{')
        .replaceAll('}', '\\}')
        .trim())} ${lispNumber(span.x)} ${lispNumber(span.y)} ${lispNumber(span.width)} ${lispNumber(span.height)} ${lispNumber(span.confidence)} ${lispString(span.source)})`,
    ).join(' ');
    return `(${index + 1} (${entries}))`;
  }).join('\n    ');
  validateTextStyleStandards(standards);
  const runnerTextStyle = basic
    ? resolveRunnerTextStyle([], false)
    : resolveRunnerTextStyle(standards, strictLegends);
  const textStyleStandards = runnerTextStyle.standards;
  const approvedGeneralTextLayer = resolveApprovedGeneralTextLayer(standards);
  const symbolList = symbols.map((symbol) =>
    `(${lispString(symbol.fallbackCategory.toLowerCase())} ${lispString(symbol.blockName)} ${lispString(symbol.sourcePath)} ${lispString(symbol.targetLayer)} ${symbol.wipeoutBoundary ? valveMaskPointsToLisp(symbol.wipeoutBoundary) : 'nil'} ${lispString(symbol.blockAssetId)} (${(symbol.requiredShapeFonts ?? []).map(lispString).join(' ')}) ${symbol.autoPlacementSignature ? `(${symbol.autoPlacementSignature.points.map((point) => `(${lispNumber(point[0])} ${lispNumber(point[1])})`).join(' ')})` : 'nil'} ${symbol.autoPlacementSignature ? `(("PATH" . ${symbol.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${symbol.autoPlacementSignature.primitiveClasses.CURVE}))` : 'nil'} ${symbol.autoPlacementSignature ? lispNumber(symbol.autoPlacementSignature.aspectRatio) : 'nil'})`,
  ).join('\n    ');
  const basicValveMaskList = basicValveMasks.map((symbol) =>
    `(${lispString(symbol.fallbackCategory.toLowerCase())} ${lispString(symbol.blockName)} ${lispString(symbol.sourcePath)} ${lispString(symbol.targetLayer)} ${valveMaskPointsToLisp(symbol.normalizedMaskBoundary)} ${lispString(symbol.blockAssetId)} () ${symbol.autoPlacementSignature ? `(${symbol.autoPlacementSignature.points.map((point) => `(${lispNumber(point[0])} ${lispNumber(point[1])})`).join(' ')})` : 'nil'} ${symbol.autoPlacementSignature ? `(("PATH" . ${symbol.autoPlacementSignature.primitiveClasses.PATH}) ("CURVE" . ${symbol.autoPlacementSignature.primitiveClasses.CURVE}))` : 'nil'} ${symbol.autoPlacementSignature ? lispNumber(symbol.autoPlacementSignature.aspectRatio) : 'nil'})`,
  ).join('\n    ');
  const layerList = standards
    .filter((standard) => standard.category === 'layer')
    .map((standard) => {
      const colorValue = standard.detail.match(/(?:^|;)color=(\d+)/i)?.[1];
      const lineweightValue = standard.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1];
      const linetype = standard.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();
      if (!colorValue || !lineweightValue || !linetype) {
        throw new Error(
          `Approved layer "${standard.name}" is missing its Legends color, lineweight, or linetype. Re-extract the layer instead of substituting defaults.`,
        );
      }
      const color = Number(colorValue);
      const lineweight = Number(lineweightValue);
      const validLineweight = [-3, -2, -1].includes(lineweight) ||
        (Number.isInteger(lineweight) && lineweight >= 0 && lineweight <= 211);
      if (!Number.isInteger(color) || color < 1 || color > 255 || !validLineweight) {
        throw new Error(`Approved layer "${standard.name}" has invalid color or lineweight values.`);
      }
      return `(${lispString(standard.name)} ${color} ${lineweight} ${lispString(linetype)})`;
    }).join('\n    ');
  const approvedLayerNames = standards
    .filter((standard) => standard.category === 'layer')
    .map((standard) => standard.name.trim())
    .filter(Boolean);
  const pdfLayerAliases = approvedPdfLayerAliases(approvedLayerNames);
  const textStyleList = textStyleStandards
    .filter((standard) => standard.category === 'textStyle')
    .map((standard) => {
      const rawProperty = (key: string, fallback: string) =>
        standard.detail.match(new RegExp(`(?:^|;)${key}=([^;]*)`, 'i'))?.[1] ?? fallback;
      const numericProperty = (key: string, fallback: number) => {
        const value = Number(rawProperty(key, String(fallback)));
        if (!Number.isFinite(value) || (key === 'height' && value < 0) || (key === 'width' && value <= 0)) {
          throw new Error(`Approved text style "${standard.name}" has an invalid ${key}. Re-review the supplied CAD text format.`);
        }
        return String(value);
      };
      const font = rawProperty('font', '').trim();
      if (!font) throw new Error(`Approved text style "${standard.name}" has no font. Re-review it instead of substituting a default font.`);
      return `(${lispString(standard.name)} ${numericProperty('height', 0)} ${numericProperty('width', 1)} ${numericProperty('oblique', 0)} ${lispString(font)} ${lispString(rawProperty('bigfont', ''))})`;
    }).join('\n    ');
  const linetypeList = standards
    .filter((standard) => standard.category === 'linetype')
    .filter((standard) => !['CONTINUOUS', 'BYLAYER', 'BYBLOCK'].includes(standard.name.trim().toUpperCase()))
    .flatMap((standard) => {
      const definition = parseLinetypeDefinition(standard.name, standard.detail);
      if (!definition) {
        throw new Error(
          `Approved linetype "${standard.name}" has an unsupported or incomplete definition. ` +
          'Re-extract it with the current extractor; the runner will not omit its marks or substitute Continuous.',
        );
      }
      const description = standard.detail.match(/(?:^|;)description=([^;]*)/i)?.[1]?.trim() || standard.name;
      const segments = definition.segments.map((segment) => {
        const values = [String(segment.length), String(segment.flags)];
        if (segment.kind === 'shape') {
          values.push(
            String(segment.shapeNumber),
            lispString(segment.styleName),
            lispString(segment.shapeFile),
            String(segment.scale),
            String(segment.rotation),
            String(segment.offsetX),
            String(segment.offsetY),
          );
        } else if (segment.kind === 'text') {
          values.push(
            lispString(segment.text),
            lispString(segment.styleName),
            lispString(segment.fontFile),
            String(segment.scale),
            String(segment.rotation),
            String(segment.offsetX),
            String(segment.offsetY),
          );
        }
        return `(${values.join(' ')})`;
      }).join(' ');
      return [
        `(${lispString(standard.name)} ${lispString(description)} ${String(definition.patternLength)} (${segments}))`,
      ];
    }).join('\n    ');
  const dimensionStyleList = standards
    .filter((standard) => standard.category === 'dimensionStyle')
    .map((standard) => {
      const definition = parseDimensionStyleDefinition(standard.name, standard.detail);
      const pairs = (values: readonly (readonly [number, number | string])[]) => values.map(([code, value]) =>
        `(${code} . ${typeof value === 'string' ? lispString(value) : lispNumber(value)})`).join(' ');
      // The user's permanent font rule overrides legacy DIMTXSTY references;
      // every other dimension property remains the exact extracted value.
      const resources = definition.resources.map(([code, value]) =>
        [code, code === 340 ? runnerTextStyle.styleName : value] as const);
      return `(${lispString(standard.name)} (${pairs(definition.properties)}) (${pairs(resources)}))`;
    }).join('\n    ');
  const edeRecordList = edeRecords
    .map((record) =>
      `(${lispString(record.stableId.toUpperCase())} ${lispString(record.itemTag.trim())} ${lispString(record.type)} ${record.pageNumber} (${EDE_ATTRIBUTE_FIELDS.map((field) =>
        `(${lispString(field.toUpperCase())} . ${lispString(field === 'itemTag' ? record.itemTag.trim() : record.fields?.[field] ?? '')})`,
      ).join(' ')}))`,
    )
    .join('\n    ');
  validateApprovedLayerLinetypes(standards);

  const generatedScript = `; Local AutoCAD runner. The matching source PDF is packaged separately.
; Copyright (c) 2026 gaurav.cbiindia.
; Run command ${commandName} in AutoCAD for Windows.
; Each imported entity is stamped with a generic source alias and source page.

(vl-load-com)
(setq *p2dwg-attribute-rules* '(${attributeRules.map((rule) =>
    `(${lispString(rule.attributeTag)} ${lispString(rule.edeField.toUpperCase())} ${lispString(rule.valueType)} ${lispString(rule.textZone)})`,
  ).join(' ')}))
(setq *p2dwg-conflicting-tags* '(${conflictingTags.map((tag) => lispString(tag.toUpperCase())).join(' ')}))
(if (not (boundp '*p2dwg-batch-mode*)) (setq *p2dwg-batch-mode* nil))
(setq *p2dwg-approved-symbols* '(
    ${symbolList}
))
(setq *p2dwg-basic-valve-masks* '(
    ${basicValveMaskList}
))
(setq *p2dwg-approved-layers* '(
    ${layerList}
))
(setq *p2dwg-approved-text-styles* '(
    ${textStyleList}
))
(setq *p2dwg-approved-text-style-name* ${lispString(runnerTextStyle.styleName)})
(setq *p2dwg-approved-text-style-source* ${lispString(runnerTextStyle.source)})
(setq *p2dwg-approved-text-layer-name* ${approvedGeneralTextLayer ? lispString(approvedGeneralTextLayer) : 'nil'})
(setq *p2dwg-review-text-pages* '(
    ${reviewTextPageList}
))
(setq *p2dwg-approved-linetypes* '(
    ${linetypeList}
))
(setq *p2dwg-approved-dimension-styles* '(
    ${dimensionStyleList}
))
(setq *p2dwg-ede-records* '(
    ${edeRecordList}
))

(defun ${helperPrefix}-pad-page (value / text)
  (setq text (itoa value))
  (while (< (strlen text) 3)
    (setq text (strcat "0" text))
  )
  text
)

(defun ${helperPrefix}-find-text-font (fontFile / resolved windowsDir localFonts fontDirs directory candidate)
  (setq resolved (findfile fontFile))
  (if (and (null resolved)
           (wcmatch (strcase fontFile) "*.TTF,*.TTC,*.OTF"))
    (progn
      (setq windowsDir (getenv "WINDIR"))
      (setq localFonts (getenv "LOCALAPPDATA"))
      (setq fontDirs nil)
      (if windowsDir
        (setq fontDirs (append fontDirs (list (strcat windowsDir "\\\\Fonts\\\\"))))
      )
      (if localFonts
        (setq fontDirs
          (append fontDirs
            (list (strcat localFonts "\\\\Microsoft\\\\Windows\\\\Fonts\\\\")))
        )
      )
      (foreach directory fontDirs
        (if (null resolved)
          (progn
            (setq candidate (findfile (strcat directory fontFile)))
            (if candidate (setq resolved candidate))
          )
        )
      )
    )
  )
  resolved
)

(defun ${helperPrefix}-find-linetype-font (fontFile textBased / resolved)
  (setq resolved (${helperPrefix}-find-text-font fontFile))
  ; Some standard AutoCAD SHX styles store only "txt"; try the conventional
  ; extension for text segments without changing the approved font name.
  (if (and textBased
           (null resolved)
           (null (vl-string-search "." fontFile)))
    (setq resolved (findfile (strcat fontFile ".shx")))
  )
  resolved
)

(defun ${helperPrefix}-ensure-complex-style (styleName fontFile textBased / resolvedFont data updated styleEntity)
  (setq resolvedFont (${helperPrefix}-find-linetype-font fontFile textBased))
  (if (not resolvedFont)
    (p2dwg-raise (strcat "Required complex linetype font " fontFile " was not found in AutoCAD's support paths. Install it, then rerun; its marks will not be omitted."))
  )
  (setq data (tblsearch "STYLE" styleName))
  (if data
    (progn
      (setq updated (${helperPrefix}-put-group 3 resolvedFont data))
      (setq updated (${helperPrefix}-put-group 4 "" updated))
      (setq updated (${helperPrefix}-put-group 40 0.0 updated))
      (setq updated (${helperPrefix}-put-group 41 1.0 updated))
      (setq updated (${helperPrefix}-put-group 50 0.0 updated))
      (setq updated (${helperPrefix}-put-group 71 0 updated))
      (entmod updated)
    )
    (entmake
      (list
        '(0 . "STYLE")
        '(100 . "AcDbSymbolTableRecord")
        '(100 . "AcDbTextStyleTableRecord")
        (cons 2 styleName)
        '(70 . 0)
        '(40 . 0.0)
        '(41 . 1.0)
        '(50 . 0.0)
        '(71 . 0)
        '(42 . 2.5)
        (cons 3 resolvedFont)
        '(4 . "")
      )
    )
  )
  (setq styleEntity (tblobjname "STYLE" styleName))
  (if (not styleEntity)
    (p2dwg-raise (strcat "Could not create the complex linetype style " styleName "."))
  )
  styleEntity
)

(defun ${helperPrefix}-ensure-layer (name color weight linetype)
  (if (or (= (strcase linetype) "BYLAYER") (= (strcase linetype) "BYBLOCK"))
    (setq linetype "CONTINUOUS")
  )
  (if (not (${helperPrefix}-ensure-linetype linetype))
    (p2dwg-raise (strcat "Approved linetype " linetype " could not be loaded. Page canceled; no Continuous fallback was applied."))
  )
  (if (not (${helperPrefix}-set-layer-standard name color weight linetype))
    (p2dwg-raise (strcat "Approved layer " name " could not be created or updated. Page canceled."))
  )
)

(defun ${helperPrefix}-ensure-linetype (name / definition description segments total record
                                        existing updated result segment dash flags styleEntity)
  (if (member (strcase name) '("CONTINUOUS" "BYLAYER" "BYBLOCK"))
    T
    (progn
      (setq definition
        (car
          (vl-remove-if-not
            '(lambda (entry) (= (strcase (car entry)) (strcase name)))
            *p2dwg-approved-linetypes*
          )
        )
      )
      (if (not definition)
        nil
        (progn
          (setq description (cadr definition))
            (setq total (caddr definition))
            (setq segments (cadddr definition))
          ; tblsearch returns a symbol-table lookup record, not the full
          ; entity data entmod needs on drawings whose template already has
          ; standard linetypes loaded.
          (setq existing (tblobjname "LTYPE" name))
          (if existing
            (progn
              (setq updated (entget existing))
              (setq updated
                (vl-remove-if
                    '(lambda (entry) (member (car entry) '(3 9 40 44 45 46 49 50 72 73 74 75 340)))
                  updated
                )
              )
            )
            (setq updated
              (list
                '(0 . "LTYPE")
                '(100 . "AcDbSymbolTableRecord")
                '(100 . "AcDbLinetypeTableRecord")
                (cons 2 name)
                '(70 . 0)
              )
            )
          )
          (setq record
            (append updated
              (list
                (cons 3 description)
                '(72 . 65)
                (cons 73 (length segments))
                (cons 40 total)
              )
            )
          )
            (foreach segment segments
              (setq dash (car segment))
              (setq flags (cadr segment))
              (setq record (append record (list (cons 49 dash) (cons 74 flags))))
            (if (or (= (logand flags 2) 2) (= (logand flags 4) 4))
                (progn
                  (setq styleEntity
                    (${helperPrefix}-ensure-complex-style
                      (nth 3 segment)
                      (nth 4 segment)
                      (= (logand flags 2) 2)
                    )
                  )
                  ; entmake/entmod require an ENAME for hard-pointer groups.
                  ; A hexadecimal handle string is valid in a DXF file only.
                  (if (not (and (= (type styleEntity) 'ENAME) (entget styleEntity)))
                    (p2dwg-raise (strcat "Could not resolve the shape style entity for linetype " name "."))
                  )
                  (setq record
                    (append record
                      (list
                         (cons 75 (if (= (logand flags 2) 2) 0 (nth 2 segment)))
                        (cons 340 styleEntity)
                        (cons 46 (nth 5 segment))
                        (cons 50 (nth 6 segment))
                        (cons 44 (nth 7 segment))
                        (cons 45 (nth 8 segment))
                      )
                    )
                  )
                   (if (= (logand flags 2) 2)
                    (setq record (append record (list (cons 9 (nth 2 segment)))))
                  )
                )
              )
            )
            (setq result
              (if existing
                (entmod record)
                (entmake record)
              )
            )
            (and result (tblsearch "LTYPE" name))
        )
      )
    )
  )
)

(defun ${helperPrefix}-put-group (code value data / prior)
  (setq prior (assoc code data))
  (if prior (subst (cons code value) prior data) (append data (list (cons code value))))
)

(defun ${helperPrefix}-set-layer-standard (name color weight linetype / layer-entity data updated verified)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      ; entmod needs the actual table-record entity data, not tblsearch's
      ; lookup result. The first page creates these layers; later pages update them.
      (setq data (entget layer-entity))
      (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${helperPrefix}-put-group 62 color updated))
      (setq updated (${helperPrefix}-put-group 6 linetype updated))
      (setq updated (${helperPrefix}-put-group 370 weight updated))
      (if (entmod updated)
        (progn
          (setq verified (entget layer-entity))
          (and verified
            (assoc 62 verified)
            (assoc 6 verified)
            (assoc 370 verified)
            (not (assoc 420 verified))
            (= (abs (cdr (assoc 62 verified))) color)
            (= (strcase (cdr (assoc 6 verified))) (strcase linetype))
            (= (cdr (assoc 370 verified)) weight))
        )
        nil
      )
    )
    (entmake
      (list
        '(0 . "LAYER")
        '(100 . "AcDbSymbolTableRecord")
        '(100 . "AcDbLayerTableRecord")
        (cons 2 name)
        '(70 . 0)
        (cons 62 color)
        (cons 6 linetype)
        (cons 370 weight)
      )
    )
  )
)

(defun ${helperPrefix}-set-insert-layer (entity layer-name / data entity-type updated verified)
  (if (and entity (tblsearch "LAYER" layer-name))
    (progn
      (setq data (entget entity))
      (setq entity-type (cdr (assoc 0 data)))
      (if (equal (strcase entity-type) "INSERT")
        (progn
          (setq updated
            (vl-remove-if
              '(lambda (pair) (member (car pair) '(420 430)))
              data))
          (setq updated (${helperPrefix}-put-group 8 layer-name updated))
          (setq updated (${helperPrefix}-put-group 62 256 updated))
          (setq updated (${helperPrefix}-put-group 6 "BYLAYER" updated))
          (setq updated (${helperPrefix}-put-group 370 -1 updated))
          (if (entmod updated)
            (progn
              (entupd entity)
              (setq verified (entget entity))
              (and
                (= (strcase (cdr (assoc 8 verified))) (strcase layer-name))
                (= (if (assoc 62 verified) (cdr (assoc 62 verified)) 256) 256)
                (= (strcase (if (assoc 6 verified) (cdr (assoc 6 verified)) "BYLAYER")) "BYLAYER")
                (= (if (assoc 370 verified) (cdr (assoc 370 verified)) -1) -1)
                (not (assoc 420 verified))
                (not (assoc 430 verified)))
            )
            nil
          )
        )
        nil
      )
    )
    nil
  )
)

(defun ${helperPrefix}-set-layer-state (name visible locked / layer-entity data color flags updated)
  (setq layer-entity (tblobjname "LAYER" name))
  (if layer-entity
    (progn
      (setq data (entget layer-entity))
      (setq color (if (assoc 62 data) (abs (cdr (assoc 62 data))) 7))
      (if (= color 0) (setq color 7))
      (setq updated (${helperPrefix}-put-group 62 (if visible color (- color)) data))
      (setq flags (if (assoc 70 data) (cdr (assoc 70 data)) 0))
      ; A source layer is never frozen by this workflow; it is only locked.
      (if (= 1 (logand flags 1)) (setq flags (1- flags)))
      (if locked
        (if (= 0 (logand flags 4)) (setq flags (+ flags 4)))
        (if (/= 0 (logand flags 4)) (setq flags (- flags 4)))
      )
      (setq updated (${helperPrefix}-put-group 70 flags updated))
      (and (entmod updated) (tblsearch "LAYER" name))
    )
    nil
  )
)

(defun ${helperPrefix}-source-layer-suffix (name)
  (cond
    ((= (strcase name) "PDF_EQUIP") "EQUIP")
    ((= (strcase name) "PDF_INST") "INST")
    ((= (strcase name) "PDF_PIPE_INLINE") "PIPE_INLINE")
    ((= (strcase name) "PDF_TEXT") "TEXT")
    (T nil)
  )
)

(defun ${helperPrefix}-pdf-source-layer-p (name / normalized character index)
  (setq normalized (if name (strcase name) ""))
  (and
    (>= (strlen normalized) 4)
    (= (substr normalized 1 3) "PDF")
    (or
      (= (substr normalized 4 1) "_")
      (and
        (wcmatch (substr normalized 4 1) "#")
        (progn
          (setq index 4)
          (while (and (<= index (strlen normalized)) (wcmatch (substr normalized index 1) "#"))
            (setq index (1+ index)))
          (<= index (strlen normalized))
        )
      )
    )
    (/= (substr normalized 1 9) "PDF_DONE_")
  )
)

(defun ${helperPrefix}-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq name (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or
              (not (${helperPrefix}-pdf-source-layer-p name))
              (null (tblsearch "LAYER" name)))
          (setq valid nil)
          (if (not (member name layers))
            (setq layers (append layers (list name)))
          )
        )
        (setq index (1+ index))
      )
      (if valid layers nil)
    )
    nil
  )
)

(defun ${helperPrefix}-auto-selection-source-layers (selection / index entity data name layers valid)
  (if selection
    (progn
      (setq index 0 layers nil valid T)
      (while (and valid (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity)
              name (if (assoc 8 data) (strcase (cdr (assoc 8 data))) nil))
        (if (or (null name)
                (and (/= name "0") (not (${helperPrefix}-pdf-source-layer-p name)))
                (null (tblsearch "LAYER" name)))
          (setq valid nil)
          (if (not (member name layers))
            (setq layers (append layers (list name))))
        )
        (setq index (1+ index))
      )
      (if valid layers nil))
    nil)
)

(defun ${helperPrefix}-category-for-source-layers (source-layers / category current suffix valid source-layer)
  (setq category nil valid T)
  (foreach source-layer source-layers
    (setq suffix (${helperPrefix}-source-layer-suffix source-layer))
    (setq current
      (cond
        ((equal suffix "EQUIP") "equipment")
        ((equal suffix "INST") "instrument")
        ((equal suffix "PIPE_INLINE") "inline component")
        (T nil)
      )
    )
    (if (null current)
      (setq valid nil)
      (if category
        (if (not (equal category current)) (setq valid nil))
        (setq category current)
      )
    )
  )
  (if valid category nil)
)

(defun ${helperPrefix}-source-layer-for-category (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "PDF_EQUIP")
    ((= (strcase category) "INSTRUMENT") "PDF_INST")
    ((= (strcase category) "INLINE COMPONENT") "PDF_PIPE_INLINE")
    (T nil)
  )
)

(defun ${helperPrefix}-choose-source-category (/ answer)
  (initget "Equipment Instrument Inline")
  (setq answer
    (getkword
      "\\nThese PDF layers do not identify a symbol category. Choose by the visible item, not the layer name [Equipment/Instrument/Inline] <Cancel>: "
    )
  )
  (cond
    ((equal answer "Equipment") "equipment")
    ((equal answer "Instrument") "instrument")
    ((equal answer "Inline") "inline component")
    (T nil)
  )
)

(defun ${helperPrefix}-snapshot-source-layer (entity snapshots / entry source-layer)
  (setq source-layer nil)
  (foreach entry snapshots
    (if (equal entity (car entry))
      (setq source-layer (nth 2 entry))
    )
  )
  source-layer
)

(defun ${helperPrefix}-source-target-layer-compatible-p (source-layer target-layer / suffix accepted)
  (setq suffix (${helperPrefix}-source-layer-suffix source-layer))
  (if suffix
    (progn
      (setq accepted
        (cond
          ((= suffix "EQUIP") '("EQUIP" "F_EQUIP"))
          ((= suffix "INST") '("INST" "F_INST"))
          ((= suffix "PIPE_INLINE") '("PIPE_INLINE" "F_PIPE_INLINE"))
          ((= suffix "TEXT") '("TEXT" "F_GEN_TEXT"))
          (T nil)
        )
      )
      (and accepted (member (strcase target-layer) accepted))
    )
    nil
  )
)

(defun ${helperPrefix}-auto-source-target-layer-compatible-p
       (source-layers target-layer / category suffix accepted valid source-layer)
  (setq category (${helperPrefix}-category-for-source-layers source-layers))
  (if category
    (progn
      (setq accepted
        (cond
          ((equal category "equipment") '("EQUIP" "F_EQUIP"))
          ((equal category "instrument") '("INST" "F_INST"))
          ((equal category "inline component") '("PIPE_INLINE" "F_PIPE_INLINE"))
          (T nil)))
      (and accepted (member (strcase target-layer) accepted)))
    (progn
      ; Generic PDFIMPORT layer names may not encode the symbol discipline.
      ; The caller compares only approved blocks and still requires a unique,
      ; high-confidence geometric match. Exclude known non-placement layers.
      (setq valid (and source-layers T))
      (foreach source-layer source-layers
        (setq suffix
          (if (= source-layer "0")
            "0"
            (if (>= (strlen source-layer) 5)
            (substr (strcase source-layer) 5)
            "")))
        (if (or
              (and (/= source-layer "0")
                   (not (${helperPrefix}-pdf-source-layer-p source-layer)))
              (wcmatch (if suffix suffix "") "TEXT,BORDER*,ELEC,MISC,VENDOR,PIPE*,TITLE*,DEFPOINTS"))
          (setq valid nil)))
      valid))
)

(defun ${helperPrefix}-ensure-archive-layer (source-layer archive-layer / source-record
                                               source-data color linetype weight made)
  (setq source-record (tblsearch "LAYER" source-layer))
  (if (not source-record)
    nil
    (if (tblsearch "LAYER" archive-layer)
      (${helperPrefix}-set-layer-state archive-layer T nil)
      (progn
        (setq source-data source-record)
        (setq color (if (assoc 62 source-data) (abs (cdr (assoc 62 source-data))) 7))
        (if (= color 0) (setq color 7))
        (setq linetype (if (assoc 6 source-data) (cdr (assoc 6 source-data)) "CONTINUOUS"))
        (setq weight (if (assoc 370 source-data) (cdr (assoc 370 source-data)) 25))
        (setq made
          (entmake
            (list
              '(0 . "LAYER")
              '(100 . "AcDbSymbolTableRecord")
              '(100 . "AcDbLayerTableRecord")
              (cons 2 archive-layer)
              '(70 . 0)
              (cons 62 color)
              (cons 6 linetype)
              (cons 370 weight)
            )
          )
        )
        (and made (tblsearch "LAYER" archive-layer))
      )
    )
  )
)

(defun ${helperPrefix}-bounds-center (bounds)
  (list
    (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
    (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
    0.0
  )
)

(defun ${helperPrefix}-fit-block-to-source (block-reference source-bounds / object block-bounds
                                           source-width source-height block-width block-height
                                           scale-x scale-y scale-factor aspect-error position-error
                                           tolerance source-center block-center insertion-point new-point
                                           result final-bounds final-width final-height width-error
                                           height-error coverage-x coverage-y coverage)
  (setq *p2dwg-replacement-validation* nil)
  (setq object (vlax-ename->vla-object block-reference))
  (setq block-bounds (${helperPrefix}-selection-bounds (ssadd block-reference)))
  (if (not block-bounds)
    nil
    (progn
      (setq source-width (- (nth 2 source-bounds) (nth 0 source-bounds)))
      (setq source-height (- (nth 3 source-bounds) (nth 1 source-bounds)))
      (setq block-width (- (nth 2 block-bounds) (nth 0 block-bounds)))
      (setq block-height (- (nth 3 block-bounds) (nth 1 block-bounds)))
      (if (or (<= source-width 0.0001) (<= source-height 0.0001)
              (<= block-width 0.0001) (<= block-height 0.0001))
        nil
        (progn
          (setq scale-x (/ source-width block-width))
          (setq scale-y (/ source-height block-height))
          (setq aspect-error (/ (abs (- scale-x scale-y)) (max scale-x scale-y)))
          (if (or (> aspect-error 0.05) (< (min scale-x scale-y) 0.01)
                  (> (max scale-x scale-y) 1000.0))
            nil
            (progn
              (setq scale-factor (/ (+ scale-x scale-y) 2.0))
              (setq result
                (vl-catch-all-apply 'vla-put-XScaleFactor (list object scale-factor)))
              (if (vl-catch-all-error-p result)
                nil
                (progn
                  (setq result
                    (vl-catch-all-apply 'vla-put-YScaleFactor (list object scale-factor)))
                  (if (vl-catch-all-error-p result)
                    nil
                    (progn
                      (setq final-bounds (${helperPrefix}-selection-bounds (ssadd block-reference)))
                      (setq source-center (${helperPrefix}-bounds-center source-bounds))
                      (setq block-center (${helperPrefix}-bounds-center final-bounds))
                      (setq insertion-point (vla-get-InsertionPoint object))
                      (if (= (type insertion-point) 'VARIANT)
                        (setq insertion-point (vlax-variant-value insertion-point)))
                      (if (= (type insertion-point) 'SAFEARRAY)
                        (setq insertion-point (vlax-safearray->list insertion-point)))
                      (if (not (and (listp insertion-point) (>= (length insertion-point) 2)))
                        nil
                        (progn
                          (setq new-point
                            (list
                              (+ (car insertion-point) (- (car source-center) (car block-center)))
                              (+ (cadr insertion-point) (- (cadr source-center) (cadr block-center)))
                              (if (caddr insertion-point) (caddr insertion-point) 0.0)
                            )
                          )
                          (setq result
                            (vl-catch-all-apply
                              'vla-put-InsertionPoint
                              (list object (vlax-3d-point new-point))))
                          (if (vl-catch-all-error-p result)
                            nil
                            (progn
                              (setq final-bounds (${helperPrefix}-selection-bounds (ssadd block-reference)))
                              (setq final-width (- (nth 2 final-bounds) (nth 0 final-bounds)))
                              (setq final-height (- (nth 3 final-bounds) (nth 1 final-bounds)))
                              (setq source-center (${helperPrefix}-bounds-center source-bounds))
                              (setq block-center (${helperPrefix}-bounds-center final-bounds))
                              (setq position-error
                                (distance source-center block-center))
                              (setq tolerance
                                (max 0.5 (* 0.01 (max source-width source-height))))
                              (setq width-error (/ (abs (- final-width source-width)) source-width))
                              (setq height-error (/ (abs (- final-height source-height)) source-height))
                              (setq coverage-x (/ (min source-width final-width) (max source-width final-width)))
                              (setq coverage-y (/ (min source-height final-height) (max source-height final-height)))
                              (setq coverage (* coverage-x coverage-y))
                              (setq *p2dwg-replacement-validation*
                                (list
                                  (<= position-error tolerance)
                                  scale-factor
                                  position-error
                                  width-error
                                  height-error
                                  coverage
                                  tolerance
                                )
                              )
                              (and
                                (<= position-error tolerance)
                                (<= width-error 0.05)
                                (<= height-error 0.05)
                                (>= coverage 0.90)
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  )
)

${createCadMappedAppearance(helperPrefix)}

(defun ${helperPrefix}-insert-approved-block (document source-path insertion-point source-bounds rotation layer-name block-name block-asset-id required-fonts / model-space block-reference entity result error-message missing-font font)
  (${helperPrefix}-batch-log
    (strcat "DIRECT_IMPORT_REQUEST|" block-asset-id "|" block-name "|" source-path))
  (setq missing-font nil)
  (foreach font required-fonts
    (if (and (null missing-font) (not (findfile font)))
      (setq missing-font font))
  )
  (if missing-font
    (progn
      (${helperPrefix}-batch-log
        (strcat "FAILED: required SHX font missing|" missing-font "|" block-asset-id "|" block-name))
      nil
    )
    (progn
      (setq result
        (vl-catch-all-apply
          '(lambda ()
            (setq model-space (vla-get-ModelSpace document))
            (setq block-reference
              (vla-InsertBlock
                model-space
                (vlax-3d-point insertion-point)
                source-path
                1.0
                1.0
                1.0
                rotation
              )
            )
            (setq entity (vlax-vla-object->ename block-reference))
            (if (and
                  (equal (strcase (vla-get-ObjectName block-reference)) "ACDBBLOCKREFERENCE")
                  entity
                  (${helperPrefix}-set-insert-layer entity layer-name)
                  (${helperPrefix}-style-approved-block-definition (cdr (assoc 2 (entget entity))) nil)
                  (${helperPrefix}-fit-block-to-source entity source-bounds)
                )
              entity
              (progn
                (vl-catch-all-apply 'vla-Delete (list block-reference))
                nil
              )
            )
          )
          '()
        )
      )
      (if (vl-catch-all-error-p result)
        (progn
          (setq error-message (vl-catch-all-error-message result))
          (if block-reference
            (vl-catch-all-apply 'vla-Delete (list block-reference))
          )
          (${helperPrefix}-batch-log
            (strcat "FAILED: direct block import|" block-asset-id "|" block-name "|" error-message))
          nil
        )
        (if result
          (progn
            (${helperPrefix}-batch-log
              (strcat "DIRECT_IMPORT_CONFIRMED|" block-asset-id "|" block-name "|" layer-name
                "|SCALE=" (rtos (nth 1 *p2dwg-replacement-validation*) 2 6)
                "|ROTATION=" (rtos rotation 2 6)
                "|POSITION_ERROR=" (rtos (nth 2 *p2dwg-replacement-validation*) 2 6)
                "|COVERAGE=" (rtos (nth 5 *p2dwg-replacement-validation*) 2 6)))
            result
          )
          (progn
            (${helperPrefix}-batch-log
              (strcat "FAILED: AutoCAD did not create a verified Block Reference on layer "
                layer-name "|" block-asset-id "|" block-name))
            nil
          )
        )
      )
    )
  )
)

(defun ${helperPrefix}-write-replacement-xdata (entity stable-id role source-layer archive-layer block-handle block-asset-id mapping-rule status / data updated block-data)
  (if (and entity (or (tblsearch "APPID" "PIDMAPLINK") (regapp "PIDMAPLINK")))
    (progn
      ; Supplying one app replaces that app's XData; omitted apps are preserved.
      (setq data (entget entity))
      (setq block-data
        (if (handent block-handle) (entget (handent block-handle)) nil))
      (setq updated
        (append data
          (list
            (list -3
              (list
                "PIDMAPLINK"
                (cons 1000 stable-id)
                (cons 1000 role)
                (cons 1000 source-layer)
                (cons 1000 archive-layer)
                (cons 1000 block-handle)
                (cons 1000 block-asset-id)
                (cons 1000 mapping-rule)
                (cons 1000 status)
                (cons 1040 (if (assoc 41 block-data) (cdr (assoc 41 block-data)) 1.0))
                (cons 1040 (if (assoc 42 block-data) (cdr (assoc 42 block-data)) 1.0))
                (cons 1040 (if (assoc 50 block-data) (cdr (assoc 50 block-data)) 0.0))
                (cons 1010 (if (assoc 10 block-data) (cdr (assoc 10 block-data)) '(0.0 0.0 0.0)))
                (cons 1000 (if (assoc 2 block-data) (cdr (assoc 2 block-data)) ""))
                (cons 1000 (if (assoc 8 block-data) (cdr (assoc 8 block-data)) ""))
                (cons 1000 "PENDING_REOPEN")
              )
            )
          )
        )
      )
      (and (entmod updated) (entupd entity))
    )
    nil
  )
)

(defun ${helperPrefix}-write-source-handle-links (block-reference handles / data payload updated)
  (setq data (entget block-reference))
  (setq payload (${helperPrefix}-link-payload block-reference))
  (if payload
    (progn
      (setq payload
        (append
          (vl-remove-if '(lambda (pair) (and (listp pair) (= (car pair) 1005))) payload)
          (mapcar '(lambda (handle) (cons 1005 handle)) handles)))
      (and (entmod (append data (list (list -3 payload)))) T))
    nil)
)

(defun ${helperPrefix}-current-overlay-valid-p (selection block-reference target-layer rotation validation / source-bounds block-bounds data sw sh bw bh tolerance center-error coverage)
  (setq source-bounds (${helperPrefix}-selection-bounds selection))
  (setq block-bounds (${helperPrefix}-selection-bounds (ssadd block-reference)))
  (setq data (entget block-reference))
  (if (and source-bounds block-bounds data validation)
    (progn
      (setq sw (- (nth 2 source-bounds) (nth 0 source-bounds)))
      (setq sh (- (nth 3 source-bounds) (nth 1 source-bounds)))
      (setq bw (- (nth 2 block-bounds) (nth 0 block-bounds)))
      (setq bh (- (nth 3 block-bounds) (nth 1 block-bounds)))
      (if (and (> sw 0.0001) (> sh 0.0001) (> bw 0.0001) (> bh 0.0001))
        (progn
          (setq tolerance (max 0.5 (* 0.01 (max sw sh))))
          (setq center-error
            (distance (${helperPrefix}-bounds-center source-bounds)
              (${helperPrefix}-bounds-center block-bounds)))
          (setq coverage (* (/ (min sw bw) (max sw bw)) (/ (min sh bh) (max sh bh))))
          (and
            (= (strcase (cdr (assoc 0 data))) "INSERT")
            (= (strcase (cdr (assoc 8 data))) (strcase target-layer))
            (equal (if (assoc 41 data) (cdr (assoc 41 data)) 1.0) (nth 1 validation) 0.000001)
            (equal (if (assoc 42 data) (cdr (assoc 42 data)) 1.0) (nth 1 validation) 0.000001)
            (equal (if (assoc 43 data) (cdr (assoc 43 data)) 1.0) 1.0 0.000001)
            (equal (if (assoc 50 data) (cdr (assoc 50 data)) 0.0) rotation 0.000001)
            (<= center-error tolerance)
            (<= (/ (abs (- bw sw)) sw) 0.05)
            (<= (/ (abs (- bh sh)) sh) 0.05)
            (>= coverage 0.90)))
        nil))
    nil)
)

(defun ${helperPrefix}-auto-match-archive-suffix (category)
  (cond
    ((= (strcase category) "EQUIPMENT") "EQUIP")
    ((= (strcase category) "INSTRUMENT") "INST")
    ((= (strcase category) "INLINE COMPONENT") "PIPE_INLINE")
    (T nil)
  )
)

(defun ${helperPrefix}-auto-xdata-group-p (pair)
  (and
    (= (car pair) -3)
    (vl-some
      '(lambda (entry)
         (and (listp entry)
              (= (type (car entry)) 'STR)
              (= (strcase (car entry)) "P2DWGAUTO")))
      (cdr pair)))
)

(defun ${helperPrefix}-write-auto-match-xdata
       (entity candidate-id source-layer archive-layer block-handle block-asset-id target-layer / data updated)
  (if (and entity
           (entget entity)
           (or (tblsearch "APPID" "P2DWGAUTO") (regapp "P2DWGAUTO")))
    (progn
      (setq data (entget entity '("*")))
      (setq updated (vl-remove-if '${helperPrefix}-auto-xdata-group-p data))
      (setq updated
        (append updated
          (list
            (list -3
              (list "P2DWGAUTO"
                (cons 1000 "AUTO_GEOMETRY_MATCH_V1")
                (cons 1000 candidate-id)
                (cons 1000 source-layer)
                (cons 1000 archive-layer)
                (cons 1000 block-handle)
                (cons 1000 block-asset-id)
                (cons 1000 target-layer)
                (cons 1070 *p2dwg-source-page*)))))
      )
      (if (entmod updated)
        (progn (entupd entity) T)
        nil))
    nil)
)

(defun ${helperPrefix}-archive-auto-matched-source
       (selection candidate-id category block-reference block-asset-id target-layer rotation /
        suffix archive-layer archive-record archive-created source-layers snapshots index
        entity data source-layer updated block-data validation success archive-final snapshot)
  (setq suffix (${helperPrefix}-auto-match-archive-suffix category)
        archive-layer (if suffix (strcat "PDF_DONE_" suffix) nil)
        archive-record
          (if (and archive-layer (tblobjname "LAYER" archive-layer))
            (entget (tblobjname "LAYER" archive-layer)) nil)
        archive-created nil source-layers nil snapshots nil
        success T validation *p2dwg-replacement-validation*
        block-data (if block-reference (entget block-reference) nil))
  (if (and
        archive-layer
        (= (strcase *p2dwg-scale-status*) "VERIFIED")
        (> (sslength selection) 0)
        block-data
        (= (strcase (if (assoc 0 block-data) (cdr (assoc 0 block-data)) "")) "INSERT")
        (= (strcase (if (assoc 8 block-data) (cdr (assoc 8 block-data)) "")) (strcase target-layer))
        (= (if (assoc 62 block-data) (cdr (assoc 62 block-data)) 256) 256)
        (= (strcase (if (assoc 6 block-data) (cdr (assoc 6 block-data)) "BYLAYER")) "BYLAYER")
        (= (if (assoc 370 block-data) (cdr (assoc 370 block-data)) -1) -1)
        (not (assoc 420 block-data))
        (not (assoc 430 block-data))
        validation
        (car validation)
        (${helperPrefix}-current-overlay-valid-p selection block-reference target-layer rotation validation))
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index)
              data (entget entity '("*"))
              source-layer (if (assoc 8 data) (cdr (assoc 8 data)) nil))
        (if (or (null data)
              (and (/= (strcase source-layer) "0")
                   (not (${helperPrefix}-pdf-source-layer-p source-layer)))
                (null (tblsearch "LAYER" source-layer)))
          (setq success nil)
          (progn
            (setq snapshots (cons (list entity data source-layer) snapshots))
            (if (not (member source-layer source-layers))
              (setq source-layers (append source-layers (list source-layer)))))
        )
        (setq index (1+ index)))
      (if (or (not success) (null source-layers))
        (setq success nil))
      (if success
        (progn
          (if (not (${helperPrefix}-ensure-archive-layer (car source-layers) archive-layer))
            (setq success nil)
            (if (null archive-record) (setq archive-created T)))
          (foreach snapshot snapshots
            (if success
              (progn
                (setq entity (car snapshot)
                      data (cadr snapshot)
                      source-layer (caddr snapshot)
                      updated (${helperPrefix}-put-group 8 archive-layer data))
                (if (or
                      (not (entmod updated))
                      (not (${helperPrefix}-write-auto-match-xdata
                        entity candidate-id source-layer archive-layer
                        (cdr (assoc 5 block-data)) block-asset-id target-layer))
                      (/= (strcase (cdr (assoc 8 (entget entity)))) (strcase archive-layer)))
                  (setq success nil)))))
          (if success
            (progn
              (setq archive-final (${helperPrefix}-set-layer-state archive-layer nil T))
              (if (not archive-final) (setq success nil))))))
      (if success
        (${helperPrefix}-batch-log
          (strcat "AUTO_SOURCE_ARCHIVED|candidate=" candidate-id
            "|BLOCK_ASSET=" block-asset-id
            "|SOURCE_HANDLES=" (vl-princ-to-string
              (mapcar '(lambda (entry) (cdr (assoc 5 (cadr entry)))) snapshots))
            "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
            "|ARCHIVE_LAYER=" archive-layer
            "|TARGET_LAYER=" target-layer
            "|ATTRIBUTES=PENDING_EDE|VALIDATION=PASS"))
        (progn
          (if snapshots (${helperPrefix}-restore-source-snapshot snapshots))
          (if archive-record
            (entmod archive-record)
            (if (and archive-created (tblobjname "LAYER" archive-layer))
              (entdel (tblobjname "LAYER" archive-layer)))
          )
          (${helperPrefix}-batch-log
            (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
              "|REASON=VALIDATION_OR_LAYER_TRANSACTION_FAILED|SOURCE=VISIBLE"))))
      success)
    (progn
      (${helperPrefix}-batch-log
        (strcat "AUTO_SOURCE_ARCHIVE_FAILED|candidate=" candidate-id
          "|REASON=BLOCK_OR_SOURCE_NOT_VALIDATED|SOURCE=VISIBLE"))
      nil))
)

(defun ${helperPrefix}-write-replacement-log (stable-id item-tag source-handles block-handle
                                                source-layer source-layers archive-layer block-asset-id
                                                scale rotation validation / log-handle)
  (if (not *p2dwg-entity-map-path*)
    nil
    (progn
      (setq log-handle (open *p2dwg-entity-map-path* "a"))
      (if (null log-handle)
        nil
        (progn
          (write-line
            (strcat
              "REPLACEMENT|STABLE_ID=" stable-id
              "|ITEM_TAG=" (vl-string-translate "|" "_" item-tag)
              "|SOURCE_HANDLES=" (vl-princ-to-string source-handles)
              "|BLOCK_HANDLE=" block-handle
              "|SOURCE_LAYER=" source-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ARCHIVE_LAYER=" archive-layer
              "|BLOCK_ASSET_ID=" block-asset-id
              "|MAPPING_RULE=OPERATOR_CONFIRMED_GEOMETRY_FIT_V1"
              "|VALIDATION=PASS|FINAL_VALIDATION=PENDING_REOPEN"
              "|SCALE=" (rtos scale 2 8)
              "|ROTATION=" (rtos rotation 2 8)
              "|POSITION_ERROR=" (rtos (nth 2 validation) 2 8)
              "|BOUNDS_COVERAGE=" (rtos (nth 5 validation) 2 8))
            log-handle)
          (close log-handle)
          T
        )
      )
    )
  )
)

(defun ${helperPrefix}-restore-source-snapshot (snapshots / entry entity restored)
  (setq restored T)
  (foreach entry snapshots
    (setq entity (car entry))
    (if (not (entget entity))
      (setq restored nil)
      (progn
        ; An omitted regapp does not erase its XData. Clear only our linkage
        ; apps before restoring the complete pre-transaction entity snapshot.
        (entmod
          (append (entget entity)
            (list (list -3 (list "PIDMAPLINK"))
                  (list -3 (list "P2DWGAUTO")))))
        (if (not (entmod (cadr entry))) (setq restored nil))))
    (if (entget entity) (entupd entity))
  )
  restored
)

(defun ${helperPrefix}-archive-replaced-source-worker (selection source-layer stable-id item-tag
                                                 block-reference block-asset-id target-layer
                                                 rotation mask-reference / suffix archive-layer source-layers
                                                 source-records archive-record archive-created index entity data
                                                 handle handles snapshots updated moved success validation scale
                                                 source-final archive-final layer-entry original-source-layer)
  (setq suffix (${helperPrefix}-source-layer-suffix source-layer))
  (setq archive-layer (if suffix (strcat "PDF_DONE_" suffix) nil))
  (setq validation *p2dwg-replacement-validation*)
  (setq archive-record
    (if (and archive-layer (tblobjname "LAYER" archive-layer))
      (entget (tblobjname "LAYER" archive-layer))
      nil
    )
  )
  (setq archive-created nil snapshots nil handles nil moved nil
    source-layers nil source-records nil success T)
  (if (and
        suffix
        stable-id
        block-reference
        (entget block-reference)
        (= (strcase (cdr (assoc 0 (entget block-reference)))) "INSERT")
        (= (strcase (cdr (assoc 8 (entget block-reference)))) (strcase target-layer))
        (${helperPrefix}-source-target-layer-compatible-p source-layer target-layer)
        validation
        (car validation)
        (${helperPrefix}-current-overlay-valid-p selection block-reference target-layer rotation validation)
        (> (sslength selection) 0)
      )
    (progn
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity '("*")))
        (setq handle (if data (cdr (assoc 5 data)) nil))
        (setq original-source-layer (if data (cdr (assoc 8 data)) nil))
        (if (or
              (null data)
              (null handle)
              (not (${helperPrefix}-pdf-source-layer-p original-source-layer))
              (null (tblsearch "LAYER" original-source-layer)))
          (setq success nil)
          (progn
            (setq snapshots (cons (list entity data original-source-layer) snapshots))
            (setq handles (cons handle handles))
            (if (not (member original-source-layer source-layers))
              (progn
                (setq source-layers (append source-layers (list original-source-layer)))
                (setq source-records
                  (cons
                    (list original-source-layer
                      (entget (tblobjname "LAYER" original-source-layer)))
                    source-records))
              )
            )
          )
        )
        (setq index (1+ index))
      )
      (if (or (not success) (null source-records))
        (setq success nil)
      )
      (if success
        (progn
          (foreach layer-entry source-records
            (if (not (${helperPrefix}-set-layer-state (car layer-entry) T nil))
              (setq success nil)
            )
          )
          (if success
            (progn
              (if (not
                    (${helperPrefix}-ensure-archive-layer
                      (car (car source-records)) archive-layer))
                (setq success nil)
                (if (null archive-record) (setq archive-created T))
              )
            )
          )
        )
      )
      (setq index 0)
      (while (and success (< index (sslength selection)))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq updated (${helperPrefix}-put-group 8 archive-layer data))
        (if (not (entmod updated))
          (setq success nil)
          (progn
            (entupd entity)
            (setq moved (cons entity moved))
          )
        )
        (setq index (1+ index))
      )
      (setq handles (reverse handles))
      (setq scale (nth 1 validation))
      (if success
        (progn
          (setq index 0)
          (while (and success (< index (sslength selection)))
            (setq entity (ssname selection index))
            (setq original-source-layer
              (${helperPrefix}-snapshot-source-layer entity snapshots))
            (if (not
                  (${helperPrefix}-write-replacement-xdata
                    entity stable-id "SOURCE" original-source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
            (setq index (1+ index))
          )
          (if success
            (if (not
                  (${helperPrefix}-write-replacement-xdata
                    block-reference stable-id "BLOCK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)
            )
          )
          (if (and success mask-reference)
            (if (not
                  (${helperPrefix}-write-replacement-xdata
                    mask-reference stable-id "MASK" source-layer archive-layer
                    (cdr (assoc 5 (entget block-reference))) block-asset-id
                    "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "PASS"))
              (setq success nil)))
          (if success
            (if (not (${helperPrefix}-write-source-handle-links block-reference handles))
              (setq success nil)))
          (if success
            (progn
              (setq source-final T)
              (foreach layer-entry source-records
                (if (not (${helperPrefix}-set-layer-state (car layer-entry) T T))
                  (setq source-final nil)
                )
              )
              (setq archive-final (${helperPrefix}-set-layer-state archive-layer nil T))
              (if (not (and source-final archive-final)) (setq success nil))
            )
          )
          (if success
            (if (not
                  (${helperPrefix}-write-replacement-log
                    stable-id item-tag handles
                    (cdr (assoc 5 (entget block-reference)))
                    source-layer source-layers archive-layer block-asset-id
                    scale rotation validation))
              (setq success nil)
            )
          )
        )
      )
      (if success
        (progn
          (${helperPrefix}-batch-log
            (strcat "SOURCE_ARCHIVED|" stable-id "|" source-layer "|" archive-layer
              "|SOURCE_LAYERS=" (vl-princ-to-string source-layers)
              "|ENTITIES=" (itoa (length handles))))
          (setq *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object)))
          T
        )
        (progn
          (${helperPrefix}-restore-source-snapshot snapshots)
          (foreach layer-entry source-records
            (if (cadr layer-entry) (entmod (cadr layer-entry)))
          )
          (if archive-created
            (if (tblobjname "LAYER" archive-layer)
              (vl-catch-all-apply
                'vla-delete
                (list (vlax-ename->vla-object (tblobjname "LAYER" archive-layer))))
            )
            (if archive-record (entmod archive-record))
          )
          (${helperPrefix}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (${helperPrefix}-batch-log
            (strcat "FAILED: source archive transaction rolled back|" stable-id "|" source-layer))
          nil
        )
      )
    )
    (progn
      (${helperPrefix}-batch-log
        (strcat "FAILED: replacement validation incomplete|" (if stable-id stable-id "-")
          "|" (if source-layer source-layer "-") "|" target-layer))
      nil
    )
  )
)

(defun ${helperPrefix}-stable-id-in-use-p (stable-id / entity payload found)
  (setq entity (entnext) found nil)
  (while (and entity (not found))
    (setq payload (${helperPrefix}-link-payload entity))
    (if (and payload (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 2 payload)) "BLOCK")
             (= (cdr (nth 8 payload)) "PASS"))
      (setq found T))
    (setq entity (entnext entity)))
  found
)

(defun ${helperPrefix}-archive-replaced-source (selection source-layer stable-id item-tag
                                                block-reference block-asset-id target-layer rotation
                                                mask-reference / index entity snapshots result archive-layer
                                                source-records archive-record source-restored layer-entity
                                                layer-name layer-record)
  ; Catch cancellation and unexpected ActiveX errors as well as explicit failures.
  ; Snapshot only the selected source entities; never UNDO an entire drawing.
  (setq snapshots nil source-records nil index 0)
  (setq archive-layer (strcat "PDF_DONE_" (${helperPrefix}-source-layer-suffix source-layer)))
  (setq archive-record
    (if (tblobjname "LAYER" archive-layer)
      (entget (tblobjname "LAYER" archive-layer)) nil))
  (while (< index (sslength selection))
    (setq entity (ssname selection index))
    (setq layer-name (cdr (assoc 8 (entget entity))))
    (setq layer-record
      (if (and layer-name (tblobjname "LAYER" layer-name))
        (entget (tblobjname "LAYER" layer-name))
        nil))
    (setq snapshots (cons (list entity (entget entity '("*")) layer-name) snapshots))
    (if (and layer-name layer-record
             (not (member layer-name (mapcar 'car source-records))))
      (setq source-records (cons (list layer-name layer-record) source-records))
    )
    (setq index (1+ index)))
  (if (${helperPrefix}-stable-id-in-use-p stable-id)
    (progn
      (prompt "\\nThis EDE StableID already has a replacement in this drawing. Source stays visible; review the duplicate.")
      nil)
    (progn
      (setq result
        (vl-catch-all-apply
          '${helperPrefix}-archive-replaced-source-worker
          (list selection source-layer stable-id item-tag block-reference
            block-asset-id target-layer rotation mask-reference)))
       (if (or (vl-catch-all-error-p result) (null result))
         (progn
           (foreach layer-record source-records
             (${helperPrefix}-set-layer-state (car layer-record) T nil))
          (if (tblsearch "LAYER" archive-layer)
            (${helperPrefix}-set-layer-state archive-layer T nil))
          (setq source-restored (${helperPrefix}-restore-source-snapshot snapshots))
           (if source-restored
             (progn
               (foreach layer-record source-records
                 (if (cadr layer-record) (entmod (cadr layer-record))))
              (if archive-record
                (entmod archive-record)
                (if (and (setq layer-entity (tblobjname "LAYER" archive-layer))
                         (null (ssget "_X" (list (cons 8 archive-layer)))))
                  (vl-catch-all-apply 'vla-delete
                    (list (vlax-ename->vla-object layer-entity))))))
             (progn
               (foreach layer-record source-records
                 (${helperPrefix}-set-layer-state (car layer-record) T nil))
              (${helperPrefix}-set-layer-state archive-layer T nil)))
          (${helperPrefix}-write-replacement-xdata
            block-reference stable-id "BLOCK" source-layer archive-layer
            (cdr (assoc 5 (entget block-reference))) block-asset-id
            "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW")
          (if mask-reference
            (${helperPrefix}-write-replacement-xdata
              mask-reference stable-id "MASK" source-layer archive-layer
              (cdr (assoc 5 (entget block-reference))) block-asset-id
              "OPERATOR_CONFIRMED_GEOMETRY_FIT_V1" "NEEDS_REVIEW"))
          (${helperPrefix}-batch-log
            (strcat "NEEDS_REVIEW|ARCHIVE_ROLLBACK|" stable-id
              (if (vl-catch-all-error-p result)
                (strcat "|" (vl-catch-all-error-message result)) "")))
          (if (not source-restored)
            (p2dwg-raise "Archive rollback needs review. Source and archive layers remain visible; this page was not saved."))
          nil)
        T))
  )
)

(defun ${helperPrefix}-ede-type-compatible-p (source-layer record-type / suffix)
  (setq suffix (${helperPrefix}-source-layer-suffix source-layer))
  (cond
    ((= suffix "EQUIP") (wcmatch (strcase record-type) "EQUIPMENT*,PACKAGE"))
    ((= suffix "INST") (wcmatch (strcase record-type) "INSTRUMENT*"))
    ((= suffix "PIPE_INLINE") (= (strcase record-type) "VALVE"))
    ((= suffix "TEXT") (= (strcase record-type) "ITEM NOTE"))
    (T nil))
)

(defun ${helperPrefix}-choose-ede-record (source-layer / options index entry choice)
  (setq options
    (vl-remove-if-not
      '(lambda (entry)
         (and (= (nth 3 entry) *p2dwg-source-page*)
              (${helperPrefix}-ede-type-compatible-p source-layer (nth 2 entry))))
      *p2dwg-ede-records*
    )
  )
  (if options
    (progn
      (prompt "\\nEDE records for this PDF page:")
      (setq index 1)
      (foreach entry options
        (prompt
          (strcat "\\n  " (itoa index) ") " (nth 1 entry) " — " (nth 2 entry)
            " [StableID " (nth 0 entry) "]"))
        (setq index (1+ index))
      )
      (prompt "\\n  0) Keep source visible; do not archive")
      (initget 4)
      (setq index (getint "\\nChoose the matching EDE record: "))
      (if (and index (> index 0) (<= index (length options)))
        (nth (1- index) options)
        nil
      )
    )
    (progn
      (prompt "\\nNo EDE StableID is available for this source PDF page. Source remains visible; it will not be archived.")
      nil
    )
  )
)

(defun ${helperPrefix}-set-pdf-layer-prefix-visibility (prefix visible / record name count)
  (setq record (tblnext "LAYER" T) count 0)
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) (strlen prefix))
             (= (strcase (substr name 1 (strlen prefix))) (strcase prefix)))
      (progn
        (if (${helperPrefix}-set-layer-state name visible T)
          (setq count (1+ count))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  count
)

(defun ${helperPrefix}-prepare-source-layer-review (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (if (and name
             (>= (strlen name) 4)
             (= (strcase (substr name 1 4)) "PDF_")
             (/= (substr (strcase name) 1 9) "PDF_DONE_"))
      (${helperPrefix}-set-layer-state name T nil)
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${helperPrefix}-finalize-source-layer-states (/ record name)
  (setq record (tblnext "LAYER" T))
  (while record
    (setq name (cdr (assoc 2 record)))
    (cond
      ((and name
            (>= (strlen name) 9)
            (= (strcase (substr name 1 9)) "PDF_DONE_"))
        (if (not (${helperPrefix}-set-layer-state name nil T))
          (p2dwg-raise (strcat "Could not hide and lock archived source layer " name "."))
        )
      )
      ((and name
            (>= (strlen name) 4)
            (= (strcase (substr name 1 4)) "PDF_")
            (/= (strcase name) "PDF_TEXT_REVIEW"))
        (if (not (${helperPrefix}-set-layer-state name T T))
          (p2dwg-raise (strcat "Could not keep pending source layer visible and locked: " name "."))
        )
      )
    )
    (setq record (tblnext "LAYER"))
  )
  T
)

(defun ${helperPrefix}-link-payload (entity / data link)
  (setq data (entget entity '("PIDMAPLINK")))
  (setq link (assoc -3 data))
  (if (and link (listp (cadr link))
           (= (strcase (car (cadr link))) "PIDMAPLINK"))
    (cadr link)
    nil
  )
)

(defun ${helperPrefix}-restore-replacement (stable-id remove-generated / entity payload role source-layer
                                              archive-layer block-handle sources blocks
                                              masks restored data updated value text-restored
                                              source-payload entity-source-layer)
  (setq text-restored (${helperPrefix}-rollback-text-links stable-id remove-generated))
  (setq entity (entnext) sources nil blocks nil masks nil)
  (while entity
    (setq payload (${helperPrefix}-link-payload entity))
    (if (and payload
             (>= (length payload) 9)
             (= (cdr (nth 1 payload)) stable-id)
             (= (cdr (nth 8 payload)) "PASS"))
      (progn
        (setq role (cdr (nth 2 payload)))
        (cond
          ((= role "SOURCE") (setq sources (cons entity sources)))
          ((= role "BLOCK") (setq blocks (cons entity blocks)))
          ((= role "MASK") (setq masks (cons entity masks)))
        )
      )
    )
    (setq entity (entnext entity))
  )
  (if sources
    (progn
      (setq payload
        (if blocks
          (${helperPrefix}-link-payload (car blocks))
          (${helperPrefix}-link-payload (car sources))))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (foreach entity sources
        (setq source-payload (${helperPrefix}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (${helperPrefix}-set-layer-state entity-source-layer T nil))
      (${helperPrefix}-set-layer-state archive-layer T nil)
      (setq restored T)
      (foreach entity sources
        (setq source-payload (${helperPrefix}-link-payload entity))
        (setq entity-source-layer (cdr (nth 3 source-payload)))
        (setq data (entget entity))
        (setq updated (${helperPrefix}-put-group 8 entity-source-layer data))
        (if (not (and (entmod updated)
                      (${helperPrefix}-write-replacement-xdata
                        entity stable-id "SOURCE" entity-source-layer archive-layer
                        (cdr (nth 5 source-payload)) (cdr (nth 6 source-payload))
                        (cdr (nth 7 source-payload)) "ROLLED_BACK")))
          (setq restored nil)
        )
      )
      (if restored
        (progn
          (if remove-generated
            (progn
              ; These are only the generated objects explicitly linked to this
              ; StableID. Source entities are never deleted.
              (foreach entity masks (if (entget entity) (entdel entity)))
              (foreach entity blocks (if (entget entity) (entdel entity))))
            (foreach entity (append blocks masks)
              (setq role (if (member entity masks) "MASK" "BLOCK"))
              (${helperPrefix}-write-replacement-xdata
                entity stable-id role source-layer archive-layer
                (cdr (nth 5 payload)) (cdr (nth 6 payload))
                (cdr (nth 7 payload)) "NEEDS_REVIEW")))
          (foreach entity sources
            (setq source-payload (${helperPrefix}-link-payload entity))
            (${helperPrefix}-set-layer-state
              (cdr (nth 3 source-payload)) T T))
          (${helperPrefix}-set-layer-state archive-layer nil T)
          (prompt
            (strcat "\\nRollback complete for StableID " stable-id
              ". Source entities are visible again; no PDF source was deleted."))
          T
        )
        (progn
          (foreach entity sources
            (setq source-payload (${helperPrefix}-link-payload entity))
            (${helperPrefix}-set-layer-state
              (cdr (nth 3 source-payload)) T nil))
          (${helperPrefix}-set-layer-state archive-layer T nil)
          (prompt
            (strcat "\\nRollback needs review for StableID " stable-id
              ". Both source and archive layers were left visible."))
          nil
        )
      )
    )
    (progn
      (if text-restored
        (prompt (strcat "\\nText rollback complete for StableID " stable-id "."))
        (prompt (strcat "\\nNo archived source records found for StableID " stable-id ".")))
      text-restored
    )
  )
)

(defun c:P2DWGROLLBACKREPLACEMENT (/ stable-id answer)
  (setq stable-id (strcase (getstring T "\\nEnter the 32-character EDE StableID to restore: ")))
  (if (= (strlen stable-id) 32)
    (progn
      (initget "Yes No")
      (setq answer (getkword "\\nRestore its PDF source and remove ONLY its linked generated block/mask (including any edits to those objects)? [Yes/No] <No>: "))
      (if (= (strcase (if answer answer "No")) "YES")
        (${helperPrefix}-restore-replacement stable-id T)))
    (prompt "\\nA 32-character StableID is required. Nothing was changed.")
  )
  (princ)
)

(defun ${helperPrefix}-persisted-replacement-valid-p (block-reference / payload data source-layer archive-layer
                                                       source-state archive-state target-state
                                                        stable-id source-handle source source-payload count valid pair
                                                        entity-source-layer)
  (setq payload (${helperPrefix}-link-payload block-reference))
  (setq data (entget block-reference))
  (setq valid (and data payload (>= (length payload) 16)))
  (if valid
    (progn
      (setq stable-id (cdr (nth 1 payload)))
      (setq source-layer (cdr (nth 3 payload)))
      (setq archive-layer (cdr (nth 4 payload)))
      (setq archive-state (tblsearch "LAYER" archive-layer))
      (setq target-state (tblsearch "LAYER" (cdr (nth 14 payload))))
      (setq valid
        (and
          (= (cdr (nth 2 payload)) "BLOCK")
          (= (cdr (nth 8 payload)) "PASS")
          (= (cdr (assoc 0 data)) "INSERT")
          (= (cdr (assoc 5 data)) (cdr (nth 5 payload)))
          (= (cdr (assoc 2 data)) (cdr (nth 13 payload)))
          (= (strcase (cdr (assoc 8 data))) (strcase (cdr (nth 14 payload))))
          (${helperPrefix}-source-target-layer-compatible-p source-layer (cdr (assoc 8 data)))
          (equal (if (assoc 41 data) (cdr (assoc 41 data)) 1.0) (cdr (nth 9 payload)) 0.000001)
          (equal (if (assoc 42 data) (cdr (assoc 42 data)) 1.0) (cdr (nth 10 payload)) 0.000001)
          (equal (if (assoc 43 data) (cdr (assoc 43 data)) 1.0) 1.0 0.000001)
          (equal (if (assoc 50 data) (cdr (assoc 50 data)) 0.0) (cdr (nth 11 payload)) 0.000001)
          (equal (cdr (assoc 10 data)) (cdr (nth 12 payload)) 0.000001)
          (or (null (assoc 60 data)) (= (cdr (assoc 60 data)) 0))
          archive-state target-state
          (< (cdr (assoc 62 archive-state)) 0)
          (= 4 (logand 5 (cdr (assoc 70 archive-state))))
          (> (cdr (assoc 62 target-state)) 0)
          (= 0 (logand 1 (cdr (assoc 70 target-state))))
        ))
      (setq count 0)
      (foreach pair payload
        (if (and (listp pair) (= (car pair) 1005))
          (progn
            (setq count (1+ count))
            (setq source (handent (cdr pair)))
            (setq source-payload (if source (${helperPrefix}-link-payload source) nil))
            (setq entity-source-layer
              (if source-payload (cdr (nth 3 source-payload)) nil))
            (setq source-state
              (if entity-source-layer (tblsearch "LAYER" entity-source-layer) nil))
            (if (not
                  (and source source-payload
                    (= (cdr (nth 1 source-payload)) stable-id)
                    (= (cdr (nth 2 source-payload)) "SOURCE")
                    (${helperPrefix}-pdf-source-layer-p entity-source-layer)
                    source-state
                    (> (cdr (assoc 62 source-state)) 0)
                    (= 4 (logand 5 (cdr (assoc 70 source-state))))
                    (= (cdr (nth 5 source-payload)) (cdr (assoc 5 data)))
                    (= (cdr (nth 8 source-payload)) "PASS")
                    (= (strcase (cdr (assoc 8 (entget source)))) (strcase archive-layer))))
              (setq valid nil)))))
      (and valid (> count 0)))
    nil)
)

(defun c:P2DWGVALIDATEREOPEN (/ answer entity next-entity payload stable-id updated passed failed validation-result)
  (cond
    ((or (/= (getvar "DWGTITLED") 1) (/= (getvar "DBMOD") 0))
      (prompt "\\nSave the DWG, close it, and reopen it without editing before this validation. No source was purged."))
    ((and (boundp '*p2dwg-archive-created-doc*)
          (equal *p2dwg-archive-created-doc* (vla-get-ActiveDocument (vlax-get-acad-object))))
      (prompt "\\nThis is still the working document used for replacement. Close and reopen the saved DWG first."))
    (T
      (initget "Yes No")
      (setq answer (getkword "\\nHave you saved, CLOSED, and REOPENED this DWG? [Yes/No] <No>: "))
      (if (= (strcase (if answer answer "No")) "YES")
        (progn
          (setq passed 0 failed 0 entity (entnext))
          (while entity
            (setq next-entity (entnext entity))
            (setq payload (${helperPrefix}-link-payload entity))
            (if (and payload (>= (length payload) 9)
                     (= (cdr (nth 2 payload)) "BLOCK")
                     (= (cdr (nth 8 payload)) "PASS"))
              (progn
                (setq stable-id (cdr (nth 1 payload)))
                (setq validation-result
                  (vl-catch-all-apply '${helperPrefix}-persisted-replacement-valid-p (list entity)))
                (if (and (not (vl-catch-all-error-p validation-result)) validation-result)
                  (progn
                    (setq updated
                      (subst (cons 1000 "REOPEN_PASS") (nth 15 payload) payload))
                    (if (entmod (append (entget entity) (list (list -3 updated))))
                      (progn
                        (setq passed (1+ passed))
                        (prompt (strcat "\\nREOPEN_VALIDATION_PASS|" stable-id)))
                      (setq failed (1+ failed))))
                  (progn
                    (setq failed (1+ failed))
                    (${helperPrefix}-restore-replacement stable-id nil)
                    (prompt (strcat "\\nNEEDS_REVIEW|REOPEN_VALIDATION_FAILED|" stable-id
                      "|Available source restored; CAD retained for review."))))))
            (setq entity next-entity))
          (${helperPrefix}-validate-text-reopen)
          (prompt
            (strcat "\\nReopen validation: " (itoa passed) " passed, " (itoa failed)
              " need review. Source archives are retained; no purge is available."))))))
  (princ)
)

(defun c:P2DWGSOURCEVIEW ()
  (${helperPrefix}-set-pdf-layer-prefix-visibility "PDF_" T)
  (prompt "\\nSource view: archived PDF source geometry is visible; CAD objects and pending source remain.")
  (princ)
)

(defun c:P2DWGMAPPEDVIEW ()
  (${helperPrefix}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${helperPrefix}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${helperPrefix}-set-layer-state "PID-REVIEW-CLOUD" nil T)
  (prompt "\\nMapped view: completed PDF source is hidden; approved CAD and pending source remain visible.")
  (princ)
)

(defun c:P2DWGREVIEWVIEW ()
  (${helperPrefix}-set-pdf-layer-prefix-visibility "PDF_" T)
  (${helperPrefix}-set-pdf-layer-prefix-visibility "PDF_DONE_" nil)
  (${helperPrefix}-set-layer-state "PID-REVIEW-CLOUD" T T)
  (prompt "\\nReview view: approved CAD, pending PDF source, and review clouds are visible.")
  (princ)
)

(defun ${helperPrefix}-make-valve-wipeout-from-transform
       (boundary center scale-x scale-y rotation layer / vertices point polyline result wipeout data x y old-wipeout-frame)
  (setq vertices nil wipeout nil)
  (foreach point boundary
    (setq x (* scale-x (car point)))
    (setq y (* scale-y (cadr point)))
    (setq vertices
      (append vertices
        (list
          (cons 10
            (list
              (+ (car center) (- (* x (cos rotation)) (* y (sin rotation))))
              (+ (cadr center) (+ (* x (sin rotation)) (* y (cos rotation))))
            )
          )
        )
      )
    )
  )
  (if (and (>= (length vertices) 3) (tblsearch "LAYER" layer))
    (progn
      (setq polyline
        (entmakex
          (append
            (list
              '(0 . "LWPOLYLINE")
              '(100 . "AcDbEntity")
              (cons 8 layer)
              '(100 . "AcDbPolyline")
              (cons 90 (length vertices))
              '(70 . 1)
            )
            vertices
          )
        )
      )
      (if polyline
        (progn
          (setq old-wipeout-frame (getvar "WIPEOUTFRAME"))
          (setvar "WIPEOUTFRAME" 0)
          (setq result
            (vl-catch-all-apply
              'vl-cmdf
              (list "_.WIPEOUT" "_P" polyline "_Y")
            )
          )
          (setq data (entget (entlast)))
          (if (and
                (not (vl-catch-all-error-p result))
                data
                (= (strcase (cdr (assoc 0 data))) "WIPEOUT")
              )
            (progn
              (setq wipeout (entlast))
              (setq result
                (vl-catch-all-apply
                  'vl-cmdf
                  (list "_.DRAWORDER" wipeout "" "_F")
                )
              )
              (if (vl-catch-all-error-p result)
                (progn
                  (if (entget wipeout) (entdel wipeout))
                  (setq wipeout nil)
                )
              )
            )
            (progn
              (if (entget polyline) (entdel polyline))
              (setq wipeout nil)
            )
          )
          (setvar "WIPEOUTFRAME" old-wipeout-frame)
        )
      )
    )
  )
  wipeout
)

(defun ${helperPrefix}-make-valve-wipeout (boundary block-reference layer / data center scale-x scale-y rotation)
  (setq data (entget block-reference))
  (setq center (cdr (assoc 10 data)))
  (setq scale-x (if (assoc 41 data) (cdr (assoc 41 data)) 1.0))
  (setq scale-y (if (assoc 42 data) (cdr (assoc 42 data)) 1.0))
  (setq rotation (if (assoc 50 data) (cdr (assoc 50 data)) 0.0))
  (${helperPrefix}-make-valve-wipeout-from-transform boundary center scale-x scale-y rotation layer)
)

${createCadDimensionStandards(helperPrefix)}

(defun ${helperPrefix}-apply-approved-cad-standards (/ entry name color linetype style style-data style-entity)
  (foreach linetype *p2dwg-approved-linetypes*
    (if (not (${helperPrefix}-ensure-linetype (car linetype)))
      (p2dwg-raise (strcat "Approved linetype " (car linetype) " could not be loaded."))
      (${helperPrefix}-batch-log
        (strcat "CAD_LINETYPE_STANDARD_APPLIED|" (car linetype)
          "|PATTERN_LENGTH=" (rtos (caddr linetype) 2 4)
          "|SEGMENTS=" (itoa (length (cadddr linetype)))))
    )
  )
  (foreach entry *p2dwg-approved-layers*
    (${helperPrefix}-ensure-layer (car entry) (cadr entry) (caddr entry) (cadddr entry))
    (${helperPrefix}-batch-log
      (strcat "CAD_LAYER_STANDARD_APPLIED|" (car entry)
        "|ACI=" (itoa (cadr entry))
        "|LINETYPE=" (cadddr entry)
        "|LINEWEIGHT=" (itoa (caddr entry))))
  )
  (foreach style *p2dwg-approved-text-styles*
    (if (or (not (${helperPrefix}-find-text-font (nth 4 style)))
            (and (/= (nth 5 style) "") (not (findfile (nth 5 style)))))
      (p2dwg-raise (strcat "Required approved text font " (nth 4 style) " is missing for " (car style)
        ". Checked AutoCAD search paths and Windows Fonts folders. Font substitution is not allowed.")))
    (setq style-entity (tblobjname "STYLE" (car style)))
    (if style-entity
      (progn
        (setq style-data (entget style-entity))
        (foreach entry (list (cons 40 (nth 1 style)) (cons 41 (nth 2 style))
                            (cons 50 (nth 3 style)) (cons 3 (nth 4 style))
                            (cons 4 (nth 5 style)))
          (setq style-data (${helperPrefix}-put-group (car entry) (cdr entry) style-data)))
        (if (not (entmod style-data))
          (p2dwg-raise "An existing text style could not be updated to the approved format.")))
      (if (not (entmake
          (list
            '(0 . "STYLE")
            '(100 . "AcDbSymbolTableRecord")
            '(100 . "AcDbTextStyleTableRecord")
            (cons 2 (nth 0 style))
            '(70 . 0)
            (cons 40 (nth 1 style))
            (cons 41 (nth 2 style))
            (cons 50 (nth 3 style))
            '(71 . 0)
            '(42 . 2.5)
            (cons 3 (nth 4 style))
            (cons 4 (nth 5 style))
          )))
        (p2dwg-raise "An approved text style could not be created."))
    )
  )
  (${helperPrefix}-apply-dimension-standards)
  (setvar "INSUNITS" 4)
  (setvar "MEASUREMENT" 1)
  (setvar "LTSCALE" 1.0)
  (setvar "CELTSCALE" 1.0)
  (setvar "MSLTSCALE" 1)
  (setvar "PSLTSCALE" 0)
)

(defun ${helperPrefix}-tag-page-entity (entity / data layer-entity layer-data flags result restored)
  (setq data (entget entity))
  (setq layer-entity (if data (tblobjname "LAYER" (cdr (assoc 8 data))) nil))
  (setq layer-data (if layer-entity (entget layer-entity) nil))
  (setq flags (if layer-data (cdr (assoc 70 layer-data)) 0))
  ; Identity writes must work on locked PDF/archived layers without leaving them unlocked.
  (if (= 4 (logand flags 4))
    (if (not (entmod (${helperPrefix}-put-group 70 (- flags 4) layer-data)))
      (p2dwg-raise "Could not temporarily unlock source layer for page identity.")))
  (setq result (vl-catch-all-apply '${helperPrefix}-tag-page-entity-unlocked (list entity)))
  (setq restored
    (if (= 4 (logand flags 4)) (entmod layer-data) T))
  (if (not restored)
    (p2dwg-raise "Could not restore source layer lock after page identity."))
  (if (vl-catch-all-error-p result)
    (p2dwg-raise (vl-catch-all-error-message result))
    result)
)

(defun ${helperPrefix}-tag-page-entity-unlocked (entity / data payloads)
  (if (and entity (or (tblsearch "APPID" "PIDPAGE") (regapp "PIDPAGE")))
    (progn
      (setq data (entget entity '("*")))
      (setq payloads
        (vl-remove-if '(lambda (app) (= (car app) "PIDPAGE"))
          (cdr (assoc -3 data))))
      (setq data (vl-remove-if '(lambda (pair) (= (car pair) -3)) data))
      (and
        (entmod
          (append
            data
            (list
              (cons -3
                (append payloads (list (list
                  "PIDPAGE"
                  (cons 1000 *p2dwg-source-alias*)
                  (cons 1070 *p2dwg-source-page*)
                  (cons 1000 *p2dwg-job-id*)
                  (cons 1000 *p2dwg-source-id*)
                  (cons 1000 *p2dwg-source-hash*)
                  (cons 1000 *p2dwg-source-name*)
                  (cons 1000 *p2dwg-scale-status*)
                  (cons 1040 *p2dwg-effective-scale*)
                )))
              )
            )
          )
        )
        (${helperPrefix}-job-entity-matches entity)
      )
    )
    nil
  )
)

(defun ${helperPrefix}-collect-imported-entities (before-entity / entity data entity-type type-entry selection)
  (setq selection (ssadd))
  (setq *p2dwg-last-import-types* nil)
  (setq entity (if before-entity (entnext before-entity) (entnext)))
  (while entity
    (setq data (entget entity))
    (setq entity-type (cdr (assoc 0 data)))
    (if entity-type
      (progn
        (setq entity-type (strcase entity-type))
        (setq type-entry (assoc entity-type *p2dwg-last-import-types*))
        (if type-entry
          (setq *p2dwg-last-import-types*
            (subst (cons entity-type (1+ (cdr type-entry)))
              type-entry *p2dwg-last-import-types*))
          (setq *p2dwg-last-import-types*
            (append *p2dwg-last-import-types* (list (cons entity-type 1))))))
    )
    (if (and
          entity-type
          (member entity-type
            '("LINE" "LWPOLYLINE" "POLYLINE" "ARC" "CIRCLE" "ELLIPSE"
              "SPLINE" "POINT" "TEXT" "MTEXT" "INSERT" "HATCH" "SOLID"
              "TRACE" "3DFACE" "DIMENSION" "LEADER" "MLEADER" "WIPEOUT"
              "RAY" "XLINE" "REGION" "3DSOLID" "ACAD_PROXY_ENTITY")
          )
          (not (equal (cdr (assoc 67 data)) 1))
        )
      (ssadd entity selection)
    )
    (setq entity (entnext entity))
  )
  (if (> (sslength selection) 0) selection nil)
)

(defun ${helperPrefix}-tag-review-entity (entity role item category block / data)
  (if (and entity (regapp "PIDREVIEW"))
    (progn
      (setq data (entget entity))
      (entmod
        (append
          data
          (list
            (list
              -3
              (list
                "PIDREVIEW"
                (cons 1000 role)
                (cons 1000 (if item item ""))
                (cons 1000 (if category category ""))
                (cons 1000 (if block block ""))
              )
            )
          )
        )
      )
      (entupd entity)
    )
  )
)

(defun ${helperPrefix}-batch-log (message / handle)
  (if (and *p2dwg-batch-mode* *p2dwg-batch-log-path*)
    (progn
      (setq handle (open *p2dwg-batch-log-path* "a"))
      (if handle
        (progn
          (write-line message handle)
          (close handle)
        )
      )
    )
  )
)

(defun ${helperPrefix}-record-mapping (selection status item block-asset-id / index entity data handle entity-type log-handle)
  (if (not (member (strcase status) '(${mappingStatusList})))
    (p2dwg-raise "Invalid CAD entity mapping status; page not saved.")
  )
  (if selection
    (progn
      (if (not *p2dwg-entity-map-path*)
        (p2dwg-raise "Entity mapping log path is unavailable; page not saved.")
      )
      (setq log-handle (open *p2dwg-entity-map-path* "a"))
      (if (null log-handle)
        (p2dwg-raise "Cannot write AUTOCAD_ENTITY_MAP.log. Choose a writable output folder.")
      )
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (setq data (entget entity))
        (setq handle (cdr (assoc 5 data)))
        (setq entity-type (cdr (assoc 0 data)))
        (if (or (null handle) (null entity-type))
          (progn
            (close log-handle)
            (p2dwg-raise "An imported entity has no stable handle/type; page not saved.")
          )
        )
        (write-line
          (strcat
            (strcase status) "|" *p2dwg-source-alias* "|"
            (itoa *p2dwg-source-page*) "|" handle "|" entity-type "|"
            (if item (vl-string-translate "|" "_" item) "-") "|"
            (if block-asset-id (vl-string-translate "|" "_" block-asset-id) "-")
          )
          log-handle
        )
        (setq index (1+ index))
      )
      (close log-handle)
    )
  )
  T
)

(defun ${helperPrefix}-stamp-page (selection / index entity data handle entity-type)
  (if selection
    (progn
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index))
        (if (not (${helperPrefix}-tag-page-entity entity))
          (progn
            (setq data (entget entity))
            (setq handle (if data (cdr (assoc 5 data)) "UNKNOWN"))
            (setq entity-type (if data (cdr (assoc 0 data)) "UNKNOWN"))
            (p2dwg-raise
              (strcat "Could not verify source/page identity on imported entity "
                handle " (" entity-type "). Page not saved.")))
        )
        (setq index (1+ index))
      )
      T
    )
    nil
  )
)

(defun ${helperPrefix}-com-point-list (value / converted unwrapped)
  ; COM GetBoundingBox may return a VARIANT-wrapped SAFEARRAY or a raw SAFEARRAY.
  ; Guard both conversions because vlax-variant-value rejects raw arrays.
  (setq converted
    (vl-catch-all-apply 'vlax-variant-value (list value)))
  (setq unwrapped
    (if (vl-catch-all-error-p converted) value converted))
  (setq converted
    (vl-catch-all-apply 'vlax-safearray->list (list unwrapped)))
  (if (vl-catch-all-error-p converted)
    (if (listp unwrapped) unwrapped nil)
    converted
  )
)

(defun ${helperPrefix}-selection-bounds (selection / index entity low high result
                                           min-x min-y max-x max-y found)
  (setq index 0)
  (setq found nil)
  (while (< index (sslength selection))
    (setq entity (ssname selection index))
    (setq low nil)
    (setq high nil)
    (setq result
      (vl-catch-all-apply
        'vla-getboundingbox
        (list (vlax-ename->vla-object entity) 'low 'high)
      )
    )
    (if (not (vl-catch-all-error-p result))
      (progn
        (setq low (${helperPrefix}-com-point-list low)
              high (${helperPrefix}-com-point-list high))
        (if (and (listp low) (listp high) (>= (length low) 2) (>= (length high) 2))
          (if (not found)
          (progn
            (setq min-x (car low))
            (setq min-y (cadr low))
            (setq max-x (car high))
            (setq max-y (cadr high))
            (setq found T)
          )
          (progn
            (setq min-x (min min-x (car low)))
            (setq min-y (min min-y (cadr low)))
            (setq max-x (max max-x (car high)))
            (setq max-y (max max-y (cadr high)))
          )
          )
        )
      )
    )
    (setq index (1+ index))
  )
  (if found (list min-x min-y max-x max-y) nil)
)

(defun ${helperPrefix}-set-reviewed-line-layer (entity layer-name / data updated verified geometry-before)
  (setq data (entget entity))
  (if (and data
           (tblsearch "LAYER" layer-name)
           (member (cdr (assoc 0 data)) '("LINE" "LWPOLYLINE" "POLYLINE" "ARC")))
    (progn
      (setq geometry-before (${helperPrefix}-primary-pipe-geometry-data data))
      (setq updated
        (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${helperPrefix}-put-group 8 layer-name updated))
      (setq updated (${helperPrefix}-put-group 62 256 updated))
      (setq updated (${helperPrefix}-put-group 6 "BYLAYER" updated))
      (setq updated (${helperPrefix}-put-group 370 -1 updated))
      (if (entmod updated)
        (progn
          (entupd entity)
          (setq verified (entget entity))
          (and
            (= (cdr (assoc 8 verified)) layer-name)
            (= (cdr (assoc 62 verified)) 256)
            (= (cdr (assoc 6 verified)) "BYLAYER")
            (= (cdr (assoc 370 verified)) -1)
            (not (assoc 420 verified))
            (not (assoc 430 verified))
            (equal geometry-before (${helperPrefix}-primary-pipe-geometry-data verified)))
        )
        nil)
    )
    nil)
)

(defun ${helperPrefix}-tag-pipe-runs (imported-selection / answer selection index entity
                                     data entity-type valid layer-options layer-index
                                     layer-entry layer-name tag stable-id run-index
                                     selection-index updated)
  (initget "Yes No")
  (setq answer
    (getkword "\\nDo you want to identify any Pipe Runs on this page? [Yes/No] <No>: ")
  )
  (if (/= (strcase (if answer answer "No")) "YES")
    T
    (progn
      (setq layer-options
        (vl-remove-if
          '(lambda (entry) (= (strcase (car entry)) "0"))
          *p2dwg-approved-layers*
        )
      )
      (if (not layer-options)
        (progn
          (prompt "\\nNo reviewed non-zero Legends Library layer is available. This page will not be saved.")
          nil
        )
        (progn
          (setq run-index 1)
          (setq valid T)
          (setq selection T)
          (while selection
            (prompt
              "\\nSelect all PDF-imported 2D line/arc segments for ONE Pipe Run; press Enter when finished."
            )
            (setq selection (ssget))
            (if selection
              (progn
                (setq valid T)
                (setq index 0)
                (while (and valid (< index (sslength selection)))
                  (setq entity (ssname selection index))
                  (setq data (entget entity))
                  (setq entity-type (strcase (if (cdr (assoc 0 data)) (cdr (assoc 0 data)) "")))
                  (if (or
                        (not (ssmemb entity imported-selection))
                        (not (member entity-type '("LINE" "LWPOLYLINE" "POLYLINE" "ARC")))
                      )
                    (setq valid nil)
                  )
                  (setq index (1+ index))
                )
                (if (not valid)
                  (progn
                    (prompt
                      "\\nSelection rejected: choose only imported 2D line/arc segments from this PDF page. No Pipe Run changes were made."
                    )
                    nil
                  )
                  (progn
                    (prompt "\\nApproved non-zero target layers:")
                    (setq index 1)
                    (foreach layer-entry layer-options
                      (prompt (strcat "\\n  " (itoa index) ") " (car layer-entry)))
                      (setq index (1+ index))
                    )
                    (initget 6)
                    (setq layer-index
                      (getint
                        (strcat "\\nChoose layer number [1-" (itoa (length layer-options)) "]: ")
                      )
                    )
                    (if (or (null layer-index) (> layer-index (length layer-options)))
                      (progn
                        (prompt "\\nInvalid layer choice. This page will not be saved.")
                        (setq selection nil)
                        (setq valid nil)
                      )
                    )
                    (if valid
                      (progn
                        (setq layer-entry (nth (1- layer-index) layer-options))
                        (setq layer-name (car layer-entry))
                        (setq tag (getstring T "\\nEnter the Pipe Run tag: "))
                        (if (or (= tag "") (> (strlen tag) 128))
                          (progn
                            (prompt "\\nPipe Run tag must contain 1-128 characters. This page will not be saved.")
                            (setq selection nil)
                            (setq valid nil)
                          )
                        )
                      )
                    )
                    (if valid
                      (progn
                        (setq stable-id
                          (strcat
                            *p2dwg-source-alias*
                            "-P"
                            (${helperPrefix}-pad-page *p2dwg-source-page*)
                            "-R"
                            (${helperPrefix}-pad-page run-index)
                          )
                        )
                        (regapp "PIDPIPE")
                        (setq selection-index 0)
                        (while (< selection-index (sslength selection))
                          (setq entity (ssname selection selection-index))
                          (if (not (${helperPrefix}-set-reviewed-line-layer entity layer-name))
                            (p2dwg-raise "A reviewed Pipe Run segment did not inherit its approved layer appearance; this page will not be saved.")
                          )
                          (setq data (entget entity))
                          (setq updated
                            (append data
                              (list
                                (list -3
                                  (list
                                    "PIDPIPE"
                                    (cons 1000 stable-id)
                                    (cons 1000 tag)
                                    (cons 1000 layer-name)
                                    (cons 1000 *p2dwg-source-alias*)
                                    (cons 1070 *p2dwg-source-page*)
                                    (cons 1000 *p2dwg-scale-status*)
                                  )
                                )
                              )
                            )
                          )
                          (if (not (entmod updated))
                            (p2dwg-raise "A Pipe Run segment could not be tagged; this page will not be saved.")
                          )
                          (entupd entity)
                          (setq selection-index (1+ selection-index))
                        )
                        (prompt
                          (strcat
                            "\\nTagged "
                            (itoa (sslength selection))
                            " segment(s) as "
                            tag
                            " on "
                            layer-name
                            " with StableID "
                            stable-id
                            "."
                          )
                        )
                        (${helperPrefix}-batch-log
                          (strcat "PIPE_RUN|" stable-id "|" tag "|" layer-name)
                        )
                        (setq run-index (1+ run-index))
                      )
                    )
                  )
                )
              )
            )
          )
          (if valid T nil)
        )
      )
    )
  )
)

(defun ${helperPrefix}-manual-reference-calibration-archive (selection / reference reference-name known-length
                                         first-point second-point measured ratio old-osmode
                                         check-first check-second checked-length error-percent
                                         cross-answer cross-reference cross-name cross-length
                                         cross-first cross-second cross-measured cross-error
                                         cross-options cross-prompt)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (setq *p2dwg-effective-scale* scaleFactor)
  (initget "Instrument12 Valve6 Valve3 No")
  (setq reference
    (getkword
      (strcat
        "\\nChoose a standard symbol side to calibrate this page: "
        "[Instrument12/Valve6/Valve3/No] <No>: "
      )
    )
  )
  (cond
    ((= (strcase (if reference reference "No")) "INSTRUMENT12")
      (setq reference-name "INSTRUMENT_12X12")
      (setq known-length 12.0))
    ((= (strcase (if reference reference "No")) "VALVE6")
      (setq reference-name "VALVE_6MM_LONG_SIDE")
      (setq known-length 6.0))
    ((= (strcase (if reference reference "No")) "VALVE3")
      (setq reference-name "VALVE_3MM_SHORT_SIDE")
      (setq known-length 3.0))
  )
  (if (null reference-name)
    (progn
      (setq *p2dwg-scale-status* "UNVERIFIED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_UNVERIFIED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|NO_STANDARD_REFERENCE"))
      (p2dwg-raise
        "Choose an actual 12 mm instrument side or 6/3 mm valve side. This page was not saved.")
    )
  )
  (prompt
    (strcat "\\nUsing " reference-name " = " (rtos known-length 2 2)
      " mm. Pick that exact side in the imported PDF geometry."))
  (setq old-osmode (getvar "OSMODE"))
  (setvar "OSMODE" 1)
  (setq first-point
    (getpoint "\\nSnap to the first end of the selected standard side: ")
  )
  (if first-point
    (setq second-point
      (getpoint first-point "\\nSnap to the second end of that side: ")
    )
  )
  (setvar "OSMODE" old-osmode)
  (if (or (null first-point) (null second-point))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*) "|CALIBRATION_INPUT"))
      (p2dwg-raise "Scale calibration was cancelled. This page was not saved.")
    )
  )
  (setq measured (distance first-point second-point))
  (if (<= measured 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*) "|INVALID_MEASUREMENT"))
      (p2dwg-raise "Scale calibration needs a measurable symbol side.")
    )
  )
  (setq ratio (/ known-length measured))
  (command "_.SCALE" selection "" '(0.0 0.0 0.0) ratio)
  (setq scaleFactor (* scaleFactor ratio))
  (setq *p2dwg-effective-scale* scaleFactor)
  (prompt
    (strcat "\\nOne uniform scale was applied to imported PDF geometry only."
      " The project title block is unchanged; equipment keeps its source proportions."
      "\\nRe-pick the same standard side to verify it."))
  (setq old-osmode (getvar "OSMODE"))
  (setvar "OSMODE" 1)
  (setq check-first
    (getpoint "\\nRe-pick the first end of that standard side: ")
  )
  (if check-first
    (setq check-second
      (getpoint check-first "\\nRe-pick the second end: ")
    )
  )
  (setvar "OSMODE" old-osmode)
  (if (or (null check-first) (null check-second))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*) "|VERIFY_INPUT"))
      (p2dwg-raise "Scale verification was cancelled. This page was not saved.")
    )
  )
  (setq checked-length (distance check-first check-second))
  (if (<= checked-length 0.0)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*) "|ZERO_REMEASUREMENT"))
      (p2dwg-raise "Scale verification could not measure the symbol side. This page was not saved.")
    )
  )
  (setq error-percent
    (* 100.0 (/ (abs (- checked-length known-length)) known-length))
  )
  (if (> error-percent 0.5)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|PRIMARY=" reference-name "|ERROR_PERCENT=" (rtos error-percent 2 4)))
      (p2dwg-raise
        (strcat "Scale verification missed the 0.5% tolerance ("
          (rtos error-percent 2 4) "%). This page was not saved.")
    )
  )
  )
  (${helperPrefix}-batch-log
    (strcat "SCALE_PRIMARY_REFERENCE|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
      "|REFERENCE=" reference-name
      "|KNOWN_MM=" (rtos known-length 2 4)
      "|REMEASURED_MM=" (rtos checked-length 2 4)
      "|ERROR_PERCENT=" (rtos error-percent 2 4)))

  ; If the other standard category is also present, use it as an independent
  ; cross-check. Never apply a second scale based on that check.
  (if (= reference-name "INSTRUMENT_12X12")
    (progn
      (setq cross-options "Valve6 Valve3 No")
      (setq cross-prompt
        "\\nIs a 6x3 mm valve also visible for cross-check? [Valve6/Valve3/No] <No>: ")
    )
    (progn
      (setq cross-options "Instrument12 No")
      (setq cross-prompt
        "\\nIs a 12x12 mm instrument visible for cross-check? [Instrument12/No] <No>: ")
    )
  )
  (initget cross-options)
  (setq cross-answer (getkword cross-prompt))
  (cond
    ((= (strcase (if cross-answer cross-answer "No")) "INSTRUMENT12")
      (setq cross-name "INSTRUMENT_12X12")
      (setq cross-length 12.0))
    ((= (strcase (if cross-answer cross-answer "No")) "VALVE6")
      (setq cross-name "VALVE_6MM_LONG_SIDE")
      (setq cross-length 6.0))
    ((= (strcase (if cross-answer cross-answer "No")) "VALVE3")
      (setq cross-name "VALVE_3MM_SHORT_SIDE")
      (setq cross-length 3.0))
  )
  (if cross-name
    (progn
      (prompt
        (strcat "\\nCross-check " cross-name " = " (rtos cross-length 2 2)
          " mm. Pick its exact side in the imported PDF geometry."))
      (setq old-osmode (getvar "OSMODE"))
      (setvar "OSMODE" 1)
      (setq cross-first
        (getpoint "\\nSnap to the first end of the cross-check side: ")
      )
      (if cross-first
        (setq cross-second
          (getpoint cross-first "\\nSnap to the second end of that side: ")
        )
      )
      (setvar "OSMODE" old-osmode)
      (if (or (null cross-first) (null cross-second))
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${helperPrefix}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_INPUT|" cross-name))
          (p2dwg-raise "The standard cross-check was cancelled. This page was not saved.")
        )
      )
      (setq cross-measured (distance cross-first cross-second))
      (if (<= cross-measured 0.0)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${helperPrefix}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ZERO_LENGTH|" cross-name))
          (p2dwg-raise "The standard cross-check could not measure the symbol side.")
        )
      )
      (setq cross-error
        (* 100.0 (/ (abs (- cross-measured cross-length)) cross-length))
      )
      (${helperPrefix}-batch-log
        (strcat "SCALE_REFERENCE_CROSSCHECK|SOURCE_${token}.pdf|"
          (itoa *p2dwg-source-page*) "|REFERENCE=" cross-name
          "|KNOWN_MM=" (rtos cross-length 2 4)
          "|REMEASURED_MM=" (rtos cross-measured 2 4)
          "|ERROR_PERCENT=" (rtos cross-error 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (if (> cross-error 0.5)
        (progn
          (setq *p2dwg-scale-status* "FAILED")
          (${helperPrefix}-batch-log
            (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
              "|CROSSCHECK_ERROR_PERCENT=" (rtos cross-error 2 4)))
          (p2dwg-raise
            (strcat "The valve/instrument standards disagree by "
              (rtos cross-error 2 4)
              "%. No second scale was applied; this page was not saved.")
        )
      )
      )
    )
    (${helperPrefix}-batch-log
      (strcat "SCALE_REFERENCE_CROSSCHECK_SKIPPED|SOURCE_${token}.pdf|"
        (itoa *p2dwg-source-page*) "|OTHER_STANDARD_NOT_PRESENT"))
  )
  (setq *p2dwg-scale-status* "PLAN_VERIFIED")
  (${helperPrefix}-batch-log
    (strcat "SCALE_PLAN_VERIFIED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
      "|REFERENCE=" reference-name
      "|KNOWN_MM=" (rtos known-length 2 4)
      "|REMEASURED_MM=" (rtos checked-length 2 4)
      "|ERROR_PERCENT=" (rtos error-percent 2 4)
      "|TOLERANCE_PERCENT=0.5"
      "|EFFECTIVE_SCALE=" (rtos scaleFactor 2 8)))
  (prompt
    (strcat "\\nScale VERIFIED with " reference-name ": "
      (rtos checked-length 2 4) " mm against "
      (rtos known-length 2 4) " mm; error "
      (rtos error-percent 2 4) "% (tolerance 0.5%)."))
  T
)

(defun ${helperPrefix}-calibrate-import (selection scaleFactor scaleMode
                                         pageWidthMm pageHeightMm targetWidthMm targetHeightMm /
                                         beforeBounds afterBounds beforeWidth beforeHeight
                                         afterWidth afterHeight widthRatio heightRatio
                                         expectedWidth expectedHeight
                                         scaleError widthError heightError outsideError
                                         widthFillError heightFillError frameWidthError frameHeightError
                                         result
                                         targetBounds targetMinX targetMinY targetMaxX targetMaxY
                                         frameWidth frameHeight frameTolerance pageOrigin
                                         targetPageMin targetPageMinX targetPageMinY
                                         targetPageMaxX targetPageMaxY
                                         moveResult)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (cond
    ((/= (strcase scaleMode) "FIXED_SHEET_SIZE")
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=FIXED_SHEET_PLAN_MISSING|MODE=" scaleMode))
      (p2dwg-raise "Automatic scale failed: no valid PDF page-size plan. No block placement or DWG save was attempted."))
    ((or (<= scaleFactor 0.0) (<= pageWidthMm 0.0) (<= pageHeightMm 0.0)
         (/= targetWidthMm 841.0) (/= targetHeightMm 594.0))
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=INVALID_FIXED_SHEET_INPUT"))
      (p2dwg-raise "Automatic scale failed: invalid scale or nonstandard sheet dimensions. No block placement or DWG save was attempted."))
  )
  (if (or (null selection) (= (sslength selection) 0))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PDFIMPORT_EMPTY"))
      (p2dwg-raise "Automatic scale failed: PDFIMPORT returned no geometry."))
  )
  ; PDFIMPORT inserts the page at the requested origin in native PDF-inch
  ; units. Use the manifest scale from page dimensions, not content extents.
  (setq expectedWidth (/ (* pageWidthMm scaleFactor) 25.4)
        expectedHeight (/ (* pageHeightMm scaleFactor) 25.4)
        frameTolerance 0.005
        pageOrigin '(0.0 0.0 0.0)
        targetBounds (p2dwg-title-block-bounds))
  (if (null targetBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_BOUNDS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: the single approved title-block XREF could not be measured."))
  )
  (setq beforeBounds (${helperPrefix}-selection-bounds selection))
  (if (null beforeBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PRE_SCALE_EXTENTS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale failed: imported drawing extents could not be measured."))
  )
  (setq beforeWidth (- (nth 2 beforeBounds) (nth 0 beforeBounds))
        beforeHeight (- (nth 3 beforeBounds) (nth 1 beforeBounds))
        targetMinX (nth 0 targetBounds)
        targetMinY (nth 1 targetBounds)
        targetMaxX (nth 2 targetBounds)
        targetMaxY (nth 3 targetBounds)
         frameWidth (- targetMaxX targetMinX)
         frameHeight (- targetMaxY targetMinY))
  (if (or (<= beforeWidth 0.000001) (<= beforeHeight 0.000001))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=DEGENERATE_PRE_SCALE_EXTENTS"))
      (p2dwg-raise "Automatic scale failed: imported drawing has zero-width or zero-height extents."))
  )
  (setq frameWidthError (/ (abs (- frameWidth targetWidthMm)) targetWidthMm)
        frameHeightError (/ (abs (- frameHeight targetHeightMm)) targetHeightMm))
  (if (or (> frameWidthError frameTolerance)
          (> frameHeightError frameTolerance))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_XREF_DOES_NOT_MATCH_FIXED_SHEET"
          "|XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|REQUIRED_SHEET_MM=841x594"
          "|TOLERANCE_PERCENT=0.5"))
      (p2dwg-raise "Automatic scale failed: the title-block XREF does not match the fixed 841x594 mm sheet."))
  )
  (setq widthFillError (/ (abs (- expectedWidth frameWidth)) frameWidth)
        heightFillError (/ (abs (- expectedHeight frameHeight)) frameHeight))
  (if (or (<= expectedWidth 0.000001)
          (<= expectedHeight 0.000001)
          (> expectedWidth (* frameWidth (+ 1.0 frameTolerance)))
          (> expectedHeight (* frameHeight (+ 1.0 frameTolerance)))
          (> (min widthFillError heightFillError) frameTolerance))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PDF_PAGE_PLAN_NOT_FIT_TO_TITLE_BLOCK"
          "|SCALED_PDF_PAGE_MM=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
          "|XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|TOLERANCE_PERCENT=0.5"))
      (p2dwg-raise "Automatic scale failed: the PDF page-size plan does not fit the fixed title-block frame."))
  )
  ; Center nonstandard page ratios inside the landscape A1 frame while
  ; retaining the page margins and a single uniform scale.
  (setq targetPageMinX (+ targetMinX (/ (- frameWidth expectedWidth) 2.0))
        targetPageMinY (+ targetMinY (/ (- frameHeight expectedHeight) 2.0))
        targetPageMaxX (+ targetPageMinX expectedWidth)
        targetPageMaxY (+ targetPageMinY expectedHeight)
        targetPageMin (list targetPageMinX targetPageMinY 0.0)
        *p2dwg-target-page-rect*
          (list targetPageMinX targetPageMinY expectedWidth expectedHeight))
  (setq result
    (vl-catch-all-apply 'vl-cmdf
      (list "_.SCALE" selection "" pageOrigin scaleFactor)))
  (if (vl-catch-all-error-p result)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=UNIFORM_SCALE_COMMAND_FAILED"))
      (p2dwg-raise "Automatic uniform scale command failed. No block placement or DWG save was attempted."))
  )
  (setq moveResult
    (vl-catch-all-apply 'vl-cmdf
      (list "_.MOVE" selection "" pageOrigin targetPageMin)))
  (if (vl-catch-all-error-p moveResult)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=PAGE_ALIGNMENT_TO_TITLE_BLOCK_FAILED"))
      (p2dwg-raise "Automatic page alignment to the title-block XREF failed. No block placement or DWG save was attempted."))
  )
  (setq afterBounds (${helperPrefix}-selection-bounds selection))
  (if (null afterBounds)
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=POST_SCALE_EXTENTS_UNAVAILABLE"))
      (p2dwg-raise "Automatic scale verification failed: post-scale extents could not be measured."))
  )
  (setq afterWidth (- (nth 2 afterBounds) (nth 0 afterBounds))
        afterHeight (- (nth 3 afterBounds) (nth 1 afterBounds))
        widthRatio (/ afterWidth beforeWidth)
        heightRatio (/ afterHeight beforeHeight)
        widthError (/ (abs (- widthRatio scaleFactor)) scaleFactor)
        heightError (/ (abs (- heightRatio scaleFactor)) scaleFactor)
        outsideError
          (max
            0.0
            (/ (- targetPageMinX (nth 0 afterBounds)) frameWidth)
            (/ (- targetPageMinY (nth 1 afterBounds)) frameHeight)
            (/ (- (nth 2 afterBounds) targetPageMaxX) frameWidth)
            (/ (- (nth 3 afterBounds) targetPageMaxY) frameHeight))
        scaleError
          (max widthError heightError outsideError))
  (if (or (<= afterWidth 0.000001) (<= afterHeight 0.000001)
          (> scaleError 0.005))
    (progn
      (setq *p2dwg-scale-status* "FAILED")
      (${helperPrefix}-batch-log
        (strcat "SCALE_FAILED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
          "|REASON=TITLE_BLOCK_FRAME_ALIGNMENT_VERIFICATION_FAILED"
          "|EXPECTED_FACTOR=" (rtos scaleFactor 2 8)
          "|TARGET_FRAME=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
          "|SCALED_PDF_PAGE=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
          "|X_FACTOR=" (rtos widthRatio 2 8)
          "|Y_FACTOR=" (rtos heightRatio 2 8)
          "|CONTENT_OUTSIDE_PAGE_ERROR=" (rtos (* outsideError 100.0) 2 4)
          "|ERROR_PERCENT=" (rtos (* scaleError 100.0) 2 4)))
      (p2dwg-raise "Automatic scale verification failed: imported geometry did not preserve PDF page scale or fit its sheet."))
  )
  (setq *p2dwg-effective-scale* scaleFactor
        *p2dwg-scale-status* "APPLIED")
  (${helperPrefix}-batch-log
    (strcat "SCALE_APPLIED|SOURCE_${token}.pdf|" (itoa *p2dwg-source-page*)
      "|METHOD=PDF_PAGE_DIMENSIONS|FACTOR=" (rtos scaleFactor 2 10)
      "|TARGET_SHEET_MM=841x594"
      "|TARGET_XREF_FRAME_MM=" (rtos frameWidth 2 4) "x" (rtos frameHeight 2 4)
      "|PAGE_PLAN_MM=" (rtos expectedWidth 2 4) "x" (rtos expectedHeight 2 4)
      "|PDFIMPORT_ORIGIN=(0,0,0)|PLACED_PAGE_MIN=" (vl-princ-to-string targetPageMin)
      "|FIT_MODE=PAGE_SIZE_UNIFORM_CENTERED"
      "|X_FACTOR=" (rtos widthRatio 2 8) "|Y_FACTOR=" (rtos heightRatio 2 8)
      "|EXTENTS_BEFORE=" (vl-princ-to-string beforeBounds)
      "|EXTENTS_AFTER=" (vl-princ-to-string afterBounds)))
  T
)

(defun ${helperPrefix}-cloud-vertices (min-x min-y max-x max-y / step-x step-y
                                       index vertices)
  (setq step-x (/ (- max-x min-x) 8.0))
  (setq step-y (/ (- max-y min-y) 8.0))
  (setq index 0)
  (setq vertices nil)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list (+ min-x (* step-x index)) min-y))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list max-x (+ min-y (* step-y index))))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list (- max-x (* step-x index)) max-y))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  (setq index 0)
  (repeat 8
    (setq vertices
      (append vertices
        (list (cons 10 (list min-x (- max-y (* step-y index))))
              (cons 42 -0.35)))
    )
    (setq index (1+ index))
  )
  vertices
)

(defun ${helperPrefix}-make-review-cloud (bounds item category block / min-x min-y
                                           max-x max-y padding cloud)
  (setq min-x (nth 0 bounds))
  (setq min-y (nth 1 bounds))
  (setq max-x (nth 2 bounds))
  (setq max-y (nth 3 bounds))
  (setq padding (* 0.12 (max (- max-x min-x) (- max-y min-y))))
  (if (< padding 1.0) (setq padding 1.0))
  (setq min-x (- min-x padding))
  (setq min-y (- min-y padding))
  (setq max-x (+ max-x padding))
  (setq max-y (+ max-y padding))
  (${helperPrefix}-ensure-layer "PID-REVIEW-CLOUD" 1 35 "CONTINUOUS")
  (setq cloud
    (entmakex
      (append
        (list
          '(0 . "LWPOLYLINE")
          '(100 . "AcDbEntity")
          '(8 . "PID-REVIEW-CLOUD")
          '(62 . 1)
          '(370 . 35)
          '(100 . "AcDbPolyline")
          '(90 . 32)
          '(70 . 1)
        )
        (${helperPrefix}-cloud-vertices min-x min-y max-x max-y)
      )
    )
  )
  (${helperPrefix}-tag-page-entity cloud)
  (${helperPrefix}-tag-review-entity cloud "RED_REVISION_CLOUD" item category block)
  cloud
)

(defun ${helperPrefix}-category-for-source-layer (source-layer / suffix)
  (setq suffix
    (if source-layer (${helperPrefix}-source-layer-suffix source-layer) nil))
  (cond
    ((equal suffix "EQUIP") "equipment")
    ((equal suffix "INST") "instrument")
    ((equal suffix "PIPE_INLINE") "inline component")
    (T nil)
  )
)

(defun ${helperPrefix}-choose-approved-symbol (category / options index choice mask-note)
  (setq options
    (vl-remove-if-not
      '(lambda (entry) (= (strcase (car entry)) (strcase category)))
      *p2dwg-approved-symbols*
    )
  )
  (if options
    (progn
      (prompt (strcat "\\nApproved Legends Library " category " blocks:"))
      (setq index 1)
      (foreach choice options
        (setq mask-note
        (if (nth 4 choice)
            "  [Reviewed body mask]"
            ""
          )
        )
        (prompt
          (strcat "\\n  " (itoa index) ") " (cadr choice)
            "  [Layer: " (nth 3 choice) "]" mask-note)
        )
        (setq index (1+ index))
      )
      (prompt "\\n  0) Keep the PDF source visible; skip this item")
      (initget 4)
      (setq index (getint "\\nChoose the matching approved block [0 to skip]: "))
      (if (and index (> index 0) (<= index (length options)))
        (nth (1- index) options)
        nil
      )
    )
    (progn
      (prompt (strcat "\\nNo approved " category " block is available for this discipline and project."))
      nil
    )
  )
)

(defun ${helperPrefix}-review-unsupported (imported / answer selection bounds index entity
                                            selection-index category block-name target-layer
                                            center fallback item choice source-path mask-boundary
                                            wipeout block-asset-id exact-match-answer
                                              exact-match-confirmed required-fonts source-layer source-layers
                                             rotation identity-confirmed overlay-answer ede-record stable-id
                                              attribute-plan candidate-id order-result)
  (${helperPrefix}-prepare-source-layer-review)
  (${helperPrefix}-ensure-layer "PID-PROVISIONAL-FALLBACK" 1 35 "CONTINUOUS")
  (initget "Yes No")
  (setq answer
    (getkword
      "\\nDo you want to replace any PDF-imported symbols with approved Legends Library blocks on this page? [Yes/No] <No>: "
    )
  )
  (if (null answer) (setq answer "No"))
  (progn
      (${helperPrefix}-batch-log
        (strcat "BLOCK_REVIEW_STARTED|" *p2dwg-source-alias* "|"
          (itoa *p2dwg-source-page*) "|MODE=OPERATOR_CONFIRMED"))
      (setq index 1)
      (if (= (strcase answer) "YES")
        (progn
          (prompt
            "\\nSelect only the source geometry and fills for ONE symbol at a time. You may select entities from multiple PDF_ layers; do not include neighboring items or labels. Use Enter when finished."
          )
          (setq selection T)
          (while selection
            (${helperPrefix}-prepare-source-layer-review)
            (setq selection (ssget))
            (if selection
              (progn
                ; Text has its own confirmation/attribute association path.
                (setq selection (${helperPrefix}-geometry-only-selection selection))
                (setq source-layers (${helperPrefix}-selection-source-layers selection))
                (setq bounds
                  (if (and source-layers (${helperPrefix}-source-selection-p selection imported))
                    (${helperPrefix}-selection-bounds selection)
                    nil))
                (if (null bounds)
                  (prompt "\\nSelect only live PDF_ source entities from this page, including any fills that belong to this one symbol. The selection was not changed.")
                  (progn
                    (setq wipeout nil stable-id nil ede-record nil)
                    (setq category
                      (${helperPrefix}-category-for-source-layers source-layers))
                    (if (null category)
                      (progn
                        (prompt
                          (strcat
                            "\\nSelected PDF layer names do not identify the symbol category: "
                            (vl-princ-to-string source-layers)
                            ". Choose by the visible item only if you are sure."))
                        (setq category (${helperPrefix}-choose-source-category))
                      )
                    )
                    (setq source-layer
                      (if category
                        (${helperPrefix}-source-layer-for-category category)
                        nil))
                    (if category
                      (setq choice (${helperPrefix}-choose-approved-symbol category))
                      (progn
                        (setq category "unclassified")
                        (setq choice nil)
                        (prompt "\\nCategory was not confirmed. No block was inserted and all selected PDF source stayed visible.")
                      )
                    )
                    (setq block-name (if choice (cadr choice) ""))
                    (setq source-path (if choice (nth 2 choice) ""))
                    (setq target-layer (if choice (nth 3 choice) ""))
                    (setq mask-boundary (if choice (nth 4 choice) nil))
                    (setq block-asset-id (if choice (nth 5 choice) nil))
                    (setq required-fonts (if choice (nth 6 choice) nil))
                    (if choice
                      (${helperPrefix}-batch-log
                        (strcat "BLOCK_SELECTION_CONFIRMED|" *p2dwg-source-alias* "|"
                          (itoa *p2dwg-source-page*) "|CATEGORY=" category
                          "|BLOCK=" block-asset-id "|" block-name "|" target-layer))
                    )
                    (setq item
                      (strcat
                        "REV-${String(documentNumber).padStart(2, '0')}-"
                        (${helperPrefix}-pad-page index)
                      )
                    )
                    (${helperPrefix}-record-mapping selection "CANDIDATE" item nil)
                    (setq exact-match-confirmed nil)
                    (if choice
                      (progn
                        (initget "Yes No")
                        (setq exact-match-answer
                          (getkword
                            (strcat
                              "\\nDoes this approved block exactly match item "
                              item
                              "? [Yes/No] <No>: "
                            )
                          )
                        )
                        (setq exact-match-confirmed
                          (= (strcase (if exact-match-answer exact-match-answer "No")) "YES")
                        )
                      )
                    )
                    (setq identity-confirmed exact-match-confirmed)
                    (setq exact-match-confirmed nil)
                    (setq center
                      (list
                        (/ (+ (nth 0 bounds) (nth 2 bounds)) 2.0)
                        (/ (+ (nth 1 bounds) (nth 3 bounds)) 2.0)
                        0.0
                      )
                    )
                    (setq fallback nil)
                    (if (and choice source-path)
                      (progn
                        (setq source-path
                          (strcat *p2dwg-batch-directory* "\\\\" source-path)
                        )
                        (cond
                          ((or (= target-layer "") (not (tblsearch "LAYER" target-layer)))
                            (${helperPrefix}-batch-log
                              (strcat "FAILED: approved target layer is unavailable|"
                                block-asset-id "|" target-layer))
                            (prompt "\\nThe approved target layer is not available. Source geometry will be preserved and clouded.")
                          )
                          ((not (findfile source-path))
                            (${helperPrefix}-batch-log
                              (strcat "FAILED: approved block source is missing|" block-asset-id "|" source-path))
                            (prompt "\\nThe approved block DXF/DWG is missing from the runner folder. Source geometry will be preserved and clouded.")
                          )
                          ((and source-layer
                                (not (${helperPrefix}-source-target-layer-compatible-p source-layer target-layer)))
                            (${helperPrefix}-batch-log
                              (strcat "FAILED: incompatible source/approved layer|" source-layer "|" target-layer))
                            (prompt "\\nThe approved target layer is incompatible with this PDF source layer. Source stays visible for review.")
                          )
                          (T
                            (setq rotation (getangle "\\nApproved block rotation angle <0>: "))
                            (if (null rotation) (setq rotation 0.0))
                            (setq fallback
                              (${helperPrefix}-insert-approved-block
                                currentDoc source-path center bounds rotation target-layer block-name block-asset-id required-fonts
                              )
                            )
                            (if (not fallback)
                              (prompt
                                "\\nCould not insert a verified Block Reference on the approved layer. Any failed insert was removed; source geometry will be preserved and clouded."
                              )
                            )
                          )
                        )
                      )
                    )
                    (if (and fallback mask-boundary)
                      (progn
                        (setq wipeout
                          (${helperPrefix}-make-valve-wipeout mask-boundary fallback target-layer)
                        )
                        (if wipeout
                          (progn
                            (${helperPrefix}-tag-page-entity wipeout)
                            (${helperPrefix}-tag-review-entity
                              wipeout "VALVE_BODY_WIPEOUT" item category block-name
                            )
                            (setq order-result
                              (vl-catch-all-apply
                                'vl-cmdf
                                (list "_.DRAWORDER" fallback "" "_F")))
                            (if (vl-catch-all-error-p order-result)
                              (progn
                                (if (entget wipeout) (entdel wipeout))
                                (setq wipeout nil)
                                (if (entget fallback) (entdel fallback))
                                (setq fallback nil)
                                (prompt
                                  "\\nCould not confirm the valve mask/block draw order. Both temporary objects were removed; PDF source remains visible.")
                              )
                            )
                          )
                          (progn
                            (entdel fallback)
                            (setq fallback nil)
                            (prompt
                              "\\nValve Wipeout creation failed. The fallback was removed; source geometry will be preserved and clouded."
                            )
                          )
                        )
                      )
                    )
                    (if (and fallback identity-confirmed source-layer)
                      (progn
                        (initget "Yes No")
                        (setq overlay-answer
                          (getkword
                            "\\nConfirm the preview's identity, position, rotation, scale, and actual shape coverage; only this selected PDF item is replaced? [Yes/No] <No>: "))
                        (if (= (strcase (if overlay-answer overlay-answer "No")) "YES")
                          (progn
                            (setq ede-record (${helperPrefix}-choose-ede-record source-layer))
                            (if ede-record
                              (progn
                                (setq stable-id (strcase (car ede-record)))
                                 (setq candidate-id
                                   (strcat *p2dwg-source-alias* "#" (itoa *p2dwg-source-page*)
                                     ":" (cdr (assoc 5 (entget (ssname selection 0))))))
                                (setq exact-match-confirmed
                                  (${helperPrefix}-archive-replaced-source
                                    selection source-layer stable-id (nth 1 ede-record)
                                    fallback block-asset-id target-layer rotation wipeout))
                                 (if exact-match-confirmed
                                   (progn
                                     ; Body placement is independently verified first.
                                     ; Label width must never become a geometry-fit signal.
                                     (setq attribute-plan
                                       (${helperPrefix}-prepare-attributes fallback ede-record bounds imported
                                         block-asset-id candidate-id))
                                     (${helperPrefix}-commit-attributes attribute-plan fallback ede-record block-asset-id candidate-id))
                                   (progn
                                     (${helperPrefix}-attribute-summary fallback ede-record block-asset-id candidate-id "NEEDS_REVIEW")))
                              )
                            )
                          )
                        )
                      )
                    )
                    ; A provisional mask must never obscure unvalidated source.
                    (if (and wipeout (not exact-match-confirmed))
                      (progn
                        (if (entget wipeout) (entdel wipeout))
                        (setq wipeout nil)))
                    (if fallback
                      (progn
                        (${helperPrefix}-tag-page-entity fallback)
                        (${helperPrefix}-tag-review-entity
                          fallback
                          (if exact-match-confirmed
                            "CONFIRMED_BLOCK_MAPPING"
                            "PROVISIONAL_SAME_CATEGORY_FALLBACK"
                          )
                          item category block-name
                        )
                        (${helperPrefix}-record-mapping
                          (ssadd fallback)
                          (if exact-match-confirmed "CONFIRMED" "NEEDS_REVIEW")
                          item block-asset-id
                        )
                        (prompt
                          (strcat
                            "\\nApproved Block Reference inserted on layer "
                            target-layer
                            (if exact-match-confirmed
                              ". Replacement validated. Only its selected source entities are archived OFF + LOCKED; originals are retained for save/close/reopen validation."
                              ". Mapping remains provisional for review; original geometry is retained."
                            )
                          )
                        )
                      )
                    )
                    (${helperPrefix}-record-mapping
                      selection
                      (cond
                        ((and exact-match-confirmed fallback) "MATCHED")
                        ((or choice exact-match-confirmed) "NEEDS_REVIEW")
                        (T "UNMATCHED")
                      )
                      item
                      block-asset-id
                    )
                    ; Archive links already persist on successful sources. Do not
                    ; attempt extra edits on their now-locked archive layer.
                    (setq entity nil)
                    (setq selection-index 0)
                    (while (< selection-index (sslength selection))
                      (setq entity (ssname selection selection-index))
                      (if (not exact-match-confirmed)
                        (${helperPrefix}-tag-review-entity
                          entity "UNSUPPORTED_SOURCE_RETAINED" item category block-name))
                      (setq selection-index (1+ selection-index))
                    )
                    (if (not (and exact-match-confirmed fallback))
                      (${helperPrefix}-make-review-cloud
                        bounds item category (if fallback block-name "")
                      )
                    )
                    (setq index (1+ index))
                  )
                )
              )
            )
          )
        )
        (${helperPrefix}-batch-log
          (strcat "BLOCK_REVIEW_SKIPPED|" *p2dwg-source-alias* "|"
            (itoa *p2dwg-source-page*) "|STATUS=OPERATOR_NO"))
      )
      (initget "Yes No")
      (setq answer
        (getkword
          "\\nConfirm PDF symbols were reviewed; uncertain items remain visible or clouded for review? [Yes/No]: "
        )
      )
      (= (strcase (if answer answer "No")) "YES")
  )
)

${createApprovedBlockReview(helperPrefix)}
${createCadTextCore(helperPrefix)}
${createCadTextSnapshot(helperPrefix)}
${createCadBlockAttributes(helperPrefix)}
${createCadTextReview(helperPrefix)}
${createCadPdfLayerNormalization(helperPrefix, pdfLayerAliases)}
${createCadPageExecution(documentNumber, pageCount, basic)}
`;
  const legacyManualCalibrationStart = generatedScript.indexOf(
    `(defun ${helperPrefix}-manual-reference-calibration-archive`,
  );
  const automaticCalibrationStart = generatedScript.indexOf(
    `(defun ${helperPrefix}-calibrate-import`,
  );
  if (legacyManualCalibrationStart < 0 ||
      automaticCalibrationStart < legacyManualCalibrationStart) {
    return generatedScript;
  }
  return `${generatedScript.slice(0, legacyManualCalibrationStart)}${generatedScript.slice(automaticCalibrationStart)}`;
}

function batchRunner(jobs: PdfPageJob[], projectTitleBlock: RunnerTitleBlockAsset | undefined, runId: string): string {
  const documents: CadBatchSource[] = jobs.map((job, index) => {
    const documentNumber = index + 1;
    return {
      documentNumber,
      sourceId: job.sourceId ?? `SOURCE_${String(documentNumber).padStart(2, '0')}`,
      sourceFile: `SOURCE_${String(documentNumber).padStart(2, '0')}.pdf`,
      sourceName: job.sourceName ?? `PDF ${documentNumber}`,
      sha256: job.sourceHash ?? '',
      pageCount: job.pageCount,
      pageDrawingNames: job.pageDrawingNames,
    };
  });
  const pageScales: CadPageScaleAssignment[] = jobs.flatMap((job, index) =>
    (job.pageSizesPoints ?? []).flatMap((pageSize, pageIndex) => {
      const plan = planPdfPageScale(pageSize);
      if (!plan || !verifyPdfPageScalePlan(pageSize, plan).valid) return [{
        documentNumber: index + 1,
        pageNumber: pageIndex + 1,
        scaleFactor: 1,
        method: 'FIXED_SHEET_SIZE',
        pageWidthMm: 0,
        pageHeightMm: 0,
        targetWidthMm: 841,
        targetHeightMm: 594,
      }];
      return [{
        documentNumber: index + 1,
        pageNumber: pageIndex + 1,
        scaleFactor: plan.scaleFactor,
        method: plan.method,
        pageWidthMm: plan.pageWidthMm,
        pageHeightMm: plan.pageHeightMm,
        targetWidthMm: plan.targetWidthMm,
        targetHeightMm: plan.targetHeightMm,
      }];
    }),
  );
  return createCadBatchController(
    documents,
    Boolean(projectTitleBlock),
    runId,
    pageScales,
  );
}

function verifyBatchPowerShell(): string {
  return `param(
  [Parameter(Mandatory=$true)][int]$ExpectedCount,
  [Parameter(Mandatory=$true)][string]$ExpectedRunnerBuildVersion
)
$ErrorActionPreference = 'Stop'
try {
  $manifestPath = Join-Path $PSScriptRoot 'batch_manifest.json'
  $verifiedHashesPath = Join-Path $PSScriptRoot 'VERIFIED_SOURCE_HASHES.txt'
  if (Test-Path -LiteralPath $verifiedHashesPath -PathType Leaf) {
    Remove-Item -LiteralPath $verifiedHashesPath -Force
  }
  if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) { throw 'batch_manifest.json is missing' }
  $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
  if ($manifest.schemaVersion -ne 1) { throw 'Unsupported batch manifest schema' }
  if ([string]$manifest.runnerBuildVersion -cne $ExpectedRunnerBuildVersion) {
    throw "Runner build mismatch. Expected $ExpectedRunnerBuildVersion; manifest has $($manifest.runnerBuildVersion). Extract a fresh complete ZIP."
  }
  $entries = @($manifest.pdfs)
  if ($entries.Count -ne $ExpectedCount) { throw 'Manifest PDF count does not match the runner queue' }
  $seenIds = @{}
  $verifiedHashes = @()
  $hashOverrideCount = 0
  for ($index = 0; $index -lt $entries.Count; $index++) {
    $entry = $entries[$index]
    $expectedFile = 'SOURCE_{0:D2}.pdf' -f ($index + 1)
    if ($entry.sourceFile -cne $expectedFile) { throw "Unexpected source filename at position $($index + 1)" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.sourceId)) { throw "Source ID is missing for $expectedFile" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.originalName)) { throw "Original alias/name is missing for $expectedFile" }
    if ([string]::IsNullOrWhiteSpace([string]$entry.originalAlias)) { throw "Original alias is missing for $expectedFile" }
    if ($seenIds.ContainsKey([string]$entry.sourceId)) { throw "Duplicate source ID: $($entry.sourceId)" }
    $seenIds[[string]$entry.sourceId] = $true
    if ([int]$entry.pageCount -lt 1) { throw "Invalid page count for $expectedFile" }
    if ([string]$entry.sha256 -notmatch '^[A-Fa-f0-9]{64}$') { throw "Invalid SHA-256 for $expectedFile" }
    $sourcePath = Join-Path $PSScriptRoot $expectedFile
    if (-not (Test-Path -LiteralPath $sourcePath -PathType Leaf)) { throw "$expectedFile is missing" }
    $actualHash = (Get-FileHash -LiteralPath $sourcePath -Algorithm SHA256).Hash
    if ($actualHash -ine [string]$entry.sha256) { $hashOverrideCount++ }
    $verifiedHashes += "$expectedFile|$actualHash"
  }
  [System.IO.File]::WriteAllLines($verifiedHashesPath, [string[]]$verifiedHashes, [System.Text.Encoding]::ASCII)
  Write-Output "BATCH_MANIFEST_VERIFIED|PDFS=$($entries.Count)|RUNNER=$($manifest.runnerBuildVersion)|HASH_OVERRIDES=$hashOverrideCount"
  exit 0
} catch {
  if (Test-Path -LiteralPath $verifiedHashesPath -PathType Leaf) {
    Remove-Item -LiteralPath $verifiedHashesPath -Force -ErrorAction SilentlyContinue
  }
  [Console]::Error.WriteLine("BATCH_MANIFEST_FAILED|$($_.Exception.Message)")
  exit 1
}
`;
}

function createBatchFingerprint(jobs: PdfPageJob[], files: ZipFile[]): string {
  // This stable fingerprint detects accidental reuse of a journal for another
  // package; it is not a security signature. PDF bytes use their stored SHA-256.
  const bytesFingerprint = (bytes: Uint8Array) => {
    const seeds = [0x811c9dc5, 0x9e3779b9, 0x85ebca6b, 0xc2b2ae35];
    const primes = [0x01000193, 0x5bd1e995, 0x27d4eb2d, 0x165667b1];
    for (const byte of bytes) {
      for (let lane = 0; lane < seeds.length; lane += 1) {
        seeds[lane] = Math.imul(seeds[lane] ^ byte, primes[lane]) >>> 0;
      }
    }
    return seeds.map((value) => value.toString(16).padStart(8, '0')).join('');
  };
  const jobManifest = jobs.map((job, index) => [
    index + 1,
    job.sourceHash?.toLowerCase() ?? bytesFingerprint(job.pdfBytes),
    job.pageCount,
    job.discipline,
    job.conversionMode ?? 'mapped',
    job.sourceId ?? '',
    job.sourceName ?? '',
    job.originalName ?? '',
    job.projectId ?? '',
    job.titleBlockGroupId ?? '',
    JSON.stringify(job.pageSizesPoints ?? []),
    JSON.stringify(job.pageDrawingNames ?? []),
  ].join('|'));
  const fileManifest: string[] = [];
  for (const file of files) {
    if (file.path === 'RUN_BATCH.lsp' || file.path === 'README_LOCAL_AUTOCAD.txt' || /^SOURCE_\d+\.pdf$/i.test(file.path)) continue;
    fileManifest.push(`${file.path}|${file.content.length}|${bytesFingerprint(file.content)}`);
  }
  const manifest = [
    'LOCAL_AUTOCAD_BATCH_V1',
    `RUNNER_BUILD|${CAD_BATCH_RUNNER_BUILD_VERSION}`,
    ...jobManifest.map((entry) => `JOB|${entry}`),
    ...fileManifest.map((entry) => `FILE|${entry}`),
  ].join('\n');
  return bytesFingerprint(new TextEncoder().encode(manifest));
}

function readme(jobs: PdfPageJob[], hasProjectTitleBlock: boolean): string {
  const pageSummary = jobs
    .map((job, index) => `- PDF ${index + 1} (${job.discipline}): ${job.pageCount} page(s) -> ${job.pageCount} native DWG file(s). Mode: ${job.conversionMode === 'basic' ? 'BASIC_PDF — original PDF geometry and title block; no semantic layer mapping or block replacement. Editable OCR text is separate and review-only.' : 'MAPPED — approved Legends setup, mapping and separate review-only OCR text.'}`)
    .join('\n') + '\n\nOUTPUT NAMES\n' +
    'Page DWGs use automatically detected PDF drawing numbers, not equipment tags.\n' +
    'Duplicate names get a document/page suffix; existing DWGs are never overwritten.\n' +
    'No filename entry or checkbox is required. Unreadable numbers use temporary names marked FALLBACK_REVIEW.\n' +
    `The global tracing-code records ${DEFERRED_GLOBAL_TRACING_CODES.join(', ')} are deferred pending a separate approved tracing source. They are not loaded or replaced with Continuous.\n` +
    'See each PDF pageOutputs entry in batch_manifest.json for the exact filenames.\n';
  const titleBlockInstructions = hasProjectTitleBlock
    ? `PROJECT TITLE BLOCK
- The standalone DWG for the selected PFD/P&ID group is attached as a
  model-space XREF at (0,0,0), rotation 0, scale 1.0. Its source layers are
  retained; no title-block geometry is rescaled by the runner.
- Every PDF in this ZIP uses that one selected group's title block.
- Choose the same output folder for every batch in this PFD/P&ID workspace.
  The first run creates PROJECT_TITLE_BLOCK.dwg once; later runs reuse it only
  when PROJECT_TITLE_BLOCK_SCOPE.txt matches the selected group and discipline.
  A mismatch stops the run without overwriting either file.
- All page DWGs in that folder reference the same relative
  ./PROJECT_TITLE_BLOCK.dwg. Keep the DWG beside the generated pages. The
  scope text file is a local safety marker; do not upload it to iDocs/Fusion.
- Legacy PROJECT_TITLE_BLOCK_NNN.dwg copies are reported in the batch log and
  left untouched. Review or consolidate them manually only after approval.
- Upload each page DWG individually and upload the one shared
  PROJECT_TITLE_BLOCK.dwg once to the matching PFD or P&ID server folder. The
  original uploaded filename is not included in the runner package.
- Use a title-block DWG whose geometry is in model space and uses the intended
  drawing units. Confirm its recorded expected dimensions, actual extents,
  fit, and layers in AutoCAD. The selected title block is not rescaled.

`
    : `PROJECT TITLE BLOCK
- No PFD/P&ID group was selected, so this runner does not attach a project title block.

`;
  if (jobs.every((job) => job.conversionMode === 'basic')) {
    return `BASIC LOCAL AUTOCAD PDF-TO-DWG RUNNER
Runner build: ${CAD_BATCH_RUNNER_BUILD_VERSION}

${pageSummary}

BASIC MODE
- Imports the PDF's editable vector geometry and attaches the selected title block.
- No full mapped Legends setup, custom linetype loading, tracing setup, text
  restyling of imported source entities, EDE attribute linking, or approved
  block replacement runs in this mode.
- Local OCR runs on every page. High-confidence native/OCR text is added as
  editable MTEXT in Arial Narrow on the separate PDF_TEXT_REVIEW layer, which
  starts OFF. Original outlines and imported source text are never hidden or
  deleted; OCR may be inaccurate and must be reviewed before use.
- Approved colours apply only when a PDFIMPORT source layer name matches an
  approved Legends layer. Basic mode does not create or infer semantic layers;
  use Mapped mode for reviewed engineering layer mapping.
- When reviewed valve geometry and body mask boundaries exist, confirmed valves
  receive a polygonal WIPEOUT (WIPEOUTFRAME 0) behind the valve entities without
  trimming or modifying underlying pipe geometry.
- Existing library records and private source drawings are not modified.
- PDF appearance is retained as supported by AutoCAD PDFIMPORT, not guaranteed
  pixel-for-pixel. Raster-only pages cannot become editable CAD in this mode.
- A ZIP download does not mean AutoCAD ran or that a final DWG was verified.

RUN
1. Extract the complete ZIP into a separate folder on Windows.
2. In licensed desktop AutoCAD, start a NEW unsaved blank drawing.
3. APPLOAD RUN_BATCH.lsp, then run PDF2DWGBATCH.
4. Select SOURCE_01.pdf from this folder and choose the output folder/base name.
   If a PDF hash differs, the runner automatically uses the extracted PDF's
   actual hash and records both values; a missing PDF still stops the batch.
5. The runner imports each page, uniformly fits it to the selected 841 x 594 mm
   title-block frame, checks source/page identity, and saves a separate DWG.
   Existing output DWGs are never overwritten. Empty or raster-only imports,
   invalid scale, or failed saves are reported rather than called successful.
6. Check AUTOCAD_BATCH_PROGRESS in the output folder for PDFIMPORT_DONE,
   PDF_TEXT_REVIEW (created/omitted OCR counts),
   SAVEAS_CONFIRMED and any JOB_FAILED reason. Working copies are not final DWGs.
7. Saved pages remain NEEDS_REVIEW because company mapping was not applied.
   Open each final DWG, verify PDF linework, text and scale, then close/reopen it.
   Source/company/client details remain; review before sharing.

${titleBlockInstructions}
Keep the package private: it contains the selected source PDFs and title block.
`;
  }
  return `LOCAL AUTOCAD PDF-TO-DWG RUNNER
 ---------------------------------
Runner build: ${CAD_BATCH_RUNNER_BUILD_VERSION}

This package contains the selected source PDFs and AutoLISP helpers. It does
not contain pre-generated DWG files. The ZIP is prepared in your browser and
is not uploaded to the app. Keep it private because it contains source PDFs.

${pageSummary}

PDF TEXT
- Outlined letters remain unchanged vector geometry. High-confidence local OCR
  is also added as editable Arial Narrow MTEXT on PDF_TEXT_REVIEW, which starts
  OFF and requires review. OCR supplements the source; it does not prove exact
  transcription. Confirm created and skipped counts in AUTOCAD_BATCH_PROGRESS.

REQUIREMENTS
- Windows desktop AutoCAD with AutoLISP, ActiveX, and -PDFIMPORT.
- Start in a NEW, unsaved blank drawing made from an approved DWT template.
  Existing saved drawings or drawings containing objects are rejected.

RUN
1. Extract this package on the Windows workstation that has AutoCAD.
2. In AutoCAD, use NEW and choose your blank template (for example acadiso.dwt).
   Leave that drawing unsaved. Run APPLOAD and load RUN_BATCH.lsp in it.
3. Run PDF2DWGBATCH once. Select SOURCE_01.pdf to locate the extracted batch.
    The runner checks every packaged PDF against batch_manifest.json before it
    creates the queue. If a source hash differs, it continues with the actual
    hash of the extracted PDF and records both hashes in the progress log;
    missing PDFs and invalid manifests still stop the batch. Then choose a
       neutral output name. Each page is fitted to the measured frame of the
       single approved title-block XREF. The complete PDFIMPORT result receives
       one uniform scale and position adjustment; no valve, instrument, or
       calibration-value prompt appears. The XREF itself stays unchanged.
   The runner no longer asks for a DWT or opens new drawing tabs.
      4. The companion processes the queued PDFs sequentially and creates one DWG
      per page. PDFIMPORT starts in native PDF-inch units, then the whole imported
       page is measured against the same title-block XREF frame and receives one
       uniform scale plus alignment. A frame that does not match the fixed
       841 x 594 mm sheet, or imported geometry with a different aspect ratio,
       stops that page before block placement or saving. Identified 12 x 12 mm
       12 x 12 mm instrument and 6 x 3 mm valve dimensions, plus approved text
       heights, are automatic cross-checks when present; no point-picking or
       calibration prompt appears. A failed or unverified check stops that page.
    The runner never deletes imported source entities or redacts company/client
    details. Such details may remain; inspect and redact them separately before
     sharing. Operator-unconfirmed PDF symbol/block geometry stays visible and
     is saved as NEEDS_REVIEW; it no longer prevents later pages from running.
     Pipe Run layer tagging is not required in the page batch. Keep AutoCAD
   open until the batch finishes. Do not switch drawing tabs during the batch.
   The same working drawing is reused, but each page has a separate output
   filename matching the detected PDF drawing number (with a page suffix only
   when needed to prevent a duplicate name).
   A *_working-N.dwg file is temporary, not a finished page output. When a
   project title block is selected, every page DWG references the same
   PROJECT_TITLE_BLOCK.dwg sidecar; do not create or keep per-page copies.
   Before clearing a saved page, the runner detaches to a uniquely named
   BASE_working-N.dwg scratch copy. It clears only batch-created objects and
   block definitions, not template objects. Successful scratch copies are
   deleted; any retained scratch file is identified in the progress log.
    The loaded message must include "single working drawing". This README's
    runner build must match RUNNER_BUILD|version=... in the progress log. If the
    log has no marker or a different version, stop and extract the current full
    kit. Old extracted helpers do not receive fixes automatically.
  ${titleBlockInstructions}5. Check BASE_AUTOCAD_BATCH_PROGRESS.log in the output folder. It records each
     page's job/source/hash/page/output identity and states QUEUED, RUNNING,
     COMPLETED, FAILED, or NEEDS_REVIEW, and includes batch
    totals. BATCH_STOPPED includes the exact import/review stage. A failed or
    unapproved page remains open in the working drawing, not saved as a
     completed DWG. Later pages continue after a saved NEEDS_REVIEW page, but
     stop after an import, identity, or scale failure. Previously saved page DWGs are not modified. Existing output
    filenames without a matching COMPLETED journal record are marked
    NEEDS_REVIEW and are never overwritten. To resume, start in another NEW
    unsaved blank drawing, extract the same unchanged kit, and choose the same
    output folder and base name. The runner verifies the journal's batch
    fingerprint, skips only pages recorded COMPLETED whose DWGs still exist,
    and processes unfinished pages. A journal for different PDFs or mappings
    is rejected without changing any DWGs.
6. Check AUTOCAD_ENTITY_MAP.log and AUTOCAD_GEOMETRY_SCAN.log in the output
   folder for per-entity handles, review states, and non-destructive geometry
   descriptors. Close and reopen each DWG. Check linework, tags, scale,
   markups, and missing or shifted objects before treating it as reviewed.
   For any confirmed mapping, confirm Properties shows Type = Block Reference
   and Layer = the approved target layer; do not explode it during this check.
   Confirm no company/client identity remains in the file or its filename.

APPROVED BLOCKS
- Each approved isolated DXF is inserted directly into the final page drawing as
  a native Block Reference. AutoCAD reads the local DXF; the source file is not
  opened as a separate drawing, converted, or modified.
- The automatic matcher uses local geometry signatures, compatible PDF source
  layers, aspect, rotation, and a uniqueness margin. Only a high-confidence
  match is inserted; low-confidence, unsupported, overlapping, or ambiguous
  candidates remain visible as PDF source geometry.
- Auto-inserted blocks are provisional overlays, not confirmed replacements.
  They stay on approved CAD layers and are brought to the front, but their
  PDF source remains visible and is never archived or deleted in this pass.
  They are logged as NEEDS_REVIEW until EDE StableID and text/attribute links
  are independently confirmed.
- AUTOCAD_BATCH_PROGRESS.log records DIRECT_IMPORT_REQUEST,
  DIRECT_IMPORT_CONFIRMED, and FAILED: entries. A failed insert is removed;
  the original page geometry remains for review.

NON-DESTRUCTIVE SOURCE CLEANUP
- A geometry signature and fitted extents are used to suggest/insert a
  provisional overlay; they are not enough to archive source. A StableID,
  attributes, and final save/reopen validation are still required.
- Choose the existing EDE record for this PDF page. Its permanent StableID,
  not an AutoCAD handle, is the identity. If no matching EDE row is available,
  leave the source visible as NEEDS_REVIEW. Do not choose an unrelated row.
- Only the selected, validated source entities move:
  PDF_EQUIP -> PDF_DONE_EQUIP; PDF_INST -> PDF_DONE_INST;
  PDF_PIPE_INLINE -> PDF_DONE_PIPE_INLINE; PDF_TEXT -> PDF_DONE_TEXT.
  Archive layers are created only when needed and saved OFF + LOCKED.
  Pending PDF source layers remain ON + LOCKED. No source geometry is purged.
- PIDMAPLINK XData persists the StableID, source/archive layers, mapping rule,
  validation status, block locator and transform. The block also stores each
  source handle as an XData locator. AUTOCAD_ENTITY_MAP.log records these links.
  Keep that local sidecar with the DWG. Placement PASS is not a reopen PASS.
- Default saved view is REVIEW. Optional commands:
  P2DWGSOURCEVIEW: show original pending + archived PDF geometry (CAD remains).
  P2DWGMAPPEDVIEW: hide completed source and review clouds, keep pending visible.
  P2DWGREVIEWVIEW: show CAD + pending source + review clouds, hide completed source.
- After SAVE -> CLOSE -> REOPEN, APPLOAD the matching DOC_nn.lsp (this only
  defines helpers; do NOT run PDF2DWGnn again). Run P2DWGVALIDATEREOPEN.
  It checks persisted links, block transforms and layer states. Failed links
  restore available source for review without deleting the CAD object.
  Visually check actual symbol identity/shape as well. Save validation metadata.
- P2DWGROLLBACKREPLACEMENT asks for the EDE StableID and confirmation. It restores
  only its linked PDF source to the original layer and removes only its linked
  generated block/mask. This also removes any later edits to those generated
  objects, so inspect them before confirming. Other replacements are untouched.
- Safe acceptance sample: replace one of at least two items on PDF_EQUIP;
  verify only selected handles moved, the other item remains visible, the native
  Block Reference is visible on its approved layer, and the EDE StableID matches.
  Save/close/reopen and run the validation above; verify archive OFF + LOCKED,
  original layer ON + LOCKED. Test rollback on a COPY of that saved sample.

CONTROLLED ATTRIBUTES AND FINAL TEXT
- In the browser runner panel, expand "Block attributes · Arial Narrow text".
  Add explicit attribute-to-EDE rules, select the expected value type and PDF
  text zone (inside/above/below the selected symbol), and SAVE RULES before
  downloading this kit. Rules apply only to the selected mapping scope.
  Example: TAG_NO <- itemTag, type Tag, location Above.
- Geometry approval and attribute approval are separate. A verified body
  replacement does not prove that its label belongs to an attribute.
  Existing ATTDEFs and editable ATTRIB references are reused. No missing field
  is invented and no nested/shared block definition is rewritten.
  Each populated field requires a confirmed page-specific EDE StableID and ONE
  exact matching PDF text in its configured symbol-relative zone. Conflicting
  tags, duplicate evidence, missing rules/definitions, field-coded labels,
  multiline attributes and unsafe geometry changes stay NEEDS_REVIEW.
- Arial Narrow (arialn.ttf) must be installed on this Windows workstation.
  P2DWG_ARIAL_NARROW_GLOBAL is variable-height. Final text keeps its imported height,
  insertion/alignment points, rotation, width factor and justification.
  Every editable TEXT/MTEXT and single-line ATTRIB in the page drawing is
  standardized automatically, including loose text and block attributes;
  PDF_* source layers and text geometry remain unchanged.
  MTEXT font controls change without stripping height/width/oblique overrides.
  No text is turned into outlines; outlined PDF lettering stays for review.
  Missing fonts or a conflicting existing style stop that page without saving;
  the batch text changes roll back instead of leaving mixed fonts.
- Remaining loose TEXT/MTEXT is reviewed AFTER block attributes: select one
  source item, classify Note/Tag/Heading, confirm final inclusion, choose its
  page-specific EDE identity and an approved TEXT/ANNOT/NOTE/TAG layer.
  A validated editable COPY is made; the original is NOT edited or deleted.
- Only successfully consumed source text moves to PDF_DONE_TEXT, OFF + LOCKED.
  Other PDF text remains visible. PIDTEXTLINK, PIDATTRRULE and PIDATTRSTATUS
  retain StableID, source/candidate/attribute locators, approved block ID, field
  rules, values and status. AUTOCAD_TEXT_MAP.log is a LOCAL sidecar; keep it.
  These links do not automatically import placement results into browser EDE.
- P2DWGROLLBACKREPLACEMENT also restores linked source text and removes only
  linked generated loose-text copies (and the linked block if applicable).
  P2DWGVALIDATEREOPEN checks text/attribute content, style, geometry and links.
  It rechecks tag conflicts and restores source text if validation fails.
- Safe sample: use an attributed approved block and a unique matching tag.
  Check Properties/Enhanced Attribute Editor: real BlockReference, expected
  fields, correct editable values, Arial Narrow, unchanged height/placement/
  rotation/justification, no new duplicate tag. Also check one loose editable,
  searchable TEXT/MTEXT item. SAVE -> CLOSE -> REOPEN, load this DOC helper and
  run P2DWGVALIDATEREOPEN; inspect styles, links and archived source again.
  Automated tests cannot certify native AutoCAD save/reopen behavior.

PRIVACY AND LIMITS
- The web page reads the PDF locally to count pages and places its bytes in
  this local ZIP under a generic filename. It does not upload the PDF to a
  server.
- Every PDF-imported entity in a generated page drawing receives PIDPAGE XData with the
  generic source alias and page number. PIDREVIEW XData records the review item
  ID, category, selected block, and whether an entity is a fallback or cloud.
- AUTOCAD_ENTITY_MAP.log is a local, pipe-delimited record of generic source
  aliases, pages, entity handles/types, and RAW/CANDIDATE/MATCHED/CONFIRMED/
  UNMATCHED/NEEDS_REVIEW states. It does not include source PDF filenames.
- AUTOCAD_GEOMETRY_SCAN.log records numeric per-entity geometry descriptors
  and bounds for all remaining live PDFIMPORT entities. Text contents, layer
  names, colors, and nearby labels are not used as identity evidence.
- AutoCAD imports the selected source PDF and writes native DWGs locally.
- The browser cannot confirm that AutoCAD opened, saved, or reopened a DWG.
- PDF text, raster content, and review markups may import differently. Inspect
  every output; scanned pages may not become editable vector geometry.
- Confidential-detail removal is manual. The runner asks for a page-by-page
  confirmation, but cannot detect hidden metadata or nested logos. Inspect the
  visible drawing and drawing properties before confirming.
- Automatic matching uses a local geometry signature, normalized primitive
  topology, fit/rotation checks, and a unique-best-match margin. PDF layer names
  and colors are not identity evidence. Only unique
  high-confidence matches are inserted as provisional native Block References.
  Unmatched, overlapping, unsupported, or ambiguous geometry stays visible.
  A confirmed block's approved target layer and ByLayer color/linetype/lineweight
  control its appearance. Source entities remain visible until the block and
  source archive checks pass; then only those matched source entities move to
  PDF_DONE_* and stay recoverable.
  Approved isolated DXFs are read directly and inserted into the output
  drawing as native Block References; source files are not opened or modified.
  If no approved compatible block is available, the source geometry is retained.
- Approved block layers are created or updated to their Legends color,
  lineweight, and linetype. Approved inserted block contents on layer 0 or an
  approved Legends layer also inherit ByLayer appearance, including nested
  blocks. Unknown internal layers retain their original properties. External
  references, the project title block and unmatched PDF geometry are excluded.
  Each successful imported block records APPROVED_BLOCK_APPEARANCE_VERIFIED.
  Block references and matched source objects use
  ByLayer properties. Manually reviewed Pipe Run segments also inherit the
  selected approved layer's color, linetype, and lineweight; PDF true-color
  overrides are removed only from those selected segments, with geometry
  checked unchanged. PDF_ source layer names and colors remain unchanged until
  a geometry match is confirmed. PDF layer names/colors are never used as
  symbol identity, and whole PDF layers are never renamed into approved layers.
  Project title-block layers are not changed. The batch log records each result.
  The supported-block stage writes a local geometry index for approved block
  definitions when an overview DXF was supplied during extraction. It scans
  imported PDF entities and emits normalized descriptors and conservative
  candidate groups. Automatic replacement requires a unique, high-confidence
  geometry match and successful fit, rotation, layer, and archive checks.
  Ambiguous or unmatched items remain visible for review. Text contents, PDF
  layer names, colors, and nearby labels are excluded from geometry identity.
  All editable PDFIMPORT TEXT/MTEXT receives Arial Narrow immediately after
  import, including loose text that has not been associated with a block.
  This font-only pass preserves content, height, location, rotation,
  justification, source layer, and MTEXT height/width/oblique overrides.
  Classification and association remain a separate review; unconfirmed text
  is not promoted, moved, or deleted. A failed item rolls back the whole
  page-level font pass and prevents that page from saving. Outlined letters
  remain unchanged vector geometry; high-confidence local OCR is also added as
  editable Arial Narrow MTEXT on PDF_TEXT_REVIEW, which starts OFF and requires
  review. OCR supplements the source and does not prove exact transcription.
   Other unselected PDF geometry remains in place on its preserved source layer.
    Each PDF page is aligned to the measured frame of the one shared
    title-block XREF using one uniform scale. The frame must match the fixed
    841 x 594 mm sheet and the imported page must preserve its aspect ratio.
    Equipment keeps its depicted proportions. Detected instrument, valve, and
    approved text-height dimensions are automatic cross-checks; no user
    calibration input is requested. The runner stops with SCALE_FAILED if the
    XREF frame or an identified reference cannot be validated.
   the next page.
  Drawings use metric insertion units and approved reviewed linetype patterns.
   Simple dash/gap patterns and text/shape-based SHX segments are preserved. A missing
  SHX font or unsupported pattern stops the run rather than dropping its marks
  or silently substituting Continuous.
  - After scale verification, 2D LINE, LWPOLYLINE, POLYLINE, and ARC entities
    on explicitly labeled ProcessLine source layers are mapped to the shared
    f_Pipe_Pri layer (Legends color 240) with entity properties set to ByLayer.
    Its target linetype is always CONTINUOUS, even if the PDF source was dashed.
    Coordinates are verified unchanged. Utility,
   electrical, capillary, instrument, inline, and generic PDF_Geometry layers
   are not relabeled; unmatched geometry stays visible for review.
   This does not create native Plant 3D intelligence or an automatic EDE row.
- An approved valve mapping must contain a reviewed block-local body outline.
  The runner creates a polygonal AutoCAD WIPEOUT from that outline, then brings
  the valve block in front of it. Missing/invalid outlines stop packaging or
  preserve the source geometry; no bounding-box mask is guessed.
- A same-category fallback stays provisional unless the reviewer explicitly
  confirms that it exactly matches the selected item. Even after confirmation,
  source geometry is retained until a later save/reopen verification. Outputs
  already on disk are never overwritten; use a new base name to create a new
  issue or trial.
- The runner does not automatically detect unmatched symbols. A person must
  identify each item, enter its category, and choose among approved mappings
  for that category. Retained geometry and cloud marks carry page and review
  XData for later manual replacement.
- MAPPING_PREFLIGHT records available compatible blocks and text styles.
  Zero compatible blocks requires an explicit raw-only test confirmation;
  default No stops before importing. A completed import is not a completed
  page: it must pass page-size calibration or the known-symbol reference
  calibration, then privacy and CAD reviews.
  Only SAVED with SCALE=VERIFIED records a final page output.
- Existing output files are never overwritten. The output-base-specific local
  progress journal records every page state. When rerunning with the same
  unchanged batch and output base, only pages with a confirmed COMPLETED state
  and an existing DWG are skipped; unfinished pages are resumed. Existing DWGs
  without a matching completion record require review instead of being assumed
  complete. Keep the extracted runner, PDFs, DWGs, and journal on the workstation.
- This helper uses AutoCAD for Windows. Native DWG generation is not performed
  by the web page itself.
`;
}

function buildAutoCadDwgRunnerPackageFiles(
  jobs: PdfPageJob[],
  approvedSymbols: ApprovedRunnerSymbol[] = [],
  blockAssets: RunnerBlockAsset[] = [],
  approvedStandards: ApprovedRunnerStandard[] = [],
  projectTitleBlock?: RunnerTitleBlockAsset,
): ZipFile[] {
  if (jobs.length === 0 || jobs.some((job) =>
    !Number.isInteger(job.pageCount) ||
    job.pageCount < 1 ||
    !['PFD', 'P&ID'].includes(job.discipline) ||
    (job.conversionMode !== undefined && !['basic', 'mapped'].includes(job.conversionMode)) ||
    !(job.pdfBytes instanceof Uint8Array) ||
    job.pdfBytes.length === 0 ||
    (job.pageSizesPoints !== undefined &&
      (job.pageSizesPoints.length !== job.pageCount ||
       job.pageSizesPoints.some((size) =>
         !Number.isFinite(size.width) || !Number.isFinite(size.height) ||
         size.width <= 0 || size.height <= 0))) ||
    (job.reviewTextSpansByPage !== undefined &&
      (job.reviewTextSpansByPage.length !== job.pageCount ||
       job.reviewTextSpansByPage.some((spans) => spans.some((span) =>
         typeof span.text !== 'string' || !span.text.trim() ||
         ![span.x, span.y, span.width, span.height, span.confidence].every(Number.isFinite) ||
         span.x < 0 || span.y < 0 || span.width <= 0 || span.height <= 0 ||
         span.x + span.width > 1.001 || span.y + span.height > 1.001 ||
         span.confidence < 0 || span.confidence > 100 ||
         !['PDF_TEXT', 'OCR'].includes(span.source))))) ||
    typeof job.sourceHash !== 'string' ||
    !/^[a-f0-9]{64}$/i.test(job.sourceHash) ||
    (job.pageDrawingNames !== undefined &&
      (job.pageDrawingNames.length !== job.pageCount ||
       job.pageDrawingNames.some(name => name !== null && typeof name !== 'string'))) ||
    (job.sourceId !== undefined && !job.sourceId.trim()) ||
    (job.sourceName !== undefined && !job.sourceName.trim())
  )) {
    throw new Error('Every runner PDF needs readable bytes and a verified SHA-256 source hash.');
  }
  assertReviewedDrawingNumbers(jobs);
  const sourceIds = jobs.map((job, index) => job.sourceId ?? `SOURCE_${String(index + 1).padStart(2, '0')}`);
  if (new Set(sourceIds).size !== sourceIds.length) {
    throw new Error('Each selected PDF must have a unique source ID before the runner can be prepared.');
  }
  if (jobs.some((job) => (job.edeRecords ?? []).some((record) =>
    !/^[0-9A-F]{32}$/i.test(record.stableId) ||
    typeof record.itemTag !== 'string' ||
    !record.type.trim() ||
    Object.entries(record.fields ?? {}).some(([field, value]) =>
      !EDE_ATTRIBUTE_FIELDS.includes(field as EdeAttributeField) || typeof value !== 'string') ||
    !Number.isInteger(record.pageNumber) ||
    record.pageNumber < 1 ||
    record.pageNumber > job.pageCount
  ))) {
    throw new Error('An EDE link in the AutoCAD runner is invalid. Reopen the EDE record and prepare a fresh runner.');
  }
  if (jobs.some((job) => (job.conflictingTags ?? []).some((tag) => typeof tag !== 'string'))) {
    throw new Error('The runner duplicate-tag registry is invalid.');
  }

  const titleBlockGroupIds = new Set(jobs.map((job) => job.titleBlockGroupId?.trim() ?? ''));
  if (titleBlockGroupIds.size > 1) {
    throw new Error('Prepare one AutoCAD runner per group so each batch uses only its own title block.');
  }
  const titleBlockGroupId = [...titleBlockGroupIds][0] ?? '';
  if (titleBlockGroupId) {
    if (!projectTitleBlock || projectTitleBlock.groupId !== titleBlockGroupId) {
      throw new Error('Upload a standalone DWG title block for the selected group before preparing its AutoCAD runner.');
    }
    const jobDisciplines = new Set(jobs.map((job) => job.discipline));
    if (jobDisciplines.size !== 1) {
      throw new Error('Prepare separate PFD and P&ID runners so each workspace keeps its own shared title block.');
    }
    if (projectTitleBlock.workspaceType !== [...jobDisciplines][0]) {
      throw new Error(`The selected title block belongs to ${projectTitleBlock.workspaceType}; choose the matching workspace title block.`);
    }
    if (!(projectTitleBlock.content instanceof Uint8Array) || !projectTitleBlock.content.length) {
      throw new Error('The selected group title block is not a valid AutoCAD DWG file.');
    }
    const signature = new TextDecoder().decode(projectTitleBlock.content.subarray(0, 6));
    if (!/^AC10\d{2}$/.test(signature)) {
      throw new Error('The selected group title block is not a valid AutoCAD DWG file.');
    }
    if (projectTitleBlock.titleBlockPath !== 'PROJECT_TITLE_BLOCK.dwg' ||
      projectTitleBlock.xrefName !== 'P2DWG_PROJECT_TITLE_BLOCK' ||
      !projectTitleBlock.titleBlockId.trim() ||
      !Number.isInteger(projectTitleBlock.version) ||
      projectTitleBlock.version < 1 ||
      !Number.isFinite(projectTitleBlock.expectedSize.widthMm) ||
      !Number.isFinite(projectTitleBlock.expectedSize.heightMm) ||
      projectTitleBlock.expectedSize.widthMm <= 0 ||
      projectTitleBlock.expectedSize.heightMm <= 0) {
      throw new Error('The project title-block record is incomplete. Save the title block again in the selected workspace.');
    }
    if (projectTitleBlock.expectedSize.widthMm !== FIXED_SHEET_SIZE_MM.width ||
        projectTitleBlock.expectedSize.heightMm !== FIXED_SHEET_SIZE_MM.height) {
      throw new Error('The project title block must use the fixed 841 x 594 mm sheet size.');
    }
  } else if (projectTitleBlock) {
    throw new Error('A project title block can only be used with PDFs from the same selected group.');
  }

  const symbolsByJob = jobs.map((job) => job.conversionMode === 'basic' ? [] : approvedSymbols.filter((symbol) =>
    (symbol.discipline === job.discipline || symbol.discipline === 'Shared') &&
    (symbol.projectId ? symbol.projectId === job.projectId : true),
  ));
  const usedSymbols = [...new Map(symbolsByJob.flat().map((symbol) => [
    `${symbol.blockAssetId}|${symbol.blockName}|${symbol.fallbackCategory}`,
    symbol,
  ])).values()];
  for (const symbol of usedSymbols) {
    if (symbol.fallbackCategory.trim().toLowerCase() !== 'valve') continue;
    if (!symbol.wipeoutBoundary) {
      throw new Error(
        `Valve "${symbol.blockName}" has no reviewed body mask outline. Re-review the valve in the Legends Library before preparing the AutoCAD runner.`,
      );
    }
    try {
      parseValveMaskBoundary(
        symbol.wipeoutBoundary.map(([x, y]) => `${x},${y}`).join(';'),
      );
    } catch (error) {
      throw new Error(
        `Valve "${symbol.blockName}" has an invalid reviewed body mask outline. ${
          error instanceof Error ? error.message : 'Re-review the valve mask.'
        }`,
      );
    }
  }

  const blockSourceIds = new Set(blockAssets.map((source) => source.id));
  if (usedSymbols.some((symbol) => !blockSourceIds.has(symbol.blockAssetId))) {
    throw new Error('An approved symbol refers to a missing locally extracted block drawing.');
  }
  if (usedSymbols.some((symbol) => !symbol.targetLayer.trim() || symbol.targetLayer.trim().toUpperCase() === '0')) {
    throw new Error('Every approved block needs an approved non-zero target CAD layer before the AutoCAD runner can be prepared.');
  }
  const sourcePathById = new Map<string, string>();
  const packagedPathById = new Map<string, string>();
  const requiredShapeFontsById = new Map<string, string[]>();
  const checkedContentById = new Map<string, Uint8Array>();
  const usedSourceIds = [...new Set(usedSymbols.map((symbol) => symbol.blockAssetId))];
  usedSourceIds.forEach((id, index) => {
    const asset = blockAssets.find((entry) => entry.id === id)!;
    const base = `CAD_SYMBOLS/SYMBOL_${String(index + 1).padStart(3, '0')}`;
    if (asset.format === 'DXF') {
      const checked = repairDxfBytes(asset.content).content;
      const assetInfo = new NativeDxfBlockSource(checked).nativeAssetInfo();
      packagedPathById.set(id, `${base}.dxf`);
      sourcePathById.set(id, `${base}.dxf`);
      requiredShapeFontsById.set(id, assetInfo.requiredShapeFonts);
      checkedContentById.set(id, checked);
    } else {
      sourcePathById.set(id, `${base}.dwg`);
      packagedPathById.set(id, `${base}.dwg`);
      requiredShapeFontsById.set(id, []);
    }
  });

  const outputNames = planDrawingFilenames(jobs);
  const manifest = {
    schemaVersion: 1,
    runnerBuildVersion: CAD_BATCH_RUNNER_BUILD_VERSION,
    pdfs: jobs.map((job, index) => ({
      sourceId: job.sourceId ?? `SOURCE_${String(index + 1).padStart(2, '0')}`,
      sourceFile: `SOURCE_${String(index + 1).padStart(2, '0')}.pdf`,
      originalName: job.originalName ?? job.sourceName ?? `PDF ${index + 1}`,
      conversionMode: job.conversionMode === 'basic' ? 'BASIC_PDF' : 'MAPPED',
      originalAlias: job.sourceName ?? `PDF ${index + 1}`,
      sha256: job.sourceHash!.toLowerCase(),
      pageCount: job.pageCount,
      pageOutputs: outputNames[index].map((filename, pageIndex) => ({
        page: pageIndex + 1, outputDwg: filename,
        drawingName: job.pageDrawingNames?.[pageIndex] ?? null,
        namingStatus: job.drawingNumbersReviewed ? 'CONFIRMED_DRAWING_NUMBER'
          : job.pageDrawingNames?.[pageIndex] ? 'DETECTED_LABEL' : 'FALLBACK_REVIEW',
      })),
    })),
  };

  const files: ZipFile[] = [
    {
      path: 'RUN_BATCH.lsp',
      content: new Uint8Array(),
    },
    {
      path: 'batch_manifest.json',
      content: new TextEncoder().encode(JSON.stringify(manifest, null, 2)),
    },
    {
      path: 'VERIFY_BATCH.ps1',
      content: new TextEncoder().encode(verifyBatchPowerShell()),
    },
    ...(projectTitleBlock ? [{
      path: 'PROJECT_TITLE_BLOCK.dwg',
      content: projectTitleBlock.content,
    }, {
      path: 'PROJECT_TITLE_BLOCK_SCOPE.txt',
      content: new TextEncoder().encode(projectTitleBlockScopeText(projectTitleBlock)),
    }] : []),
    ...blockAssets
      .filter((source) => usedSourceIds.includes(source.id))
      .map((source) => ({
        path: packagedPathById.get(source.id) as string,
        content: checkedContentById.get(source.id) ?? source.content,
      })),
    ...(usedSymbols.length ? [{
      path: 'CAD_BLOCK_GEOMETRY_INDEX.json',
      content: new TextEncoder().encode(JSON.stringify({
        schemaVersion: 1,
        localOnly: true,
        note: 'Descriptors are local geometry data, not validated match signatures. Missing or empty descriptors require re-importing the extraction ZIP with its overview DXF or reviewing unsupported geometry.',
        blocks: usedSymbols.map((symbol) => {
          const asset = blockAssets.find((candidate) => candidate.id === symbol.blockAssetId);
          const geometry = asset?.geometryDescriptor ?? null;
          const hasUsableGeometry = Boolean(geometry?.primitives.length && geometry.bounds);
          const indexStatus = hasUsableGeometry
            ? 'INDEXED'
            : asset?.geometryIndexError ?? (geometry ? 'EMPTY_OR_UNSUPPORTED' : 'OVERVIEW_DXF_REQUIRED');
          return {
            blockAssetId: symbol.blockAssetId,
            blockName: symbol.blockName,
            category: symbol.fallbackCategory,
            discipline: symbol.discipline,
            targetLayer: symbol.targetLayer,
            targetLayerRules: approvedStandards.find((standard) =>
              standard.category === 'layer' &&
              standard.name.trim().toLowerCase() === symbol.targetLayer.trim().toLowerCase(),
            )?.detail ?? null,
            projectScope: symbol.projectId ? 'project' : 'company',
            indexStatus,
            indexError: asset?.geometryIndexError ?? null,
            geometry,
          };
        }),
      }, null, 2)),
    }] : []),
    ...jobs.flatMap((job, index) => {
    const number = String(index + 1).padStart(2, '0');
    const jobSymbols = symbolsByJob[index]
      .filter((symbol) => (symbol.discipline === job.discipline || symbol.discipline === 'Shared') &&
        (symbol.projectId ? symbol.projectId === job.projectId : true) &&
        (symbol.blockAssetId && sourcePathById.has(symbol.blockAssetId)))
      .map((symbol) => {
        const sourcePath = sourcePathById.get(symbol.blockAssetId) as string;
        const neutralName = sourcePath.split('/').at(-1)?.replace(/\.(?:dwg|dxf)$/i, '') ?? 'APPROVED_SYMBOL';
        const geometry = blockAssets.find((asset) => asset.id === symbol.blockAssetId)?.geometryDescriptor;
        return {
          ...symbol,
          blockName: neutralName,
          sourcePath,
          requiredShapeFonts: requiredShapeFontsById.get(symbol.blockAssetId) ?? [],
          autoPlacementSignature: geometry ? createCadAutoPlacementSignature(geometry) : null,
        };
      });
    const applicableStandards = approvedStandards.filter((standard) =>
      (standard.discipline === job.discipline || standard.discipline === 'Shared') &&
      (standard.projectId ? standard.projectId === job.projectId : true),
    );
    const basic = job.conversionMode === 'basic';
    const jobStandards = basic
      ? resolveBasicLayerColourStandards(applicableStandards, job.projectId)
      : resolveGlobalLegendStandards(applicableStandards, job.projectId, job.requireLegendsLibrary);
    const basicValveMasks = basic
      ? resolveBasicValveMasks(approvedSymbols, blockAssets, job.discipline, job.projectId)
      : [];
    if (!basic && job.requireLegendsLibrary) {
      const missing = ['f_Pipe_Pri', 'f_Inst', 'f_gen_Text'].filter((name) => !jobStandards.some((standard) =>
        standard.category === 'layer' && standard.name.toUpperCase() === name.toUpperCase()));
      if (missing.length) {
        throw new Error(`LEGENDS_LIBRARY_INCOMPLETE: required reviewed layers are missing: ${missing.join(', ')}. No approximate layer defaults were substituted.`);
      }
    }
    const missingLayer = jobSymbols.find((symbol) => !jobStandards.some((standard) =>
      standard.category === 'layer' &&
      standard.name.toLowerCase() === symbol.targetLayer.toLowerCase(),
    ));
    if (missingLayer) {
      throw new Error(`Approved CAD layer "${missingLayer.targetLayer}" is not included in this runner page's approved standards.`);
    }
    return [
      {
        path: `DOC_${number}.lsp`,
        content: new TextEncoder().encode(pageRunner(
          index + 1,
          job.pageCount,
          jobSymbols,
          jobStandards,
          basic ? [] : job.edeRecords ?? [],
          basic ? [] : validateAttributeRules(job.attributeRules ?? []),
          basic ? [] : job.conflictingTags ?? [],
          job.requireLegendsLibrary ?? false,
          basic,
          basicValveMasks,
          job.reviewTextSpansByPage ?? [],
        )),
      },
      {
        path: `SOURCE_${number}.pdf`,
        content: job.pdfBytes,
      },
    ];
    }),
  ];
  files.push({
    path: 'CAD_STANDARDS_MANIFEST.json',
    content: new TextEncoder().encode(JSON.stringify({
      schemaVersion: 1,
      localOnly: true,
      fontPolicy: jobs.every((job) => job.conversionMode === 'basic') ? 'PDF_ORIGINAL'
        : jobs.some((job) => job.conversionMode === 'basic') ? 'DOCUMENT_SPECIFIC' : 'ARIAL_NARROW',
      sheetSizeMm: FIXED_SHEET_SIZE_MM,
      documents: jobs.map((job, index) => {
        const applicable = approvedStandards.filter((standard) =>
          (standard.discipline === job.discipline || standard.discipline === 'Shared') &&
          (!standard.projectId || standard.projectId === job.projectId));
        const standards = job.conversionMode === 'basic'
          ? resolveBasicLayerColourStandards(applicable, job.projectId)
          : resolveGlobalLegendStandards(applicable, job.projectId, job.requireLegendsLibrary);
        return {
          documentNumber: index + 1,
          discipline: job.discipline,
          fontPolicy: job.conversionMode === 'basic' ? 'PDF_ORIGINAL' : 'ARIAL_NARROW',
          policy: job.conversionMode === 'basic' ? 'BASIC_PDF_NO_COMPANY_MAPPING' : job.requireLegendsLibrary ? 'STRICT_LEGENDS_LIBRARY' : 'COMPATIBILITY_DEFAULTS',
          deferredGlobalStandards: DEFERRED_GLOBAL_TRACING_CODES
            .filter((name) => !standards.some((standard) => standard.category === 'linetype' &&
              standard.projectId && standard.name.trim().toUpperCase() === name))
            .map((name) => ({ category: 'linetype', name, reason: 'USER_WITHDRAWN_PENDING_TRACING_SOURCE' })),
          counts: Object.fromEntries(['layer', 'linetype', 'textStyle', 'dimensionStyle'].map((category) =>
            [category, standards.filter((standard) => standard.category === category).length])),
          standards,
        };
      }),
    }, null, 2)),
  });
  const runId = createBatchFingerprint(jobs, files);
  files[0].content = new TextEncoder().encode(batchRunner(jobs, projectTitleBlock, runId));
  files.push({
    path: 'README_LOCAL_AUTOCAD.txt',
    content: new TextEncoder().encode(readme(jobs, Boolean(projectTitleBlock))),
  });

  return files;
}

export function buildAutoCadDwgRunnerPackage(
  jobs: PdfPageJob[],
  approvedSymbols: ApprovedRunnerSymbol[] = [],
  blockAssets: RunnerBlockAsset[] = [],
  approvedStandards: ApprovedRunnerStandard[] = [],
  projectTitleBlock?: RunnerTitleBlockAsset,
): Blob {
  return createStoredZip(buildAutoCadDwgRunnerPackageFiles(
    jobs,
    approvedSymbols,
    blockAssets,
    approvedStandards,
    projectTitleBlock,
  ));
}

export function buildAutoCadDwgRunnerPackageInWorker(
  jobs: PdfPageJob[],
  approvedSymbols: ApprovedRunnerSymbol[] = [],
  blockAssets: RunnerBlockAsset[] = [],
  approvedStandards: ApprovedRunnerStandard[] = [],
  projectTitleBlock?: RunnerTitleBlockAsset,
  onProgress?: (progress: ZipBuildProgress) => void,
): Promise<Blob> {
  return createStoredZipInWorker(
    buildAutoCadDwgRunnerPackageFiles(
      jobs,
      approvedSymbols,
      blockAssets,
      approvedStandards,
      projectTitleBlock,
    ),
    onProgress,
  );
}

export type RunnerBlockAsset = {
  id: string;
  content: Uint8Array;
  format?: 'DWG' | 'DXF';
  geometryDescriptor?: CadBlockGeometryDescriptor;
  geometryIndexError?: string;
};

export type ApprovedRunnerStandard = {
  name: string;
  category: 'layer' | 'textStyle' | 'linetype' | 'dimensionStyle';
  detail: string;
  discipline: 'PFD' | 'P&ID' | 'Shared';
  projectId?: string;
  libraryItemId?: string;
  sourceId?: string;
  conflictSourceIds?: string[];
};

/**
 * Shared Legends baseline for continuous process piping. The native Legends
 * extraction confirms ACI 240; an approved layer record may set its other
 * properties, but the process-pipe linetype is always forced to CONTINUOUS.
 */
export const PRIMARY_PIPE_LAYER_STANDARD: ApprovedRunnerStandard = {
  name: PRIMARY_PROCESS_PIPE_LAYER,
  category: 'layer',
  detail: `color=${PRIMARY_PROCESS_PIPE_COLOR};lineweight=-3;linetype=CONTINUOUS`,
  discipline: 'Shared',
};

/**
 * Shared company-layer colors and base linetypes verified in the supplied
 * Legends DXF. Explicit project-scoped standards remain authoritative.
 */
const GLOBAL_LEGEND_LAYER_STANDARDS: ApprovedRunnerStandard[] = [
  PRIMARY_PIPE_LAYER_STANDARD,
  { name: 'f_Pipe_Inline', category: 'layer', detail: 'color=60;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'f_Equip', category: 'layer', detail: 'color=80;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'f_Equip_Int', category: 'layer', detail: 'color=74;lineweight=-3;linetype=HIDDEN2', discipline: 'Shared' },
  { name: 'f_gen_Text', category: 'layer', detail: 'color=50;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'ATT_HID', category: 'layer', detail: 'color=11;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'f_Misc', category: 'layer', detail: 'color=9;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'f_Inst', category: 'layer', detail: 'color=115;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'f_Elec', category: 'layer', detail: 'color=115;lineweight=-3;linetype=HIDDEN2', discipline: 'Shared' },
  { name: 'f_Vendor', category: 'layer', detail: 'color=164;lineweight=-3;linetype=CENTER2', discipline: 'Shared' },
  { name: 'f_Batt_Lim', category: 'layer', detail: 'color=194;lineweight=-3;linetype=PHANTOM2', discipline: 'Shared' },
  { name: 'f_gen_Hatch', category: 'layer', detail: 'color=7;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'FIRE', category: 'layer', detail: 'color=22;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
  { name: 'F_FIRE_SAFETY', category: 'layer', detail: 'color=1;lineweight=-3;linetype=CONTINUOUS', discipline: 'Shared' },
];

const GLOBAL_LEGEND_LINETYPE_STANDARDS: ApprovedRunnerStandard[] = [
  {
    name: 'HIDDEN2',
    category: 'linetype',
    detail: 'description=Hidden (.5x);patternLength=4.7625;pattern=(3.175,-1.5875);patternFlags=(0,0)',
    discipline: 'Shared',
  },
  {
    name: 'CENTER2',
    category: 'linetype',
    detail: 'description=Center (.5x);patternLength=28.575;pattern=(19.05,-3.175,3.175,-3.175);patternFlags=(0,0,0,0)',
    discipline: 'Shared',
  },
  {
    name: 'PHANTOM2',
    category: 'linetype',
    detail: 'description=Phantom (.5x);patternLength=31.75;pattern=(15.875,-3.175,3.175,-3.175,3.175,-3.175);patternFlags=(0,0,0,0,0,0)',
    discipline: 'Shared',
  },
];

function runnerStandardKey(standard: ApprovedRunnerStandard): string {
  return `${standard.category}:${standard.name.trim().toUpperCase()}`;
}

function setStandardDetailValue(detail: string, key: string, value: string): string {
  const expression = new RegExp(`(^|;)${key}\\s*=[^;]*`, 'i');
  if (expression.test(detail)) {
    return detail.replace(expression, (_match, prefix: string) => `${prefix}${key}=${value}`);
  }
  return detail.trim() ? `${detail.trim()};${key}=${value}` : `${key}=${value}`;
}

export function resolveBasicLayerColourStandards(
  standards: ApprovedRunnerStandard[],
  projectId?: string,
): ApprovedRunnerStandard[] {
  const approved = new Map<string, ApprovedRunnerStandard>();
  const priority = (standard: ApprovedRunnerStandard) =>
    (standard.projectId === projectId && standard.projectId ? 2 : 0) + (standard.discipline === 'Shared' ? 0 : 1);
  for (const standard of [...GLOBAL_LEGEND_LAYER_STANDARDS, ...standards]) {
    if (standard.category !== 'layer') continue;
    if (standard.projectId && standard.projectId !== projectId) continue;
    const name = standard.name.trim();
    if (!name || name === '0') continue;
    const colorValue = standard.detail.match(/(?:^|;)color=(\d+)/i)?.[1];
    if (!colorValue) continue;
    const color = Number(colorValue);
    if (!Number.isInteger(color) || color < 1 || color > 255) continue;
    const lineweightValue = standard.detail.match(/(?:^|;)lineweight=(-?\d+)/i)?.[1];
    const lineweight = lineweightValue !== undefined ? Number(lineweightValue) : -3;
    const validLineweight = [-3, -2, -1].includes(lineweight) ||
      (Number.isInteger(lineweight) && lineweight >= 0 && lineweight <= 211);
    if (!validLineweight) continue;
    // Basic mode only applies approved ACI layer colour (and ByLayer on entities);
    // never load custom or tracing linetypes here.
    const sanitized: ApprovedRunnerStandard = {
      ...standard,
      name,
      detail: `color=${color};lineweight=${lineweight};linetype=CONTINUOUS`,
    };
    const key = runnerStandardKey(sanitized);
    const existing = approved.get(key);
    if (!existing || priority(sanitized) >= priority(existing)) approved.set(key, sanitized);
  }
  return [...approved.values()];
}

function resolveBasicValveMasks(
  symbols: ApprovedRunnerSymbol[],
  blockAssets: RunnerBlockAsset[],
  discipline: 'PFD' | 'P&ID',
  projectId?: string,
): Array<ApprovedRunnerSymbol & {
  sourcePath: string;
  normalizedMaskBoundary: ValveMaskPoint[];
}> {
  const result: Array<ApprovedRunnerSymbol & {
    sourcePath: string;
    normalizedMaskBoundary: ValveMaskPoint[];
  }> = [];
  for (const symbol of symbols) {
    if (symbol.fallbackCategory.trim().toLowerCase() !== 'valve') continue;
    if (symbol.discipline !== discipline && symbol.discipline !== 'Shared') continue;
    if (symbol.projectId && symbol.projectId !== projectId) continue;
    if (!symbol.wipeoutBoundary?.length || !symbol.blockAssetId) continue;
    try {
      parseValveMaskBoundary(symbol.wipeoutBoundary.map(([x, y]) => `${x},${y}`).join(';'));
    } catch {
      continue;
    }
    const geometry = blockAssets.find((asset) => asset.id === symbol.blockAssetId)?.geometryDescriptor;
    if (!geometry?.bounds) continue;
    const signature = createCadAutoPlacementSignature(geometry);
    if (!signature) continue;
    const width = geometry.bounds.maxX - geometry.bounds.minX;
    const height = geometry.bounds.maxY - geometry.bounds.minY;
    const span = Math.max(width, height);
    if (!Number.isFinite(span) || span <= 1e-6) continue;
    const cx = (geometry.bounds.minX + geometry.bounds.maxX) / 2;
    const cy = (geometry.bounds.minY + geometry.bounds.maxY) / 2;
    const normalizedMaskBoundary: ValveMaskPoint[] = symbol.wipeoutBoundary.map(([x, y]) => [
      (x - cx) / span,
      (y - cy) / span,
    ]);
    result.push({
      ...symbol,
      sourcePath: '',
      autoPlacementSignature: signature,
      normalizedMaskBoundary,
    });
  }
  return result;
}

export function resolveGlobalLegendStandards(
  standards: ApprovedRunnerStandard[],
  projectId?: string,
  strict = false,
): ApprovedRunnerStandard[] {
  const defaults = strict ? [] : [...GLOBAL_LEGEND_LAYER_STANDARDS, ...GLOBAL_LEGEND_LINETYPE_STANDARDS];
  const resolved = new Map<string, ApprovedRunnerStandard>();
  for (const standard of defaults) resolved.set(runnerStandardKey(standard), standard);
  const approved = new Map<string, ApprovedRunnerStandard>();
  const priority = (standard: ApprovedRunnerStandard) =>
    (standard.projectId === projectId && standard.projectId ? 2 : 0) + (standard.discipline === 'Shared' ? 0 : 1);
  for (const standard of standards) {
    if (standard.projectId && standard.projectId !== projectId) continue;
    if (isDeferredGlobalStandard(standard)) continue;
    const key = runnerStandardKey(standard);
    const existing = approved.get(key);
    if (existing && priority(existing) === priority(standard) && existing.detail !== standard.detail) {
      throw new Error(`Conflicting approved Legends ${standard.category} records named "${standard.name}". No arbitrary record was selected.`);
    }
    if (!existing || priority(standard) > priority(existing)) approved.set(key, standard);
  }
  for (const [key, standard] of approved) resolved.set(key, standard);
  return [...resolved.values()].map(forcePrimaryPipeContinuousLinetype);
}

function forcePrimaryPipeContinuousLinetype(standard: ApprovedRunnerStandard): ApprovedRunnerStandard {
  if (
    standard.category !== 'layer' ||
    standard.name.trim().toLowerCase() !== PRIMARY_PIPE_LAYER_STANDARD.name.toLowerCase()
  ) {
    return standard;
  }
  const detailParts = standard.detail.split(';').map((part) => part.trim()).filter(Boolean);
  const lineTypeIndex = detailParts.findIndex((part) => /^linetype\s*=/i.test(part));
  if (lineTypeIndex >= 0) {
    detailParts[lineTypeIndex] = 'linetype=CONTINUOUS';
  } else {
    detailParts.push('linetype=CONTINUOUS');
  }
  return { ...standard, detail: detailParts.join(';') };
}

type ParsedLinetypeSegment = {
  length: number;
  flags: 0;
  kind: 'simple';
} | {
  length: number;
  flags: number;
  kind: 'text';
  text: string;
  styleName: string;
  fontFile: string;
  scale: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
} | {
  length: number;
  flags: number;
  kind: 'shape';
  shapeNumber: number;
  styleName: string;
  shapeFile: string;
  scale: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
};

type ParsedLinetypeDefinition = {
  patternLength: number;
  segments: ParsedLinetypeSegment[];
};

function parseDetailList(detail: string, key: string): string[] | null {
  const match = detail.match(new RegExp(`(?:^|;)${key}=\\(([^)]*)\\)`, 'i'));
  if (!match) return null;
  const values = match[1].trim();
  if (!values || /^nil$/i.test(values)) return [];
  return values.split(/[\s,]+/);
}

type LispPair = { code: number; value: string };

function parseLispPairs(detail: string, key: string): LispPair[] | null {
  const match = detail.match(new RegExp(`(?:^|;)${key}=(.*?)(?=;[A-Za-z][A-Za-z0-9_]*=|$)`, 'i'));
  if (!match) return null;
  const pairs: LispPair[] = [];
  const expression = /\(\s*(\d+)\s*\.\s*(?:"((?:\\.|[^"])*)"|([^\s)]+))\s*\)/g;
  let pairMatch: RegExpExecArray | null;
  while ((pairMatch = expression.exec(match[1])) !== null) {
    const value = pairMatch[2] === undefined
      ? pairMatch[3]
      : pairMatch[2].replaceAll('\\"', '"').replaceAll('\\\\', '\\');
    pairs.push({ code: Number(pairMatch[1]), value });
  }
  return pairs;
}

function linetypeShapeStyleName(linetypeName: string, fontFile?: string): string {
  let hash = 0;
  for (const character of `${linetypeName.toUpperCase()}|${fontFile?.toUpperCase() ?? ''}`) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  const safeName = linetypeName.toUpperCase().replace(/[^A-Z0-9_-]/g, '_').slice(0, 16) || 'SHAPE';
  return `P2DWG_${safeName}_${hash.toString(36).toUpperCase()}`;
}

export function parseLinetypeDefinition(
  linetypeName: string,
  detail: string,
): ParsedLinetypeDefinition | null {
  const rawPattern = parseDetailList(detail, 'pattern');
  const rawFlags = parseDetailList(detail, 'patternFlags') ?? [];
  if (!rawPattern?.length || (rawFlags.length > 0 && rawFlags.length !== rawPattern.length)) return null;
  const pattern = rawPattern.map(Number);
  const flags = rawFlags.map(Number);
  if (
    pattern.some((length) => !Number.isFinite(length)) ||
    pattern.every((length) => length === 0) ||
    pattern.reduce((sum, length) => sum + Math.abs(length), 0) <= 0 ||
    flags.some((flag) => !Number.isInteger(flag))
  ) return null;

  const complexData = parseLispPairs(detail, 'complexData');
  // Extractor serializes shape-font handle/file mappings as dotted pairs:
  // (("HANDLE" . "font.shx") ...). Parse them separately from DXF code/value pairs.
  const shapeFontByHandle = new Map<string, string>();
  const shapeFontExpression = /\(\s*"((?:\\.|[^"])*)"\s*\.\s*"((?:\\.|[^"])*)"\s*\)/g;
  const shapeFontMatch = detail.match(/(?:^|;)shapeFonts=(.*)$/i);
  let fontMatch: RegExpExecArray | null;
  if (shapeFontMatch) {
    while ((fontMatch = shapeFontExpression.exec(shapeFontMatch[1])) !== null) {
      shapeFontByHandle.set(
        fontMatch[1].replaceAll('\\"', '"').toUpperCase(),
        fontMatch[2].replaceAll('\\"', '"'),
      );
    }
  }

  const segments: ParsedLinetypeSegment[] = [];
  let cursor = 0;
  for (let index = 0; index < pattern.length; index += 1) {
    const declaredFlag = flags[index] ?? 0;
    let patternIndex = complexData?.findIndex((pair, pairIndex) =>
      pairIndex >= cursor && pair.code === 49) ?? -1;
    if (patternIndex < 0 || !complexData) {
      if (declaredFlag !== 0) return null;
      segments.push({ length: pattern[index], flags: 0, kind: 'simple' });
      continue;
    }
    const patternTag = complexData[patternIndex];
    if (Math.abs(Number(patternTag.value) - pattern[index]) > 1e-8) return null;
    const flagTag = complexData[patternIndex + 1];
    if (!flagTag || flagTag.code !== 74) return null;
    const actualFlag = Number(flagTag.value);
    if (!Number.isInteger(actualFlag) || actualFlag !== declaredFlag) return null;
    cursor = patternIndex + 2;

    if (actualFlag === 0) {
      segments.push({ length: pattern[index], flags: 0, kind: 'simple' });
      continue;
    }
    if (!Number.isSafeInteger(actualFlag) || actualFlag < 0) return null;
    const isText = (actualFlag & 2) === 2;
    const isShape = (actualFlag & 4) === 4;
    // DXF group 74 is bit-coded: retain modifier bits (for example 10 = text
    // plus its orientation modifier) while requiring exactly one element kind.
    if (isText === isShape) return null;

    const takeProperty = (code: number): string | null => {
      while (cursor < complexData.length && complexData[cursor].code !== code &&
             complexData[cursor].code !== 49) cursor += 1;
      if (cursor >= complexData.length || complexData[cursor].code !== code) return null;
      const value = complexData[cursor].value;
      cursor += 1;
      return value;
    };
    const shapeNumberRaw = takeProperty(75);
    const shapeNumber = shapeNumberRaw === null ? Number.NaN : Number(shapeNumberRaw);
    const styleHandle = takeProperty(340);
    const scale = Number(takeProperty(46));
    const rotation = Number(takeProperty(50));
    const offsetX = Number(takeProperty(44));
    const offsetY = Number(takeProperty(45));
    const text = isText ? takeProperty(9) : null;
    const fontFile = styleHandle ? shapeFontByHandle.get(styleHandle.toUpperCase()) : undefined;
    if (
      !Number.isInteger(shapeNumber) || (isShape && shapeNumber <= 0) ||
      (isText && shapeNumber !== 0) || !styleHandle || !fontFile ||
      ![scale, rotation, offsetX, offsetY].every(Number.isFinite) ||
      scale <= 0
    ) return null;
    if (isShape && !/^[a-z0-9_.-]+\.shx$/i.test(fontFile)) return null;
    if (isText && !/^[a-z0-9 _.-]+$/i.test(fontFile)) return null;
    if (isText) {
      if (!text?.trim()) return null;
      segments.push({
        length: pattern[index],
        flags: actualFlag,
        kind: 'text',
        text,
        styleName: linetypeShapeStyleName(linetypeName, fontFile),
        fontFile,
        scale,
        rotation,
        offsetX,
        offsetY,
      });
    } else {
      segments.push({
        length: pattern[index],
        flags: actualFlag,
        kind: 'shape',
        shapeNumber,
        styleName: linetypeShapeStyleName(linetypeName, fontFile),
        shapeFile: fontFile,
        scale,
        rotation,
        offsetX,
        offsetY,
      });
    }
  }

  const calculatedLength = pattern.reduce((sum, length) => sum + Math.abs(length), 0);
  const declaredLengthRaw = detail.match(/(?:^|;)patternLength=([^;]+)/i)?.[1];
  const declaredLength = declaredLengthRaw === undefined ? calculatedLength : Number(declaredLengthRaw);
  if (
    !Number.isFinite(declaredLength) || declaredLength <= 0 ||
    Math.abs(declaredLength - calculatedLength) > Math.max(1e-7, calculatedLength * 1e-7)
  ) return null;
  return { patternLength: declaredLength, segments };
}

export function parseLinetypePattern(detail: string): number[] | null {
  const rawPattern = parseDetailList(detail, 'pattern');
  const flags = parseDetailList(detail, 'patternFlags') ?? [];
  if (!rawPattern?.length ||
      (flags.length > 0 && flags.some((flag) => Number(flag) !== 0))) return null;
  const pattern = rawPattern.map(Number);
  if (pattern.some((length) => !Number.isFinite(length)) ||
      pattern.every((length) => length === 0) ||
      pattern.reduce((sum, length) => sum + Math.abs(length), 0) <= 0) return null;
  if (flags.length > 0 && flags.length !== pattern.length) return null;
  return pattern;
}

function validateApprovedLayerLinetypes(standards: ApprovedRunnerStandard[]): void {
  const builtIn = new Set(['CONTINUOUS', 'BYLAYER', 'BYBLOCK']);
  const definitions = new Map(standards
    .filter((standard) => standard.category === 'linetype')
    .map((standard) => [standard.name.trim().toUpperCase(), standard]));
  for (const layer of standards.filter((standard) => standard.category === 'layer')) {
    const linetype = layer.detail.match(/(?:^|;)linetype=([^;]+)/i)?.[1]?.trim();
    if (!linetype || builtIn.has(linetype.toUpperCase())) continue;
    const definition = definitions.get(linetype.toUpperCase());
    if (!definition || !parseLinetypeDefinition(definition.name, definition.detail)) {
      throw new Error(
        `Layer "${layer.name}" requires linetype "${linetype}", but its complete supported definition is not approved. ` +
        'Review/re-extract that linetype first; the runner will not silently substitute Continuous.',
      );
    }
  }
}

function lispString(value: string): string {
  return `"${value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
}

function lispNumber(value: number): string {
  if (!Number.isFinite(value)) {
    throw new Error('An approved block has a non-finite geometry signature. Re-index it before preparing the runner.');
  }
  return Number(value.toFixed(8)).toString();
}
