import { FILTERS } from "./filters";
import type { StripTemplate } from "./strips";

/**
 * Draws a single video frame to a canvas with the given filter applied.
 * Returns a JPEG data URL.
 */
export function captureFrame(
  video: HTMLVideoElement,
  canvas: HTMLCanvasElement,
  filterKey: string
): string {
  const filter = FILTERS[filterKey]?.css ?? "none";
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext("2d")!;
  ctx.filter = filter;
  ctx.save();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0);
  ctx.restore();
  return canvas.toDataURL("image/jpeg", 0.92);
}

/** Loads an image from a URL or data URL. */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function detectSlots(
  svgImg: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  expectedCount: number
): Rect[] {
  const tmp = document.createElement("canvas");
  tmp.width = canvasW;
  tmp.height = canvasH;
  const tmpCtx = tmp.getContext("2d")!;

  tmpCtx.clearRect(0, 0, canvasW, canvasH);
  tmpCtx.drawImage(svgImg, 0, 0, canvasW, canvasH);

  const imgData = tmpCtx.getImageData(0, 0, canvasW, canvasH).data;
  const alphaThreshold = 20;

  const isTransparent = (x: number, y: number): boolean => {
    if (x < 0 || x >= canvasW || y < 0 || y >= canvasH) return false;
    return imgData[(y * canvasW + x) * 4 + 3] < alphaThreshold;
  };

  // Global visited array shared across all flood fills so we don't
  // re-discover the same region from a different seed.
  const visited = new Uint8Array(canvasW * canvasH);
  const queue = new Uint32Array(canvasW * canvasH);

  const floodFill = (seedX: number, seedY: number): Rect | null => {
    const seedIdx = seedY * canvasW + seedX;
    if (visited[seedIdx] || !isTransparent(seedX, seedY)) return null;

    let head = 0;
    let tail = 0;
    queue[tail++] = (seedY << 16) | seedX;
    visited[seedIdx] = 1;

    let minX = seedX, maxX = seedX, minY = seedY, maxY = seedY;

    while (head < tail) {
      const val = queue[head++];
      const cx = val & 0xFFFF;
      const cy = val >>> 16;

      if (cx < minX) minX = cx;
      if (cx > maxX) maxX = cx;
      if (cy < minY) minY = cy;
      if (cy > maxY) maxY = cy;

      const neighbors = [
        [cx - 1, cy], [cx + 1, cy],
        [cx, cy - 1], [cx, cy + 1],
      ];
      for (const [nx, ny] of neighbors) {
        if (nx < 0 || nx >= canvasW || ny < 0 || ny >= canvasH) continue;
        const nIdx = ny * canvasW + nx;
        if (!visited[nIdx] && imgData[nIdx * 4 + 3] < alphaThreshold) {
          visited[nIdx] = 1;
          queue[tail++] = (ny << 16) | nx;
        }
      }
    }

    // Expand the detected rect by a few pixels to cover anti-aliased edges.
    // The SVG overlay drawn on top will mask any overflow.
    const inset = -Math.round(canvasW * 0.008);
    return {
      x: Math.max(0, minX + inset),
      y: Math.max(0, minY + inset),
      w: Math.min(canvasW, maxX - minX + 1 - inset * 2),
      h: Math.min(canvasH, maxY - minY + 1 - inset * 2),
    };
  };

  const slots: Rect[] = [];

  for (let i = 0; i < expectedCount; i++) {
    // Approximate vertical center of this slot
    const approxY = Math.round(((i + 0.5) / expectedCount) * canvasH);
    const centerX = Math.floor(canvasW / 2);

    // Search outward from the expected center to find a transparent seed pixel
    let found: Rect | null = null;
    const maxRadius = Math.round(canvasH / expectedCount / 2);

    for (let r = 0; r <= maxRadius && !found; r++) {
      // Try center column first at different vertical offsets
      for (const dy of (r === 0 ? [0] : [-r, r])) {
        const sy = approxY + dy;
        if (sy < 0 || sy >= canvasH) continue;

        // Try center, then offset horizontally
        for (const dx of [0, -Math.round(canvasW * 0.1), Math.round(canvasW * 0.1)]) {
          const sx = centerX + dx;
          if (sx < 0 || sx >= canvasW) continue;

          const result = floodFill(sx, sy);
          if (result && result.w > canvasW * 0.15 && result.h > canvasH * 0.04) {
            found = result;
            break;
          }
        }
        if (found) break;
      }
    }

    if (found) {
      slots.push(found);
    }
  }

  return slots;
}

/**
 * Draws a photo cover-fitted into a rectangle, clipped to bounds.
 */
function drawCoverFit(
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const photoAspect = photo.naturalWidth / photo.naturalHeight;
  const slotAspect = w / h;

  // Source crop (cover-fit)
  let sx = 0,
    sy = 0,
    sw = photo.naturalWidth,
    sh = photo.naturalHeight;

  if (photoAspect > slotAspect) {
    // Photo wider than slot — crop sides
    sw = photo.naturalHeight * slotAspect;
    sx = (photo.naturalWidth - sw) / 2;
  } else {
    // Photo taller than slot — crop top/bottom
    sh = photo.naturalWidth / slotAspect;
    sy = (photo.naturalHeight - sh) / 2;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.drawImage(photo, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

/**
 * Builds a photo strip by compositing captured frames into a template.
 *
 * For SVG templates:
 *   1. Render SVG to a temp canvas to detect transparent cutout slots
 *   2. Fill main canvas with background colour
 *   3. Draw each photo cover-fitted into its detected slot
 *   4. Draw the SVG overlay on top (opaque parts = frame, transparent parts = photos show through)
 *
 * For plain templates (no SVG):
 *   1. Fill canvas with background colour
 *   2. Draw photos into equal vertical zones with padding
 */
export async function buildStrip(
  frames: string[],
  template: StripTemplate
): Promise<string> {
  const photos = await Promise.all(frames.map(loadImage));

  // High-res output: scale the SVG viewBox up 3×
  const scale = 3;
  const canvasW = Math.round(template.viewBoxW * scale);
  const canvasH = Math.round(template.viewBoxH * scale);

  const canvas = document.createElement("canvas");
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext("2d")!;

  // Background (only fill for plain templates, SVG templates should keep transparent margins)
  if (!template.svgPath) {
    ctx.fillStyle = template.bg;
    ctx.fillRect(0, 0, canvasW, canvasH);
  }

  if (template.svgPath) {
    // ── SVG template ──
    const svgImg = await loadImage(template.svgPath);

    // Detect the transparent cutout positions
    const slots = detectSlots(svgImg, canvasW, canvasH, frames.length);

    if (slots.length > 0) {
      // Draw each photo into its detected slot
      slots.forEach((slot, i) => {
        const photo = photos[i % photos.length];
        if (photo) drawCoverFit(ctx, photo, slot.x, slot.y, slot.w, slot.h);
      });
    } else {
      // Fallback: detection failed, fill equal zones
      console.warn("Slot detection found 0 slots, falling back to equal zones");
      const zoneH = canvasH / frames.length;
      photos.forEach((photo, i) => {
        drawCoverFit(ctx, photo, 0, i * zoneH, canvasW, zoneH);
      });
    }

    // Draw the SVG overlay on top
    ctx.drawImage(svgImg, 0, 0, canvasW, canvasH);
  } else {
    // ── Plain template (white / black) ──
    const padding = Math.round(12 * scale);
    const bottomPadding = Math.round(60 * scale);
    const gap = Math.round(8 * scale);
    const totalGap = gap * (frames.length - 1);
    const availH = canvasH - padding - bottomPadding - totalGap;
    const slotH = availH / frames.length;
    const slotW = canvasW - padding * 2;

    photos.forEach((photo, i) => {
      const x = padding;
      const y = padding + i * (slotH + gap);
      drawCoverFit(ctx, photo, x, y, slotW, slotH);
    });

    // Subtle inner borders
    ctx.strokeStyle = template.bg === "#ffffff" ? "#e0e0e0" : "#444";
    ctx.lineWidth = scale;
    photos.forEach((_, i) => {
      const x = padding;
      const y = padding + i * (slotH + gap);
      ctx.strokeRect(x, y, slotW, slotH);
    });
  }

  return canvas.toDataURL("image/png");
}

/**
 * Builds a polaroid-style image from a single captured frame.
 */
export async function buildPolaroid(frame: string): Promise<string> {
  const photo = await loadImage(frame);
  const scale = 3;
  const padding = Math.round(16 * scale);
  const bottomPadding = Math.round(72 * scale);
  
  // A classic Polaroid photo area is square.
  const size = Math.min(photo.naturalWidth, photo.naturalHeight);
  const slotW = size;
  const slotH = size;
  
  const canvasW = slotW + padding * 2;
  const canvasH = slotH + padding + bottomPadding;
  
  const canvas = document.createElement("canvas");
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext("2d")!;
  
  // Background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvasW, canvasH);
  
  // Draw photo (cover fit to crop to square)
  drawCoverFit(ctx, photo, padding, padding, slotW, slotH);
  
  // Inner border
  ctx.strokeStyle = "#e0e0e0";
  ctx.lineWidth = scale;
  ctx.strokeRect(padding, padding, slotW, slotH);
  
  return canvas.toDataURL("image/jpeg", 0.92);
}
