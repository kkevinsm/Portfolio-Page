import * as THREE from "three";
import type { PokedexCard } from "../data/pokedexCards";

const CARD_TEX_W = 1024;
const CARD_TEX_H = 1430;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) {
        const rest = words.slice(i).join(" ");
        let trimmed = rest;
        while (ctx.measureText(trimmed).width > maxWidth && trimmed.length > 4) {
          trimmed = trimmed.slice(0, -2) + "…";
        }
        ctx.fillText(trimmed, x, currentY);
        return;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

/**
 * Draw front face of either a Common Tech-Monster card or the Secret Rare Full-Art Trainer card,
 * plus a companion grayscale holo mask (white = full holographic sheen, black = matte ink).
 */
export function renderPokedexCardTextures(
  card: PokedexCard,
  artworkImg: HTMLImageElement | null
): { colorTex: THREE.CanvasTexture; holoTex: THREE.CanvasTexture } {
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = CARD_TEX_W;
  colorCanvas.height = CARD_TEX_H;
  const ctx = colorCanvas.getContext("2d")!;

  const holoCanvas = document.createElement("canvas");
  holoCanvas.width = CARD_TEX_W;
  holoCanvas.height = CARD_TEX_H;
  const hCtx = holoCanvas.getContext("2d")!;

  const isSecret = card.rarity === "SECRET RARE";

  if (isSecret) {
    // ═══════════════════════════════════════════════
    // SECRET RARE 006/005 ★ — FULL-ART SUPPORTER CARD
    // ═══════════════════════════════════════════════
    ctx.fillStyle = "#0e0f14";
    ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

    // Full-bleed artwork fills the entire card
    if (artworkImg && artworkImg.complete && artworkImg.naturalWidth > 0) {
      drawCoverImage(ctx, artworkImg, 0, 0, CARD_TEX_W, CARD_TEX_H);
    }

    // Subtle top & bottom dark glass vignettes for crisp readability
    const topFade = ctx.createLinearGradient(0, 0, 0, 260);
    topFade.addColorStop(0, "rgba(10, 11, 16, 0.88)");
    topFade.addColorStop(0.65, "rgba(10, 11, 16, 0.42)");
    topFade.addColorStop(1, "rgba(10, 11, 16, 0)");
    ctx.fillStyle = topFade;
    ctx.fillRect(0, 0, CARD_TEX_W, 260);

    const botFade = ctx.createLinearGradient(0, CARD_TEX_H - 590, 0, CARD_TEX_H);
    botFade.addColorStop(0, "rgba(10, 11, 16, 0)");
    botFade.addColorStop(0.24, "rgba(10, 11, 16, 0.72)");
    botFade.addColorStop(0.6, "rgba(10, 11, 16, 0.9)");
    botFade.addColorStop(1, "rgba(10, 11, 16, 0.96)");
    ctx.fillStyle = botFade;
    ctx.fillRect(0, CARD_TEX_H - 590, CARD_TEX_W, 590);

    // Prismatic etched outer metallic border
    const borderGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
    borderGrad.addColorStop(0, "#CBEF6C");
    borderGrad.addColorStop(0.35, "#7CE8FF");
    borderGrad.addColorStop(0.68, "#A5A1F5");
    borderGrad.addColorStop(1, "#F7C46C");
    ctx.lineWidth = 24;
    ctx.strokeStyle = borderGrad;
    drawRoundedRect(ctx, 22, 22, CARD_TEX_W - 44, CARD_TEX_H - 44, 44);
    ctx.stroke();

    // Inner hairline accent
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    drawRoundedRect(ctx, 38, 38, CARD_TEX_W - 76, CARD_TEX_H - 76, 32);
    ctx.stroke();

    // Top Supporter Pill + Name + HP
    drawRoundedRect(ctx, 64, 62, 290, 44, 22);
    ctx.fillStyle = "rgba(203, 239, 108, 0.18)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#CBEF6C";
    ctx.stroke();

    ctx.fillStyle = "#CBEF6C";
    ctx.font = "800 22px Outfit, Poppins, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("SUPPORTER · SECRET RARE", 82, 85);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.font = "700 24px Outfit, Poppins, sans-serif";
    ctx.fillText("EDITION", CARD_TEX_W - 180, 86);
    ctx.fillStyle = "#CBEF6C";
    ctx.font = "800 44px Outfit, Poppins, sans-serif";
    ctx.fillText(card.hp, CARD_TEX_W - 64, 86);

    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 54px Outfit, Poppins, sans-serif";
    ctx.fillText(card.name, 64, 152);

    // Bottom Translucent Glass Move Box
    drawRoundedRect(ctx, 60, CARD_TEX_H - 465, CARD_TEX_W - 120, 318, 28);
    ctx.fillStyle = "rgba(15, 16, 22, 0.76)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(203, 239, 108, 0.42)";
    ctx.stroke();

    let moveY = CARD_TEX_H - 418;
    card.moves.forEach((mv, idx) => {
      // Energy pips
      for (let p = 0; p < mv.cost; p++) {
        ctx.beginPath();
        ctx.arc(102 + p * 32, moveY + 6, 10, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? "#CBEF6C" : "#A5A1F5";
        ctx.fill();
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 34px Outfit, Poppins, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(mv.name, 102 + mv.cost * 32 + 14, moveY + 8);

      ctx.textAlign = "right";
      ctx.fillStyle = "#CBEF6C";
      ctx.font = "800 36px Outfit, Poppins, sans-serif";
      ctx.fillText(mv.metric, CARD_TEX_W - 92, moveY + 8);

      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(245, 245, 247, 0.82)";
      ctx.font = "500 25px Poppins, Outfit, sans-serif";
      wrapText(ctx, mv.description, 94, moveY + 52, CARD_TEX_W - 190, 32, 2);

      if (idx === 0) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(92, moveY + 106);
        ctx.lineTo(CARD_TEX_W - 92, moveY + 106);
        ctx.stroke();
      }
      moveY += 150;
    });

    // Bottom footer: Flavor + Secret Rare Card Number 006/005 ★
    ctx.fillStyle = "rgba(245, 245, 247, 0.72)";
    ctx.font = "italic 500 21px Poppins, Outfit, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("2026 PORTFOLIO · FULL-ART PRISM EDITION", 68, CARD_TEX_H - 96);

    ctx.textAlign = "right";
    ctx.fillStyle = "#CBEF6C";
    ctx.font = "800 32px Outfit, Poppins, sans-serif";
    ctx.fillText(card.number, CARD_TEX_W - 68, CARD_TEX_H - 94);

    // Holo mask for Secret Rare: strong full-card prismatic foil, toned down slightly on text box for legibility
    hCtx.fillStyle = "#e6e6e6";
    hCtx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);
    drawRoundedRect(hCtx, 60, CARD_TEX_H - 465, CARD_TEX_W - 120, 318, 28);
    hCtx.fillStyle = "#525252";
    hCtx.fill();
    // Brightest holo along border
    hCtx.lineWidth = 34;
    hCtx.strokeStyle = "#ffffff";
    drawRoundedRect(hCtx, 22, 22, CARD_TEX_W - 44, CARD_TEX_H - 44, 44);
    hCtx.stroke();
  } else {
    // ═══════════════════════════════════════════════
    // COMMON 001/005 .. 005/005 — TECH-MONSTER CARD
    // ═══════════════════════════════════════════════
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
    bgGrad.addColorStop(0, "#17181f");
    bgGrad.addColorStop(0.5, card.frameTint);
    bgGrad.addColorStop(1, "#111116");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

    // Subtle radial glow behind top art area
    const rad = ctx.createRadialGradient(
      CARD_TEX_W * 0.5,
      CARD_TEX_H * 0.3,
      40,
      CARD_TEX_W * 0.5,
      CARD_TEX_H * 0.3,
      540
    );
    rad.addColorStop(0, `${card.accentColor}30`);
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

    // Metallic outer frame border (sleek dark silver + card element tint)
    const frameGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
    frameGrad.addColorStop(0, "rgba(245, 245, 247, 0.55)");
    frameGrad.addColorStop(0.5, `${card.accentColor}99`);
    frameGrad.addColorStop(1, "rgba(245, 245, 247, 0.35)");
    ctx.lineWidth = 22;
    ctx.strokeStyle = frameGrad;
    drawRoundedRect(ctx, 22, 22, CARD_TEX_W - 44, CARD_TEX_H - 44, 44);
    ctx.stroke();

    // Inner thin divider border
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    drawRoundedRect(ctx, 40, 40, CARD_TEX_W - 80, CARD_TEX_H - 80, 32);
    ctx.stroke();

    // Header Row: Element Pill + Name + HP
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = card.accentColor;
    ctx.font = "800 22px Outfit, Poppins, sans-serif";
    ctx.fillText(card.element, 70, 84);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 54px Outfit, Poppins, sans-serif";
    ctx.fillText(card.name, 70, 140);

    // HP on top right
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(245, 245, 247, 0.55)";
    ctx.font = "700 24px Outfit, Poppins, sans-serif";
    ctx.fillText("HP", CARD_TEX_W - 178, 142);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 52px Outfit, Poppins, sans-serif";
    ctx.fillText(card.hp, CARD_TEX_W - 70, 138);

    // Framed 4:3 Artwork Window
    const artX = 66;
    const artY = 186;
    const artW = CARD_TEX_W - 132;
    const artH = 610;

    ctx.save();
    drawRoundedRect(ctx, artX, artY, artW, artH, 24);
    ctx.clip();
    ctx.fillStyle = "#0b0c10";
    ctx.fillRect(artX, artY, artW, artH);
    if (artworkImg && artworkImg.complete && artworkImg.naturalWidth > 0) {
      drawCoverImage(ctx, artworkImg, artX, artY, artW, artH);
    }
    ctx.restore();

    // Crisp metallic bezel around art window
    ctx.lineWidth = 4;
    ctx.strokeStyle = `${card.accentColor}AA`;
    drawRoundedRect(ctx, artX, artY, artW, artH, 24);
    ctx.stroke();

    // Subtitle Pokédex info strip right below art window
    drawRoundedRect(ctx, 66, artY + artH + 18, artW, 44, 14);
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(245, 245, 247, 0.78)";
    ctx.font = "700 22px Outfit, Poppins, sans-serif";
    ctx.fillText(
      `NO. ${card.number.split("/")[0]}  ·  ${card.subtitle.toUpperCase()}`,
      CARD_TEX_W / 2,
      artY + artH + 41
    );

    // 2 TCG Moves Section
    let moveY = artY + artH + 108;
    card.moves.forEach((mv, idx) => {
      // Energy pips
      for (let p = 0; p < mv.cost; p++) {
        ctx.beginPath();
        ctx.arc(90 + p * 34, moveY, 11, 0, Math.PI * 2);
        ctx.fillStyle = p % 2 === 0 ? card.accentColor : card.secondaryColor;
        ctx.fill();
      }

      ctx.textAlign = "left";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 35px Outfit, Poppins, sans-serif";
      ctx.fillText(mv.name, 90 + mv.cost * 34 + 16, moveY + 2);

      ctx.textAlign = "right";
      ctx.fillStyle = card.accentColor;
      ctx.font = "800 38px Outfit, Poppins, sans-serif";
      ctx.fillText(mv.metric, CARD_TEX_W - 72, moveY + 2);

      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(245, 245, 247, 0.74)";
      ctx.font = "500 25px Poppins, Outfit, sans-serif";
      wrapText(ctx, mv.description, 74, moveY + 46, CARD_TEX_W - 148, 32, 2);

      if (idx === 0) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.11)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(70, moveY + 102);
        ctx.lineTo(CARD_TEX_W - 70, moveY + 102);
        ctx.stroke();
      }
      moveY += 156;
    });

    // Flavor Text Divider & Box
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(70, CARD_TEX_H - 186);
    ctx.lineTo(CARD_TEX_W - 70, CARD_TEX_H - 186);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(245, 245, 247, 0.56)";
    ctx.font = "italic 500 22px Poppins, Outfit, sans-serif";
    wrapText(ctx, `"${card.flavor}"`, 70, CARD_TEX_H - 150, CARD_TEX_W - 140, 28, 2);

    // Bottom Metadata: Series & Card Number + Common Circle Symbol ●
    ctx.fillStyle = "rgba(245, 245, 247, 0.5)";
    ctx.font = "700 22px Outfit, Poppins, sans-serif";
    ctx.fillText("2026 PORTFOLIO · SERIES 01", 70, CARD_TEX_H - 74);

    ctx.textAlign = "right";
    ctx.fillStyle = "#F5F5F7";
    ctx.font = "800 28px Outfit, Poppins, sans-serif";
    ctx.fillText(`${card.number}  ●`, CARD_TEX_W - 70, CARD_TEX_H - 74);

    // Holo mask for Common: sleek matte body, subtle metallic sheen on border & art bezel
    hCtx.fillStyle = "#1c1c1c";
    hCtx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);
    hCtx.fillStyle = "#555555";
    drawRoundedRect(hCtx, artX, artY, artW, artH, 24);
    hCtx.fill();
    hCtx.lineWidth = 28;
    hCtx.strokeStyle = "#b5b5b5";
    drawRoundedRect(hCtx, 22, 22, CARD_TEX_W - 44, CARD_TEX_H - 44, 44);
    hCtx.stroke();
  }

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 4;
  colorTex.needsUpdate = true;

  const holoTex = new THREE.CanvasTexture(holoCanvas);
  holoTex.anisotropy = 4;
  holoTex.needsUpdate = true;

  return { colorTex, holoTex };
}

/**
 * Draw authentic collectible TCG Card Back (deep indigo-obsidian + silver/Acid Lime K-Emblem)
 */
export function renderCardBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_TEX_W;
  canvas.height = CARD_TEX_H;
  const ctx = canvas.getContext("2d")!;

  // Deep obsidian-indigo radial background
  const bg = ctx.createRadialGradient(
    CARD_TEX_W / 2,
    CARD_TEX_H / 2,
    40,
    CARD_TEX_W / 2,
    CARD_TEX_H / 2,
    CARD_TEX_H * 0.62
  );
  bg.addColorStop(0, "#1d2038");
  bg.addColorStop(0.55, "#11121c");
  bg.addColorStop(1, "#0b0b10");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

  // Outer silver-indigo frame
  ctx.lineWidth = 24;
  ctx.strokeStyle = "rgba(199, 210, 254, 0.35)";
  drawRoundedRect(ctx, 26, 26, CARD_TEX_W - 52, CARD_TEX_H - 52, 44);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  drawRoundedRect(ctx, 56, 56, CARD_TEX_W - 112, CARD_TEX_H - 112, 30);
  ctx.stroke();

  // Concentric orbital engineering rings in center
  const cx = CARD_TEX_W / 2;
  const cy = CARD_TEX_H / 2;
  [310, 240, 170].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = idx === 1 ? 4 : 2;
    ctx.strokeStyle =
      idx === 1 ? "rgba(203, 239, 108, 0.32)" : "rgba(255, 255, 255, 0.12)";
    ctx.stroke();
  });

  // Diagonal hairline crosshairs
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, 220);
  ctx.lineTo(CARD_TEX_W - 140, CARD_TEX_H - 220);
  ctx.moveTo(CARD_TEX_W - 140, 220);
  ctx.lineTo(140, CARD_TEX_H - 220);
  ctx.stroke();

  // Central Emblem Medallion
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fillStyle = "#101118";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#CBEF6C";
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 124px Outfit, Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("K", cx, cy + 6);

  // Symmetric top & bottom edition typography (like real Pokémon card backs)
  ctx.fillStyle = "rgba(245, 245, 247, 0.72)";
  ctx.font = "800 32px Outfit, Poppins, sans-serif";
  ctx.fillText("KEVIN · 2026 PORTFOLIO", cx, 162);

  ctx.save();
  ctx.translate(cx, CARD_TEX_H - 162);
  ctx.rotate(Math.PI);
  ctx.fillText("KEVIN · 2026 PORTFOLIO", 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
