// Single source of truth for the VERDICT slash.
// Official reference: Collo's logo image (2026-10-19), slash measured at 46.44° from horizontal
// (PCA over the green pixels; trace of verdict-logo.png gave 46.2–46.6°). Rises lower-left → upper-right.
export const SLASH_ANGLE = 46.44;
const K = Math.tan((SLASH_ANGLE * Math.PI) / 180); // dy/dx
/** Slash of vertical extent h centred on (cx, cy), as an SVG path d. */
export const slashPath = (cx: number, cy: number, h: number) => {
  const d = h / K / 2, r = (n: number) => +n.toFixed(2);
  return `M${r(cx + d)} ${r(cy - h / 2)} ${r(cx - d)} ${r(cy + h / 2)}`;
};
/** The logo's own slash in logo coordinates (viewBox 18 11 350 362), centre (186.75, 158.5). */
export const SLASH_D = slashPath(186.75, 158.5, 164.78);
