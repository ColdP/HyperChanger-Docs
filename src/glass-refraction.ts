/**
 * Generates physical rounded-bevel optical displacement maps for HyperOS 4
 * Soft Light Glass refraction via SVG <feDisplacementMap> backdrop filters.
 *
 * Red channel encodes horizontal refraction (X), Green channel encodes vertical
 * refraction (Y). Neutral 128 (#808080) in the center keeps central content
 * undistorted while the curved glass perimeter bends light realistically.
 */

function createBevelDisplacementDataUrl(
  width: number,
  height: number,
  cornerRadius: number,
  bevelWidth: number,
): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const hw = width * 0.5;
  const hh = height * 0.5;
  const r = Math.min(cornerRadius, hw, hh);
  const bx = hw - r;
  const by = hh - r;

  for (let y = 0; y < height; y++) {
    const py = y + 0.5 - hh;
    const ay = Math.abs(py);
    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - hw;
      const ax = Math.abs(px);

      // Signed distance to rounded rectangle perimeter (negative inside)
      const qx = ax - bx;
      const qy = ay - by;
      const mx = Math.max(qx, 0);
      const my = Math.max(qy, 0);
      const outside = Math.hypot(mx, my);
      const inside = Math.min(Math.max(qx, qy), 0);
      const sdf = outside + inside - r;

      let dx = 0;
      let dy = 0;

      // Only refract within the curved bevel band near the inner edge
      if (sdf <= 0 && sdf > -bevelWidth) {
        const t = 1 + sdf / bevelWidth; // 0 at inner edge of bevel -> 1 at outer rim
        // Smooth convex lens slope (Snell-inspired edge curvature)
        const strength = Math.pow(t, 2.1);

        // Outward normal of rounded rect SDF
        let nx = 0;
        let ny = 0;
        if (outside > 0.0001) {
          nx = (mx / outside) * Math.sign(px);
          ny = (my / outside) * Math.sign(py);
        } else if (qx > qy) {
          nx = Math.sign(px);
        } else {
          ny = Math.sign(py);
        }

        // Inward optical refraction pull toward glass center
        dx = -nx * strength;
        dy = -ny * strength;
      }

      const idx = (y * width + x) * 4;
      data[idx] = Math.round(128 + dx * 127);
      data[idx + 1] = Math.round(128 + dy * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export function initGlassRefractionFilters(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById('hc-glass-svg-defs')) return;

  // Enable SVG backdrop refraction only when browser supports url() in backdrop-filter
  const supportsUrlBackdrop =
    typeof CSS !== 'undefined' && CSS.supports('backdrop-filter', 'url(#hc-refract-pill) blur(4px)');
  if (!supportsUrlBackdrop) return;

  const pillMap = createBevelDisplacementDataUrl(360, 72, 36, 18);
  const cardMap = createBevelDisplacementDataUrl(240, 160, 26, 22);
  const modalMap = createBevelDisplacementDataUrl(320, 240, 28, 24);

  if (!pillMap || !cardMap || !modalMap) return;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'hc-glass-svg-defs';
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'fixed';
  svg.style.width = '0';
  svg.style.height = '0';
  svg.style.pointerEvents = 'none';
  svg.style.overflow = 'hidden';

  svg.innerHTML = `
    <defs>
      <filter id="hc-refract-pill" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href="${pillMap}" x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="dispMap" />
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="16" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="hc-refract-card" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href="${cardMap}" x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="dispMap" />
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="20" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="hc-refract-modal" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href="${modalMap}" x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="dispMap" />
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="24" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  `;

  document.body.appendChild(svg);
  document.documentElement.classList.add('has-refract');
}
