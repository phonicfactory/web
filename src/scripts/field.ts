/** The scope in the hero: a filter that clears a field of noise down to one voice. */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector<HTMLCanvasElement>('#field')!;
const fader = document.querySelector<HTMLInputElement>('#filter')!;
const ctx = canvas.getContext('2d')!;
const css = getComputedStyle(document.documentElement);
const color = (name: string) => css.getPropertyValue(name).trim();

const random = (i: number, k: number) => {
  const x = Math.sin((i + 1) * k) * 43758.5;
  return x - Math.floor(x);
};
const noise = Array.from({ length: 34 }, (_, i) => ({
  slow: 3 + random(i, 12.9) * 26,
  fast: 9 + random(i, 78.2) * 60,
  size: 0.25 + random(i, 37.7) * 0.75,
  phase: random(i, 4.1) * 6.3,
  offset: (random(i, 9.3) - 0.5) * 0.7,
  speed: (random(i, 5.5) - 0.5) * 1.6,
}));

let time = 0;
let visible = true;

function voice(x: number): number {
  const envelope = Math.sin(Math.PI * x) ** 0.8 * (0.45 + 0.55 * Math.abs(Math.sin(x * 11 + 0.6)));
  let y = 0;
  for (let n = 1; n < 5; n++) y += Math.sin(n * (x * 62 - time * 1.1)) / n;
  return y * envelope * 0.5;
}

function draw() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const [pw, ph] = [Math.round(w * ratio), Math.round(h * ratio)];
  if (canvas.width !== pw || canvas.height !== ph) Object.assign(canvas, { width: pw, height: ph });
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const left = 1 - fader.valueAsNumber / 100;
  const step = Math.max(2, w / 600);
  ctx.strokeStyle = color('--paper');
  ctx.lineWidth = 1;
  noise.forEach((n, i) => {
    const v = Math.max(0, Math.min(1, left * 1.35 - (i / noise.length) * 0.35));
    if (v < 0.01) return;
    ctx.globalAlpha = 0.6 * Math.min(1, v * 1.6);
    ctx.beginPath();
    for (let q = 0; q <= w + step; q += step) {
      const x = q / w;
      const y = Math.sin(x * n.slow + n.phase + time * n.speed) * 0.6 + Math.sin(x * n.fast - n.phase + time * n.speed * 1.7) * 0.4;
      ctx.lineTo(q, h / 2 + (n.offset * v + y * n.size * v * 0.46) * h);
    }
    ctx.stroke();
  });

  ctx.globalAlpha = 1;
  ctx.strokeStyle = color('--live');
  ctx.lineWidth = 2.5 + (1 - left) * 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let q = 0; q <= w + 2; q += 1.5) ctx.lineTo(q, h / 2 + voice(q / w) * h * (0.24 + 0.28 * (1 - left)));
  ctx.stroke();
  fader.setAttribute('aria-valuetext', `${fader.value}% of the noise removed`);
}

fader.addEventListener('input', draw);
new ResizeObserver(draw).observe(canvas);
new IntersectionObserver(([entry]) => (visible = entry?.isIntersecting ?? true)).observe(canvas);

let last = 0;
function tick(now: number) {
  if (visible && now - last > 32) {
    time += Math.min(0.05, (now - last) / 1000) * 0.5;
    last = now;
    draw();
  }
  requestAnimationFrame(tick);
}
if (!still) requestAnimationFrame(tick);
