export const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const bound = (p) => clamp(p, 0, 1);
export const prog = (t, start, duration) => bound((t - start) / Math.max(duration, 0.0001));
export const smooth = (p) => { const x = bound(p); return x * x * (3 - 2 * x); };
export const easeOutCubic = (p) => 1 - Math.pow(1 - bound(p), 3);
export const easeInCubic = (p) => Math.pow(bound(p), 3);
export const easeInOutCubic = (p) => {
  const x = bound(p);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutQuint = (p) => 1 - Math.pow(1 - bound(p), 5);
export const easeInOutSine = (p) => -(Math.cos(Math.PI * bound(p)) - 1) / 2;
export const easeOutBack = (p) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = bound(p);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const easeOutExpo = (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * bound(p)));
export const mix = (a, b, p) => lerp(a, b, p);
export const sin = (t, period, phase = 0) => Math.sin((t / period + phase) * Math.PI * 2);
export const num = (n) => new Intl.NumberFormat('en-US').format(Math.round(n));
export const typeSlice = (text, p) => text.slice(0, Math.round(text.length * bound(p)));

export function setTransform(el, { x = 0, y = 0, scale = 1, rotate = 0, rotateY = 0, rotateX = 0 } = {}) {
  const parts = [];
  if (x || y) parts.push(`translate3d(${x}px, ${y}px, 0)`);
  if (scale !== 1) parts.push(`scale(${scale})`);
  if (rotate) parts.push(`rotate(${rotate}deg)`);
  if (rotateX) parts.push(`perspective(1400px) rotateX(${rotateX}deg)`);
  if (rotateY) parts.push(`rotateY(${rotateY}deg)`);
  el.style.transform = parts.length ? parts.join(' ') : 'none';
}

export function animateIn(el, p, { y = 36, x = 0, scale = 1 } = {}) {
  const q = easeOutCubic(p);
  el.style.opacity = String(q);
  const ty = y * (1 - q);
  const tx = x * (1 - q);
  const sc = lerp(scale, 1, q);
  el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`;
}
