// Canvas rendering logic — pure functions, no React dependency
// Draws the full HH Goa 2026 Builder ID card

export interface CardData {
  photo: HTMLImageElement | null;
  name: string;
  stack: string;
  builderTitle: string;
  builderNumber: string;
}

// Card dimensions
const CARD_W = 1080;
const CARD_H = 1350;

// Colors
const COL_BG = "#0a0e1a";
const COL_BG_CARD = "#12162a";
const COL_LIME = "#c8ff00";
const COL_CORAL = "#ff4d6a";
const COL_WHITE = "#f0f0f0";
const COL_MUTED = "#8a8fa0";
const COL_DARK_ACCENT = "#1a1f35";

/**
 * Draw the full card onto the given canvas context.
 * Canvas must already be sized to CARD_W x CARD_H.
 */
export function drawCard(
  ctx: CanvasRenderingContext2D,
  data: CardData
): void {
  const { photo, name, stack, builderTitle, builderNumber } = data;

  ctx.save();

  // --- Clip path: ticket stub shape ---
  drawTicketClipPath(ctx);
  ctx.clip();

  // --- Background ---
  drawBackground(ctx);

  // --- Diagonal band ---
  drawDiagonalBand(ctx);

  // --- Corner accents ---
  drawCornerAccents(ctx);

  // --- Photo ---
  drawPhoto(ctx, photo);

  // --- Text content ---
  drawTextContent(ctx, name, stack, builderTitle, builderNumber);

  // --- Grain overlay ---
  drawGrainOverlay(ctx);

  ctx.restore();
}

function drawTicketClipPath(ctx: CanvasRenderingContext2D): void {
  const r = 40; // corner radius
  const perfY = CARD_H - 50; // where perforation starts
  const perfR = 8; // perforation hole radius
  const perfSpacing = 28; // spacing between perforations

  ctx.beginPath();

  // Top-left rounded corner
  ctx.moveTo(0, r);
  ctx.arcTo(0, 0, r, 0, r);

  // Top edge
  ctx.lineTo(CARD_W - r, 0);

  // Top-right rounded corner
  ctx.arcTo(CARD_W, 0, CARD_W, r, r);

  // Right edge down to perforation
  ctx.lineTo(CARD_W, perfY);

  // Perforated bottom edge — semicircular notches
  for (let x = CARD_W; x >= 0; x -= perfSpacing) {
    ctx.lineTo(x, perfY);
    ctx.arc(x - perfSpacing / 2, perfY, perfR, 0, Math.PI, false);
  }
  ctx.lineTo(0, perfY);

  // Bottom edge (below perforation)
  ctx.lineTo(0, CARD_H);
  ctx.lineTo(CARD_W, CARD_H);
  ctx.lineTo(CARD_W, perfY);

  // Left edge back up
  ctx.lineTo(0, perfY);
  ctx.lineTo(0, r);

  ctx.closePath();
}

function drawBackground(ctx: CanvasRenderingContext2D): void {
  // Base fill
  ctx.fillStyle = COL_BG;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Gradient overlay
  const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  grad.addColorStop(0, COL_BG);
  grad.addColorStop(0.5, COL_BG_CARD);
  grad.addColorStop(1, COL_BG);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle radial glow behind photo area
  const radGrad = ctx.createRadialGradient(
    CARD_W / 2, 480, 50,
    CARD_W / 2, 480, 500
  );
  radGrad.addColorStop(0, "rgba(200, 255, 0, 0.04)");
  radGrad.addColorStop(1, "rgba(200, 255, 0, 0)");
  ctx.fillStyle = radGrad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
}

function drawDiagonalBand(ctx: CanvasRenderingContext2D): void {
  ctx.save();

  // Diagonal lime band across upper-left
  ctx.translate(CARD_W / 2, 120);
  ctx.rotate(-8 * Math.PI / 180);

  // Band background
  const bandGrad = ctx.createLinearGradient(-700, 0, 700, 0);
  bandGrad.addColorStop(0, COL_LIME);
  bandGrad.addColorStop(0.5, "#d4ff33");
  bandGrad.addColorStop(1, COL_LIME);
  ctx.fillStyle = bandGrad;
  ctx.fillRect(-700, -28, 1400, 56);

  // Repeated text on band
  ctx.fillStyle = COL_BG;
  ctx.font = "bold 18px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const bandText = "HH GOA 2026  ●  ";
  const repeatedText = bandText.repeat(8);
  ctx.fillText(repeatedText, 0, 1);

  ctx.restore();

  // Second thinner accent band
  ctx.save();
  ctx.translate(CARD_W / 2, 158);
  ctx.rotate(-8 * Math.PI / 180);

  ctx.fillStyle = "rgba(200, 255, 0, 0.15)";
  ctx.fillRect(-700, -10, 1400, 20);

  ctx.fillStyle = "rgba(200, 255, 0, 0.5)";
  ctx.font = "500 11px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const subText = "BUILD  ·  SHIP  ·  REPEAT  ·  ".repeat(6);
  ctx.fillText(subText, 0, 0);

  ctx.restore();
}

function drawCornerAccents(ctx: CanvasRenderingContext2D): void {
  // Top-left corner bracket
  ctx.strokeStyle = COL_LIME;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(30, 70);
  ctx.lineTo(30, 30);
  ctx.lineTo(70, 30);
  ctx.stroke();

  // Bottom-right corner bracket (above perforation)
  ctx.strokeStyle = "rgba(200, 255, 0, 0.3)";
  ctx.beginPath();
  ctx.moveTo(CARD_W - 30, CARD_H - 120);
  ctx.lineTo(CARD_W - 30, CARD_H - 80);
  ctx.lineTo(CARD_W - 70, CARD_H - 80);
  ctx.stroke();

  // Small decorative dots
  ctx.fillStyle = COL_CORAL;
  ctx.beginPath();
  ctx.arc(85, 30, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COL_LIME;
  ctx.beginPath();
  ctx.arc(CARD_W - 85, CARD_H - 80, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawPhoto(
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement | null
): void {
  // Photo slot dimensions
  const slotX = 90;
  const slotY = 220;
  const slotW = CARD_W - 180;
  const slotH = 640;
  const photoR = 24;

  // Photo slot background
  ctx.save();
  roundedRect(ctx, slotX, slotY, slotW, slotH, photoR);
  ctx.fillStyle = COL_DARK_ACCENT;
  ctx.fill();

  if (photo) {
    // Object-fit: cover cropping
    ctx.save();
    roundedRect(ctx, slotX, slotY, slotW, slotH, photoR);
    ctx.clip();

    const imgW = photo.naturalWidth;
    const imgH = photo.naturalHeight;
    const targetAR = slotW / slotH;
    const imgAR = imgW / imgH;

    let srcX = 0, srcY = 0, srcW = imgW, srcH = imgH;

    if (imgAR > targetAR) {
      // Image is wider — crop sides
      srcW = imgH * targetAR;
      srcX = (imgW - srcW) / 2;
    } else {
      // Image is taller — crop top/bottom
      srcH = imgW / targetAR;
      srcY = (imgH - srcH) / 2;
    }

    ctx.drawImage(photo, srcX, srcY, srcW, srcH, slotX, slotY, slotW, slotH);
    ctx.restore();

    // Photo border glow
    ctx.save();
    roundedRect(ctx, slotX, slotY, slotW, slotH, photoR);
    ctx.strokeStyle = "rgba(200, 255, 0, 0.3)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  } else {
    // Placeholder icon
    ctx.save();
    ctx.fillStyle = COL_MUTED;
    ctx.font = "48px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("📷", slotX + slotW / 2, slotY + slotH / 2 - 20);
    ctx.font = "18px 'Space Grotesk', sans-serif";
    ctx.fillText("Upload your photo", slotX + slotW / 2, slotY + slotH / 2 + 30);
    ctx.restore();
  }
}

function drawTextContent(
  ctx: CanvasRenderingContext2D,
  name: string,
  stack: string,
  builderTitle: string,
  builderNumber: string
): void {
  const textX = CARD_W / 2;
  const textStartY = 910;

  // Builder number — top right
  ctx.save();
  ctx.fillStyle = "rgba(200, 255, 0, 0.6)";
  ctx.font = "600 16px 'JetBrains Mono', monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(`BUILDER #${builderNumber}`, CARD_W - 50, 40);
  ctx.restore();

  // Event badge label — top left below corner accent
  ctx.save();
  ctx.fillStyle = COL_MUTED;
  ctx.font = "500 14px 'JetBrains Mono', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("ATTENDEE PASS", 50, 46);
  ctx.restore();

  // Name
  ctx.save();
  ctx.fillStyle = COL_WHITE;
  ctx.font = "bold 52px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  const displayName = name.trim() || "Your Name";
  // Truncate if too long
  const maxNameW = CARD_W - 120;
  let nameText = displayName;
  while (ctx.measureText(nameText).width > maxNameW && nameText.length > 1) {
    nameText = nameText.slice(0, -1);
  }
  if (nameText !== displayName) nameText += "…";
  ctx.fillText(nameText, textX, textStartY);
  ctx.restore();

  // Stack / Role
  if (stack.trim()) {
    ctx.save();
    ctx.fillStyle = COL_MUTED;
    ctx.font = "500 26px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    let stackText = stack.trim();
    const maxStackW = CARD_W - 160;
    while (ctx.measureText(stackText).width > maxStackW && stackText.length > 1) {
      stackText = stackText.slice(0, -1);
    }
    if (stackText !== stack.trim()) stackText += "…";
    ctx.fillText(stackText, textX, textStartY + 68);
    ctx.restore();
  }

  // Builder Title
  ctx.save();
  ctx.fillStyle = COL_LIME;
  ctx.font = "italic 600 28px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const titleY = stack.trim() ? textStartY + 120 : textStartY + 80;
  ctx.fillText(`"${builderTitle}"`, textX, titleY);
  ctx.restore();

  // Decorative line above name
  ctx.save();
  const lineY = textStartY - 20;
  const lineGrad = ctx.createLinearGradient(200, lineY, CARD_W - 200, lineY);
  lineGrad.addColorStop(0, "rgba(200, 255, 0, 0)");
  lineGrad.addColorStop(0.3, "rgba(200, 255, 0, 0.4)");
  lineGrad.addColorStop(0.7, "rgba(200, 255, 0, 0.4)");
  lineGrad.addColorStop(1, "rgba(200, 255, 0, 0)");
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(200, lineY);
  ctx.lineTo(CARD_W - 200, lineY);
  ctx.stroke();
  ctx.restore();

  // Hashtag — bottom left
  ctx.save();
  ctx.fillStyle = "rgba(200, 255, 0, 0.4)";
  ctx.font = "500 16px 'JetBrains Mono', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("#FrameInGoa", 50, CARD_H - 100);
  ctx.restore();

  // Event year — bottom right
  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.font = "bold 120px 'Space Grotesk', sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText("2026", CARD_W - 30, CARD_H - 60);
  ctx.restore();
}

function drawGrainOverlay(ctx: CanvasRenderingContext2D): void {
  // Subtle noise/grain texture
  const imageData = ctx.getImageData(0, 0, CARD_W, CARD_H);
  const pixels = imageData.data;

  for (let i = 0; i < pixels.length; i += 4) {
    const noise = (Math.random() - 0.5) * 18;
    pixels[i] = Math.min(255, Math.max(0, pixels[i] + noise));
    pixels[i + 1] = Math.min(255, Math.max(0, pixels[i + 1] + noise));
    pixels[i + 2] = Math.min(255, Math.max(0, pixels[i + 2] + noise));
  }

  ctx.putImageData(imageData, 0, 0);
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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
