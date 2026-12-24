import assert from 'node:assert/strict';
import { makePile, settle, shake } from '../../app/lib/snow.ts';

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const sum = (p) => p.h.reduce((a, b) => a + b, 0);
const bounded = (p) => p.h.every((h) => h >= 0 && h <= p.max);

for (const width of [300, 672]) {
  const p = makePile(width, 20, 13, 0.9, rnd);
  const start = sum(p);
  const crest = Math.max(...p.h);
  assert.ok(bounded(p) && crest > 6, 'snow: starts settled');
  assert.ok(p.h[0] === 0 && p.h.at(-1) < 1 && p.h[3] < crest / 2, 'snow: corners taper');

  assert.equal(shake(p, 0, 0, 0.016, rnd).length, 0, 'snow: rest sheds nothing');
  for (let i = 0; i < 30; i++) shake(p, 400, -400, 1 / 60, rnd);
  assert.ok(sum(p) > start * 0.6 && sum(p) < start, 'snow: a gentle scroll sheds a little');
  let clumps = 0;
  for (let i = 0; i < 30; i++) {
    clumps += shake(p, 3000, -3000, 1 / 60, rnd).length;
    assert.ok(bounded(p), 'snow: in bounds while shaken');
  }
  assert.ok(clumps > 5 && sum(p) < start * 0.4, 'snow: a hard flick sheds most');

  for (let i = 0; i < 6 * 60; i++) settle(p, 1 / 60);
  assert.ok(bounded(p) && sum(p) > start * 0.5, 'snow: visible again within 6 s');
  settle(p, 60);
  assert.ok(bounded(p) && sum(p) > start, 'snow: full again after a long rest, in one step');
}
console.log('OK: snow piles');
