// Canvas rendering logic — Hacker House गोवा 2026
// Art-directed layout with rotated polaroid photo, drop shadow, tape strips,
// left-aligned serif Name typography, JetBrains Mono Role typography, high-contrast footer,
// overlapping title chip, cached noise background, and barcode details.

export interface CardData {
  photo: HTMLImageElement | null;
  name: string;
  stack: string;
  builderTitle: string;
  builderNumber: string;
}

const CARD_W = 1080;
const CARD_H = 1350;

// Colors — Hacker House Goa palette
const COL_GREEN = "#0D6E3A";
const COL_GREEN_DARK = "#084D28";
const COL_GREEN_DEEP = "#063D1F";
const COL_GOLD = "#FFD600";
const COL_PINK = "#E91E8A";
const COL_CREAM = "#FFF8E7";

// Font families
const FONT_SERIF = "'DM Serif Display', 'Georgia', serif";
const FONT_SANS = "'Space Grotesk', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";
const FONT_DEVANAGARI = "'Noto Sans Devanagari', sans-serif";

// Offscreen background canvas cache for instant keystroke re-renders
let cachedBgCanvas: HTMLCanvasElement | null = null;
let cachedBgWidth = 0;
let cachedBgHeight = 0;

function getCachedBackground(w: number, h: number): HTMLCanvasElement {
  if (cachedBgCanvas && cachedBgWidth === w && cachedBgHeight === h) {
    return cachedBgCanvas;
  }

  const bg = document.createElement("canvas");
  bg.width = w;
  bg.height = h;
  const ctx = bg.getContext("2d")!;

  // 1. Two-tone Green Diagonal & Radial Gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#042613");
  grad.addColorStop(0.25, COL_GREEN_DEEP);
  grad.addColorStop(0.65, COL_GREEN);
  grad.addColorStop(1, COL_GREEN_DARK);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Radial glow highlight at top-center
  const radGrad = ctx.createRadialGradient(w / 2, 140, 20, w / 2, 140, 520);
  radGrad.addColorStop(0, "rgba(27, 140, 78, 0.5)");
  radGrad.addColorStop(1, "rgba(27, 140, 78, 0)");
  ctx.fillStyle = radGrad;
  ctx.fillRect(0, 0, w, 600);

  // 2. Giant Faded "2026" Numeral BEHIND the photo (bleeding off right edge)
  ctx.save();
  ctx.translate(w - 120, 540);
  ctx.rotate(-14 * Math.PI / 180);
  ctx.fillStyle = COL_GOLD;
  ctx.globalAlpha = 0.07;
  ctx.font = `bold 310px ${FONT_SERIF}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("2026", 0, 0);
  ctx.restore();

  // 3. Bake Grain / Noise Overlay once into the background cache
  const imgData = ctx.getImageData(0, 0, w, h);
  const pixels = imgData.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const noise = (Math.random() - 0.5) * 14;
    pixels[i] = Math.min(255, Math.max(0, pixels[i] + noise));
    pixels[i + 1] = Math.min(255, Math.max(0, pixels[i + 1] + noise));
    pixels[i + 2] = Math.min(255, Math.max(0, pixels[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  cachedBgCanvas = bg;
  cachedBgWidth = w;
  cachedBgHeight = h;
  return bg;
}

export function drawCard(
  ctx: CanvasRenderingContext2D,
  data: CardData
): void {
  const { photo, name, stack, builderTitle, builderNumber } = data;

  ctx.save();

  // Ticket stub clip path
  drawTicketClipPath(ctx);
  ctx.clip();

  // Render cached background with gradient, 2026 watermark, and noise
  const bg = getCachedBackground(CARD_W, CARD_H);
  ctx.drawImage(bg, 0, 0);

  // Top decorative border strip
  drawTopDecorativeBand(ctx, 0);

  // HACKER HOUSE गोवा branding header
  drawBranding(ctx);

  // Builder badge (top-right)
  drawBuilderBadge(ctx, builderNumber);

  // Rotated Polaroid photo with drop shadow & tape strips
  drawPhotoContainer(ctx, photo);

  // Overlapping Builder Title Chip (positioned on top of bottom-left photo edge)
  drawOverlappingTitleChip(ctx, builderTitle);

  // Left-aligned Name + Role block & Right-aligned Pass Metadata + Barcode
  drawAsymmetricContent(ctx, name, stack);

  // Bottom perforated ticket stub & details
  drawBottomBand(ctx);

  ctx.restore();
}

function drawTicketClipPath(ctx: CanvasRenderingContext2D): void {
  const r = 32;
  const perfY = CARD_H - 60;
  const perfR = 7;
  const perfSpacing = 24;

  ctx.beginPath();
  ctx.moveTo(0, r);
  ctx.arcTo(0, 0, r, 0, r);
  ctx.lineTo(CARD_W - r, 0);
  ctx.arcTo(CARD_W, 0, CARD_W, r, r);
  ctx.lineTo(CARD_W, perfY);

  for (let x = CARD_W; x >= 0; x -= perfSpacing) {
    ctx.lineTo(x, perfY);
    ctx.arc(x - perfSpacing / 2, perfY, perfR, 0, Math.PI, false);
  }
  ctx.lineTo(0, perfY);
  ctx.lineTo(0, CARD_H);
  ctx.lineTo(CARD_W, CARD_H);
  ctx.lineTo(CARD_W, perfY);
  ctx.lineTo(0, perfY);
  ctx.lineTo(0, r);
  ctx.closePath();
}

function drawTopDecorativeBand(ctx: CanvasRenderingContext2D, y: number): void {
  const bandH = 10;
  for (let x = 0; x < CARD_W; x += 20) {
    ctx.fillStyle = (x / 20) % 2 === 0 ? COL_GOLD : COL_PINK;
    ctx.fillRect(x, y, 10, bandH);
    ctx.fillStyle = (x / 20) % 2 === 0 ? COL_PINK : COL_GOLD;
    ctx.fillRect(x + 10, y, 10, bandH);
  }
  ctx.fillStyle = COL_GOLD;
  ctx.fillRect(0, y + bandH, CARD_W, 2);
}

function drawBranding(ctx: CanvasRenderingContext2D): void {
  const brandY = 75;
  const startX = 65;

  // "HACKER" in bold serif gold
  ctx.save();
  ctx.fillStyle = COL_GOLD;
  ctx.font = `bold 86px ${FONT_SERIF}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("HACKER", startX, brandY);

  const hackerWidth = ctx.measureText("HACKER").width;

  // "HOUSE"
  ctx.fillText("HOUSE", startX + hackerWidth + 100, brandY);
  ctx.restore();

  // "गोवा" in pink with yellow outline, rotated -6deg
  ctx.save();
  const goaX = startX + hackerWidth + 50;
  const goaY = brandY + 18;

  ctx.translate(goaX, goaY);
  ctx.rotate(-6 * Math.PI / 180);

  ctx.font = `900 72px ${FONT_DEVANAGARI}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Thick yellow outline stroke
  ctx.strokeStyle = COL_GOLD;
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";
  ctx.strokeText("गोवा", 0, 20);

  // Pink fill
  ctx.fillStyle = COL_PINK;
  ctx.fillText("गोवा", 0, 20);
  ctx.restore();

  // Subtitle line
  ctx.save();
  ctx.fillStyle = COL_GOLD;
  ctx.globalAlpha = 0.65;
  ctx.font = `500 15px ${FONT_MONO}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("GOA, INDIA  ·  28 - 31 OCT 2026", startX, brandY + 98);
  ctx.restore();

  // Thin gold line separator
  ctx.save();
  ctx.strokeStyle = COL_GOLD;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(startX, brandY + 126);
  ctx.lineTo(CARD_W - startX, brandY + 126);
  ctx.stroke();
  ctx.restore();
}

function drawBuilderBadge(ctx: CanvasRenderingContext2D, builderNumber: string): void {
  ctx.save();
  const badgeText = `BUILDER #${builderNumber}`;
  ctx.font = `bold 14px ${FONT_MONO}`;
  const badgeW = ctx.measureText(badgeText).width + 22;
  const badgeH = 28;
  const badgeX = CARD_W - 65 - badgeW;
  const badgeY = 22;

  roundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 6);
  ctx.fillStyle = COL_GOLD;
  ctx.fill();

  ctx.fillStyle = COL_GREEN_DEEP;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + badgeH / 2);
  ctx.restore();
}

function drawPhotoContainer(
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement | null
): void {
  const slotW = 870;
  const slotH = 550;
  const pivotX = CARD_W / 2;
  const pivotY = 515;
  const photoR = 14;

  ctx.save();
  // Rotate photo container -2.5 degrees for polaroid feel
  ctx.translate(pivotX, pivotY);
  ctx.rotate(-2.5 * Math.PI / 180);

  const left = -slotW / 2;
  const top = -slotH / 2;

  // Soft drop shadow behind photo container
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 14;

  // Frame background (Gold outer frame)
  roundedRect(ctx, left - 4, top - 4, slotW + 8, slotH + 8, photoR + 3);
  ctx.fillStyle = COL_GOLD;
  ctx.fill();
  ctx.restore();

  // Pink inner border accent
  roundedRect(ctx, left - 2, top - 2, slotW + 4, slotH + 4, photoR + 1);
  ctx.fillStyle = COL_PINK;
  ctx.fill();

  // Dark photo slot background
  roundedRect(ctx, left, top, slotW, slotH, photoR);
  ctx.fillStyle = COL_GREEN_DARK;
  ctx.fill();

  // Draw user photo with manual cover crop
  if (photo) {
    ctx.save();
    roundedRect(ctx, left, top, slotW, slotH, photoR);
    ctx.clip();

    const imgW = photo.naturalWidth;
    const imgH = photo.naturalHeight;
    const targetAR = slotW / slotH;
    const imgAR = imgW / imgH;

    let srcX = 0, srcY = 0, srcW = imgW, srcH = imgH;
    if (imgAR > targetAR) {
      srcW = imgH * targetAR;
      srcX = (imgW - srcW) / 2;
    } else {
      srcH = imgW / targetAR;
      srcY = (imgH - srcH) / 2;
    }

    ctx.drawImage(photo, srcX, srcY, srcW, srcH, left, top, slotW, slotH);
    ctx.restore();
  } else {
    ctx.save();
    ctx.fillStyle = "rgba(255, 214, 0, 0.35)";
    ctx.font = "54px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("📸", 0, -20);
    ctx.font = `20px ${FONT_SANS}`;
    ctx.fillStyle = COL_GOLD;
    ctx.fillText("Upload your photo", 0, 35);
    ctx.restore();
  }

  // Yellow corner brackets attached directly to rotated photo
  const bL = 24, bO = 10;
  ctx.strokeStyle = COL_GOLD;
  ctx.lineWidth = 3;

  // Top-left
  ctx.beginPath();
  ctx.moveTo(left - bO, top + bL);
  ctx.lineTo(left - bO, top - bO);
  ctx.lineTo(left + bL, top - bO);
  ctx.stroke();

  // Top-right
  ctx.beginPath();
  ctx.moveTo(left + slotW - bL, top - bO);
  ctx.lineTo(left + slotW + bO, top - bO);
  ctx.lineTo(left + slotW + bO, top + bL);
  ctx.stroke();

  // Bottom-left
  ctx.beginPath();
  ctx.moveTo(left - bO, top + slotH - bL);
  ctx.lineTo(left - bO, top + slotH + bO);
  ctx.lineTo(left + bL, top + slotH + bO);
  ctx.stroke();

  // Bottom-right
  ctx.beginPath();
  ctx.moveTo(left + slotW - bL, top + slotH + bO);
  ctx.lineTo(left + slotW + bO, top + slotH + bO);
  ctx.lineTo(left + slotW + bO, top + slotH - bL);
  ctx.stroke();

  // Tape Strip 1: Top-Left corner (Semi-transparent Gold Tape)
  ctx.save();
  ctx.translate(left + 35, top - 6);
  ctx.rotate(-16 * Math.PI / 180);
  ctx.fillStyle = "rgba(255, 214, 0, 0.7)";
  ctx.fillRect(-15, -12, 105, 28);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(-15, -12, 105, 28);
  ctx.restore();

  // Tape Strip 2: Bottom-Right corner (Semi-transparent Pink Tape)
  ctx.save();
  ctx.translate(left + slotW - 35, top + slotH + 6);
  ctx.rotate(14 * Math.PI / 180);
  ctx.fillStyle = "rgba(233, 30, 138, 0.75)";
  ctx.fillRect(-85, -12, 100, 26);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(-85, -12, 100, 26);
  ctx.restore();

  ctx.restore(); // End photo container transform
}

function drawOverlappingTitleChip(
  ctx: CanvasRenderingContext2D,
  builderTitle: string
): void {
  ctx.save();

  // Position chip overlapping the bottom-left edge of the photo frame
  const chipX = 85;
  const chipY = 765;
  const titleText = `"${builderTitle}"`;

  ctx.font = `italic 700 24px ${FONT_SANS}`;
  const textWidth = ctx.measureText(titleText).width;
  const chipW = textWidth + 34;
  const chipH = 46;

  // Rotate chip slightly (-3deg) for dynamic feel
  ctx.translate(chipX + chipW / 2, chipY + chipH / 2);
  ctx.rotate(-3 * Math.PI / 180);

  // Drop shadow behind title chip
  ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;

  // Pink background badge
  roundedRect(ctx, -chipW / 2, -chipH / 2, chipW, chipH, 10);
  ctx.fillStyle = COL_PINK;
  ctx.fill();

  // Gold border outline around chip
  ctx.strokeStyle = COL_GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Clear shadow before drawing text
  ctx.shadowColor = "transparent";

  // White/Cream text
  ctx.fillStyle = COL_CREAM;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(titleText, 0, 1);

  ctx.restore();
}

function drawAsymmetricContent(
  ctx: CanvasRenderingContext2D,
  name: string,
  stack: string
): void {
  const leftX = 85;
  const nameY = 850;

  // 1. LEFT-ALIGNED NAME: Using DM Serif Display (same font family as "HACKER HOUSE" wordmark)
  ctx.save();
  ctx.fillStyle = COL_GOLD;
  ctx.font = `bold 62px ${FONT_SERIF}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const displayName = name.trim() || "Your Name";
  const maxNameW = 580; // Limit width so it doesn't overlap right-side metadata
  let nameText = displayName;
  while (ctx.measureText(nameText).width > maxNameW && nameText.length > 1) {
    nameText = nameText.slice(0, -1);
  }
  if (nameText !== displayName) nameText += "…";
  ctx.fillText(nameText, leftX, nameY);
  ctx.restore();

  // 2. LEFT-ALIGNED ROLE / STACK: Using JetBrains Mono uppercase for intentional badge typography
  if (stack.trim()) {
    ctx.save();
    ctx.fillStyle = COL_CREAM;
    ctx.font = `bold 22px ${FONT_MONO}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    let stackText = stack.trim().toUpperCase();
    const maxStackW = 560;
    while (ctx.measureText(stackText).width > maxStackW && stackText.length > 1) {
      stackText = stackText.slice(0, -1);
    }
    if (stackText !== stack.trim().toUpperCase()) stackText += "…";
    ctx.fillText(stackText, leftX, nameY + 76);
    ctx.restore();
  }

  // 3. RIGHT-ALIGNED STAT & METADATA BLOCK (Asymmetric Balance)
  const rightX = CARD_W - 85;
  const metaY = nameY + 8;

  ctx.save();
  ctx.textAlign = "right";
  ctx.textBaseline = "top";

  // Access status label
  ctx.fillStyle = COL_GOLD;
  ctx.font = `bold 13px ${FONT_MONO}`;
  ctx.fillText("STATUS: VERIFIED", rightX, metaY);

  ctx.fillStyle = "rgba(255, 248, 231, 0.85)";
  ctx.font = `500 12px ${FONT_MONO}`;
  ctx.fillText("PASS: ALL-DAYS // GOA", rightX, metaY + 22);

  // Mini Barcode graphic
  const barcodeX = rightX - 160;
  const barcodeY = metaY + 46;
  const barcodeW = 160;
  const barcodeH = 34;

  // Background box for barcode
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  roundedRect(ctx, barcodeX - 6, barcodeY - 4, barcodeW + 12, barcodeH + 8, 4);
  ctx.fill();

  // Draw barcode lines
  ctx.fillStyle = COL_GOLD;
  const barPattern = [3, 1, 2, 4, 1, 3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2];
  let currX = barcodeX;
  for (const barW of barPattern) {
    ctx.fillRect(currX, barcodeY, barW, barcodeH);
    currX += barW + 3;
    if (currX > barcodeX + barcodeW) break;
  }
  ctx.restore();

  // 4. COORDINATES & LOCATION STAMP LINE (Fills lower dead space)
  ctx.save();
  const coordY = 1010;

  // Ribbon line background
  ctx.fillStyle = "rgba(255, 214, 0, 0.08)";
  ctx.fillRect(leftX, coordY, CARD_W - leftX * 2, 34);

  // Ribbon borders top/bottom
  ctx.strokeStyle = "rgba(255, 214, 0, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(leftX, coordY);
  ctx.lineTo(CARD_W - leftX, coordY);
  ctx.moveTo(leftX, coordY + 34);
  ctx.lineTo(CARD_W - leftX, coordY + 34);
  ctx.stroke();

  // Location text & coordinates
  ctx.fillStyle = COL_GOLD;
  ctx.font = `600 14px ${FONT_MONO}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("📍 15.2993° N, 74.1240° E  ·  GOA, INDIA", leftX + 16, coordY + 17);

  ctx.fillStyle = "rgba(255, 248, 231, 0.85)";
  ctx.textAlign = "right";
  ctx.fillText("HACKER HOUSE 2026", CARD_W - leftX - 16, coordY + 17);
  ctx.restore();
}

function drawBottomBand(ctx: CanvasRenderingContext2D): void {
  const perfY = CARD_H - 60;

  ctx.save();
  ctx.fillStyle = COL_GREEN_DEEP;
  ctx.fillRect(0, perfY, CARD_W, 60);

  // Perforated stub top line
  ctx.fillStyle = COL_GOLD;
  ctx.fillRect(0, perfY, CARD_W, 2);

  // Bottom strip repeating pattern
  const bandY = CARD_H - 5;
  for (let x = 0; x < CARD_W; x += 20) {
    ctx.fillStyle = (x / 20) % 2 === 0 ? COL_GOLD : COL_PINK;
    ctx.fillRect(x, bandY, 10, 5);
    ctx.fillStyle = (x / 20) % 2 === 0 ? COL_PINK : COL_GOLD;
    ctx.fillRect(x + 10, bandY, 10, 5);
  }

  // Left Hashtag — High contrast 100% opacity gold
  ctx.fillStyle = COL_GOLD;
  ctx.font = `bold 16px ${FONT_MONO}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("#FrameInGoa", 65, perfY + 28);

  // Center repeating stub text — High contrast 100% opacity cream
  ctx.fillStyle = COL_CREAM;
  ctx.font = `bold 13px ${FONT_MONO}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HACKER HOUSE GOA  ✦  OFFICIAL BUILDER PASS", CARD_W / 2, perfY + 28);

  // Right Date — High contrast 100% opacity gold
  ctx.fillStyle = COL_GOLD;
  ctx.font = `bold 14px ${FONT_MONO}`;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText("28-31 OCT 2026", CARD_W - 65, perfY + 28);
  ctx.restore();
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export { CARD_W, CARD_H };
