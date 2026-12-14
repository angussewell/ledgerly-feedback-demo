import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exportCSV } from './export.mjs';

test('exports all 842 transactions with the last row preserved', () => {
  const rows = Array.from({ length: 842 }, (_, i) => [
    `2026-01-${String((i % 28) + 1).padStart(2, '0')}`,
    `txn-${i + 1}`,
    (i + 1).toFixed(2),
  ]);

  const lines = exportCSV(rows).split('\n');

  assert.equal(lines.length, 842);
  assert.equal(lines[841], rows[841].join(','));
  assert.equal(lines[841], '2026-01-02,txn-842,842.00');
});
