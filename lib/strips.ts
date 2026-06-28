/**
 * Strip template definitions.
 *
 * Each template knows its SVG path (or null for plain), frame count,
 * and the viewBox dimensions used for compositing.
 *
 * Photos are placed into equal vertical zones on the canvas, then the
 * SVG is drawn on top as an overlay — so no per-template slot
 * coordinates are needed.
 */

export interface StripTemplate {
  id: string;
  label: string;
  frames: number;
  /** null = plain (no SVG overlay, just background + photos) */
  svgPath: string | null;
  /** Background colour for the canvas */
  bg: string;
  /** viewBox dimensions of the SVG (used to size the canvas) */
  viewBoxW: number;
  viewBoxH: number;
}

const VBW = 297.12;
const VBH = 842.25;

export const STRIP_TEMPLATES: StripTemplate[] = [
  // ── Plain templates ──
  {
    id: "white-3",
    label: "White",
    frames: 3,
    svgPath: null,
    bg: "#ffffff",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "white-4",
    label: "White",
    frames: 4,
    svgPath: null,
    bg: "#ffffff",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },

  // ── 3-strip templates ──
  {
    id: "black-3",
    label: "Classic",
    frames: 3,
    svgPath: "/strips/3_strip/photo_frame.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "bw-3",
    label: "B&W",
    frames: 3,
    svgPath: "/strips/3_strip/b&w.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "blackpink-3",
    label: "BlackPink",
    frames: 3,
    svgPath: "/strips/3_strip/blackpink.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "red-3",
    label: "Red",
    frames: 3,
    svgPath: "/strips/3_strip/red.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "xoxo-3",
    label: "XOXO",
    frames: 3,
    svgPath: "/strips/3_strip/xoxo.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "y2k-3",
    label: "Y2K",
    frames: 3,
    svgPath: "/strips/3_strip/y2k.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "cute-y2k-3",
    label: "Cute Y2K",
    frames: 3,
    svgPath: "/strips/3_strip/cute_y2k.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "black-cat-3",
    label: "Black Cat",
    frames: 3,
    svgPath: "/strips/3_strip/black_cat.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "yellow-cat-3",
    label: "Yellow Cat",
    frames: 3,
    svgPath: "/strips/3_strip/yellow_cat.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },

  // ── 4-strip templates ──
  {
    id: "black-4",
    label: "Classic",
    frames: 4,
    svgPath: "/strips/4_strip/photo_frame.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "cute-pink-4",
    label: "Cute Pink",
    frames: 4,
    svgPath: "/strips/4_strip/cute_pink.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "cute-y2k-4",
    label: "Cute Y2K",
    frames: 4,
    svgPath: "/strips/4_strip/cute_y2k.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
  {
    id: "scrapbook-4",
    label: "Scrapbook",
    frames: 4,
    svgPath: "/strips/4_strip/scrapbook.svg",
    bg: "#000000",
    viewBoxW: VBW,
    viewBoxH: VBH,
  },
];

/** Get all templates that match a given frame count */
export function getTemplatesForCount(count: 3 | 4): StripTemplate[] {
  return STRIP_TEMPLATES.filter((t) => t.frames === count);
}
