import { ASSETS, COPY, INSTALL_TEXT } from '../design.js';
import { easeInOutCubic, easeOutCubic, prog, typeSlice } from '../util.js';

export function createLanding() {
  const root = document.createElement('div');
  root.className = 'scene landing';
  root.innerHTML = `
    <div class="landing-ghost" aria-hidden="true">8</div>
    <div class="landing-kicker">${COPY.landingKicker}</div>
    <h1 class="landing-title" aria-label="${COPY.landingTitle}"></h1>
    <div class="landing-tagline">${COPY.landingTagline}</div>
    <div class="landing-sub">${COPY.landingSub}</div>
    <div class="landing-command">
      <div class="cmd-label">${COPY.installLabel}</div>
      <div class="cmd-line">
        <span class="cmd-prompt">$</span>
        <span class="cmd-text"></span>
        <span class="cmd-caret">▌</span>
      </div>
    </div>
    <div class="landing-chips">
      <span>8 幕年度故事</span>
      <span>6 套视觉主题</span>
      <span>纯沉浸报告</span>
      <span>PNG / Markdown</span>
      <span>本机计算</span>
    </div>
    <div class="landing-final">${COPY.landingFinal}</div>
    <div class="landing-credit">
      <span>${COPY.landingCredit1}</span>
      <span>${COPY.landingCredit2}</span>
    </div>
    <div class="landing-char landing-full"><img src="${ASSETS.full}" alt=""></div>
    <img class="landing-chibi" src="${ASSETS.chibi}" alt="">
    <div class="landing-light"></div>
  `;
  const title = root.querySelector('.landing-title');
  title.innerHTML = Array.from(COPY.landingTitle)
    .map((ch, i) => `<span class="lchar" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`)
    .join('');
  const chars = Array.from(title.querySelectorAll('.lchar'));
  const kicker = root.querySelector('.landing-kicker');
  const tagline = root.querySelector('.landing-tagline');
  const sub = root.querySelector('.landing-sub');
  const command = root.querySelector('.landing-command');
  const cmdText = root.querySelector('.cmd-text');
  const caret = root.querySelector('.cmd-caret');
  const chips = root.querySelector('.landing-chips');
  const final = root.querySelector('.landing-final');
  const credit = root.querySelector('.landing-credit');
  const full = root.querySelector('.landing-full');
  const chibi = root.querySelector('.landing-chibi');
  const ghost = root.querySelector('.landing-ghost');
  const light = root.querySelector('.landing-light');

  function update(t) {
    root.style.transformOrigin = '50% 50%';
    root.style.transform = `scale(${1 + 0.09 * easeInOutCubic(prog(t, 30.6, 3.4))})`;
    const local = t - 28 + 0.55;
    const k = easeOutCubic(prog(local, 0.02, 0.45));
    kicker.style.opacity = String(k);
    kicker.style.transform = `translate3d(0, ${(1 - k) * 12}px, 0)`;

    chars.forEach((ch, i) => {
      const p = easeOutCubic(prog(local, 0.08 + i * 0.035, 0.5));
      ch.style.opacity = String(p);
      ch.style.transform = `translate3d(0, ${(1 - p) * 78}px, 0) rotate(${(1 - p) * (i % 2 ? 3 : -3)}deg)`;
    });

    const tp = easeOutCubic(prog(local, 0.42, 0.55));
    tagline.style.opacity = String(tp);
    tagline.style.transform = `translate3d(${(1 - tp) * -28}px, 0, 0)`;
    const sp = easeOutCubic(prog(local, 0.58, 0.5));
    sub.style.opacity = String(sp);
    sub.style.transform = `translate3d(0, ${(1 - sp) * 14}px, 0)`;

    const cp = easeOutCubic(prog(local, 0.78, 0.5));
    command.style.opacity = String(cp);
    command.style.transform = `translate3d(0, ${(1 - cp) * 28}px, 0)`;
    const typeP = prog(local, 1.18, 2.05);
    cmdText.textContent = typeSlice(INSTALL_TEXT, easeInOutCubic(typeP));
    const caretOn = typeP < 1 || Math.floor(local * 2.6) % 2 === 0;
    caret.style.opacity = String(caretOn ? 1 : 0);

    const chipP = easeOutCubic(prog(local, 1.02, 0.5));
    chips.style.opacity = String(chipP);
    chips.style.transform = `translate3d(0, ${(1 - chipP) * 18}px, 0)`;
    Array.from(chips.children).forEach((chip, i) => {
      const p = easeOutCubic(prog(local, 1.02 + i * 0.06, 0.4));
      chip.style.transform = `translate3d(0, ${(1 - p) * 12 + Math.sin(t * 1.25 + i * 0.7) * 3.5}px, 0)`;
    });

    const fp = easeOutCubic(prog(local, 3.35, 0.55));
    final.style.opacity = String(fp);
    final.style.transform = `translate3d(0, ${(1 - fp) * 18}px, 0)`;
    const creditP = easeOutCubic(prog(local, 3.6, 0.5));
    credit.style.opacity = String(creditP);
    credit.style.transform = `translate3d(0, ${(1 - creditP) * 14}px, 0)`;

    const fullP = easeOutCubic(prog(local, 0.18, 0.85));
    full.style.opacity = String(fullP);
    full.style.transform = `translate3d(${(1 - fullP) * 60}px, ${Math.sin(t * 1.15) * 7}px, 0)`;
    const chibiP = easeOutCubic(prog(local, 0.42, 0.75));
    chibi.style.opacity = String(chibiP);
    chibi.style.transform = `translate3d(${(1 - chibiP) * 40}px, ${Math.sin(t * 1.4 + 0.6) * 8 + (1 - chibiP) * 40}px, 0) rotate(${-2 + Math.sin(t * 1.0) * 3}deg)`;

    ghost.style.transform = `translate3d(0, ${Math.sin(t * 0.38) * 18}px, 0) scale(${1 + Math.sin(t * 0.26) * 0.03})`;
    ghost.style.opacity = String(0.07 + 0.025 * Math.sin(t * 0.4));

    let lp = -1;
    for (const start of [2.45, 3.9, 5.3]) {
      if (local >= start && local < start + 0.95) { lp = prog(local, start, 0.95); break; }
    }
    const sweep = lp < 0 ? 0 : Math.sin(Math.PI * lp) * 0.42;
    light.style.opacity = String(sweep);
    light.style.transform = `translate3d(${-30 + Math.max(0, lp) * 150}%, 0, 0) skewX(-18deg)`;
  }

  return { root, update };
}
