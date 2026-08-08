// Image processing utilities — client-side resize, HEIC conversion

/**
 * Resize an image file client-side.
 * Returns an HTMLImageElement ready for canvas drawing.
 * Caps longest edge at maxEdge pixels.
 */
export async function processImage(
  file: File,
  maxEdge: number = 2000
): Promise<HTMLImageElement> {
  let blob: Blob = file;

  // Convert HEIC to PNG if needed
  if (
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    file.name.toLowerCase().endsWith(".heic") ||
    file.name.toLowerCase().endsWith(".heif")
  ) {
    const heic2any = (await import("heic2any")).default;
    const converted = await heic2any({
      blob: file,
      toType: "image/png",
      quality: 0.9,
    });
    blob = Array.isArray(converted) ? converted[0] : converted;
  }

  // Load into an Image element
  const url = URL.createObjectURL(blob);
  const img = await loadImage(url);
  URL.revokeObjectURL(url);

  // Check if resize is needed
  const { naturalWidth: w, naturalHeight: h } = img;
  if (w <= maxEdge && h <= maxEdge) {
    return img;
  }

  // Resize using an offscreen canvas
  const scale = maxEdge / Math.max(w, h);
  const newW = Math.round(w * scale);
  const newH = Math.round(h * scale);

  const canvas = document.createElement("canvas");
  canvas.width = newW;
  canvas.height = newH;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, newW, newH);

  // Convert back to image
  const resizedBlob = await new Promise<Blob>((resolve) => {
    canvas.toBlob((b) => resolve(b!), "image/png");
  });
  const resizedUrl = URL.createObjectURL(resizedBlob);
  const resizedImg = await loadImage(resizedUrl);
  URL.revokeObjectURL(resizedUrl);

  return resizedImg;
}

/**
 * Load an image from a URL and return a promise.
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

/**
 * Generate a slug from a name for filenames.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    || "builder";
}
