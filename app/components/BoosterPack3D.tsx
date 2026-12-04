"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";

type PackPhase = "sealed" | "tearing" | "opening" | "revealed";

const PACK_W = 2.28;
const PACK_H = 3.36;
const TEAR_V = 0.875; // Top 12.5% of the pack is the horizontal rip-off strip
const TEAR_Y = -PACK_H / 2 + PACK_H * TEAR_V;

/**
 * Compute pillow-puffy Z displacement + horizontal crimp grooves + corner tension creases
 * for a realistic heat-sealed foil booster pack.
 */
function computePackZ(u: number, v: number, isBack: boolean): number {
  const crimpTop = 0.905;
  const crimpBottom = 0.095;

  // Smooth mask: 0 in crimp fins, 1 in pillow body
  const smoothstep = (e0: number, e1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const bodyMaskV =
    smoothstep(crimpBottom - 0.01, crimpBottom + 0.09, v) *
    (1 - smoothstep(crimpTop - 0.09, crimpTop + 0.01, v));
  const bodyMaskU =
    smoothstep(0.0, 0.14, u) * (1 - smoothstep(0.86, 1.0, u));

  // Soft pillow dome
  const domeU = Math.pow(Math.sin(Math.PI * u), 0.72);
  const domeV = Math.pow(
    Math.sin(
      Math.PI *
        Math.max(0, Math.min(1, (v - crimpBottom) / (crimpTop - crimpBottom)))
    ),
    0.62
  );
  let z = 0.012 + 0.195 * domeU * domeV * bodyMaskV * (0.25 + 0.75 * bodyMaskU);

  // Subtle diagonal foil tension creases near the 4 corners of the pillow
  const edgeProxU = Math.pow(Math.abs(u - 0.5) * 2, 2.2);
  const edgeProxV = Math.pow(Math.abs(v - 0.5) * 2, 2.0);
  const crease =
    Math.sin(u * Math.PI * 5.0 + v * 16.0) *
    0.008 *
    edgeProxU *
    edgeProxV *
    bodyMaskV;
  z += crease;

  // Horizontal crimped foil grooves on top & bottom heat-seal fins
  const inTopCrimp = smoothstep(crimpTop - 0.015, crimpTop + 0.01, v);
  const inBotCrimp = 1 - smoothstep(crimpBottom - 0.01, crimpBottom + 0.015, v);
  const crimpFactor = Math.max(inTopCrimp, inBotCrimp);
  if (crimpFactor > 0.001) {
    const ridges = Math.sin(v * Math.PI * 76) * 0.009 * crimpFactor;
    const verticalMicro = Math.sin(u * Math.PI * 110) * 0.0025 * crimpFactor;
    z = 0.014 + ridges + verticalMicro;
  }

  // Authentic vertical center back fin seam on the back of booster pack
  if (isBack) {
    const centerDist = Math.abs(u - 0.5);
    const fin = Math.exp(-centerDist * 34) * 0.042 * (0.4 + 0.6 * bodyMaskV);
    z += fin;
  }

  return isBack ? -z : z;
}

/**
 * Build a sealed 3D foil segment (either the lower pouch body or the top tear-off strip)
 * with front sheet, back sheet, and stitched perimeter walls.
 */
function buildFoilSegmentGeometry(
  vMin: number,
  vMax: number,
  segU: number,
  segV: number,
  closeTop: boolean,
  closeBottom: boolean
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const sideFlags: number[] = []; // 0 = front, 1 = back, 2 = edge
  const indices: number[] = [];

  const cols = segU + 1;
  const rows = segV + 1;

  // 1. Front sheet (uv.x from 0..1, uv.y from vMin..vMax)
  const frontStart = 0;
  for (let iy = 0; iy < rows; iy++) {
    const ty = iy / segV;
    const v = vMin + (vMax - vMin) * ty;
    const y = (v - 0.5) * PACK_H;
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / segU;
      const x = (u - 0.5) * PACK_W;
      const z = computePackZ(u, v, false);
      positions.push(x, y, z);
      uvs.push(u, v);
      sideFlags.push(0);
    }
  }

  for (let iy = 0; iy < segV; iy++) {
    for (let ix = 0; ix < segU; ix++) {
      const a = frontStart + iy * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  // 2. Back sheet (flipped winding so normals face -Z; u mirrored so back text reads cleanly)
  const backStart = positions.length / 3;
  for (let iy = 0; iy < rows; iy++) {
    const ty = iy / segV;
    const v = vMin + (vMax - vMin) * ty;
    const y = (v - 0.5) * PACK_H;
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / segU;
      const x = (u - 0.5) * PACK_W;
      const z = computePackZ(u, v, true);
      positions.push(x, y, z);
      uvs.push(1 - u, v);
      sideFlags.push(1);
    }
  }

  for (let iy = 0; iy < segV; iy++) {
    for (let ix = 0; ix < segU; ix++) {
      const a = backStart + iy * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, d, b, a, c, d);
    }
  }

  // Helper to stitch two vertex chains (front & back edges) with quads
  const stitchEdge = (
    frontIdxFn: (i: number) => number,
    backIdxFn: (i: number) => number,
    count: number,
    flip: boolean
  ) => {
    const start = positions.length / 3;
    for (let i = 0; i <= count; i++) {
      const fi = frontIdxFn(i);
      const bi = backIdxFn(i);
      positions.push(positions[fi * 3], positions[fi * 3 + 1], positions[fi * 3 + 2]);
      uvs.push(uvs[fi * 2], uvs[fi * 2 + 1]);
      sideFlags.push(2);

      positions.push(positions[bi * 3], positions[bi * 3 + 1], positions[bi * 3 + 2]);
      uvs.push(uvs[bi * 2], uvs[bi * 2 + 1]);
      sideFlags.push(2);
    }
    for (let i = 0; i < count; i++) {
      const a = start + i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (flip) {
        indices.push(a, c, d, a, d, b);
      } else {
        indices.push(a, d, c, a, b, d);
      }
    }
  };

  // Left sealed edge (ix = 0)
  stitchEdge(
    (i) => frontStart + i * cols,
    (i) => backStart + i * cols,
    segV,
    false
  );
  // Right sealed edge (ix = segU)
  stitchEdge(
    (i) => frontStart + i * cols + segU,
    (i) => backStart + i * cols + segU,
    segV,
    true
  );
  // Bottom sealed edge (iy = 0)
  if (closeBottom) {
    stitchEdge(
      (i) => frontStart + i,
      (i) => backStart + i,
      segU,
      true
    );
  }
  // Top sealed edge (iy = segV)
  if (closeTop) {
    stitchEdge(
      (i) => frontStart + segV * cols + i,
      (i) => backStart + segV * cols + i,
      segU,
      false
    );
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setAttribute("aSide", new THREE.Float32BufferAttribute(sideFlags, 1));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Build a crisp 3D rounded-corner solid white card mesh.
 */
function buildBlankCardGeometry(
  w = 1.92,
  h = 2.68,
  depth = 0.032,
  radius = 0.13
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + h - radius);
  shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  shape.lineTo(x + radius, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geom.center();
  return geom;
}

/**
 * Draw high-DPI procedural textures matching the Spotify Wrapped pearlescent foil pack reference:
 * Returns both a base pearl-pastel color texture AND an ink-mask texture so the shader keeps
 * black typography razor-sharp while bare foil shimmers with full 3D iridescence.
 */
function createPackTextures(): {
  frontColorTex: THREE.CanvasTexture;
  frontInkTex: THREE.CanvasTexture;
  backColorTex: THREE.CanvasTexture;
  backInkTex: THREE.CanvasTexture;
} {
  const W = 1024;
  const H = 1500;

  const paintFoilBase = (ctx: CanvasRenderingContext2D, isBack: boolean) => {
    // Luminous pearlescent silvery-white base
    const baseGrad = ctx.createLinearGradient(0, 0, W, H);
    baseGrad.addColorStop(0, "#eef7fb");
    baseGrad.addColorStop(0.28, "#f7f2fb");
    baseGrad.addColorStop(0.55, "#e6f6f9");
    baseGrad.addColorStop(0.8, "#f6eef8");
    baseGrad.addColorStop(1, "#eaf3f8");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

    // Soft pastel iridescent blooms (cyan, orchid-pink, lavender, mint) like the reference
    const blooms: Array<[number, number, number, string]> = isBack
      ? [
          [W * 0.25, H * 0.25, W * 0.65, "rgba(182, 240, 255, 0.45)"],
          [W * 0.78, H * 0.48, W * 0.6, "rgba(245, 168, 242, 0.42)"],
          [W * 0.3, H * 0.78, W * 0.6, "rgba(185, 248, 224, 0.4)"],
          [W * 0.72, H * 0.16, W * 0.45, "rgba(198, 190, 255, 0.38)"],
        ]
      : [
          [W * 0.82, H * 0.34, W * 0.56, "rgba(244, 152, 238, 0.52)"],
          [W * 0.22, H * 0.28, W * 0.62, "rgba(170, 244, 255, 0.48)"],
          [W * 0.68, H * 0.54, W * 0.52, "rgba(155, 238, 248, 0.52)"],
          [W * 0.14, H * 0.76, W * 0.55, "rgba(232, 168, 248, 0.44)"],
          [W * 0.56, H * 0.84, W * 0.52, "rgba(195, 252, 232, 0.42)"],
          [W * 0.52, H * 0.46, W * 0.42, "rgba(255, 255, 255, 0.55)"],
        ];

    for (const [cx, cy, r, color] of blooms) {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // Subtle edge foil shading to accentuate pillow tension
    const leftEdge = ctx.createLinearGradient(0, 0, W * 0.11, 0);
    leftEdge.addColorStop(0, "rgba(120, 145, 175, 0.28)");
    leftEdge.addColorStop(0.45, "rgba(255, 255, 255, 0.32)");
    leftEdge.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = leftEdge;
    ctx.fillRect(0, 0, W * 0.12, H);

    const rightEdge = ctx.createLinearGradient(W, 0, W * 0.88, 0);
    rightEdge.addColorStop(0, "rgba(140, 130, 180, 0.28)");
    rightEdge.addColorStop(0.45, "rgba(255, 255, 255, 0.28)");
    rightEdge.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = rightEdge;
    ctx.fillRect(W * 0.88, 0, W * 0.12, H);

    // Top & bottom horizontal crimped foil bands
    const drawCrimpBand = (yStart: number, bandH: number) => {
      const bandGrad = ctx.createLinearGradient(0, yStart, 0, yStart + bandH);
      bandGrad.addColorStop(0, "rgba(255, 255, 255, 0.5)");
      bandGrad.addColorStop(0.25, "rgba(165, 232, 255, 0.45)");
      bandGrad.addColorStop(0.52, "rgba(248, 178, 240, 0.42)");
      bandGrad.addColorStop(0.78, "rgba(178, 248, 232, 0.45)");
      bandGrad.addColorStop(1, "rgba(160, 180, 210, 0.35)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, yStart, W, bandH);

      // Horizontal seal lines
      for (let y = yStart + 6; y < yStart + bandH; y += 11) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
        ctx.fillRect(0, y, W, 3);
        ctx.fillStyle = "rgba(110, 135, 175, 0.24)";
        ctx.fillRect(0, y + 3, W, 2.5);
      }

      // Crisp metallic heat-seal crease border
      ctx.fillStyle = "rgba(95, 115, 155, 0.32)";
      ctx.fillRect(0, yStart === 0 ? bandH - 3 : yStart, W, 3);
    };

    drawCrimpBand(0, H * 0.095);
    drawCrimpBand(H * 0.905, H * 0.095);

    // Subtle tear perforation notch marks along the tear line (y = H * (1 - TEAR_V))
    const tearPixelY = H * (1 - TEAR_V);
    ctx.save();
    ctx.strokeStyle = "rgba(90, 105, 140, 0.22)";
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(28, tearPixelY);
    ctx.lineTo(W - 28, tearPixelY);
    ctx.stroke();
    ctx.restore();

    // Small V-notches on left and right edges at the tear line
    ctx.fillStyle = "rgba(60, 70, 95, 0.45)";
    ctx.beginPath();
    ctx.moveTo(0, tearPixelY - 12);
    ctx.lineTo(22, tearPixelY);
    ctx.lineTo(0, tearPixelY + 12);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W, tearPixelY - 12);
    ctx.lineTo(W - 22, tearPixelY);
    ctx.lineTo(W, tearPixelY + 12);
    ctx.closePath();
    ctx.fill();

    // Center vertical foil flap shadow on back
    if (isBack) {
      const seam = ctx.createLinearGradient(W * 0.45, 0, W * 0.55, 0);
      seam.addColorStop(0, "rgba(255,255,255,0)");
      seam.addColorStop(0.42, "rgba(105,120,155,0.22)");
      seam.addColorStop(0.5, "rgba(255,255,255,0.55)");
      seam.addColorStop(0.58, "rgba(105,120,155,0.18)");
      seam.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = seam;
      ctx.fillRect(W * 0.45, H * 0.095, W * 0.1, H * 0.81);
    }
  };

  // --- FRONT CANVAS ---
  const frontColorCanvas = document.createElement("canvas");
  frontColorCanvas.width = W;
  frontColorCanvas.height = H;
  const fCtx = frontColorCanvas.getContext("2d")!;
  paintFoilBase(fCtx, false);

  const frontInkCanvas = document.createElement("canvas");
  frontInkCanvas.width = W;
  frontInkCanvas.height = H;
  const fiCtx = frontInkCanvas.getContext("2d")!;
  fiCtx.fillStyle = "#000000";
  fiCtx.fillRect(0, 0, W, H);

  // Helper to paint black print on BOTH color canvas (deep black) and ink mask (white = ink)
  const drawFrontPrint = (ctx: CanvasRenderingContext2D, color: string) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textBaseline = "alphabetic";

    // Giant stacked editorial display headline (matching "Your / Top 5 / Artists")
    // Condensed horizontally via scale(0.70, 1.08) with generous clearance before right spine
    const lines = ["Kev's", "Booster", "Pack EX"];
    const startY = 478;
    const lineStep = 236;
    lines.forEach((line, idx) => {
      ctx.save();
      ctx.translate(62, startY + idx * lineStep);
      ctx.scale(0.7, 1.08);
      ctx.font = "800 222px Outfit, Poppins, -apple-system, sans-serif";
      ctx.fillText(line, 0, 0);
      ctx.restore();
    });

    // Right vertical spine: black circle "K" badge + "2026" bold + "PORTFOLIO" outline!
    const spineX = W - 110;
    const badgeY = 300;
    ctx.beginPath();
    ctx.arc(spineX, badgeY, 54, 0, Math.PI * 2);
    ctx.fill();

    // Cutout / contrast K inside circle
    ctx.save();
    ctx.fillStyle = color === "#FFFFFF" ? "#000000" : "#eef6fa";
    ctx.font = "800 58px Outfit, Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("K", spineX, badgeY + 3);
    ctx.restore();

    // Rotated "2026" (solid heavy) + "PORTFOLIO" (sleek outlined)
    ctx.save();
    ctx.translate(spineX, badgeY + 76);
    ctx.rotate(Math.PI / 2);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    ctx.save();
    ctx.scale(0.84, 1.02);
    ctx.font = "800 112px Outfit, Poppins, sans-serif";
    ctx.fillText("2026", 0, 0);
    const yearW = ctx.measureText("2026").width;

    // Outlined "PORTFOLIO" right after "2026"
    ctx.font = "700 102px Outfit, Poppins, sans-serif";
    ctx.lineWidth = 4.2;
    ctx.strokeText("PORTFOLIO", yearW + 8, 0);
    ctx.restore();
    ctx.restore();

    // Bottom left: "TRADING CARD PACK"
    ctx.save();
    ctx.translate(68, H - 208);
    ctx.scale(1.04, 0.96);
    ctx.font = "800 40px Outfit, Poppins, sans-serif";
    ctx.fillText("TRADING CARD PACK", 0, 0);
    ctx.restore();

    // Bottom right: "#1-6"
    ctx.save();
    ctx.textAlign = "right";
    ctx.font = "800 42px Outfit, Poppins, sans-serif";
    ctx.fillText("#1-6", W - 66, H - 208);
    ctx.restore();

    ctx.restore();
  };

  drawFrontPrint(fCtx, "#0B0B0F");
  drawFrontPrint(fiCtx, "#FFFFFF");

  // --- BACK CANVAS ---
  const backColorCanvas = document.createElement("canvas");
  backColorCanvas.width = W;
  backColorCanvas.height = H;
  const bCtx = backColorCanvas.getContext("2d")!;
  paintFoilBase(bCtx, true);

  const backInkCanvas = document.createElement("canvas");
  backInkCanvas.width = W;
  backInkCanvas.height = H;
  const biCtx = backInkCanvas.getContext("2d")!;
  biCtx.fillStyle = "#000000";
  biCtx.fillRect(0, 0, W, H);

  const drawBackPrint = (ctx: CanvasRenderingContext2D, color: string) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textAlign = "center";

    // Top label
    ctx.font = "800 30px Outfit, Poppins, sans-serif";
    ctx.fillText("SERIES 01 · 2026 PORTFOLIO EDITION", W / 2, 265);

    // Thin divider
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 295);
    ctx.lineTo(W - 110, 295);
    ctx.stroke();

    // Center emblem
    ctx.beginPath();
    ctx.arc(W / 2, 620, 74, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.font = "800 76px Outfit, Poppins, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("K", W / 2, 624);

    ctx.textBaseline = "alphabetic";
    ctx.font = "800 44px Outfit, Poppins, sans-serif";
    ctx.fillText("KEVIN SAFRISAL MAULANA", W / 2, 770);

    ctx.font = "600 28px Outfit, Poppins, sans-serif";
    ctx.fillText("CONTAINS 1 COLLECTIBLE MYSTERY CARD", W / 2, 828);

    // Rarity odds pill box
    ctx.lineWidth = 3;
    ctx.strokeRect(190, 880, W - 380, 92);
    ctx.font = "700 26px Outfit, Poppins, sans-serif";
    ctx.fillText("5 COMMON   ·   1 SECRET RARE", W / 2, 936);

    // Bottom left info
    ctx.textAlign = "left";
    ctx.font = "700 24px Outfit, Poppins, sans-serif";
    ctx.fillText("SWIPE TOP TO RIP OPEN", 96, H - 255);
    ctx.font = "600 22px Outfit, Poppins, sans-serif";
    ctx.fillText("KEVINSAFRISAL.WEB.ID", 96, H - 215);

    // Minimalist barcode bottom right
    const barX = W - 310;
    const barY = H - 295;
    const barPattern = [4, 2, 7, 3, 2, 6, 2, 4, 8, 2, 3, 5, 2, 7, 3, 4, 2, 6, 3, 5, 2, 4];
    let cx = barX;
    barPattern.forEach((bw, idx) => {
      if (idx % 2 === 0) {
        ctx.fillRect(cx, barY, bw * 2.1, 86);
      }
      cx += bw * 2.1 + 3;
    });

    ctx.restore();
  };

  drawBackPrint(bCtx, "#101016");
  drawBackPrint(biCtx, "#FFFFFF");

  const makeTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  return {
    frontColorTex: makeTex(frontColorCanvas, true),
    frontInkTex: makeTex(frontInkCanvas, false),
    backColorTex: makeTex(backColorCanvas, true),
    backInkTex: makeTex(backInkCanvas, false),
  };
}

const FOIL_VERTEX_SHADER = /* glsl */ `
  attribute float aSide;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vSide;

  uniform float uIsTopStrip;
  uniform float uTearProgress;
  uniform float uTearDir;
  uniform float uCrinkle;

  void main() {
    vUv = uv;
    vSide = aSide;
    vec3 pos = position;

    // Subtle foil micro-crinkle vibration when user drags the top strip
    if (uCrinkle > 0.001) {
      float wave = sin(pos.x * 18.0 + pos.y * 24.0 + uCrinkle * 40.0);
      pos.z += wave * 0.012 * uCrinkle;
    }

    // Progressive horizontal rip-open curl on the top tear strip
    // Uses physical position.x so front sheet, back sheet, and edge walls peel together in lockstep
    if (uIsTopStrip > 0.5 && uTearProgress > 0.001) {
      float xNorm = clamp((pos.x / 2.28) + 0.5, 0.0, 1.0);
      float uAlong = uTearDir > 0.0 ? xNorm : (1.0 - xNorm);
      float peel = clamp((uTearProgress * 1.32 - uAlong) / 0.42, 0.0, 1.0);
      float easePeel = peel * peel * (3.0 - 2.0 * peel);

      // Lift upward, curl back slightly, and pull away along tear direction
      pos.y += easePeel * (0.28 + 0.48 * uTearProgress);
      pos.z += sin(easePeel * 3.14159) * 0.28 + easePeel * 0.14;
      pos.x += uTearDir * easePeel * 0.22 * uTearProgress;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FOIL_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vSide;

  uniform sampler2D uFrontColor;
  uniform sampler2D uFrontInk;
  uniform sampler2D uBackColor;
  uniform sampler2D uBackInk;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uTearHighlight;

  // Smooth pearlescent rainbow cosine palette (cyan -> orchid pink -> lavender -> mint)
  vec3 iridPalette(float t) {
    vec3 a = vec3(0.84, 0.88, 0.93);
    vec3 b = vec3(0.18, 0.17, 0.21);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.05, 0.34, 0.62);
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.2);

    bool isBack = vSide > 0.5 && vSide < 1.5;
    bool isEdge = vSide > 1.5;

    vec3 baseCol = isBack
      ? texture2D(uBackColor, vUv).rgb
      : texture2D(uFrontColor, vUv).rgb;
    float inkMask = isEdge
      ? 0.0
      : (isBack ? texture2D(uBackInk, vUv).r : texture2D(uFrontInk, vUv).r);

    // Dynamic angle-dependent iridescent foil shift
    float phase = ndotv * 1.45 + vUv.x * 0.55 - vUv.y * 0.42 + sin(uTime * 0.55) * 0.06;
    vec3 irid = iridPalette(phase);

    // Three-point studio lighting for crisp metallic pillow contours
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.95));
    vec3 L2 = normalize(vec3(-0.75, -0.35, 0.7));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(dot(N, H1), 0.0), 34.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 18.0);

    // Metallic foil blend
    vec3 foilLit = mix(baseCol, irid, 0.42 + fresnel * 0.36);
    foilLit *= (0.76 + 0.30 * diff1 + 0.14 * diff2);
    foilLit += vec3(0.95, 0.98, 1.0) * spec1 * 0.48;
    foilLit += irid * spec2 * 0.28;
    foilLit += irid * fresnel * 0.22;

    // Subtle sheen along the top tear line when user hovers/swipes it
    float distToTear = abs(vUv.y - 0.875);
    float tearGlow = smoothstep(0.014, 0.0, distToTear) * uTearHighlight;
    foilLit += vec3(0.82, 0.96, 0.48) * tearGlow * 0.45;

    // Deep crisp printed black ink with subtle satin gloss (keeps text sharp at all angles)
    vec3 inkCol = vec3(0.045, 0.048, 0.062) + vec3(0.14) * spec1;
    vec3 finalCol = mix(foilLit, inkCol, smoothstep(0.15, 0.75, inkMask));

    gl_FragColor = vec4(finalCol, uOpacity);
  }
`;

export default function BoosterPack3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<PackPhase>("sealed");
  const [tearUI, setTearUI] = useState(0); // 0..1 visual tear bar progress
  const [webglFailed, setWebglFailed] = useState(false);

  // Mutable animation state shared cleanly between React UI and Three.js rAF loop
  const stateRef = useRef({
    phase: "sealed" as PackPhase,
    // Rotation & tilt targets (smoothly damped)
    rotY: 0,
    targetRotY: 0,
    rotX: 0,
    targetRotX: 0,
    velY: 0,
    velX: 0,
    hoverTiltX: 0,
    hoverTiltY: 0,
    // Card-specific rotation once revealed
    cardRotY: 0,
    cardTargetRotY: 0,
    cardRotX: 0,
    cardTargetRotX: 0,
    cardVelY: 0,
    cardVelX: 0,
    // Tear state
    tearProgress: 0,
    targetTearProgress: 0,
    tearDir: 1, // +1 left-to-right, -1 right-to-left
    tearHighlight: 0,
    crinkle: 0,
    // Reveal timeline progress (0..1)
    openElapsed: 0,
    // Pointer interaction state
    dragging: false,
    dragMode: "none" as "none" | "rotate" | "tear",
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    // Visibility pause
    inView: true,
  });

  const triggerInstantRip = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== "sealed" && s.phase !== "tearing") return;
    s.tearDir = 1;
    s.targetTearProgress = 1;
    s.phase = "opening";
    s.openElapsed = 0;
    // Gently face forward so the tear & card reveal look centered
    const fullTurns = Math.round(s.targetRotY / (Math.PI * 2));
    s.targetRotY = fullTurns * Math.PI * 2;
    s.targetRotX = 0.04;
    s.velY = 0;
    s.velX = 0;
    setPhase("opening");
    setTearUI(1);
  }, []);

  const resetPack = useCallback(() => {
    const s = stateRef.current;
    s.phase = "sealed";
    s.tearProgress = 0;
    s.targetTearProgress = 0;
    s.openElapsed = 0;
    s.crinkle = 0;
    s.rotY = 0;
    s.targetRotY = 0;
    s.rotX = 0;
    s.targetRotX = 0;
    s.velY = 0;
    s.velX = 0;
    s.cardRotY = 0;
    s.cardTargetRotY = 0;
    s.cardRotX = 0;
    s.cardTargetRotX = 0;
    s.cardVelY = 0;
    s.cardVelX = 0;
    setPhase("sealed");
    setTearUI(0);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "none";
    canvas.style.cursor = "grab";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.05, 7.3);

    // Lighting for the solid white 3D card (so its edges & depth read cleanly)
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.72);
    keyLight.position.set(3.5, 4.5, 5.5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xc7d2fe, 0.45);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Master group for the sealed/opening booster pack
    const packGroup = new THREE.Group();
    scene.add(packGroup);

    // Create procedural textures (refresh once Google Fonts finish loading for exact Outfit typography)
    let textures = createPackTextures();

    const makeFoilMaterial = (isTopStrip: boolean) =>
      new THREE.ShaderMaterial({
        vertexShader: FOIL_VERTEX_SHADER,
        fragmentShader: FOIL_FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uFrontColor: { value: textures.frontColorTex },
          uFrontInk: { value: textures.frontInkTex },
          uBackColor: { value: textures.backColorTex },
          uBackInk: { value: textures.backInkTex },
          uTime: { value: 0 },
          uOpacity: { value: 1 },
          uIsTopStrip: { value: isTopStrip ? 1.0 : 0.0 },
          uTearProgress: { value: 0 },
          uTearDir: { value: 1 },
          uCrinkle: { value: 0 },
          uTearHighlight: { value: 0 },
        },
      });

    const bodyGeom = buildFoilSegmentGeometry(0, TEAR_V, 42, 46, false, true);
    const bodyMat = makeFoilMaterial(false);
    const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
    packGroup.add(bodyMesh);

    const topGeom = buildFoilSegmentGeometry(TEAR_V, 1, 42, 10, true, false);
    const topMat = makeFoilMaterial(true);
    const topMesh = new THREE.Mesh(topGeom, topMat);
    packGroup.add(topMesh);

    // Dark metallic interior strip visible right inside the pouch once top tears open
    const cavityGeom = new THREE.PlaneGeometry(PACK_W * 0.72, 0.036);
    const cavityMat = new THREE.MeshBasicMaterial({
      color: 0x0b0b10,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const cavityMesh = new THREE.Mesh(cavityGeom, cavityMat);
    cavityMesh.position.set(0, TEAR_Y - 0.015, 0);
    cavityMesh.rotation.x = Math.PI / 2;
    packGroup.add(cavityMesh);

    // Blank Solid White Collectible Card (starts tucked inside pack, emerges on rip)
    const cardGroup = new THREE.Group();
    const cardGeom = buildBlankCardGeometry();
    const cardMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.0,
      clearcoat: 0.3,
      clearcoatRoughness: 0.24,
      emissive: 0xffffff,
      emissiveIntensity: 0.32,
      transparent: true,
      opacity: 1,
    });
    const cardMesh = new THREE.Mesh(cardGeom, cardMat);
    cardGroup.add(cardMesh);
    cardGroup.visible = false;
    scene.add(cardGroup);

    // Subtle foil sparkle particles emitted along the tear line
    const SPARKLE_COUNT = 26;
    const sparklePositions = new Float32Array(SPARKLE_COUNT * 3);
    const sparkleVelocities: THREE.Vector3[] = [];
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      sparklePositions[i * 3] = 0;
      sparklePositions[i * 3 + 1] = TEAR_Y;
      sparklePositions[i * 3 + 2] = 0.2;
      sparkleVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 1.9,
          0.6 + Math.random() * 1.8,
          (Math.random() - 0.5) * 1.4
        )
      );
    }
    const sparkleGeom = new THREE.BufferGeometry();
    sparkleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(sparklePositions, 3)
    );
    const sparkleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.075,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparkles = new THREE.Points(sparkleGeom, sparkleMat);
    scene.add(sparkles);

    // Refresh canvas textures once custom fonts (Outfit) finish loading
    let disposed = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        const nextTextures = createPackTextures();
        bodyMat.uniforms.uFrontColor.value = nextTextures.frontColorTex;
        bodyMat.uniforms.uFrontInk.value = nextTextures.frontInkTex;
        bodyMat.uniforms.uBackColor.value = nextTextures.backColorTex;
        bodyMat.uniforms.uBackInk.value = nextTextures.backInkTex;
        topMat.uniforms.uFrontColor.value = nextTextures.frontColorTex;
        topMat.uniforms.uFrontInk.value = nextTextures.frontInkTex;
        topMat.uniforms.uBackColor.value = nextTextures.backColorTex;
        topMat.uniforms.uBackInk.value = nextTextures.backInkTex;
        textures.frontColorTex.dispose();
        textures.frontInkTex.dispose();
        textures.backColorTex.dispose();
        textures.backInkTex.dispose();
        textures = nextTextures;
      });
    }

    // Resize handling
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      camera.aspect = width / height;
      // Slightly adjust camera distance on narrow screens so pack never clips
      camera.position.z = width < 340 ? 7.9 : 7.2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pause animation loop when scrolled offscreen to save mobile GPU/battery
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Pointer interaction helpers
    const isPointerInTearZone = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      // Top band of the centered pack (~10% to 33% from top of canvas, middle 78% horizontally)
      return nx >= 0.11 && nx <= 0.89 && ny >= 0.08 && ny <= 0.34;
    };

    const onPointerDown = (e: PointerEvent) => {
      const s = stateRef.current;
      if (s.phase === "opening") return;

      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic events without active pointerId
      }
      s.dragging = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.startX = e.clientX;
      s.startY = e.clientY;
      s.velX = 0;
      s.velY = 0;
      s.cardVelX = 0;
      s.cardVelY = 0;

      if (
        (s.phase === "sealed" || s.phase === "tearing") &&
        isPointerInTearZone(e.clientX, e.clientY)
      ) {
        s.dragMode = "tear";
        s.phase = "tearing";
        setPhase("tearing");
        canvas.style.cursor = "ew-resize";
      } else {
        s.dragMode = "rotate";
        canvas.style.cursor = "grabbing";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      const rect = canvas.getBoundingClientRect();

      if (!s.dragging) {
        // Desktop hover tilt + top tear-line highlight
        if (e.pointerType === "mouse") {
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          s.hoverTiltY = nx * 0.24;
          s.hoverTiltX = ny * 0.18;

          const inTop =
            (s.phase === "sealed" || s.phase === "tearing") &&
            isPointerInTearZone(e.clientX, e.clientY);
          s.tearHighlight = inTop ? 1 : 0;
          canvas.style.cursor = inTop ? "ew-resize" : "grab";
        }
        return;
      }

      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;

      if (s.dragMode === "tear") {
        const totalDx = e.clientX - s.startX;
        const tearSpan = Math.max(120, rect.width * 0.5);
        if (Math.abs(totalDx) > 4) {
          const facingSign = Math.cos(s.rotY) >= 0 ? 1 : -1;
          s.tearDir = (totalDx >= 0 ? 1 : -1) * facingSign;
        }
        const progress = Math.max(0, Math.min(1, Math.abs(totalDx) / tearSpan));
        s.targetTearProgress = progress;
        s.crinkle = Math.min(1, 0.35 + Math.abs(dx) * 0.04);
        s.tearHighlight = 1;
        setTearUI(progress);

        // Subtle physical tug on the pack while ripping
        s.targetRotY =
          Math.round(s.targetRotY / (Math.PI * 2)) * Math.PI * 2 +
          s.tearDir * progress * 0.16;
        s.targetRotX = -progress * 0.08;

        if (progress >= 0.62) {
          s.dragging = false;
          s.dragMode = "none";
          s.targetTearProgress = 1;
          s.phase = "opening";
          s.openElapsed = 0;
          const fullTurns = Math.round(s.targetRotY / (Math.PI * 2));
          s.targetRotY = fullTurns * Math.PI * 2;
          s.targetRotX = 0.04;
          setPhase("opening");
          setTearUI(1);
          canvas.style.cursor = "grab";
        }
        return;
      }

      if (s.dragMode === "rotate") {
        if (s.phase === "revealed") {
          s.cardTargetRotY += dx * 0.011;
          s.cardTargetRotX = Math.max(
            -0.65,
            Math.min(0.65, s.cardTargetRotX + dy * 0.0085)
          );
          s.cardVelY = dx * 0.0045;
          s.cardVelX = dy * 0.0025;
        } else {
          s.targetRotY += dx * 0.011;
          s.targetRotX = Math.max(
            -0.6,
            Math.min(0.6, s.targetRotX + dy * 0.0085)
          );
          s.velY = dx * 0.0045;
          s.velX = dy * 0.0025;
        }
      }
    };

    const onPointerUpOrCancel = () => {
      const s = stateRef.current;
      if (!s.dragging) return;
      s.dragging = false;
      canvas.style.cursor = "grab";

      if (s.dragMode === "tear") {
        if (s.targetTearProgress >= 0.48) {
          s.targetTearProgress = 1;
          s.phase = "opening";
          s.openElapsed = 0;
          const fullTurns = Math.round(s.targetRotY / (Math.PI * 2));
          s.targetRotY = fullTurns * Math.PI * 2;
          s.targetRotX = 0.04;
          setPhase("opening");
          setTearUI(1);
        } else {
          // Spring cleanly back to sealed if swipe was too short
          s.targetTearProgress = 0;
          s.phase = "sealed";
          setPhase("sealed");
          setTearUI(0);
        }
      }
      s.dragMode = "none";
    };

    const onPointerLeave = () => {
      const s = stateRef.current;
      if (!s.dragging) {
        s.hoverTiltX = 0;
        s.hoverTiltY = 0;
        s.tearHighlight = 0;
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUpOrCancel);
    canvas.addEventListener("pointercancel", onPointerUpOrCancel);
    canvas.addEventListener("pointerleave", onPointerLeave);

    // Main animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const s = stateRef.current;
      if (!s.inView) return;

      const elapsed = clock.elapsedTime;
      bodyMat.uniforms.uTime.value = elapsed;
      topMat.uniforms.uTime.value = elapsed;

      // Smooth crinkle decay
      s.crinkle += (0 - s.crinkle) * Math.min(1, dt * 8);
      bodyMat.uniforms.uCrinkle.value = s.crinkle * 0.45;
      topMat.uniforms.uCrinkle.value = s.crinkle;

      // Tear highlight pulse when sealed so users notice the horizontal rip zone
      const idlePulse =
        s.phase === "sealed" ? 0.22 + 0.16 * Math.sin(elapsed * 2.6) : 0;
      const targetHighlight = Math.max(idlePulse, s.tearHighlight);
      bodyMat.uniforms.uTearHighlight.value +=
        (targetHighlight - bodyMat.uniforms.uTearHighlight.value) *
        Math.min(1, dt * 10);
      topMat.uniforms.uTearHighlight.value =
        bodyMat.uniforms.uTearHighlight.value;

      // Tear progress spring interpolation
      const tearSpeed = s.phase === "opening" ? 7.5 : 14;
      s.tearProgress +=
        (s.targetTearProgress - s.tearProgress) * Math.min(1, dt * tearSpeed);
      topMat.uniforms.uTearProgress.value = s.tearProgress;
      topMat.uniforms.uTearDir.value = s.tearDir;

      if (s.phase === "sealed" || s.phase === "tearing") {
        // Inertia when released
        if (!s.dragging) {
          s.targetRotY += s.velY;
          s.targetRotX = Math.max(-0.55, Math.min(0.55, s.targetRotX + s.velX));
          s.velY *= Math.pow(0.92, dt * 60);
          s.velX *= Math.pow(0.92, dt * 60);
          // Gently return vertical tilt toward 0 when idle
          s.targetRotX *= Math.pow(0.97, dt * 60);
        }

        const idleBobY = Math.sin(elapsed * 1.8) * 0.065;
        const idleSwayY = s.dragging ? 0 : Math.sin(elapsed * 1.1) * 0.07;

        const desiredY = s.targetRotY + s.hoverTiltY + idleSwayY;
        const desiredX = s.targetRotX + s.hoverTiltX;

        s.rotY += (desiredY - s.rotY) * Math.min(1, dt * 10);
        s.rotX += (desiredX - s.rotX) * Math.min(1, dt * 10);

        packGroup.visible = true;
        packGroup.position.set(0, idleBobY, 0);
        packGroup.rotation.set(s.rotX, s.rotY, 0);
        packGroup.scale.setScalar(1);

        topMesh.visible = true;
        topMesh.position.set(0, 0, 0);
        topMesh.rotation.set(0, 0, 0);
        topMat.uniforms.uOpacity.value = 1;
        bodyMat.uniforms.uOpacity.value = 1;

        cavityMat.opacity = Math.min(1, s.tearProgress * 2.2);
        cardGroup.visible = false;
        sparkleMat.opacity = 0;
      } else if (s.phase === "opening") {
        s.openElapsed += dt;
        const t = s.openElapsed;

        // Smoothly align pack to face forward
        s.rotY += (s.targetRotY - s.rotY) * Math.min(1, dt * 8);
        s.rotX += (s.targetRotX - s.rotX) * Math.min(1, dt * 8);
        packGroup.rotation.set(s.rotX, s.rotY, 0);

        // Phase 1 (0.0s - 0.55s): Top strip detaches & floats away with spin
        const topFly = Math.max(0, Math.min(1, (t - 0.06) / 0.5));
        const topEase = easeOutCubic(topFly);
        topMesh.position.set(
          s.tearDir * topEase * 1.15,
          topEase * 1.25,
          topEase * 0.45
        );
        topMesh.rotation.set(-topEase * 0.45, s.tearDir * topEase * 0.35, -s.tearDir * topEase * 0.32);
        topMat.uniforms.uOpacity.value = Math.max(0, 1 - topEase * 1.15);
        cavityMat.opacity = 1;

        // Sparkle burst along tear line
        const sparkT = Math.max(0, Math.min(1, t / 0.72));
        sparkleMat.opacity = sparkT < 0.25 ? sparkT * 3.5 : Math.max(0, (1 - sparkT) * 1.15);
        const posArr = sparkleGeom.attributes.position.array as Float32Array;
        for (let i = 0; i < SPARKLE_COUNT; i++) {
          const vel = sparkleVelocities[i];
          const baseX = ((i / (SPARKLE_COUNT - 1)) - 0.5) * PACK_W * 0.92;
          posArr[i * 3] = baseX + vel.x * sparkT * 0.55;
          posArr[i * 3 + 1] = TEAR_Y + vel.y * sparkT * 0.65 - sparkT * sparkT * 0.4;
          posArr[i * 3 + 2] = 0.22 + vel.z * sparkT * 0.5;
        }
        sparkleGeom.attributes.position.needsUpdate = true;

        // Phase 2 (0.20s - 1.18s): Solid white card slides straight UP out of the ripped top opening,
        // then glides forward to center stage as the empty foil pouch drops away (zero Z-clipping!)
        const slideUpT = Math.max(0, Math.min(1, (t - 0.2) / 0.48));
        const slideUpEase = easeOutCubic(slideUpT);
        const centerT = Math.max(0, Math.min(1, (t - 0.56) / 0.62));
        const centerEase = easeInOutCubic(centerT);
        cardGroup.visible = t >= 0.2;

        const cardY = -0.16 + slideUpEase * 1.18 - centerEase * 1.02;
        const cardZ = centerEase * 0.64;
        cardGroup.position.set(0, cardY, cardZ);
        cardGroup.rotation.set(
          (1 - centerEase) * 0.04,
          Math.sin(centerEase * Math.PI) * 0.24,
          0
        );
        cardGroup.scale.setScalar(0.92 + centerEase * 0.14);

        // Phase 3 (0.38s - 1.12s): Opened foil pouch gracefully drops down & fades away
        const packDrop = Math.max(0, Math.min(1, (t - 0.38) / 0.72));
        const dropEase = easeInOutCubic(packDrop);
        packGroup.position.set(0, -dropEase * 3.1, -dropEase * 0.45);
        bodyMat.uniforms.uOpacity.value = Math.max(0, 1 - dropEase * 1.18);
        cavityMat.opacity = Math.max(0, 1 - dropEase * 1.5);

        if (t >= 1.18) {
          s.phase = "revealed";
          packGroup.visible = false;
          sparkleMat.opacity = 0;
          s.cardRotY = 0;
          s.cardTargetRotY = 0;
          s.cardRotX = 0;
          s.cardTargetRotX = 0;
          setPhase("revealed");
        }
      } else if (s.phase === "revealed") {
        packGroup.visible = false;
        cardGroup.visible = true;

        if (!s.dragging) {
          s.cardTargetRotY += s.cardVelY;
          s.cardTargetRotX = Math.max(
            -0.6,
            Math.min(0.6, s.cardTargetRotX + s.cardVelX)
          );
          s.cardVelY *= Math.pow(0.92, dt * 60);
          s.cardVelX *= Math.pow(0.92, dt * 60);
          s.cardTargetRotX *= Math.pow(0.97, dt * 60);
        }

        const idleBobY = Math.sin(elapsed * 1.9) * 0.055;
        const idleSway = s.dragging ? 0 : Math.sin(elapsed * 1.15) * 0.06;

        s.cardRotY +=
          (s.cardTargetRotY + s.hoverTiltY + idleSway - s.cardRotY) *
          Math.min(1, dt * 10);
        s.cardRotX +=
          (s.cardTargetRotX + s.hoverTiltX - s.cardRotX) *
          Math.min(1, dt * 10);

        cardGroup.position.set(0, idleBobY, 0.64);
        cardGroup.rotation.set(s.cardRotX, s.cardRotY, 0);
        cardGroup.scale.setScalar(1.06);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUpOrCancel);
      canvas.removeEventListener("pointercancel", onPointerUpOrCancel);
      canvas.removeEventListener("pointerleave", onPointerLeave);

      bodyGeom.dispose();
      topGeom.dispose();
      cavityGeom.dispose();
      cardGeom.dispose();
      sparkleGeom.dispose();
      bodyMat.dispose();
      topMat.dispose();
      cavityMat.dispose();
      cardMat.dispose();
      sparkleMat.dispose();
      textures.frontColorTex.dispose();
      textures.frontInkTex.dispose();
      textures.backColorTex.dispose();
      textures.backInkTex.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 420,
          borderRadius: "1.25rem",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.03)",
          color: "rgba(245,245,247,0.7)",
          fontSize: "0.85rem",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        3D Trading Card Pack requires WebGL.
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      {/* Subtle Deep Indigo Gallery Glow Behind the 3D Booster Pack */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -52%)",
          width: "min(340px, 86%)",
          height: "360px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(165, 180, 252, 0.22) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 74%)",
          filter: "blur(36px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Interactive 3D Stage */}
      <div
        ref={containerRef}
        role="region"
        aria-label="Interactive 3D Trading Card Booster Pack. Swipe horizontally across the top edge to rip open, or drag the body to rotate 360 degrees."
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "390px",
          height: "clamp(380px, 52vw, 455px)",
          minHeight: "380px",
        }}
      >
        {/* Subtle horizontal tear-zone guide cue when sealed/tearing */}
        {(phase === "sealed" || phase === "tearing") && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "12%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "54%",
              pointerEvents: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: phase === "tearing" ? 1 : 0.72,
              transition: "opacity 0.2s ease",
            }}
          >
            {phase === "tearing" && (
              <div
                style={{
                  width: "100%",
                  height: 3,
                  borderRadius: 9999,
                  background: "rgba(255, 255, 255, 0.16)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.round(tearUI * 100)}%`,
                    height: "100%",
                    background: "#CBEF6C",
                    transition: "width 0.05s linear",
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Caption & Action Bar below Pack (matching Spotify Wrapped's clean minimalist prompt) */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "-0.35rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.65rem",
          textAlign: "center",
          minHeight: "4.6rem",
        }}
      >
        {phase === "sealed" || phase === "tearing" ? (
          <>
            <div>
              <div
                style={{
                  color: "#F5F5F7",
                  fontSize: "0.86rem",
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {phase === "tearing"
                  ? "Keep swiping across to rip..."
                  : "Swipe top edge to rip open"}
              </div>
              <div
                style={{
                  color: "rgba(245, 245, 247, 0.48)",
                  fontSize: "0.75rem",
                  marginTop: 2,
                }}
              >
                *crinkle crinkle* · Drag pack to rotate 360°
              </div>
            </div>

            <button
              type="button"
              onClick={triggerInstantRip}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "rgba(245, 245, 247, 0.85)",
                borderRadius: 9999,
                padding: "6px 16px",
                fontSize: "0.74rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(203, 239, 108, 0.55)";
                e.currentTarget.style.background = "rgba(203, 239, 108, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.16)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
              }}
            >
              Tap to Rip Open →
            </button>
          </>
        ) : phase === "opening" ? (
          <div
            style={{
              color: "#CBEF6C",
              fontSize: "0.84rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            Ripping foil pack...
          </div>
        ) : (
          <>
            <div>
              <div
                style={{
                  color: "#F5F5F7",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                }}
              >
                Mystery Card Slot · Coming Soon
              </div>
              <div
                style={{
                  color: "rgba(245, 245, 247, 0.5)",
                  fontSize: "0.74rem",
                  marginTop: 2,
                }}
              >
                Drag card to inspect &amp; rotate 360°
              </div>
            </div>

            <button
              type="button"
              onClick={resetPack}
              style={{
                background: "#CBEF6C",
                color: "#0F0F12",
                border: "1px solid rgba(203, 239, 108, 0.75)",
                borderRadius: 9999,
                padding: "7px 20px",
                fontSize: "0.76rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(203, 239, 108, 0.22)",
              }}
            >
              Rip Another Pack ↻
            </button>
          </>
        )}
      </div>
    </div>
  );
}
