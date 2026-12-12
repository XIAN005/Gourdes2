'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../core.js');

test('pad et iso produisent des dates AAAA-MM-JJ', () => {
  assert.equal(core.pad(7), '07');
  assert.equal(core.iso(new Date(2026, 0, 5)), '2026-01-05');
});

test('okDate refuse les dates calendaires impossibles', () => {
  assert.equal(core.okDate('2026-02-30'), '');
  assert.equal(core.okDate('2026-13-01'), '');
  assert.equal(core.okDate('2026-00-10'), '');
  assert.equal(core.okDate('2026-2-03'), '');
  assert.equal(core.okDate('2024-02-29'), '2024-02-29');
  assert.equal(core.okDate('2026-02-28'), '2026-02-28');
  assert.equal(core.okDate(null), '');
});

test('addDays traverse les mois et les années', () => {
  assert.equal(core.addDays('2026-01-31', 1), '2026-02-01');
  assert.equal(core.addDays('2026-01-01', -1), '2025-12-31');
  assert.equal(core.addDays('2024-02-28', 1), '2024-02-29');
});

test('daysBetween compare deux dates', () => {
  assert.equal(core.daysBetween('2026-01-01', '2026-01-10'), 9);
  assert.equal(core.daysBetween('2026-03-31', '2026-04-01'), 1);
  assert.equal(core.daysBetween('2026-01-01', '2026-01-01'), 0);
});

test('shiftMonth et dim gèrent les fins de mois', () => {
  assert.equal(core.shiftMonth('2026-01', -1), '2025-12');
  assert.equal(core.shiftMonth('2026-12', 1), '2027-01');
  assert.equal(core.dim('2024-02'), 29);
  assert.equal(core.dim('2026-02'), 28);
});

test('esc échappe les caractères HTML', () => {
  assert.equal(core.esc(`<img src=x onerror="alert(1)">&'`),
    '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&amp;&#39;');
});

test('median gère les séries paires et impaires', () => {
  assert.equal(core.median([3, 1, 2]), 2);
  assert.equal(core.median([4, 1, 3, 2]), 2.5);
});

test('breakdown décompose en billets et signale le reste', () => {
  assert.deepEqual(core.breakdown(1265), { parts: ['1×1000', '1×250', '1×10', '1×5'], rest: 0 });
  assert.deepEqual(core.breakdown(1263), { parts: ['1×1000', '1×250', '1×10'], rest: 3 });
});

test('breakdown laisse un reste quand le montant est inférieur à 5 G', () => {
  assert.deepEqual(core.breakdown(3), { parts: [], rest: 3 });
  assert.deepEqual(core.breakdown(5), { parts: ['1×5'], rest: 0 });
});

test('canon est stable quel que soit l’ordre des opérations', () => {
  const p = { tx: [{ id: 'b' }, { id: 'a' }], deleted: { z: 2, a: 1 }, budgets: {}, goal: 10 };
  const q = { tx: [{ id: 'a' }, { id: 'b' }], deleted: { a: 1, z: 2 }, budgets: {}, goal: 10 };
  assert.equal(core.canon(p), core.canon(q));
});

test('uid produit un identifiant non vide', () => {
  assert.match(core.uid(), /^[0-9a-z]+$/);
});
