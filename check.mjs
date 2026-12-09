import {test} from 'node:test';
import {app} from './app.mjs';

test(app.title, () => app.check());

import assert from 'node:assert/strict';
import { coefficientSummary } from './app.mjs';

test('each prime order has one repeating mate and every other candidate is orthogonal', () => {
  for (const n of [3, 5, 7]) {
    const summary = coefficientSummary(n);
    assert.equal(summary.length, n-1);
    assert.deepEqual(summary[0], {coefficient:1, uniquePairs:n, orthogonal:false});
    assert.ok(summary.slice(1).every(row => row.orthogonal && row.uniquePairs === n*n));
  }
});
