import { ASSETS, COPY, THEME_CARDS } from '../design.js';
import { easeOutCubic, prog } from '../util.js';

export function createThemes() {
  const root = document.createElement('div');
  root.className = 'scene themes';
  root.innerHTML = `
    <div class="themes-ghost" aria-hidden="true">6</div>
    <div class="themes-copy">
      <div class="themes-kicker">VISUAL THEMES</div>
      <h1 class="themes-title">${COPY.themesTitle}</h1>
      <p class="themes-sub">${COPY.themesSub}</p>
      <p class="themes-line">六种完全不同的电影语言，<br>同一个 2026。</p>
      <div class="themes-foot"><span class="themes-foot-dot"></span>${COPY.themesFoot}</div>
    </div>
    <div class="themes-grid">
      ${THEME_CARDS.map((theme, i) => `
        <div class="theme-card ${theme.id === 'spatial' ? 'is-featured' : ''}" data-i="${i}">
          <div class="theme-card-frame">
            <img src="${theme.src.startsWith('themeCovers.') ? ASSETS.themeCovers[theme.src.split('.')[1]] : ASSETS[theme.src]}" alt="">
            ${theme.note ? `<span class="theme-badge">${theme.note}</span>` : ''}
            <span class="theme-shine"></span>
          </div>
          <div class="theme-card-label">
            <span class="theme-dot theme-dot-${theme.id}"></span>
            <span>${theme.label}</span>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="themes-friends">
      <img class="themes-full" src="${ASSETS.full}" alt="">
      <img class="themes-chibi" src="${ASSETS.chibi}" alt="">
    </div>
    <div class="themes-sweep"></div>
  `;
  const title = root.querySelector('.themes-title');
  const sub = root.querySelector('.themes-sub');
  const line = root.querySelector('.themes-line');
  const foot = root.querySelector('.themes-foot');
  const kicker = root.querySelector('.themes-kicker');
  const cards = Array.from(root.querySelectorAll('.theme-card'));
  const frames = cards.map((card) => card.querySelector('.theme-card-frame'));
  const shines = cards.map((card) => card.querySelector('.theme-shine'));
  const ghosts = root.querySelector('.themes-ghost');
  const full = root.querySelector('.themes-full');
  const chibi = root.querySelector('.themes-chibi');
  const sweep = root.querySelector('.themes-sweep');

  function update(t) {
    const local = t - 24 + 0.34;
    const k = easeOutCubic(prog(local, 0, 0.4));
    kicker.style.opacity = String(k);
    kicker.style.transform = `translate3d(0, ${(1 - k) * 12}px, 0)`;
    title.style.opacity = String(easeOutCubic(prog(local, 0.02, 0.45)));
    title.style.transform = `translate3d(${(1 - k) * -24}px, 0, 0)`;
    const sp = easeOutCubic(prog(local, 0.18, 0.45));
    sub.style.opacity = String(sp);
    sub.style.transform = `translate3d(0, ${(1 - sp) * 16}px, 0)`;
    const lp = easeOutCubic(prog(local, 0.3, 0.5));
    line.style.opacity = String(lp * 0.86);
    line.style.transform = `translate3d(0, ${(1 - lp) * 16}px, 0)`;
    const fp = easeOutCubic(prog(local, 0.45, 0.5));
    foot.style.opacity = String(fp);

    ghosts.style.transform = `translate3d(0, ${Math.sin(t * 0.35) * 18}px, 0) scale(${1 + Math.sin(t * 0.25) * 0.03})`;

    cards.forEach((card, i) => {
      const p = easeOutCubic(prog(local, 0.08 + i * 0.075, 0.5));
      const featured = i === 0;
      const lift = featured ? Math.sin(t * 1.3) * 5 - 6 * easeOutCubic(prog(local, 1.1, 0.5)) : Math.sin(t * 1.15 + i * 0.8) * 5;
      const scale = featured ? 1 + 0.035 * easeOutCubic(prog(local, 1.0, 0.55)) : 1;
      const ry = (1 - p) * (i % 2 === 0 ? -16 : 16);
      card.style.opacity = String(p);
      card.style.transform = `translate3d(0, ${(1 - p) * 64 + lift}px, 0) perspective(1200px) rotateY(${ry}deg) scale(${scale})`;
      const shineStart = 0.55 + i * 0.08;
      const shineQ = local - shineStart;
      const shineP = shineQ >= 0 ? (shineQ % 2.3) / 1.1 : 2;
      const shineOn = shineP >= 0 && shineP < 1;
      shines[i].style.transform = `translateX(${-150 + Math.min(1, shineP) * 300}%) skewX(-18deg)`;
      shines[i].style.opacity = String(shineOn ? (featured ? 0.62 : 0.3) * Math.sin(Math.PI * shineP) : 0);
      frames[i].style.transform = `translate3d(0, ${featured ? Math.sin(t * 1.1 + i) * 2 : 0}px, 0)`;
      card.style.zIndex = featured ? '3' : '1';
    });

    const hip = easeOutCubic(prog(local, 2.02, 0.6));
    full.style.opacity = String(hip);
    full.style.transform = `translate3d(${(1 - hip) * -40}px, ${Math.sin(t * 0.85) * 5 + (1 - hip) * 30}px, 0)`;
    const cp = easeOutCubic(prog(local, 2.22, 0.55));
    chibi.style.opacity = String(cp);
    chibi.style.transform = `translate3d(0, ${Math.sin(t * 1.15 + 0.4) * 5 + (1 - cp) * 28}px, 0) rotate(${-2 + Math.sin(t * 0.6) * 2}deg)`;

    const sweepP = prog(local, 2.55, 0.7);
    sweep.style.opacity = String(Math.sin(Math.PI * sweepP) * 0.34);
    sweep.style.transform = `translate3d(${-30 + sweepP * 150}%, 0, 0) skewX(-18deg)`;
  }

  return { root, update };
}
