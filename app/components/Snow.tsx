"use client";

// Winter only (app/lib/season.ts): snow falls over the page, settles on every [data-snow] card or button and breaks off on scroll.
import { useEffect, useRef } from "react";
import { isWinter } from "../lib/season";
import { STEP, bumps, makePile, roll, settle, shake, type Clump, type Pile } from "../lib/snow";

interface Card {
  host: HTMLElement;
  ctx: CanvasRenderingContext2D;
  /** Whether we made the host `position: relative`, so cleanup only undoes our own change. */
  placed: boolean;
  pile?: Pile;
  /** Fixed unevenness: of the underside, and column by column. */
  lip: Float32Array;
  grain: Float32Array;
  /** Page position of the card's top edge. */
  y: number;
  /** When its snow last settled, and the heights last painted. */
  at: number;
  drawn: Float32Array;
}
interface Flake { x: number; y: number; r: number; fall: number; sway: number; phase: number; alpha: number; near: boolean }

function sprite(size: number, paint: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d")!;
  c.translate(size / 2, size / 2);
  c.scale(size / 2, size / 2);
  paint(c);
  return canvas;
}
// White alone vanishes on light surfaces, so every sprite turns cool blue towards its edge.
const soft = (stops: [number, string][]) => (c: CanvasRenderingContext2D) => {
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  c.fillStyle = g;
  c.fillRect(-1, -1, 2, 2);
};

function start(sky: HTMLCanvasElement) {
  const c = sky.getContext("2d")!;
  const phone = innerWidth < 768;
  const dpr = Math.min(devicePixelRatio, 1.5);
  const max = phone ? 8.5 : 14;
  const small = sprite(24, soft([[0, "#e6effb"], [0.45, "rgb(219 232 248 / .95)"], [0.72, "rgb(178 202 232 / .5)"], [1, "rgb(140 172 212 / 0)"]]));
  const big = sprite(64, soft([[0, "rgb(240 246 255 / .9)"], [0.4, "rgb(222 234 249 / .7)"], [0.7, "rgb(158 187 224 / .35)"], [1, "rgb(150 182 220 / 0)"]]));
  const lump = sprite(32, (s) => {
    const lobes = [[-0.32, 0.1, 0.52], [0.34, 0.2, 0.46], [0.12, -0.3, 0.54], [-0.1, 0.36, 0.42]];
    for (const [grow, lift, colour] of [[0.1, 0, "#9dbadd"], [0, 0, "#c6d9ef"], [-0.1, -0.1, "#f1f6fd"]] as const) for (const [x, y, r] of lobes) {
      s.fillStyle = colour;
      s.beginPath();
      s.arc(x, y + lift, r + grow, 0, 7);
      s.fill();
    }
  });

  let w = 0, h = 0, count = phone ? 45 : 90, cost = 0;
  let stale = true, last = performance.now(), lastY = scrollY, lastV = 0, raf = 0;
  const clumps: Clump[] = [];
  const flakes = Array.from({ length: count }, (_, i): Flake => {
    const near = i % 14 === 0, depth = Math.random();
    return {
      x: Math.random(), y: Math.random(), near,
      r: near ? 5 + depth * 5 : 1.3 + depth * 1.7,
      fall: near ? 60 + depth * 30 : 24 + depth * 34,
      sway: 8 + Math.random() * 16, phase: Math.random() * 7,
      alpha: near ? 0.5 : 0.6 + depth * 0.35,
    };
  });
  // The pile's own small canvas is a child of the card, so it scrolls with it even where scrolling runs off the main thread.
  // shortcut: hosts are collected once; one that React remounts later (the send button after a sent message) stays bare. Add a MutationObserver if that matters.
  const cards = [...document.querySelectorAll<HTMLElement>("[data-snow]")].map((host): Card => {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, { position: "absolute", pointerEvents: "none", zIndex: "12", maxWidth: "none" });
    const placed = getComputedStyle(host).position === "static";
    if (placed) host.style.position = "relative";
    host.append(canvas);
    return { host, placed, ctx: canvas.getContext("2d")!, lip: new Float32Array(), grain: new Float32Array(), y: 0, at: last, drawn: new Float32Array() };
  });

  function measure() {
    stale = false;
    if (sky.clientWidth !== w || sky.clientHeight !== h) {
      w = sky.width = sky.clientWidth;
      h = sky.height = sky.clientHeight;
    }
    for (const card of cards) {
      // offset sizes ignore the reveal and hover transforms that getBoundingClientRect includes
      const { offsetWidth: width, offsetHeight: tall } = card.host;
      card.y = card.host.getBoundingClientRect().top + scrollY;
      if (!width || card.pile?.width === width) continue; // hidden, or unchanged
      const style = getComputedStyle(card.host);
      const corner = (value: string) => Math.min(parseFloat(value) || 0, tall / 2); // pills say 9999px
      const radii: [number, number] = [corner(style.borderTopLeftRadius), corner(style.borderTopRightRadius)];
      const deep = Math.min(max, tall * 0.15); // a button carries less than a card
      card.pile = makePile(width, radii, deep, 0.9);
      card.lip = bumps(card.pile.h.length, 5, Math.random);
      card.grain = card.lip.map(Math.random);
      card.drawn = new Float32Array(card.pile.h.length);
      const { canvas } = card.ctx, height = deep + Math.max(...radii) + 8;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      Object.assign(canvas.style, {
        width: `${width}px`, height: `${height}px`,
        left: `${-card.host.clientLeft}px`, top: `${-card.host.clientTop - deep - 2}px`,
      });
    }
  }

  function drawPile({ ctx, pile, lip, grain, drawn }: Card) {
    const { h: tall, base } = pile!, n = tall.length, edge = pile!.max + 2;
    /** Fills between two depths, each a share of the snow's height plus pixels; both fade out where the card is bare. */
    const band = (fill: string, topShare: number, topPx: number, lipPx: number) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (let i = 0; i < n; i++) ctx.lineTo(i * STEP, edge + base[i] - tall[i] * topShare * (0.93 + 0.14 * grain[i]) + topPx * Math.min(1, tall[i] / 3));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(i * STEP, edge + base[i] + (lipPx + 1.8 * lip[i]) * Math.min(1, tall[i] / 4));
      ctx.fill();
    };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, pile!.width, ctx.canvas.height);
    band("rgb(52 84 138 / .1)", 0, 0, 5);
    band("rgb(52 84 138 / .16)", 0, 0, 3);
    band("rgb(134 165 207 / .7)", 1, -0.6, 1.5);
    band("#fbfdff", 1, 0.2, 1);
    // Shade gathers towards the bottom, following the crest, with a few grains so it reads as powder.
    for (const [share, depth] of [[0.62, 0.2], [0.42, 0.26], [0.22, 0.34]]) band(`rgb(142 176 219 / ${depth})`, share, 0, 1);
    ctx.fillStyle = "rgb(120 155 203 / .28)";
    for (let i = 0; i < n; i++) if (grain[i] < 0.45 && tall[i] > 3) ctx.fillRect(i * STEP, edge + base[i] - tall[i] * grain[i] * 1.9, 1, 1);
    drawn.set(tall);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const began = performance.now();
    const dt = Math.min(0.1, Math.max(0.001, (now - last) / 1000)), top = scrollY, dy = top - lastY;
    last = now;
    lastY = top;
    // A jump (an anchor without smooth scrolling, a reload) is not a shake.
    const v = Math.abs(dy) > h ? 0 : dy / dt;
    if (stale || (v && !lastV)) measure();
    const force = v && Math.abs(v) + 0.6 * Math.abs(v - lastV); // reversing shakes harder
    lastV = v;

    for (const card of cards) {
      const { pile } = card, y = card.y - top;
      if (!pile || y < -40 || y > h + max) continue;
      settle(pile, Math.max(0, now - card.at) / 1000);
      card.at = now;
      const loose = shake(pile, force, -v, dt);
      const crumb = roll(pile, dt);
      if (crumb) loose.push(crumb);
      if (loose.length) {
        // read live: the carousel moves cards sideways without any resize
        const box = card.host.getBoundingClientRect();
        if (box.right > 0 && box.left < w) for (const l of loose) if (clumps.length < count * 1.6) clumps.push({ ...l, x: l.x + box.left, y: l.y + box.top });
      }
      if (pile.h.some((t, i) => Math.abs(t - card.drawn[i]) > 0.25)) drawPile(card);
    }

    c.clearRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      const f = flakes[i];
      // Positions are shares of the screen (they survive a resize) and wrap; nearer flakes slip more with the page.
      f.y = (f.y + (f.fall * dt - dy * (f.near ? 0.3 : 0.12)) / h) % 1;
      if (f.y < 0) f.y += 1;
      f.phase += dt * 0.7;
      const x = f.x * (w + 40) - 20 + Math.sin(f.phase) * f.sway, y = f.y * (h + 40) - 20;
      c.globalAlpha = f.alpha;
      c.drawImage(f.near ? big : small, x - f.r, y - f.r, f.r * 2, f.r * 2);
    }
    c.globalAlpha = 1;
    for (let i = clumps.length - 1; i >= 0; i--) {
      const l = clumps[i];
      const drag = Math.exp(-1.6 * dt);
      l.vx *= drag;
      l.vy = l.vy * drag + 620 * dt;
      l.x += l.vx * dt;
      l.y += l.vy * dt;
      if (l.y > h + 10) clumps.splice(i, 1);
      else c.drawImage(lump, l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
    }

    cost += (performance.now() - began - cost) * 0.02; // slow enough to shrug off the first frame's setup
    if (cost > 3 && count > 20) {
      count = Math.floor(count * 0.7);
      cost = 0;
    }
  }

  sky.hidden = false;
  // Resizes, expanding cards, late GitHub data and fonts.
  const watch = new ResizeObserver(() => (stale = true));
  for (const el of [sky, document.body, ...cards.map((card) => card.host)]) watch.observe(el);
  raf = requestAnimationFrame(frame); // the browser itself pauses this in a hidden tab
  return () => {
    cancelAnimationFrame(raf);
    watch.disconnect();
    sky.hidden = true;
    for (const card of cards) {
      if (card.placed) card.host.style.position = "";
      card.ctx.canvas.remove();
    }
  };
}

export default function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isWinter()) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = still.matches ? undefined : start(ref.current!);
    };
    still.addEventListener("change", sync);
    sync();
    return () => {
      still.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  // z 45: under the navbar (50) and the CV modal (100), above the page and its film grain (40).
  return <canvas ref={ref} hidden aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 45 }} />;
}
