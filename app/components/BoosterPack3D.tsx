"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import {
  POKEDEX_CARDS,
  SECRET_RARE_ID,
  rollPokedexCard,
  type PokedexCard,
} from "../data/pokedexCards";
import {
  renderPokedexCardTextures,
  renderCardBackTexture,
} from "./pokedexCardRenderer";
import { useCanHover } from "../hooks/useCanHover";

type PackPhase = "sealed" | "tearing" | "opening" | "revealed";

const PACK_W = 2.28;
const PACK_H = 3.36;
const TEAR_V = 0.875; // Top 12.5% of the pack is the horizontal rip-off strip
const TEAR_Y = -PACK_H / 2 + PACK_H * TEAR_V;

const CARD_W = 1.96;
const CARD_H = 2.74;
const CARD_R = 0.125;
const STORAGE_KEY = "kevin-pokedex-collected-v1";

/**
 * Compute pillow-puffy Z displacement + horizontal crimp grooves + corner tension creases
 * for a realistic heat-sealed foil booster pack.
 */
function computePackZ(u: number, v: number, isBack: boolean): number {
  const crimpTop = 0.905;
  const crimpBottom = 0.095;

  const smoothstep = (e0: number, e1: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const bodyMaskV =
    smoothstep(crimpBottom - 0.01, crimpBottom + 0.09, v) *
    (1 - smoothstep(crimpTop - 0.09, crimpTop + 0.01, v));
  const bodyMaskU =
    smoothstep(0.0, 0.14, u) * (1 - smoothstep(0.86, 1.0, u));

  const domeU = Math.pow(Math.sin(Math.PI * u), 0.72);
  const domeV = Math.pow(
    Math.sin(
      Math.PI *
        Math.max(0, Math.min(1, (v - crimpBottom) / (crimpTop - crimpBottom)))
    ),
    0.62
  );
  let z = 0.012 + 0.195 * domeU * domeV * bodyMaskV * (0.25 + 0.75 * bodyMaskU);

  const edgeProxU = Math.pow(Math.abs(u - 0.5) * 2, 2.2);
  const edgeProxV = Math.pow(Math.abs(v - 0.5) * 2, 2.0);
  const crease =
    Math.sin(u * Math.PI * 5.0 + v * 16.0) *
    0.008 *
    edgeProxU *
    edgeProxV *
    bodyMaskV;
  z += crease;

  const inTopCrimp = smoothstep(crimpTop - 0.015, crimpTop + 0.01, v);
  const inBotCrimp = 1 - smoothstep(crimpBottom - 0.01, crimpBottom + 0.015, v);
  const crimpFactor = Math.max(inTopCrimp, inBotCrimp);
  if (crimpFactor > 0.001) {
    const ridges = Math.sin(v * Math.PI * 76) * 0.009 * crimpFactor;
    const verticalMicro = Math.sin(u * Math.PI * 110) * 0.0025 * crimpFactor;
    z = 0.014 + ridges + verticalMicro;
  }

  if (isBack) {
    const centerDist = Math.abs(u - 0.5);
    const fin = Math.exp(-centerDist * 34) * 0.042 * (0.4 + 0.6 * bodyMaskV);
    z += fin;
  }

  return isBack ? -z : z;
}

/**
 * Build a sealed 3D foil segment (lower pouch body or top tear-off strip)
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

  stitchEdge(
    (i) => frontStart + i * cols,
    (i) => backStart + i * cols,
    segV,
    false
  );
  stitchEdge(
    (i) => frontStart + i * cols + segU,
    (i) => backStart + i * cols + segU,
    segV,
    true
  );
  if (closeBottom) {
    stitchEdge(
      (i) => frontStart + i,
      (i) => backStart + i,
      segU,
      true
    );
  }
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

function makeRoundedCardShape(w: number, h: number, radius: number): THREE.Shape {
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
  return shape;
}

/**
 * Rounded-rectangle flat face with exact normalized 0..1 UVs for pixel-sharp card artwork.
 */
function buildCardFaceGeometry(w = CARD_W, h = CARD_H, radius = CARD_R): THREE.BufferGeometry {
  const shape = makeRoundedCardShape(w, h, radius);
  const geom = new THREE.ShapeGeometry(shape, 18);
  const pos = geom.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs[i * 2] = (px + w / 2) / w;
    uvs[i * 2 + 1] = (py + h / 2) / h;
  }
  geom.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geom;
}

/**
 * Beveled metallic edge core for 3D cardstock thickness.
 */
function buildCardEdgeCoreGeometry(
  w = CARD_W,
  h = CARD_H,
  depth = 0.026,
  radius = CARD_R
): THREE.BufferGeometry {
  const shape = makeRoundedCardShape(w - 0.01, h - 0.01, radius);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geom.center();
  return geom;
}

/**
 * Draw high-DPI procedural textures matching the Spotify Wrapped pearlescent foil pack reference.
 */
function createPackTextures(): {
  frontColorTex: THREE.CanvasTexture;
  frontInkTex: THREE.CanvasTexture;
  backColorTex: THREE.CanvasTexture;
  backInkTex: THREE.CanvasTexture;
} {
  const W = 1024;
  const H = 1500;
  const texScale =
    typeof window !== "undefined" && window.innerWidth < 768 ? 0.5 : 1;

  const paintFoilBase = (ctx: CanvasRenderingContext2D, isBack: boolean) => {
    const baseGrad = ctx.createLinearGradient(0, 0, W, H);
    baseGrad.addColorStop(0, "#eef7fb");
    baseGrad.addColorStop(0.28, "#f7f2fb");
    baseGrad.addColorStop(0.55, "#e6f6f9");
    baseGrad.addColorStop(0.8, "#f6eef8");
    baseGrad.addColorStop(1, "#eaf3f8");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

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

    const drawCrimpBand = (yStart: number, bandH: number) => {
      const bandGrad = ctx.createLinearGradient(0, yStart, 0, yStart + bandH);
      bandGrad.addColorStop(0, "rgba(255, 255, 255, 0.5)");
      bandGrad.addColorStop(0.25, "rgba(165, 232, 255, 0.45)");
      bandGrad.addColorStop(0.52, "rgba(248, 178, 240, 0.42)");
      bandGrad.addColorStop(0.78, "rgba(178, 248, 232, 0.45)");
      bandGrad.addColorStop(1, "rgba(160, 180, 210, 0.35)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, yStart, W, bandH);

      for (let y = yStart + 6; y < yStart + bandH; y += 11) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
        ctx.fillRect(0, y, W, 3);
        ctx.fillStyle = "rgba(110, 135, 175, 0.24)";
        ctx.fillRect(0, y + 3, W, 2.5);
      }

      ctx.fillStyle = "rgba(95, 115, 155, 0.32)";
      ctx.fillRect(0, yStart === 0 ? bandH - 3 : yStart, W, 3);
    };

    drawCrimpBand(0, H * 0.095);
    drawCrimpBand(H * 0.905, H * 0.095);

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

  const frontColorCanvas = document.createElement("canvas");
  frontColorCanvas.width = Math.round(W * texScale);
  frontColorCanvas.height = Math.round(H * texScale);
  const fCtx = frontColorCanvas.getContext("2d")!;
  if (texScale !== 1) fCtx.scale(texScale, texScale);
  paintFoilBase(fCtx, false);

  const frontInkCanvas = document.createElement("canvas");
  frontInkCanvas.width = Math.round(W * texScale);
  frontInkCanvas.height = Math.round(H * texScale);
  const fiCtx = frontInkCanvas.getContext("2d")!;
  if (texScale !== 1) fiCtx.scale(texScale, texScale);
  fiCtx.fillStyle = "#000000";
  fiCtx.fillRect(0, 0, W, H);

  const drawFrontPrint = (ctx: CanvasRenderingContext2D, color: string) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textBaseline = "alphabetic";

    const lines = ["Kev's", "Booster", "Pack ex"];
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

    const spineX = W - 110;
    const badgeY = 300;
    ctx.beginPath();
    ctx.arc(spineX, badgeY, 54, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = color === "#FFFFFF" ? "#000000" : "#eef6fa";
    ctx.font = "800 58px Outfit, Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("K", spineX, badgeY + 3);
    ctx.restore();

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

    ctx.font = "700 102px Outfit, Poppins, sans-serif";
    ctx.lineWidth = 4.2;
    ctx.strokeText("PORTFOLIO", yearW + 8, 0);
    ctx.restore();
    ctx.restore();

    ctx.save();
    ctx.translate(68, H - 208);
    ctx.scale(1.04, 0.96);
    ctx.font = "800 40px Outfit, Poppins, sans-serif";
    ctx.fillText("TRADING CARD PACK", 0, 0);
    ctx.restore();

    ctx.save();
    ctx.textAlign = "right";
    ctx.font = "800 42px Outfit, Poppins, sans-serif";
    ctx.fillText("#1-3", W - 66, H - 208);
    ctx.restore();

    ctx.restore();
  };

  drawFrontPrint(fCtx, "#0B0B0F");
  drawFrontPrint(fiCtx, "#FFFFFF");

  const backColorCanvas = document.createElement("canvas");
  backColorCanvas.width = Math.round(W * texScale);
  backColorCanvas.height = Math.round(H * texScale);
  const bCtx = backColorCanvas.getContext("2d")!;
  if (texScale !== 1) bCtx.scale(texScale, texScale);
  paintFoilBase(bCtx, true);

  const backInkCanvas = document.createElement("canvas");
  backInkCanvas.width = Math.round(W * texScale);
  backInkCanvas.height = Math.round(H * texScale);
  const biCtx = backInkCanvas.getContext("2d")!;
  if (texScale !== 1) biCtx.scale(texScale, texScale);
  biCtx.fillStyle = "#000000";
  biCtx.fillRect(0, 0, W, H);

  const drawBackPrint = (ctx: CanvasRenderingContext2D, color: string) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textAlign = "center";

    ctx.font = "800 30px Outfit, Poppins, sans-serif";
    ctx.fillText("SERIES 01 · ENGINEERING POKÉDEX", W / 2, 265);

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 295);
    ctx.lineTo(W - 110, 295);
    ctx.stroke();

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
    ctx.fillText("CONTAINS 1 RANDOM TECH-MONSTER CARD", W / 2, 828);

    ctx.lineWidth = 3;
    ctx.strokeRect(170, 880, W - 340, 92);
    ctx.font = "700 25px Outfit, Poppins, sans-serif";
    ctx.fillText("2 COMMON (70%)  ·  1 SECRET RARE (30%)", W / 2, 936);

    ctx.textAlign = "left";
    ctx.font = "700 24px Outfit, Poppins, sans-serif";
    ctx.fillText("SWIPE TOP TO RIP OPEN", 96, H - 255);
    ctx.font = "600 22px Outfit, Poppins, sans-serif";
    ctx.fillText("KEVINSAFRISAL.WEB.ID", 96, H - 215);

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
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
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

    if (uCrinkle > 0.001) {
      float wave = sin(pos.x * 18.0 + pos.y * 24.0 + uCrinkle * 40.0);
      pos.z += wave * 0.012 * uCrinkle;
    }

    if (uIsTopStrip > 0.5 && uTearProgress > 0.001) {
      float xNorm = clamp((pos.x / 2.28) + 0.5, 0.0, 1.0);
      float uAlong = uTearDir > 0.0 ? xNorm : (1.0 - xNorm);
      float peel = clamp((uTearProgress * 1.32 - uAlong) / 0.42, 0.0, 1.0);
      float easePeel = peel * peel * (3.0 - 2.0 * peel);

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

    float phase = ndotv * 1.45 + vUv.x * 0.55 - vUv.y * 0.42 + sin(uTime * 0.55) * 0.06;
    vec3 irid = iridPalette(phase);

    vec3 L1 = normalize(vec3(0.55, 0.72, 0.95));
    vec3 L2 = normalize(vec3(-0.75, -0.35, 0.7));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(dot(N, H1), 0.0), 34.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 18.0);

    vec3 foilLit = mix(baseCol, irid, 0.42 + fresnel * 0.36);
    foilLit *= (0.76 + 0.30 * diff1 + 0.14 * diff2);
    foilLit += vec3(0.95, 0.98, 1.0) * spec1 * 0.48;
    foilLit += irid * spec2 * 0.28;
    foilLit += irid * fresnel * 0.22;

    float distToTear = abs(vUv.y - 0.875);
    float tearGlow = smoothstep(0.014, 0.0, distToTear) * uTearHighlight;
    foilLit += vec3(0.82, 0.96, 0.48) * tearGlow * 0.45;

    vec3 inkCol = vec3(0.045, 0.048, 0.062) + vec3(0.14) * spec1;
    vec3 finalCol = mix(foilLit, inkCol, smoothstep(0.15, 0.75, inkMask));

    gl_FragColor = vec4(finalCol, uOpacity);
  }
`;

/**
 * Custom TCG Card Surface Shader:
 * - Common cards: crisp dark metallic card stock with soft diagonal gloss & frame sheen
 * - Secret Rare (006/005 ★): full-art prismatic rainbow holo foil + micro-etched foil ridges + sparkle glint
 */
const CARD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CARD_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  uniform sampler2D uCardTex;
  uniform sampler2D uHoloTex;
  uniform float uIsSecretRare;
  uniform float uTime;

  vec3 prismRainbow(float t) {
    vec3 a = vec3(0.55, 0.58, 0.62);
    vec3 b = vec3(0.45, 0.42, 0.38);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.12, 0.42, 0.72);
    return a + b * cos(6.28318 * (c * t + d));
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.0);

    vec3 baseCol = texture2D(uCardTex, vUv).rgb;
    float holoMask = texture2D(uHoloTex, vUv).r;

    // View-dependent gloss sweep across the card face as it tilts/rotates
    vec3 L = normalize(vec3(0.5, 0.65, 1.0));
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 28.0);
    float diagonalBand = exp(-pow(((vUv.x * 0.8 + vUv.y * 0.6) - (0.7 + (N.x * 0.9 - N.y * 0.6))) * 5.2, 2.0));

    vec3 col = baseCol;

    if (uIsSecretRare > 0.5) {
      // Full-Art Prismatic Rainbow Foil + etched micro-texture
      float etch = 0.5 + 0.5 * sin((vUv.x * 135.0 + vUv.y * 135.0) + N.x * 14.0);
      float prismPhase = vUv.x * 0.85 + vUv.y * 0.65 + N.x * 1.45 - N.y * 1.1 + uTime * 0.14;
      vec3 rainbow = prismRainbow(prismPhase);

      // Subtle holographic stardust sparkles triggered by tilt angle
      vec2 grid = floor(vUv * vec2(44.0, 62.0));
      float rnd = hash21(grid);
      float glint = step(0.92, rnd) * pow(max(0.0, sin(rnd * 28.0 + N.x * 11.0 + N.y * 9.0 + uTime * 1.8)), 6.0);

      float foilStrength = holoMask * (0.015 + 0.34 * diagonalBand + 0.24 * fresnel) * (0.78 + 0.22 * etch);
      col += rainbow * foilStrength;
      col += vec3(0.84, 0.97, 0.55) * spec * 0.32 * holoMask;
      col += vec3(1.0, 0.99, 0.95) * glint * 0.85 * holoMask;
    } else {
      // Common: sleek metallic silver clearcoat sweep (restrained & refined)
      vec3 coolSheen = vec3(0.84, 0.88, 0.96);
      col += coolSheen * (diagonalBand * 0.16 + spec * 0.2 + fresnel * 0.1) * holoMask;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function BoosterPack3D() {
  const canHover = useCanHover();
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<PackPhase>("sealed");
  const [tearUI, setTearUI] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Pokédex Gacha & Collection state
  const [pulledCard, setPulledCard] = useState<PokedexCard | null>(null);
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [isNewPull, setIsNewPull] = useState(false);

  // Cached artwork images & Three.js card-texture updater hook
  const artImagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const applyCardTo3DRef = useRef<((card: PokedexCard) => void) | null>(null);
  const pullsSinceSecretRef = useRef(0);
  const lastCardIdRef = useRef<string | null>(null);

  // Hydrate collected Pokédex cards from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const validIds = new Set(POKEDEX_CARDS.map((c) => c.id));
          setCollectedIds(
            parsed.filter((id): id is string => typeof id === "string" && validIds.has(id))
          );
        }
      }
    } catch {
      // Ignore storage errors in private mode
    }

    // Preload all 6 custom card artworks immediately so pack rips are instantaneous
    POKEDEX_CARDS.forEach((card) => {
      const img = new Image();
      img.decoding = "async";
      img.src = card.image;
      img.onload = () => {
        artImagesRef.current.set(card.id, img);
        // If this card is currently displayed, refresh its crisp texture immediately
        if (stateRef.current.activeCardId === card.id) {
          applyCardTo3DRef.current?.(card);
        }
      };
      artImagesRef.current.set(card.id, img);
    });
  }, []);

  const stateRef = useRef({
    phase: "sealed" as PackPhase,
    activeCardId: null as string | null,
    rotY: 0,
    targetRotY: 0,
    rotX: 0,
    targetRotX: 0,
    velY: 0,
    velX: 0,
    hoverTiltX: 0,
    hoverTiltY: 0,
    cardRotY: 0,
    cardTargetRotY: 0,
    cardRotX: 0,
    cardTargetRotX: 0,
    cardVelY: 0,
    cardVelX: 0,
    tearProgress: 0,
    targetTearProgress: 0,
    tearDir: 1,
    tearHighlight: 0,
    crinkle: 0,
    openElapsed: 0,
    dragging: false,
    dragMode: "none" as "none" | "rotate" | "tear",
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    inView: true,
  });

  const startOpeningWithRoll = useCallback(() => {
    const s = stateRef.current;
    const rolled = rollPokedexCard(
      pullsSinceSecretRef.current,
      lastCardIdRef.current
    );

    lastCardIdRef.current = rolled.id;
    if (rolled.id === SECRET_RARE_ID) {
      pullsSinceSecretRef.current = 0;
    } else {
      pullsSinceSecretRef.current += 1;
    }

    s.activeCardId = rolled.id;
    applyCardTo3DRef.current?.(rolled);
    setPulledCard(rolled);

    setCollectedIds((prev) => {
      const alreadyHas = prev.includes(rolled.id);
      setIsNewPull(!alreadyHas);
      if (alreadyHas) return prev;
      const next = [...prev, rolled.id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    s.targetTearProgress = 1;
    s.phase = "opening";
    s.openElapsed = 0;
    const fullTurns = Math.round(s.targetRotY / (Math.PI * 2));
    s.targetRotY = fullTurns * Math.PI * 2;
    s.targetRotX = 0.04;
    s.velY = 0;
    s.velX = 0;
    setPhase("opening");
    setTearUI(1);
  }, []);

  const triggerInstantRip = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== "sealed" && s.phase !== "tearing") return;
    s.tearDir = 1;
    startOpeningWithRoll();
  }, [startOpeningWithRoll]);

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
    setIsNewPull(false);
  }, []);

  // Inspect any already-collected card directly in 3D from the mini Pokédex bar
  const inspectCollectedCard = useCallback((card: PokedexCard) => {
    const s = stateRef.current;
    s.activeCardId = card.id;
    applyCardTo3DRef.current?.(card);
    setPulledCard(card);
    setIsNewPull(false);
    s.phase = "revealed";
    s.cardRotY = -0.35;
    s.cardTargetRotY = 0;
    s.cardRotX = 0.08;
    s.cardTargetRotX = 0;
    s.cardVelY = 0;
    s.cardVelX = 0;
    setPhase("revealed");
  }, []);

  const claimSecretRare = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent("portfolio:claim-secret-rare", {
        detail: {
          message:
            "Hi Kevin! I just pulled your Secret Rare 003/002 ★ (Kevin · The Architect) card from Kev's Booster Pack ex — let's connect!",
        },
      })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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

    const maxDpr = window.innerWidth < 768 ? 1.5 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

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

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(3.5, 4.5, 5.5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xc7d2fe, 0.5);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Master group for booster pack
    const packGroup = new THREE.Group();
    scene.add(packGroup);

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

    // 3D Collectible Pokédex Card Assembly (beveled edge core + textured holo front + emblem back)
    const cardGroup = new THREE.Group();
    const cardCoreGeom = buildCardEdgeCoreGeometry();
    const cardCoreMat = new THREE.MeshStandardMaterial({
      color: 0xc5cad4,
      metalness: 0.65,
      roughness: 0.3,
    });
    const cardCoreMesh = new THREE.Mesh(cardCoreGeom, cardCoreMat);
    cardGroup.add(cardCoreMesh);

    const initialCardTex = renderPokedexCardTextures(POKEDEX_CARDS[0], null);
    let activeCardColorTex = initialCardTex.colorTex;
    let activeCardHoloTex = initialCardTex.holoTex;

    const cardFrontGeom = buildCardFaceGeometry();
    const cardFrontMat = new THREE.ShaderMaterial({
      vertexShader: CARD_VERTEX_SHADER,
      fragmentShader: CARD_FRAGMENT_SHADER,
      uniforms: {
        uCardTex: { value: activeCardColorTex },
        uHoloTex: { value: activeCardHoloTex },
        uIsSecretRare: { value: 0.0 },
        uTime: { value: 0.0 },
      },
    });
    const cardFrontMesh = new THREE.Mesh(cardFrontGeom, cardFrontMat);
    cardFrontMesh.position.z = 0.0205;
    cardGroup.add(cardFrontMesh);

    const cardBackTex = renderCardBackTexture();
    const cardBackGeom = buildCardFaceGeometry();
    const cardBackMat = new THREE.MeshStandardMaterial({
      map: cardBackTex,
      roughness: 0.36,
      metalness: 0.25,
    });
    const cardBackMesh = new THREE.Mesh(cardBackGeom, cardBackMat);
    cardBackMesh.position.z = -0.0205;
    cardBackMesh.rotation.y = Math.PI;
    cardGroup.add(cardBackMesh);

    cardGroup.visible = false;
    scene.add(cardGroup);

    // Sparkle particles emitted along the tear line (turns golden Acid Lime for Secret Rare!)
    const SPARKLE_COUNT = 34;
    const sparklePositions = new Float32Array(SPARKLE_COUNT * 3);
    const sparkleVelocities: THREE.Vector3[] = [];
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      sparklePositions[i * 3] = 0;
      sparklePositions[i * 3 + 1] = TEAR_Y;
      sparklePositions[i * 3 + 2] = 0.2;
      sparkleVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 2.1,
          0.6 + Math.random() * 1.9,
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
      size: 0.085,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparkles = new THREE.Points(sparkleGeom, sparkleMat);
    scene.add(sparkles);

    // Register dynamic card renderer callback for gacha rolls & Pokédex inspect
    let disposed = false;
    applyCardTo3DRef.current = (card: PokedexCard) => {
      if (disposed) return;
      const img = artImagesRef.current.get(card.id) || null;
      const next = renderPokedexCardTextures(card, img);
      cardFrontMat.uniforms.uCardTex.value = next.colorTex;
      cardFrontMat.uniforms.uHoloTex.value = next.holoTex;
      cardFrontMat.uniforms.uIsSecretRare.value =
        card.rarity === "SECRET RARE" ? 1.0 : 0.0;

      // Update cardstock rim & tear sparkles for Secret Rare vs Common
      if (card.rarity === "SECRET RARE") {
        cardCoreMat.color.setHex(0xcbef6c);
        cardCoreMat.metalness = 0.88;
        cardCoreMat.roughness = 0.18;
        sparkleMat.color.setHex(0xcbef6c);
        sparkleMat.size = 0.115;
      } else {
        cardCoreMat.color.setHex(0xc5cad4);
        cardCoreMat.metalness = 0.65;
        cardCoreMat.roughness = 0.3;
        sparkleMat.color.setHex(0xffffff);
        sparkleMat.size = 0.08;
      }

      activeCardColorTex.dispose();
      activeCardHoloTex.dispose();
      activeCardColorTex = next.colorTex;
      activeCardHoloTex = next.holoTex;
    };

    // Refresh canvas textures once Google Fonts (Outfit) finish loading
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

        // Also re-render active card if one is open
        if (stateRef.current.activeCardId) {
          const active = POKEDEX_CARDS.find(
            (c) => c.id === stateRef.current.activeCardId
          );
          if (active) applyCardTo3DRef.current?.(active);
        }
      });
    }

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      camera.aspect = width / height;
      camera.position.z = width < 340 ? 7.9 : 7.2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const isPointerInTearZone = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      return nx >= 0.11 && nx <= 0.89 && ny >= 0.08 && ny <= 0.34;
    };

    const onPointerDown = (e: PointerEvent) => {
      const s = stateRef.current;
      if (s.phase === "opening") return;

      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic events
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

        s.targetRotY =
          Math.round(s.targetRotY / (Math.PI * 2)) * Math.PI * 2 +
          s.tearDir * progress * 0.16;
        s.targetRotX = -progress * 0.08;

        if (progress >= 0.62) {
          s.dragging = false;
          s.dragMode = "none";
          startOpeningWithRoll();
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
          startOpeningWithRoll();
        } else {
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
      cardFrontMat.uniforms.uTime.value = elapsed;

      s.crinkle += (0 - s.crinkle) * Math.min(1, dt * 8);
      bodyMat.uniforms.uCrinkle.value = s.crinkle * 0.45;
      topMat.uniforms.uCrinkle.value = s.crinkle;

      const idlePulse =
        s.phase === "sealed" ? 0.22 + 0.16 * Math.sin(elapsed * 2.6) : 0;
      const targetHighlight = Math.max(idlePulse, s.tearHighlight);
      bodyMat.uniforms.uTearHighlight.value +=
        (targetHighlight - bodyMat.uniforms.uTearHighlight.value) *
        Math.min(1, dt * 10);
      topMat.uniforms.uTearHighlight.value =
        bodyMat.uniforms.uTearHighlight.value;

      const tearSpeed = s.phase === "opening" ? 7.5 : 14;
      s.tearProgress +=
        (s.targetTearProgress - s.tearProgress) * Math.min(1, dt * tearSpeed);
      topMat.uniforms.uTearProgress.value = s.tearProgress;
      topMat.uniforms.uTearDir.value = s.tearDir;

      if (s.phase === "sealed" || s.phase === "tearing") {
        if (!s.dragging) {
          s.targetRotY += s.velY;
          s.targetRotX = Math.max(-0.55, Math.min(0.55, s.targetRotX + s.velX));
          s.velY *= Math.pow(0.92, dt * 60);
          s.velX *= Math.pow(0.92, dt * 60);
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
        const isSecret = s.activeCardId === SECRET_RARE_ID;

        s.rotY += (s.targetRotY - s.rotY) * Math.min(1, dt * 8);
        s.rotX += (s.targetRotX - s.rotX) * Math.min(1, dt * 8);
        packGroup.rotation.set(s.rotX, s.rotY, 0);

        const topFly = Math.max(0, Math.min(1, (t - 0.06) / 0.5));
        const topEase = easeOutCubic(topFly);
        topMesh.position.set(
          s.tearDir * topEase * 1.15,
          topEase * 1.25,
          topEase * 0.45
        );
        topMesh.rotation.set(
          -topEase * 0.45,
          s.tearDir * topEase * 0.35,
          -s.tearDir * topEase * 0.32
        );
        topMat.uniforms.uOpacity.value = Math.max(0, 1 - topEase * 1.15);
        cavityMat.opacity = 1;

        const sparkT = Math.max(0, Math.min(1, t / (isSecret ? 0.95 : 0.72)));
        sparkleMat.opacity =
          sparkT < 0.25 ? sparkT * 3.8 : Math.max(0, (1 - sparkT) * 1.2);
        const posArr = sparkleGeom.attributes.position.array as Float32Array;
        for (let i = 0; i < SPARKLE_COUNT; i++) {
          const vel = sparkleVelocities[i];
          const baseX = (i / (SPARKLE_COUNT - 1) - 0.5) * PACK_W * 0.92;
          posArr[i * 3] = baseX + vel.x * sparkT * (isSecret ? 0.78 : 0.55);
          posArr[i * 3 + 1] =
            TEAR_Y + vel.y * sparkT * (isSecret ? 0.85 : 0.65) - sparkT * sparkT * 0.4;
          posArr[i * 3 + 2] = 0.22 + vel.z * sparkT * 0.5;
        }
        sparkleGeom.attributes.position.needsUpdate = true;

        // Clean slide UP out of ripped pouch, then center flourish (extra 360° spin for Secret Rare!)
        const slideUpT = Math.max(0, Math.min(1, (t - 0.2) / 0.48));
        const slideUpEase = easeOutCubic(slideUpT);
        const centerT = Math.max(0, Math.min(1, (t - 0.56) / 0.64));
        const centerEase = easeInOutCubic(centerT);
        cardGroup.visible = t >= 0.2;

        const cardY = -0.16 + slideUpEase * 1.18 - centerEase * 1.02;
        const cardZ = centerEase * 0.68;
        cardGroup.position.set(0, cardY, cardZ);
        cardGroup.rotation.set(
          (1 - centerEase) * 0.05,
          isSecret
            ? centerEase * Math.PI * 2
            : Math.sin(centerEase * Math.PI) * 0.26,
          0
        );
        cardGroup.scale.setScalar(0.92 + centerEase * 0.16);

        const packDrop = Math.max(0, Math.min(1, (t - 0.38) / 0.72));
        const dropEase = easeInOutCubic(packDrop);
        packGroup.position.set(0, -dropEase * 3.1, -dropEase * 0.45);
        bodyMat.uniforms.uOpacity.value = Math.max(0, 1 - dropEase * 1.18);
        cavityMat.opacity = Math.max(0, 1 - dropEase * 1.5);

        if (t >= 1.22) {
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
        const idleSway = s.dragging ? 0 : Math.sin(elapsed * 1.15) * 0.08;

        s.cardRotY +=
          (s.cardTargetRotY + s.hoverTiltY + idleSway - s.cardRotY) *
          Math.min(1, dt * 10);
        s.cardRotX +=
          (s.cardTargetRotX + s.hoverTiltX - s.cardRotX) *
          Math.min(1, dt * 10);

        cardGroup.position.set(0, idleBobY, 0.68);
        cardGroup.rotation.set(s.cardRotX, s.cardRotY, 0);
        cardGroup.scale.setScalar(1.08);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      applyCardTo3DRef.current = null;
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
      cardCoreGeom.dispose();
      cardFrontGeom.dispose();
      cardBackGeom.dispose();
      sparkleGeom.dispose();
      bodyMat.dispose();
      topMat.dispose();
      cavityMat.dispose();
      cardCoreMat.dispose();
      cardFrontMat.dispose();
      cardBackMat.dispose();
      sparkleMat.dispose();
      activeCardColorTex.dispose();
      activeCardHoloTex.dispose();
      cardBackTex.dispose();
      textures.frontColorTex.dispose();
      textures.frontInkTex.dispose();
      textures.backColorTex.dispose();
      textures.backInkTex.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [startOpeningWithRoll]);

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

  const isSecretPulled = pulledCard?.rarity === "SECRET RARE";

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
      {/* Subtle Deep Indigo Gallery Glow (shifts to subtle prismatic lime mist on Secret Rare reveal!) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, -52%)",
          width: "min(350px, 88%)",
          height: "370px",
          borderRadius: "50%",
          background:
            phase === "revealed" && isSecretPulled
              ? "radial-gradient(circle, rgba(203, 239, 108, 0.24) 0%, rgba(165, 161, 245, 0.16) 46%, transparent 74%)"
              : "radial-gradient(circle, rgba(165, 180, 252, 0.22) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 74%)",
          filter: "blur(36px)",
          pointerEvents: "none",
          transition: "background 0.5s ease",
          zIndex: 0,
        }}
      />

      {/* Interactive 3D Stage */}
      <div
        ref={containerRef}
        role="region"
        aria-label="Interactive 3D Trading Card Booster Pack. Swipe horizontally across the top edge to rip open and pull a Tech-Monster card, or drag to rotate 360 degrees."
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "390px",
          height: "clamp(380px, 52vw, 455px)",
          minHeight: "380px",
        }}
      >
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

      {/* Caption, Pull Details & Actions */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "-0.35rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.6rem",
          textAlign: "center",
          minHeight: "6.4rem",
          width: "100%",
          maxWidth: "380px",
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
                  fontSize: "0.74rem",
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
                color: "rgba(245, 245, 247, 0.88)",
                borderRadius: 9999,
                padding: "6px 16px",
                fontSize: "0.74rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (!canHover) return;
                e.currentTarget.style.borderColor = "rgba(203, 239, 108, 0.55)";
                e.currentTarget.style.background = "rgba(203, 239, 108, 0.08)";
              }}
              onMouseLeave={(e) => {
                if (!canHover) return;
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
              paddingTop: "0.75rem",
            }}
          >
            {isSecretPulled ? "✦ SECRET RARE DETECTED! ✦" : "Ripping foil pack..."}
          </div>
        ) : (
          <>
            {pulledCard && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                  <span
                    className="font-condensed"
                    style={{
                      fontSize: "0.66rem",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "2px 9px",
                      borderRadius: 9999,
                      background: isSecretPulled
                        ? "rgba(203, 239, 108, 0.16)"
                        : "rgba(255, 255, 255, 0.07)",
                      border: isSecretPulled
                        ? "1px solid rgba(203, 239, 108, 0.55)"
                        : "1px solid rgba(255, 255, 255, 0.16)",
                      color: isSecretPulled ? "#CBEF6C" : "rgba(245, 245, 247, 0.82)",
                    }}
                  >
                    {pulledCard.rarity} · {pulledCard.number}
                  </span>
                  {isNewPull && (
                    <span
                      className="font-condensed"
                      style={{
                        fontSize: "0.62rem",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: "#0F0F12",
                        background: "#CBEF6C",
                        padding: "2px 7px",
                        borderRadius: 9999,
                      }}
                    >
                      NEW
                    </span>
                  )}
                </div>
                <div
                  className="font-display"
                  style={{
                    color: "#FFFFFF",
                    fontSize: "0.94rem",
                    fontWeight: 700,
                    marginTop: 2,
                  }}
                >
                  {pulledCard.name}
                </div>
                <div style={{ color: "rgba(245, 245, 247, 0.5)", fontSize: "0.72rem" }}>
                  Drag card to tilt &amp; inspect 360°
                </div>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap", justifyContent: "center" }}>
              {isSecretPulled && (
                <button
                  type="button"
                  onClick={claimSecretRare}
                  style={{
                    background: "#CBEF6C",
                    color: "#0F0F12",
                    border: "1px solid rgba(203, 239, 108, 0.8)",
                    borderRadius: 9999,
                    padding: "7px 16px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 4px 18px rgba(203, 239, 108, 0.28)",
                  }}
                >
                  Claim Secret Rare · Say Hi ✦
                </button>
              )}

              <button
                type="button"
                onClick={resetPack}
                style={{
                  background: isSecretPulled ? "rgba(255, 255, 255, 0.06)" : "#CBEF6C",
                  color: isSecretPulled ? "#F5F5F7" : "#0F0F12",
                  border: isSecretPulled
                    ? "1px solid rgba(255, 255, 255, 0.22)"
                    : "1px solid rgba(203, 239, 108, 0.75)",
                  borderRadius: 9999,
                  padding: "7px 18px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: isSecretPulled ? "none" : "0 4px 16px rgba(203, 239, 108, 0.22)",
                }}
              >
                Rip Another Pack ↻
              </button>
            </div>
          </>
        )}

        {/* Mini Engineering Pokédex Collection Bar (X/6 Collected — click unlocked slots to re-inspect!) */}
        <div
          style={{
            marginTop: "0.2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.45rem",
            padding: "5px 10px",
            borderRadius: 9999,
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(255, 255, 255, 0.09)",
          }}
        >
          <span
            className="font-condensed"
            style={{
              fontSize: "0.66rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(245, 245, 247, 0.56)",
              marginRight: 2,
            }}
          >
            Dex {collectedIds.length}/{POKEDEX_CARDS.length}
          </span>
          {POKEDEX_CARDS.map((card, idx) => {
            const unlocked = collectedIds.includes(card.id);
            const isSelected = phase === "revealed" && pulledCard?.id === card.id;
            const isSecret = card.rarity === "SECRET RARE";
            return (
              <button
                key={card.id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && inspectCollectedCard(card)}
                title={unlocked ? `Inspect ${card.name} (${card.number})` : "Uncollected card — rip packs to discover!"}
                aria-label={unlocked ? `Inspect collected card ${card.name}` : `Locked card slot ${idx + 1}`}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  fontSize: "0.62rem",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                  cursor: unlocked ? "pointer" : "default",
                  background: unlocked
                    ? isSecret
                      ? "rgba(203, 239, 108, 0.22)"
                      : "rgba(255, 255, 255, 0.12)"
                    : "rgba(255, 255, 255, 0.03)",
                  border: isSelected
                    ? `1.5px solid ${isSecret ? "#CBEF6C" : "#FFFFFF"}`
                    : unlocked
                    ? `1px solid ${isSecret ? "rgba(203, 239, 108, 0.55)" : "rgba(255, 255, 255, 0.28)"}`
                    : "1px dashed rgba(255, 255, 255, 0.14)",
                  color: unlocked
                    ? isSecret
                      ? "#CBEF6C"
                      : "#F5F5F7"
                    : "rgba(245, 245, 247, 0.26)",
                  transition: "transform 0.15s ease, border-color 0.2s ease",
                }}
              >
                {unlocked ? (isSecret ? "★" : idx + 1) : "?"}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
