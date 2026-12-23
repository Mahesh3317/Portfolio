import { useEffect, useRef } from 'react';

type Dot = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; c: string; sx: number; sy: number };

export default function Portrait({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!;
    let dots: Dot[] = [], raf = 0, W = 0, H = 0, size = 3;
    const mouse = { x: -999, y: -999 };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    const build = () => {
      if (!img.width) return;
      W = cv.clientWidth; H = cv.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const s = Math.min(W / img.width, H / img.height);
      const w = Math.round(img.width * s), h = Math.round(img.height * s);
      const off = document.createElement('canvas'); off.width = w; off.height = h;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, w, h);
      const px = o.getImageData(0, 0, w, h).data;
      size = W < 600 ? 2.5 : 3;
      dots = [];
      for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += size) {
        const i = (Math.floor(y) * w + Math.floor(x)) * 4;
        if (px[i + 3] < 128) continue;
        let g = 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];
        g = Math.max(0, Math.min(255, (g - 110) * 1.25 + 125));
        const v = Math.round(dark ? g : g * 0.85);
        const red = Math.random() < 0.04;
        const fade = Math.min(1, (h - y) / (h * 0.3));
        const c = red ? `rgba(230,20,45,${fade})` : `rgba(${v},${v},${v},${fade})`;
        const tx = x + (W - w) / 2, ty = y + (H - h);
        const sx = Math.random() * W, sy = Math.random() * H;
        dots.push({ x: still ? tx : sx, y: still ? ty : sy, tx, ty, vx: 0, vy: 0, c, sx, sy });
      }
    };
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      const scatter = still ? 0 : Math.max(0, Math.min(1, (scrollY - 120) / (innerHeight * 0.6)));
      for (const d of dots) {
        const tx = d.tx + (d.sx - d.tx) * scatter, ty = d.ty + (d.sy - d.ty) * scatter;
        d.vx = (d.vx + (tx - d.x) * 0.02) * 0.85;
        d.vy = (d.vy + (ty - d.y) * 0.02) * 0.85;
        const dx = d.x - mouse.x, dy = d.y - mouse.y, q = dx * dx + dy * dy;
        if (q < 4900 && q > 1) { const f = (4900 - q) / 4900 * 3 / Math.sqrt(q); d.vx += dx * f; d.vy += dy * f; }
        d.x += d.vx; d.y += d.vy;
        ctx.fillStyle = d.c; ctx.fillRect(d.x, d.y, size - 0.6, size - 0.6);
      }
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    img.onload = () => { build(); tick(); };
    img.src = '/portrait.png';
    addEventListener('pointermove', move); addEventListener('resize', build);
    return () => { img.onload = null; cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('resize', build); };
  }, [dark]);
  return <canvas ref={ref} className="portrait" role="img" aria-label="Portrait of Mahesh Sharma" />;
}
