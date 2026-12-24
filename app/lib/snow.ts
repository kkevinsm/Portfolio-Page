// Snow settled along the top edge of one card: a height per column, with no DOM so it can be tested (scripts/checks/snow.mjs).
export type Rnd = () => number;

/** A lump broken off a pile: position in card pixels (y = 0 is the card's top edge), velocity in px/s. */
export interface Clump { x: number; y: number; vx: number; vy: number; r: number }

export interface Pile {
  width: number;
  max: number;
  /** Settled height per column. */
  h: Float32Array;
  /** The lumpy crest each column grows towards; 0 at the corners. */
  cap: Float32Array;
  /** Growth speed per column, uneven so bare patches do not fill in as a flat bar. */
  pace: Float32Array;
  /** How far the card's edge has dropped below its top at each column (rounded corners). */
  base: Float32Array;
}

/** Pixels per column. */
export const STEP = 3;
const GROW = 5.5; // seconds to ~63% of full
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Smooth random values in 0..1 whose bumps are about `period` columns wide. */
export function bumps(n: number, period: number, rnd: Rnd): Float32Array {
  const knots = Array.from({ length: Math.ceil(n / period) + 2 }, rnd);
  return Float32Array.from({ length: n }, (_, i) => {
    const k = Math.floor(i / period), t = i / period - k;
    return knots[k] + (knots[k + 1] - knots[k]) * t * t * (3 - 2 * t);
  });
}

/** `fill` (0..1) is how much snow has already settled. */
export function makePile(width: number, radius: number | [number, number], max: number, fill: number, rnd: Rnd = Math.random): Pile {
  const n = Math.floor(width / STEP) + 1;
  const [wide, mid, fine, pace] = [bumps(n, 30, rnd), bumps(n, 12, rnd), bumps(n, 5, rnd), bumps(n, 16, rnd)];
  const radii = typeof radius === 'number' ? [radius, radius] : radius;
  const ramps = radii.map((r) => r * (1.4 + rnd() * 2));
  const cap = new Float32Array(n), base = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = i * STEP, side = x < width / 2 ? 0 : 1, d = Math.max(0, side ? width - x : x), r = radii[side];
    const t = r ? clamp01((d - r * 0.25) / ramps[side]) : clamp01(d / 9);
    cap[i] = t * (2 - t) * (0.22 + 0.3 * wide[i] + 0.32 * mid[i] + 0.16 * fine[i]);
    base[i] = d < r ? r - Math.sqrt(r ** 2 - (r - d) ** 2) : 0;
  }
  const peak = max / Math.max(...cap);
  cap.forEach((c, i) => (cap[i] = Math.min(max, c * peak)));
  return { width, max, cap, base, h: cap.map((c) => c * fill), pace: pace.map((p) => 0.6 + 0.8 * p) };
}

/** Snow settles for `dt` seconds. Any length is safe, so a card that was off screen catches up in one call. */
export function settle({ h, cap, pace }: Pile, dt: number): void {
  const spread = Math.min(0.5, dt * 2);
  let before = h[0];
  for (let i = 0; i < h.length; i++) {
    const own = h[i], after = h[i + 1] ?? own;
    const soft = own + ((before + after) / 2 - own) * spread; // broken edges slump
    h[i] = Math.min(cap[i], soft + (cap[i] - soft) * (1 - Math.exp((-dt * pace[i]) / GROW)));
    before = own;
  }
}

/** Scrolling at `force` px/s breaks random bites out of the pile; the lumps leave with `carry` px/s of the card's motion. */
export function shake(p: Pile, force: number, carry: number, dt: number, rnd: Rnd = Math.random): Clump[] {
  const f = clamp01((force - 100) / 2600);
  const out: Clump[] = [];
  for (let bites = Math.floor((f * p.width * dt) / 4 + rnd()); bites > 0 && f > 0; bites--) {
    const mid = Math.floor(rnd() * p.h.length), half = 2 + rnd() * 8, bite = 0.3 + 0.35 * f + 0.35 * rnd();
    const y = p.base[mid] - p.h[mid];
    let volume = 0;
    for (let i = Math.max(0, Math.ceil(mid - half)); i <= Math.min(p.h.length - 1, mid + half); i++) {
      const take = p.h[i] * clamp01(bite * (1 - ((i - mid) / half) ** 2) * (0.7 + 0.6 * rnd()));
      p.h[i] -= take;
      volume += take * STEP;
    }
    if (volume < 6) continue;
    for (let n = volume > 70 ? 4 : volume > 25 ? 3 : 2, k = 0; k < n; k++) {
      out.push({
        x: mid * STEP + (rnd() - 0.5) * half * STEP,
        y,
        vx: (rnd() - 0.5) * 90,
        vy: carry * (0.25 + 0.3 * rnd()) - 30 * rnd(),
        r: k ? 0.9 + rnd() * 1.3 : Math.min(4.6, 1.2 + Math.sqrt(volume) * 0.3), // one lump, the rest is crumbs
      });
    }
  }
  return out;
}

/** Now and then a crumb rolls off a corner that has snow next to it. */
export function roll(p: Pile, dt: number, rnd: Rnd = Math.random): Clump | undefined {
  if (rnd() > dt / 2.5) return;
  const left = rnd() < 0.5, i = left ? 5 : p.h.length - 6;
  if (!(p.h[i] > 1)) return;
  return { x: left ? 3 : p.width - 3, y: p.base[left ? 1 : p.base.length - 2] - 2, vx: (left ? -1 : 1) * (12 + rnd() * 22), vy: 0, r: 1.4 + rnd() * 1.4 };
}
