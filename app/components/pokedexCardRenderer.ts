import * as THREE from "three";
import type { EnergyType, PokedexCard } from "../data/pokedexCards";

const CARD_TEX_W = 1024;
const CARD_TEX_H = 1430;

interface TypeTheme {
  bgTop: string;
  bgMid: string;
  bgBot: string;
  orbOuter: string;
  orbInner: string;
  symbolColor: string;
}

const TYPE_THEMES: Record<EnergyType, TypeTheme> = {
  electric: {
    bgTop: "#FDE76A",
    bgMid: "#F7CC45",
    bgBot: "#FCE277",
    orbOuter: "#E8A608",
    orbInner: "#FFE863",
    symbolColor: "#141414",
  },
  psychic: {
    bgTop: "#CFA8EB",
    bgMid: "#AE7ED4",
    bgBot: "#D9B9F0",
    orbOuter: "#7D49AD",
    orbInner: "#C89AE8",
    symbolColor: "#16121C",
  },
  water: {
    bgTop: "#85D1F7",
    bgMid: "#53AEE3",
    bgBot: "#9CDCF9",
    orbOuter: "#217BB8",
    orbInner: "#7FD1FA",
    symbolColor: "#0E1822",
  },
  fire: {
    bgTop: "#F99A6B",
    bgMid: "#E66845",
    bgBot: "#FBB183",
    orbOuter: "#C43B1B",
    orbInner: "#FF9260",
    symbolColor: "#1A0E0B",
  },
  metal: {
    bgTop: "#D2DAE3",
    bgMid: "#A7B2BF",
    bgBot: "#DCE2EA",
    orbOuter: "#6D7785",
    orbInner: "#CFD7E0",
    symbolColor: "#14171C",
  },
  colorless: {
    bgTop: "#ECEEF2",
    bgMid: "#D5DAE2",
    bgBot: "#F2F4F7",
    orbOuter: "#A5ADB9",
    orbInner: "#F3F5F8",
    symbolColor: "#15171C",
  },
};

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
  dh: number,
  verticalFocus = 0.5 // 0 = top, 0.5 = center, 1 = bottom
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
    sy = (img.naturalHeight - sh) * verticalFocus;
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
 * Draw authentic glossy Pokémon TCG Energy Type orb with crisp vector icon inside.
 */
function drawEnergyOrb(
  ctx: CanvasRenderingContext2D,
  type: EnergyType,
  cx: number,
  cy: number,
  radius: number
) {
  const theme = TYPE_THEMES[type];
  ctx.save();

  // Outer drop shadow
  ctx.beginPath();
  ctx.arc(cx, cy + 2, radius + 1.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fill();

  // Glossy spherical orb gradient
  const grad = ctx.createRadialGradient(
    cx - radius * 0.32,
    cy - radius * 0.35,
    radius * 0.1,
    cx,
    cy,
    radius
  );
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(0.28, theme.orbInner);
  grad.addColorStop(1, theme.orbOuter);

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = Math.max(1.5, radius * 0.08);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
  ctx.stroke();

  // Vector element icon
  ctx.fillStyle = theme.symbolColor;
  ctx.translate(cx, cy);
  const s = radius * 0.62;

  if (type === "electric") {
    ctx.beginPath();
    ctx.moveTo(s * 0.18, -s * 0.95);
    ctx.lineTo(-s * 0.58, s * 0.1);
    ctx.lineTo(-s * 0.05, s * 0.1);
    ctx.lineTo(-s * 0.26, s * 0.95);
    ctx.lineTo(s * 0.6, -s * 0.12);
    ctx.lineTo(s * 0.06, -s * 0.12);
    ctx.closePath();
    ctx.fill();
  } else if (type === "water") {
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.92);
    ctx.bezierCurveTo(s * 0.72, -s * 0.05, s * 0.72, s * 0.85, 0, s * 0.88);
    ctx.bezierCurveTo(-s * 0.72, s * 0.85, -s * 0.72, -s * 0.05, 0, -s * 0.92);
    ctx.closePath();
    ctx.fill();
  } else if (type === "fire") {
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.95);
    ctx.bezierCurveTo(s * 0.75, -s * 0.25, s * 0.68, s * 0.72, 0, s * 0.88);
    ctx.bezierCurveTo(-s * 0.68, s * 0.72, -s * 0.75, -s * 0.25, 0, -s * 0.95);
    ctx.closePath();
    ctx.fill();
    // Inner flame cutout
    ctx.fillStyle = theme.orbInner;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.05);
    ctx.bezierCurveTo(s * 0.28, s * 0.35, s * 0.25, s * 0.72, 0, s * 0.76);
    ctx.bezierCurveTo(-s * 0.25, s * 0.72, -s * 0.28, s * 0.35, 0, s * 0.05);
    ctx.closePath();
    ctx.fill();
  } else if (type === "psychic") {
    // Stylized psychic eye emblem
    ctx.beginPath();
    ctx.moveTo(-s * 0.88, 0);
    ctx.quadraticCurveTo(0, -s * 0.72, s * 0.88, 0);
    ctx.quadraticCurveTo(0, s * 0.72, -s * 0.88, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = theme.orbInner;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.26, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "metal") {
    // Crisp 4-point steel blade star
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? s * 0.88 : s * 0.32;
      const px = Math.cos(ang) * rr;
      const py = Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else {
    // Classic 6-point Colorless star
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6 - Math.PI / 2;
      const rr = i % 2 === 0 ? s * 0.88 : s * 0.34;
      const px = Math.cos(ang) * rr;
      const py = Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw authentic Scarlet & Violet brushed silver outer border.
 */
function paintSilverOuterBorder(ctx: CanvasRenderingContext2D) {
  const silverGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
  silverGrad.addColorStop(0, "#BCC1CB");
  silverGrad.addColorStop(0.22, "#E3E6EC");
  silverGrad.addColorStop(0.48, "#B4BAC5");
  silverGrad.addColorStop(0.75, "#DFE3EA");
  silverGrad.addColorStop(1, "#B0B6C2");
  ctx.fillStyle = silverGrad;
  ctx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);
}

/**
 * Render authentic Scarlet & Violet Pokémon TCG front texture + grayscale holo mask.
 */
export function renderPokedexCardTextures(
  card: PokedexCard,
  artworkImg: HTMLImageElement | null
): { colorTex: THREE.CanvasTexture; holoTex: THREE.CanvasTexture } {
  const texScale =
    typeof window !== "undefined" && window.innerWidth < 768 ? 0.5 : 1;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = Math.round(CARD_TEX_W * texScale);
  colorCanvas.height = Math.round(CARD_TEX_H * texScale);
  const ctx = colorCanvas.getContext("2d")!;
  if (texScale !== 1) ctx.scale(texScale, texScale);

  const holoCanvas = document.createElement("canvas");
  holoCanvas.width = Math.round(CARD_TEX_W * texScale);
  holoCanvas.height = Math.round(CARD_TEX_H * texScale);
  const hCtx = holoCanvas.getContext("2d")!;
  if (texScale !== 1) hCtx.scale(texScale, texScale);

  const isSecret = card.rarity === "SECRET RARE";

  if (isSecret) {
    // ═══════════════════════════════════════════════════════════════════════
    // SECRET RARE 006/005 ★ — SCARLET & VIOLET FULL-ART SUPPORTER (SIR STYLE)
    // Uses Kevin's real graduation photo with Pikachu & Froakie!
    // ═══════════════════════════════════════════════════════════════════════
    paintSilverOuterBorder(ctx);

    const pad = 34;
    const innerW = CARD_TEX_W - pad * 2;
    const innerH = CARD_TEX_H - pad * 2;

    // Full-bleed photo clipped cleanly inside the silver border
    ctx.save();
    drawRoundedRect(ctx, pad, pad, innerW, innerH, 28);
    ctx.clip();

    ctx.fillStyle = "#16141a";
    ctx.fillRect(pad, pad, innerW, innerH);

    if (artworkImg && artworkImg.complete && artworkImg.naturalWidth > 0) {
      // Lift brightness cleanly while toning down the warm orange cast so skin & details look bright and natural
      ctx.filter = "brightness(1.36) contrast(1.02) saturate(0.62)";
      // verticalFocus = 0.28 keeps Pikachu's ears at top & Froakie + ITS medal cleanly centered above the bottom HUD!
      drawCoverImage(ctx, artworkImg, pad, pad, innerW, innerH, 0.28);
      ctx.filter = "none";
    }

    // Soft top vignette (only top 190px — well above Pikachu!)
    const topVig = ctx.createLinearGradient(0, pad, 0, pad + 210);
    topVig.addColorStop(0, "rgba(10, 12, 18, 0.82)");
    topVig.addColorStop(0.65, "rgba(10, 12, 18, 0.34)");
    topVig.addColorStop(1, "rgba(10, 12, 18, 0)");
    ctx.fillStyle = topVig;
    ctx.fillRect(pad, pad, innerW, 210);

    // Bottom vignette (starts below Froakie & Kevin's ITS graduation medal!)
    const botVig = ctx.createLinearGradient(0, CARD_TEX_H - 420, 0, CARD_TEX_H - pad);
    botVig.addColorStop(0, "rgba(10, 12, 18, 0)");
    botVig.addColorStop(0.28, "rgba(10, 12, 18, 0.62)");
    botVig.addColorStop(0.68, "rgba(10, 12, 18, 0.86)");
    botVig.addColorStop(1, "rgba(10, 12, 18, 0.94)");
    ctx.fillStyle = botVig;
    ctx.fillRect(pad, CARD_TEX_H - 420, innerW, 420);

    ctx.restore();

    // Inner prismatic hairline trim around full-art frame
    const trimGrad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
    trimGrad.addColorStop(0, "#FFFFFF");
    trimGrad.addColorStop(0.35, "#CBEF6C");
    trimGrad.addColorStop(0.7, "#7CE8FF");
    trimGrad.addColorStop(1, "#F7C46C");
    ctx.lineWidth = 4;
    ctx.strokeStyle = trimGrad;
    drawRoundedRect(ctx, pad, pad, innerW, innerH, 28);
    ctx.stroke();

    // Top-left slanted metallic "TRAINER" capsule (authentic Pokémon Supporter style)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(24, 34);
    ctx.lineTo(256, 34);
    ctx.lineTo(234, 82);
    ctx.lineTo(24, 82);
    ctx.closePath();
    const trGrad = ctx.createLinearGradient(24, 34, 24, 82);
    trGrad.addColorStop(0, "#F6F8FB");
    trGrad.addColorStop(0.5, "#CFD5DF");
    trGrad.addColorStop(1, "#9EA6B5");
    ctx.fillStyle = trGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();

    ctx.fillStyle = "#14161D";
    ctx.font = "italic 800 30px Outfit, Poppins, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("TRAINER", 48, 59);
    ctx.restore();

    // Top-right italic "Supporter" gold-amber ribbon label
    ctx.save();
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.font = "italic 800 36px Outfit, Poppins, sans-serif";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(12, 13, 18, 0.9)";
    ctx.strokeText("Supporter", CARD_TEX_W - 58, 60);
    ctx.fillStyle = "#FCD34D";
    ctx.fillText("Supporter", CARD_TEX_W - 58, 60);
    ctx.restore();

    // Full-Art Trainer Name ("Kevin · The Architect") in crisp white with dark outline
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = "800 54px Outfit, Poppins, sans-serif";
    ctx.lineWidth = 8;
    ctx.strokeStyle = "rgba(10, 12, 18, 0.92)";
    ctx.strokeText("Kevin", 58, 146);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("Kevin", 58, 146);

    ctx.font = "700 24px Outfit, Poppins, sans-serif";
    ctx.strokeStyle = "rgba(10, 12, 18, 0.9)";
    ctx.lineWidth = 5;
    ctx.strokeText("2026 ITS GRADUATE · GPA 3.51", 58, 182);
    ctx.fillStyle = "#CBEF6C";
    ctx.fillText("2026 ITS GRADUATE · GPA 3.51", 58, 182);
    ctx.restore();

    // Sleek bottom frosted glass Supporter Effect Box (compact so Froakie & medal stay 100% clear!)
    const boxX = 56;
    const boxY = CARD_TEX_H - 332;
    const boxW = CARD_TEX_W - 112;
    const boxH = 192;

    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 20);
    ctx.fillStyle = "rgba(14, 15, 22, 0.72)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#CBEF6C";
    ctx.font = "800 25px Outfit, Poppins, sans-serif";
    ctx.fillText("Recruiter's Blessing  ·  SECRET RARE (30%)", boxX + 26, boxY + 42);

    ctx.fillStyle = "#F5F5F7";
    ctx.font = "500 25px Poppins, Outfit, sans-serif";
    wrapText(
      ctx,
      "Bridges Industrial Automation, Full-Stack Web, AI & Enterprise SDLC. Ready to ship high-impact systems on time.",
      boxX + 26,
      boxY + 84,
      boxW - 52,
      33,
      3
    );

    ctx.fillStyle = "rgba(245, 245, 247, 0.68)";
    ctx.font = "italic 500 19px Poppins, Outfit, sans-serif";
    ctx.fillText(
      "You may play this card anytime to unlock the Direct Say-Hi Easter Egg.",
      boxX + 26,
      boxY + 168
    );

    // Authentic Scarlet & Violet bottom footer row
    const footY = CARD_TEX_H - 96;
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "italic 600 20px Poppins, Outfit, sans-serif";
    ctx.fillText("Illus. Kevin Archive", 58, footY - 10);

    // Regulation mark [K]
    drawRoundedRect(ctx, 58, footY + 4, 34, 34, 6);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.fillStyle = "#111218";
    ctx.font = "800 22px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("K", 75, footY + 22);

    // Set stamp [KEV EN]
    drawRoundedRect(ctx, 100, footY + 4, 88, 34, 6);
    ctx.fillStyle = "#111218";
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 18px Outfit, sans-serif";
    ctx.fillText("KEV EN", 144, footY + 22);

    // Secret Rare Number 003/002 ★
    ctx.textAlign = "left";
    ctx.fillStyle = "#FCD34D";
    ctx.font = "800 26px Outfit, sans-serif";
    ctx.fillText(card.number, 202, footY + 22);

    // Bottom silver rim copyright
    ctx.textAlign = "center";
    ctx.fillStyle = "#22252E";
    ctx.font = "600 16px Poppins, Outfit, sans-serif";
    ctx.fillText("©2026 Kevin Safrisal Maulana / 2026 Portfolio TCG", CARD_TEX_W / 2, CARD_TEX_H - 16);

    // Holo mask: bright rainbow prismatic foil across border & photo backdrop, slightly gentler on face & text box
    hCtx.fillStyle = "#b8b8b8";
    hCtx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);
    // Keep Kevin's face slightly clearer (less washed out by rainbow) while edges & background shimmer heavily!
    const faceClear = hCtx.createRadialGradient(
      CARD_TEX_W * 0.64,
      CARD_TEX_H * 0.45,
      30,
      CARD_TEX_W * 0.64,
      CARD_TEX_H * 0.45,
      200
    );
    faceClear.addColorStop(0, "#383838");
    faceClear.addColorStop(1, "rgba(184,184,184,0)");
    hCtx.fillStyle = faceClear;
    hCtx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);

    // Slightly calmer holo over text box for readability
    drawRoundedRect(hCtx, boxX, boxY, boxW, boxH, 20);
    hCtx.fillStyle = "#484848";
    hCtx.fill();

    // Maximum prismatic shine on silver outer border
    hCtx.lineWidth = 42;
    hCtx.strokeStyle = "#ffffff";
    drawRoundedRect(hCtx, 20, 20, CARD_TEX_W - 40, CARD_TEX_H - 40, 34);
    hCtx.stroke();
  } else {
    // ═══════════════════════════════════════════════════════════════════════
    // COMMON 001/005 ● .. 005/005 ● — AUTHENTIC SCARLET & VIOLET POKÉMON TCG
    // Modeled directly after the user's Pikachu reference screenshot!
    // ═══════════════════════════════════════════════════════════════════════
    const theme = TYPE_THEMES[card.energyType];

    // 1. Brushed Silver Metallic Outer Border
    paintSilverOuterBorder(ctx);

    // 2. Type-colored Textured Inner Card Face
    const pad = 42;
    const innerW = CARD_TEX_W - pad * 2;
    const innerH = CARD_TEX_H - pad * 2;

    ctx.save();
    drawRoundedRect(ctx, pad, pad, innerW, innerH, 24);
    ctx.clip();

    const bodyGrad = ctx.createLinearGradient(pad, pad, CARD_TEX_W - pad, CARD_TEX_H - pad);
    bodyGrad.addColorStop(0, theme.bgTop);
    bodyGrad.addColorStop(0.5, theme.bgMid);
    bodyGrad.addColorStop(1, theme.bgBot);
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(pad, pad, innerW, innerH);

    // Soft bright paper-cloud highlights matching official TCG card stock texture
    const softSpot1 = ctx.createRadialGradient(
      CARD_TEX_W * 0.3,
      CARD_TEX_H * 0.65,
      40,
      CARD_TEX_W * 0.3,
      CARD_TEX_H * 0.65,
      420
    );
    softSpot1.addColorStop(0, "rgba(255, 255, 255, 0.36)");
    softSpot1.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = softSpot1;
    ctx.fillRect(pad, pad, innerW, innerH);

    const softSpot2 = ctx.createRadialGradient(
      CARD_TEX_W * 0.78,
      CARD_TEX_H * 0.82,
      30,
      CARD_TEX_W * 0.78,
      CARD_TEX_H * 0.82,
      340
    );
    softSpot2.addColorStop(0, "rgba(255, 255, 255, 0.28)");
    softSpot2.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = softSpot2;
    ctx.fillRect(pad, pad, innerW, innerH);
    ctx.restore();

    // Thin inner edge shadow along the silver border
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
    drawRoundedRect(ctx, pad, pad, innerW, innerH, 24);
    ctx.stroke();

    // 3. Top-Left Slanted Metallic Silver "BASIC" Badge (just like Pikachu reference!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(26, 40);
    ctx.lineTo(192, 40);
    ctx.lineTo(170, 86);
    ctx.lineTo(26, 86);
    ctx.closePath();
    const basicGrad = ctx.createLinearGradient(26, 40, 26, 86);
    basicGrad.addColorStop(0, "#F8FAFC");
    basicGrad.addColorStop(0.55, "#CBD2DD");
    basicGrad.addColorStop(1, "#9BA4B4");
    ctx.fillStyle = basicGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
    ctx.stroke();

    ctx.fillStyle = "#1E222B";
    ctx.font = "italic 800 28px Outfit, Poppins, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(card.stageLabel, 44, 64);
    ctx.restore();

    // 4. Header Row: Pokémon Name + "HP 70" + Glossy Energy Orb
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = "#111216";
    ctx.font = "800 58px Outfit, Poppins, sans-serif";
    ctx.fillText(card.name, 204, 108);

    // Glossy Energy Orb top-right
    drawEnergyOrb(ctx, card.energyType, CARD_TEX_W - 86, 88, 34);

    // HP value right next to Energy Orb
    ctx.textAlign = "right";
    ctx.fillStyle = "#111216";
    ctx.font = "800 62px Outfit, Poppins, sans-serif";
    ctx.fillText(card.hp, CARD_TEX_W - 134, 108);
    const hpNumW = ctx.measureText(card.hp).width;

    ctx.font = "800 24px Outfit, Poppins, sans-serif";
    ctx.fillText("HP", CARD_TEX_W - 138 - hpNumW, 108);

    // 5. Crisp Framed 4:3 Illustration Window
    const artX = 76;
    const artY = 136;
    const artW = CARD_TEX_W - 152;
    const artH = 542;

    // Metallic silver frame around illustration window
    ctx.save();
    ctx.fillStyle = "#C6CCD6";
    ctx.fillRect(artX - 8, artY - 8, artW + 16, artH + 16);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
    ctx.lineWidth = 3;
    ctx.strokeRect(artX - 8, artY - 8, artW + 16, artH + 16);

    ctx.beginPath();
    ctx.rect(artX, artY, artW, artH);
    ctx.clip();
    ctx.fillStyle = "#e8e4da";
    ctx.fillRect(artX, artY, artW, artH);
    if (artworkImg && artworkImg.complete && artworkImg.naturalWidth > 0) {
      drawCoverImage(ctx, artworkImg, artX, artY, artW, artH, 0.5);
    }
    ctx.restore();

    // 6. Tapered Metallic Silver Pokédex Info Strip directly underneath art box
    const stripY = artY + artH + 10;
    const stripH = 38;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(artX - 24, stripY);
    ctx.lineTo(artX + artW + 24, stripY);
    ctx.lineTo(artX + artW + 8, stripY + stripH);
    ctx.lineTo(artX - 8, stripY + stripH);
    ctx.closePath();
    const stripGrad = ctx.createLinearGradient(0, stripY, 0, stripY + stripH);
    stripGrad.addColorStop(0, "#F0F2F6");
    stripGrad.addColorStop(0.55, "#C8CFD9");
    stripGrad.addColorStop(1, "#A8B0BE");
    ctx.fillStyle = stripGrad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#22262E";
    ctx.font = "600 20px Poppins, Outfit, sans-serif";
    ctx.fillText(card.dexSpec, CARD_TEX_W / 2, stripY + stripH / 2 + 1);
    ctx.restore();

    // 7. Spacious Pokémon TCG Moves Area (crisp black ink + glossy energy cost orbs)
    let moveY = stripY + stripH + 86;
    card.moves.forEach((mv, idx) => {
      // Glossy energy cost orbs
      mv.cost.forEach((costType, cIdx) => {
        drawEnergyOrb(ctx, costType, 102 + cIdx * 52, moveY - 4, 21);
      });

      // Move Name
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#111216";
      ctx.font = "800 42px Outfit, Poppins, sans-serif";
      ctx.fillText(mv.name, 224, moveY - 2);

      // Right-aligned Damage / Metric
      ctx.textAlign = "right";
      ctx.fillStyle = "#111216";
      ctx.font = "800 46px Outfit, Poppins, sans-serif";
      ctx.fillText(mv.metric, CARD_TEX_W - 84, moveY - 2);

      // Move Effect Description
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "rgba(17, 18, 22, 0.86)";
      ctx.font = "500 25px Poppins, Outfit, sans-serif";
      wrapText(ctx, mv.description, 84, moveY + 46, CARD_TEX_W - 168, 32, 2);

      if (idx === 0) {
        moveY += 164;
      }
    });

    // 8. Authentic Bottom Metallic Silver Bar: weakness | resistance | retreat
    const barY = CARD_TEX_H - 216;
    const barH = 44;

    ctx.save();
    // Left half ribbon (weakness + resistance)
    ctx.beginPath();
    ctx.moveTo(42, barY);
    ctx.lineTo(590, barY);
    ctx.lineTo(568, barY + barH);
    ctx.lineTo(42, barY + barH);
    ctx.closePath();
    const barGrad = ctx.createLinearGradient(0, barY, 0, barY + barH);
    barGrad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
    barGrad.addColorStop(0.5, "rgba(210, 216, 226, 0.72)");
    barGrad.addColorStop(1, "rgba(170, 178, 192, 0.75)");
    ctx.fillStyle = barGrad;
    ctx.fill();

    // Right half ribbon (retreat)
    ctx.beginPath();
    ctx.moveTo(614, barY);
    ctx.lineTo(CARD_TEX_W - 42, barY);
    ctx.lineTo(CARD_TEX_W - 42, barY + barH);
    ctx.lineTo(592, barY + barH);
    ctx.closePath();
    ctx.fillStyle = barGrad;
    ctx.fill();

    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#1E222A";
    ctx.font = "700 20px Poppins, Outfit, sans-serif";
    ctx.fillText("weakness", 66, barY + barH / 2);
    drawEnergyOrb(ctx, card.weakness.type, 190, barY + barH / 2, 15);
    ctx.font = "800 24px Outfit, sans-serif";
    ctx.fillText(card.weakness.mult, 214, barY + barH / 2 + 1);

    // Divider tick
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(284, barY + 10, 2, barH - 20);

    ctx.fillStyle = "#1E222A";
    ctx.font = "700 20px Poppins, Outfit, sans-serif";
    ctx.fillText("resistance", 304, barY + barH / 2);
    if (card.resistance) {
      drawEnergyOrb(ctx, card.resistance.type, 434, barY + barH / 2, 15);
      ctx.font = "800 22px Outfit, sans-serif";
      ctx.fillText(card.resistance.val, 456, barY + barH / 2 + 1);
    }

    ctx.fillStyle = "#1E222A";
    ctx.font = "700 20px Poppins, Outfit, sans-serif";
    ctx.fillText("retreat", 630, barY + barH / 2);
    for (let r = 0; r < card.retreat; r++) {
      drawEnergyOrb(ctx, "colorless", 732 + r * 38, barY + barH / 2, 15);
    }
    ctx.restore();

    // 9. Bottom-Left Metadata (Illus, [K], [KEV EN], 001/005 ●) & Bottom-Right Italic Flavor Text
    const metaY = CARD_TEX_H - 134;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#1E222A";
    ctx.font = "italic 600 20px Poppins, Outfit, sans-serif";
    ctx.fillText(`Illus. ${card.illustrator}`, 68, metaY);

    // Regulation mark [K]
    drawRoundedRect(ctx, 68, metaY + 14, 34, 36, 6);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#14161D";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#14161D";
    ctx.font = "800 22px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("K", 85, metaY + 33);

    // Set badge [KEV EN]
    drawRoundedRect(ctx, 110, metaY + 14, 88, 36, 6);
    ctx.fillStyle = "#14161D";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 18px Outfit, sans-serif";
    ctx.fillText("KEV EN", 154, metaY + 33);

    // Card number + Common black circle ●
    ctx.textAlign = "left";
    ctx.fillStyle = "#14161D";
    ctx.font = "800 26px Outfit, sans-serif";
    ctx.fillText(`${card.number}  ●`, 212, metaY + 33);

    // Italic Flavor Text on Bottom-Right
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#1E222A";
    ctx.font = "italic 500 21px Poppins, Outfit, sans-serif";
    wrapText(ctx, card.flavor, 444, metaY + 6, CARD_TEX_W - 510, 28, 3);

    // Tiny centered copyright on the bottom silver border (exact Pikachu reference touch!)
    ctx.textAlign = "center";
    ctx.fillStyle = "#2A2E38";
    ctx.font = "600 16px Poppins, Outfit, sans-serif";
    ctx.fillText(
      "©2026 Kevin Safrisal Maulana / 2026 Portfolio TCG",
      CARD_TEX_W / 2,
      CARD_TEX_H - 16
    );

    // Holo mask for Common: subtle glossy cardstock sheen, metallic silver rim shimmer
    hCtx.fillStyle = "#222222";
    hCtx.fillRect(0, 0, CARD_TEX_W, CARD_TEX_H);
    hCtx.fillStyle = "#4c4c4c";
    hCtx.fillRect(artX, artY, artW, artH);
    hCtx.lineWidth = 42;
    hCtx.strokeStyle = "#b8b8b8";
    drawRoundedRect(hCtx, 20, 20, CARD_TEX_W - 40, CARD_TEX_H - 40, 32);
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
  const texScale =
    typeof window !== "undefined" && window.innerWidth < 768 ? 0.5 : 1;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(CARD_TEX_W * texScale);
  canvas.height = Math.round(CARD_TEX_H * texScale);
  const ctx = canvas.getContext("2d")!;
  if (texScale !== 1) ctx.scale(texScale, texScale);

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

  ctx.lineWidth = 24;
  ctx.strokeStyle = "rgba(199, 210, 254, 0.35)";
  drawRoundedRect(ctx, 26, 26, CARD_TEX_W - 52, CARD_TEX_H - 52, 44);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  drawRoundedRect(ctx, 56, 56, CARD_TEX_W - 112, CARD_TEX_H - 112, 30);
  ctx.stroke();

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

  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, 220);
  ctx.lineTo(CARD_TEX_W - 140, CARD_TEX_H - 220);
  ctx.moveTo(CARD_TEX_W - 140, 220);
  ctx.lineTo(140, CARD_TEX_H - 220);
  ctx.stroke();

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
