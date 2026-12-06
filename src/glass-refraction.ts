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
}

const SPECS: RefractSpec[] = [
  { id: 'hc-refract-topbar', selector: '.topbar', blur: 2.4, bevel: 18, scale: 34 },
  { id: 'hc-refract-drawer', selector: '.glass-drawer', blur: 6, bevel: 22, scale: 36 },
  { id: 'hc-refract-search', selector: '.glass-search-dialog', blur: 9, bevel: 24, scale: 38 },
];

function buildBevelMapDataUrl(
  w: number, h: number, cornerRadius: number, bevel: number, cornerExponent: number,
): string {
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
  const inverseExponent = 1 / cornerExponent;
  const normalExponent = cornerExponent - 1;

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - hh;
    const ay = Math.abs(py);
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const ax = Math.abs(px);

      const qx = ax - bx;
      const qy = ay - by;
      const inCorner = qx > 0 && qy > 0;
      const distanceFromEdge = inCorner
        ? (qx ** cornerExponent + qy ** cornerExponent) ** inverseExponent - r
        : Math.max(qx, qy) - r;

      let dx = 0;
      let dy = 0;

      if (distanceFromEdge <= 0 && distanceFromEdge > -bevel) {
        // t goes smoothly from 0 (inner bevel boundary) to 1 (outer glass rim)
        const t = 1 + distanceFromEdge / bevel;
        // Convex lens surface derivative: sin(t * pi/2) gives smooth, visible optical bending
        const bend = Math.sin(t * Math.PI * 0.5) * Math.pow(t, 1.35);

        let nx = 0;
        let ny = 0;
        if (inCorner) {
          const gx = qx ** normalExponent;
          const gy = qy ** normalExponent;
          const length = Math.hypot(gx, gy);
          nx = (gx / length) * Math.sign(px);
          ny = (gy / length) * Math.sign(py);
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
const lastGeometry = new Map<string, string>();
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

function updateFilterForSpec(spec: RefractSpec, el: HTMLElement): void {
  const defs = ensureSvgRoot();
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (!defs || width < 24 || height < 24) return;

  const style = getComputedStyle(el);
  const radius = Number.parseFloat(style.borderTopLeftRadius);
  const shape = style.getPropertyValue('corner-top-left-shape');
  const smoothing = Number(shape.match(/^superellipse\((.+)\)$/)?.[1] ?? 1);
  // CSS superellipse(k) uses the exponent 2^k. A circular corner uses k = 1.
  const exponent = 2 ** smoothing;
  const key = `${width}x${height}/${radius}/${exponent}`;
  if (lastGeometry.get(spec.id) === key) return;

  const dataUrl = buildBevelMapDataUrl(width, height, radius, spec.bevel, exponent);
  if (!dataUrl) return;
  lastGeometry.set(spec.id, key);

  const existing = document.getElementById(spec.id);
  if (existing) existing.remove();

  const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  filter.setAttribute('id', spec.id);
  filter.setAttribute('filterUnits', 'userSpaceOnUse');
  filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
  filter.setAttribute('x', '0');
  filter.setAttribute('y', '0');
  filter.setAttribute('width', String(width));
  filter.setAttribute('height', String(height));
  filter.setAttribute('color-interpolation-filters', 'sRGB');

  filter.innerHTML = `
    <feGaussianBlur in="SourceGraphic" stdDeviation="${spec.blur}" edgeMode="duplicate" result="frosted" />
    <feImage href="${dataUrl}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="none" result="bevelMap" />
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
          updateFilterForSpec(spec, el);
        }
      }
    });
  }

  for (const spec of SPECS) {
    const el = document.querySelector(spec.selector) as HTMLElement | null;
    if (!el) continue;
    updateFilterForSpec(spec, el);
    resizeObserver?.observe(el);
  }
}
