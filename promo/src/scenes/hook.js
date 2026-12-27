import { ASSETS, COPY, STATS } from '../design.js';
import { easeOutBack, easeOutCubic, lerp, num, prog } from '../util.js';

export function createHook() {
  const root = document.createElement('div');
  root.className = 'scene hook';
  root.innerHTML = `
    <div class="hook-light"></div>
    <div class="hook-kicker">${COPY.hookKicker}</div>
    <div class="hook-year" aria-hidden="true">2026</div>
    <div class="hook-ring ring-a"></div>
    <div class="hook-ring ring-b"></div>
    <div class="hook-stats">
      ${STATS.map((s, i) => `
        <div class="hstat" data-i="${i}">
          <span class="hstat-num">0</span>
          <span class="hstat-label">${s.label}</span>
        </div>
      `).join('')}
    </div>
    <div class="hook-title">
      ${COPY.hookTitle.map((line) => `<span class="hook-line"><span>${line}</span></span>`).join('')}
    </div>
    <div class="hook-sub">${COPY.hookSub}</div>
    <div class="hook-char hook-full"><img src="${ASSETS.full}" alt=""></div>
    <img class="hook-chibi" src="${ASSETS.chibi}" alt="">
    <div class="hook-shadow"></div>
  `;
  const kicker = root.querySelector('.hook-kicker');
  const year = root.querySelector('.hook-year');
  const ringA = root.querySelector('.ring-a');
  const ringB = root.querySelector('.ring-b');
  const statEls = Array.from(root.querySelectorAll('.hstat'));
  const statNums = statEls.map((el) => el.querySelector('.hstat-num'));
  const lines = Array.from(root.querySelectorAll('.hook-line > span'));
  const sub = root.querySelector('.hook-sub');
  const full = root.querySelector('.hook-full');
  const chibi = root.querySelector('.hook-chibi');
  const light = root.querySelector('.hook-light');
  const shadow = root.querySelector('.hook-shadow');

  function update(t) {
    const k = easeOutCubic(prog(t, 0.04, 0.5));
    kicker.style.opacity = String(lerp(0.62, 1, k));
    kicker.style.transform = `translate3d(0, ${(1 - k) * 14}px, 0)`;

    // The first strong event: 2026 arrives with a slight overshoot and a halo.
    const yp = prog(t, 0.4, 0.72);
    year.style.opacity = String(lerp(0.2, 1, easeOutCubic(prog(t, 0.12, 0.55))));
    year.style.transform = `translate3d(0, ${lerp(18, 0, easeOutCubic(prog(t, 0.2, 0.7)))}px, 0) scale(${1 + 0.28 * (1 - easeOutBack(yp))})`;

    for (const [el, offset] of [[ringA, 0], [ringB, 0.16]]) {
      const p = prog(t, 0.54 + offset, 1.15);
      el.style.opacity = String(Math.sin(Math.PI * p) * (offset ? 0.32 : 0.62));
      el.style.transform = `translate(-50%, -50%) scale(${0.6 + p * 1.05})`;
    }

    statEls.forEach((el, i) => {
      const st = 0.9 + i * 0.13;
      const p = easeOutCubic(prog(t, st, 0.45));
      const float = Math.sin(t * 0.9 + i * 0.7) * 2.2;
      el.style.opacity = String(p);
      el.style.transform = `translate3d(0, ${(1 - p) * 34 + float}px, 0)`;
      statNums[i].textContent = num(STATS[i].value * easeOutCubic(prog(t, st + 0.04, 0.6)));
    });

    lines.forEach((line, i) => {
      const p = easeOutCubic(prog(t, 1.28 + i * 0.15, 0.62));
      line.style.transform = `translate3d(0, ${(1 - p) * 118}%, 0)`;
      line.style.opacity = String(p);
    });
    const sp = easeOutCubic(prog(t, 2.02, 0.55));
    sub.style.opacity = String(sp);
    sub.style.transform = `translate3d(0, ${(1 - sp) * 16}px, 0)`;

    const fp = easeOutCubic(prog(t, 0.3, 0.9));
    const fullBob = Math.sin(t * 0.83) * 4;
    full.style.opacity = String(fp);
    full.style.transform = `translate3d(${(1 - fp) * 70}px, ${fullBob + (1 - fp) * 50}px, 0) rotate(${Math.sin(t * 0.45) * 0.8}deg)`;
    const cp = easeOutCubic(prog(t, 0.55, 0.8));
    chibi.style.opacity = String(cp);
    chibi.style.transform = `translate3d(${(1 - cp) * 46}px, ${Math.sin(t * 1.05 + 1) * 5}px, 0) rotate(${-3 + Math.sin(t * 0.7) * 2}deg)`;
    shadow.style.transform = `translateX(-50%) scaleX(${0.86 + Math.sin(t * 0.8) * 0.04})`;

    const lp = prog(t, 0.26, 1.25);
    light.style.opacity = String(Math.sin(Math.PI * lp) * 0.42);
    light.style.transform = `translate3d(${-520 + lp * 2450}px, 0, 0) rotate(18deg)`;
  }

  return { root, update };
}
