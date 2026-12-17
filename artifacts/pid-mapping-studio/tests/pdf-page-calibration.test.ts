import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  FIXED_SHEET_SIZE_MM,
  planPdfPageScale,
  verifyPdfPageScalePlan,
} from '../src/lib/pdf-page-calibration.ts';

const pointsForMm = (value: number) => value * 72 / 25.4;

test('any valid PDF page gets one automatic uniform fit without a selected title block', () => {
  const page = { width: 612, height: 792 };
  const plan = planPdfPageScale(page);
  assert.ok(plan);
  assert.equal(plan.method, 'FIXED_SHEET_SIZE');
  assert.equal(plan.targetWidthMm, 841);
  assert.equal(plan.targetHeightMm, 594);
  assert.equal(verifyPdfPageScalePlan(page, plan).valid, true);
});

test('the fixed project sheet is 841x594 mm and keeps its exact ratio', () => {
  const plan = planPdfPageScale(
    { width: pointsForMm(841), height: pointsForMm(594) },
    { widthMm: 841, heightMm: 594 },
  );

  assert.ok(plan);
  assert.equal(plan.method, 'FIXED_SHEET_SIZE');
  assert.equal(plan.scaleFactor, 25.4);
  assert.ok(Math.abs(plan.pageWidthMm - 841) < 1e-8);
  assert.ok(Math.abs(plan.pageHeightMm - 594) < 1e-8);
  assert.equal(plan.targetWidthMm, 841);
  assert.equal(plan.targetHeightMm, 594);
  assert.deepEqual(FIXED_SHEET_SIZE_MM, { width: 841, height: 594 });
  assert.deepEqual(verifyPdfPageScalePlan(
    { width: pointsForMm(841), height: pointsForMm(594) }, plan,
  ), {
    valid: true,
    reason: 'FIXED_SHEET_FIT_VERIFIED',
    outputWidthMm: 841,
    outputHeightMm: 594,
  });
});

test('portrait, nonstandard, and double-size pages fit without stretching', () => {
  for (const page of [
    { width: pointsForMm(594), height: pointsForMm(841) },
    { width: pointsForMm(900), height: pointsForMm(594) },
    { width: pointsForMm(1682), height: pointsForMm(1188) },
  ]) {
    const plan = planPdfPageScale(page);
    assert.ok(plan);
    const verified = verifyPdfPageScalePlan(page, plan);
    assert.equal(verified.valid, true, verified.reason);
    const sourceAspect = page.width / page.height;
    const outputAspect = verified.outputWidthMm / verified.outputHeightMm;
    assert.ok(Math.abs(sourceAspect - outputAspect) < 1e-12);
    assert.ok(verified.outputWidthMm <= FIXED_SHEET_SIZE_MM.width * 1.005);
    assert.ok(verified.outputHeightMm <= FIXED_SHEET_SIZE_MM.height * 1.005);
  }
});

test('invalid page dimensions never produce a guessed scale', () => {
  assert.equal(planPdfPageScale({ width: 0, height: 792 }), null);
  assert.equal(planPdfPageScale({ width: 612, height: Number.NaN }), null);
  assert.equal(planPdfPageScale({ width: 100_001, height: 792 }), null);
});

test('verification rejects a plan that overrides the fixed dimensions or exceeds the sheet', () => {
  const page = { width: pointsForMm(841), height: pointsForMm(594) };
  const plan = planPdfPageScale(page);
  assert.ok(plan);
  assert.equal(verifyPdfPageScalePlan(page, {
    ...plan,
    targetWidthMm: 840,
  }).reason, 'PLAN_TARGET_DOES_NOT_MATCH_FIXED_SHEET');
  assert.equal(verifyPdfPageScalePlan(page, {
    ...plan,
    scaleFactor: plan.scaleFactor * 2,
  }).reason, 'SCALED_PAGE_EXCEEDS_FIXED_SHEET');
});
