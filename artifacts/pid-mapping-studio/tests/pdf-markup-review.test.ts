import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isLikelyBlueMarkupColor } from '../src/lib/pdf-markup-review.ts';

test('flags strongly blue PDF markup colors without treating common drawing colors as blue', () => {
  assert.equal(isLikelyBlueMarkupColor([0, 85, 220]), true);
  assert.equal(isLikelyBlueMarkupColor(new Uint8Array([25, 75, 210])), true);
  assert.equal(isLikelyBlueMarkupColor([220, 40, 30]), false);
  assert.equal(isLikelyBlueMarkupColor([40, 190, 50]), false);
  assert.equal(isLikelyBlueMarkupColor([120, 120, 120]), false);
  assert.equal(isLikelyBlueMarkupColor(null), false);
});
