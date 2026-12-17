export type PdfPageSizePoints = {
  width: number;
  height: number;
};

export type PdfPageScaleMethod = 'FIXED_SHEET_SIZE';

export type PdfPageScalePlan = {
  scaleFactor: number;
  method: PdfPageScaleMethod;
  pageWidthMm: number;
  pageHeightMm: number;
  targetWidthMm: number;
  targetHeightMm: number;
};

const POINTS_TO_MM = 25.4 / 72;
const MIN_AUTO_SCALE = 0.000001;
const MAX_AUTO_SCALE = 1000;
export const FIXED_SHEET_SIZE_MM = { width: 841, height: 594 } as const;

export type PdfPageScaleVerification = {
  valid: boolean;
  reason: string;
  outputWidthMm: number;
  outputHeightMm: number;
};

/**
 * PDFIMPORT initially imports one drawing unit per PDF inch. Choose one uniform
 * scale to fit any valid page inside the fixed 841x594 mm sheet without changing
 * its aspect ratio. The optional argument is intentionally ignored: project or
 * client title-block metadata cannot override the user's fixed sizing rule.
 */
export function planPdfPageScale(
  page: PdfPageSizePoints,
  _titleBlockSize?: { widthMm: number; heightMm: number },
): PdfPageScalePlan | null {
  if (
    !Number.isFinite(page.width) || !Number.isFinite(page.height) ||
    page.width < 1 || page.height < 1 ||
    page.width > 100_000 || page.height > 100_000
  ) return null;

  const pageWidthMm = page.width * POINTS_TO_MM;
  const pageHeightMm = page.height * POINTS_TO_MM;
  const widthScale = FIXED_SHEET_SIZE_MM.width / (page.width / 72);
  const heightScale = FIXED_SHEET_SIZE_MM.height / (page.height / 72);
  const scaleFactor = Math.min(widthScale, heightScale);
  if (
    !Number.isFinite(scaleFactor) ||
    scaleFactor < MIN_AUTO_SCALE || scaleFactor > MAX_AUTO_SCALE
  ) return null;

  return {
    scaleFactor,
    method: 'FIXED_SHEET_SIZE',
    pageWidthMm,
    pageHeightMm,
    targetWidthMm: FIXED_SHEET_SIZE_MM.width,
    targetHeightMm: FIXED_SHEET_SIZE_MM.height,
  };
}

/** Verify the calculated full-page result fits the fixed sheet with uniform scaling. */
export function verifyPdfPageScalePlan(
  page: PdfPageSizePoints,
  plan: PdfPageScalePlan,
): PdfPageScaleVerification {
  const fail = (reason: string, outputWidthMm = 0, outputHeightMm = 0) => ({
    valid: false,
    reason,
    outputWidthMm,
    outputHeightMm,
  });
  if (!Number.isFinite(plan.scaleFactor) || plan.scaleFactor <= 0) {
    return fail('INVALID_SCALE_FACTOR');
  }
  const outputWidthMm = (page.width / 72) * plan.scaleFactor;
  const outputHeightMm = (page.height / 72) * plan.scaleFactor;
  if (!Number.isFinite(outputWidthMm) || !Number.isFinite(outputHeightMm) ||
      outputWidthMm <= 0 || outputHeightMm <= 0) {
    return fail('INVALID_SCALED_PAGE_EXTENTS', outputWidthMm, outputHeightMm);
  }
  const targetWidth = FIXED_SHEET_SIZE_MM.width;
  const targetHeight = FIXED_SHEET_SIZE_MM.height;
  const tolerance = 0.005;
  if (outputWidthMm > targetWidth * (1 + tolerance) ||
      outputHeightMm > targetHeight * (1 + tolerance)) {
    return fail('SCALED_PAGE_EXCEEDS_FIXED_SHEET', outputWidthMm, outputHeightMm);
  }
  const widthFills = Math.abs(outputWidthMm - targetWidth) / targetWidth <= tolerance;
  const heightFills = Math.abs(outputHeightMm - targetHeight) / targetHeight <= tolerance;
  if (!widthFills && !heightFills) {
    return fail('SCALED_PAGE_DOES_NOT_REACH_SHEET_EDGE', outputWidthMm, outputHeightMm);
  }
  if (plan.targetWidthMm !== targetWidth || plan.targetHeightMm !== targetHeight) {
    return fail('PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET', outputWidthMm, outputHeightMm);
  }
  return { valid: true, reason: 'FIXED_SHEET_FIT_VERIFIED', outputWidthMm, outputHeightMm };
}
