/**
 * Exact-dimension optical glass refraction for HyperOS 4 Soft Light Glass.
 *
 * Key technical details for Chromium SVG backdrop-filter:
 * 1. filterUnits="userSpaceOnUse" with exact element pixel width/height prevents
 *    feImage aspect stretching and edge-clamping artifacts.
 * 2. Chaining <feGaussianBlur> BEFORE <feDisplacementMap> inside the same <filter>
 *    ensures uniform, crisp frosted translucency while preserving sharp curved
 *    optical refraction along the glass bevel perimeter.
 */

interface RefractSpec {
  id: string;
  selector: string;
  blur: number;
  bevel: number;
  scale: number;
  radiusMode: 'pill' | 'rect';
  fixedRadius?: number;
}

const SPECS: RefractSpec[] = [
  { id: 'hc-refract-topbar', selector: '.topbar', blur: 2.4, bevel: 18, scale: 34, radiusMode: 'pill' },
  { id: 'hc-refract-drawer', selector: '.glass-drawer', blur: 6, bevel: 22, scale: 36, radiusMode: 'rect', fixedRadius: 22 },
  { id: 'hc-refract-search', selector: '.glass-search-dialog', blur: 9, bevel: 24, scale: 38, radiusMode: 'rect', fixedRadius: 22 },
];

function buildBevelMapDataUrl(w: number, h: number, cornerRadius: number, bevel: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(w, h);
  const d = img.data;
  const hw = w * 0.5;
  const hh = h * 0.5;
  const r = Math.min(cornerRadius, hw, hh);
  const bx = hw - r;
  const by = hh - r;

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - hh;
    const ay = Math.abs(py);
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const ax = Math.abs(px);

      const qx = ax - bx;
      const qy = ay - by;
      const mx = Math.max(qx, 0);
      const my = Math.max(qy, 0);
      const outside = Math.hypot(mx, my);
      const inside = Math.min(Math.max(qx, qy), 0);
      const sdf = outside + inside - r;

      let dx = 0;
      let dy = 0;

      if (sdf <= 0 && sdf > -bevel) {
        // t goes smoothly from 0 (inner bevel boundary) to 1 (outer glass rim)
        const t = 1 + sdf / bevel;
        // Convex lens surface derivative: sin(t * pi/2) gives smooth, visible optical bending
        const bend = Math.sin(t * Math.PI * 0.5) * Math.pow(t, 1.35);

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

        // Pull pixels inward near the curved rim like a convex glass lens
        dx = -nx * bend;
        dy = -ny * bend;
      }

      const i = (y * w + x) * 4;
      d[i] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      d[i + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

let svgDefsEl: SVGDefsElement | null = null;
const lastSizes = new Map<string, string>();
let resizeObserver: ResizeObserver | null = null;

function ensureSvgRoot(): SVGDefsElement | null {
  if (svgDefsEl) return svgDefsEl;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'hc-glass-svg-defs';
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'fixed';
  svg.style.width = '0';
  svg.style.height = '0';
  svg.style.pointerEvents = 'none';
  svg.style.overflow = 'hidden';

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  svg.appendChild(defs);
  document.body.appendChild(svg);
  svgDefsEl = defs;
  return defs;
}

function updateFilterForSpec(spec: RefractSpec, w: number, h: number): void {
  const defs = ensureSvgRoot();
  if (!defs || w < 24 || h < 24) return;

  const rw = Math.round(w);
  const rh = Math.round(h);
  const key = `${rw}x${rh}`;
  if (lastSizes.get(spec.id) === key) return;
  lastSizes.set(spec.id, key);

  const radius = spec.radiusMode === 'pill' ? rh * 0.5 : (spec.fixedRadius ?? 22);
  const dataUrl = buildBevelMapDataUrl(rw, rh, radius, spec.bevel);
  if (!dataUrl) return;

  const existing = document.getElementById(spec.id);
  if (existing) existing.remove();

  const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  filter.setAttribute('id', spec.id);
  filter.setAttribute('filterUnits', 'userSpaceOnUse');
  filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
  filter.setAttribute('x', '0');
  filter.setAttribute('y', '0');
  filter.setAttribute('width', String(rw));
  filter.setAttribute('height', String(rh));
  filter.setAttribute('color-interpolation-filters', 'sRGB');

  filter.innerHTML = `
    <feGaussianBlur in="SourceGraphic" stdDeviation="${spec.blur}" edgeMode="duplicate" result="frosted" />
    <feImage href="${dataUrl}" x="0" y="0" width="${rw}" height="${rh}" preserveAspectRatio="none" result="bevelMap" />
    <feDisplacementMap in="frosted" in2="bevelMap" scale="${spec.scale}" xChannelSelector="R" yChannelSelector="G" />
  `;

  defs.appendChild(filter);
}

export function syncGlassRefractionFilters(): void {
  if (typeof document === 'undefined' || typeof CSS === 'undefined') return;
  if (!CSS.supports('backdrop-filter', 'url(#hc-refract-topbar)')) return;

  ensureSvgRoot();
  document.documentElement.classList.add('has-refract');

  if (!resizeObserver && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        const spec = SPECS.find((s) => el.matches(s.selector));
        if (spec) {
          const rect = el.getBoundingClientRect();
          updateFilterForSpec(spec, rect.width, rect.height);
        }
      }
    });
  }

  for (const spec of SPECS) {
    const el = document.querySelector(spec.selector) as HTMLElement | null;
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    // Use fallback dimensions when overlay is hidden/scaled
    const w = rect.width > 40 ? rect.width : spec.id === 'hc-refract-drawer' ? 316 : 660;
    const h = rect.height > 40 ? rect.height : spec.id === 'hc-refract-drawer' ? 760 : 420;
    updateFilterForSpec(spec, w, h);
    resizeObserver?.observe(el);
  }
}
