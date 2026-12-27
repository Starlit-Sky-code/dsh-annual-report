import { ASSETS, COPY, STATS, THEME_CARDS } from '../design.js';
import { easeInOutCubic, easeOutCubic, lerp, num, prog } from '../util.js';

const CLICK = { x: 441, y: 797 };
const START_CLICK = 14.15;

export function createDesk() {
  const root = document.createElement('div');
  root.className = 'scene desk';
  root.innerHTML = `
    <div class="desk-view">
      <div class="desk-cam">
        <img class="desk-img" src="${ASSETS.homeMain}" alt="">
        <svg class="desk-cursor" viewBox="0 0 28 36" aria-hidden="true">
          <path d="M4 2.5 23 18l-8.2 1.6L9.6 33z" fill="#ffffff" stroke="#0b2853" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M6.1 5.1 19.2 16.2l-5.9 1.2-3.8 10.3z" fill="#2f7cff"/>
        </svg>
        <div class="desk-click"></div>
      </div>
      <div class="desk-topline"></div>
      <div class="desk-scan"></div>
    </div>
    <div class="desk-band">
      <div class="band-edge"></div>
      <div class="band-panel band-a">
        <div class="band-kicker">打开之前</div>
        <div class="band-title">${COPY.deskA}</div>
        <div class="band-sub">${COPY.deskASub}</div>
      </div>
      <div class="band-panel band-b">
        <div class="band-b-copy">
          <div class="band-kicker">年度数据</div>
          <div class="band-title">${COPY.deskB.join('<br>')}</div>
        </div>
        <div class="band-stats">
          ${STATS.map((s) => `
            <div class="bstat">
              <span class="bnum" data-v="${s.value}">0</span>
              <span class="blabel">${s.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="band-panel band-c">
        <div class="band-c-copy">
          <div class="band-kicker">先选风格</div>
          <div class="band-title">${COPY.deskC}</div>
          <div class="band-sub">${COPY.deskCSub}</div>
        </div>
        <div class="band-themes">
          ${THEME_CARDS.map((theme, i) => `<span class="band-theme ${i === 0 ? 'is-on' : ''}">${theme.label}</span>`).join('')}
        </div>
      </div>
      <div class="band-sample">${COPY.sample} · 本机数据</div>
    </div>
    <div class="cover-reveal"><img src="${ASSETS.cover}" alt=""></div>
    <div class="cover-note">
      <span class="cover-note-tag">PURE</span>
      <span class="cover-note-main">进入后，只剩画面。</span>
      <span class="cover-note-sub">无顶栏 · 无翻页条 · 无主题按钮</span>
    </div>
  `;
  const cam = root.querySelector('.desk-cam');
  const img = root.querySelector('.desk-img');
  const cursor = root.querySelector('.desk-cursor');
  const clickRing = root.querySelector('.desk-click');
  const scan = root.querySelector('.desk-scan');
  const bandA = root.querySelector('.band-a');
  const bandB = root.querySelector('.band-b');
  const bandC = root.querySelector('.band-c');
  const bnums = Array.from(root.querySelectorAll('.bnum')).map((el) => ({ el, value: Number(el.dataset.v) }));
  const reveal = root.querySelector('.cover-reveal');
  const revealImg = root.querySelector('.cover-reveal img');
  const bandSample = root.querySelector('.band-sample');
  const coverNote = root.querySelector('.cover-note');

  function panel(panelEl, start, end, t, inDur = 0.35, outDur = 0.32) {
    const a = easeOutCubic(prog(t, start, inDur)) * (1 - easeOutCubic(prog(t, end - outDur, outDur)));
    panelEl.style.opacity = String(a);
    panelEl.style.transform = `translate3d(0, ${(1 - easeOutCubic(prog(t, start, inDur))) * 18}px, 0)`;
  }

  function update(t) {
    // Continuous product camera over the real home desk. The cursor lives in
    // the same transformed layer, so it always lands on the real CTA.
    let scale = 1.02;
    if (t < 6.5) scale = 1.02 + 0.04 * easeInOutCubic(prog(t, 3.0, 3.3));
    else if (t < 12.1) scale = 1.06 + 0.20 * easeInOutCubic(prog(t, 6.5, 5.6));
    else if (t < 14.1) scale = 1.26 - 0.21 * easeInOutCubic(prog(t, 12.1, 1.9));
    const drift = Math.sin((t - 3) * 0.16) * 3;
    cam.style.transform = `translate3d(0, ${drift}px, 0) scale(${scale})`;
    img.style.transform = 'none';

    const scanQ = t - 3.0;
    const scanP = scanQ >= 0 ? (scanQ % 2.8) / 1.15 : 2;
    const scanOn = scanP >= 0 && scanP < 1;
    scan.style.opacity = String(scanOn ? Math.sin(Math.PI * scanP) * 0.36 : 0);
    scan.style.transform = `translate3d(${-30 + Math.min(1, scanP) * 155}%, 0, 0) skewX(-14deg)`;

    panel(bandA, 2.85, 6.5, t, 0.4, 0.4);
    panel(bandB, 6.5, 12.5, t, 0.4, 0.4);
    panel(bandC, 12.5, 14.18, t, 0.34, 0.28);
    bandSample.style.opacity = String(0.62 * (1 - easeOutCubic(prog(t, 14.18, 0.3))));

    bnums.forEach((b, i) => {
      const p = easeOutCubic(prog(t, 6.7 + i * 0.12, 1.1));
      b.el.textContent = num(b.value * p);
    });

    // Cursor path: enters from the right, glides to the CTA, pauses, clicks.
    const inP = easeOutCubic(prog(t, 12.72, 0.3));
    const moveP = easeInOutCubic(prog(t, 12.95, 1.1));
    const cx = lerp(1390, CLICK.x, moveP);
    const cy = lerp(690, CLICK.y, moveP);
    const press = 1 - 0.14 * Math.sin(Math.PI * prog(t, START_CLICK - 0.04, 0.26));
    cursor.style.opacity = String(Math.min(1, inP) * (1 - easeOutCubic(prog(t, 14.18, 0.18))));
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${press})`;
    cursor.style.display = t > 14.36 ? 'none' : 'block';

    const ringP = prog(t, START_CLICK, 0.52);
    clickRing.style.opacity = String(Math.sin(Math.PI * clamp01(ringP)) * 0.9);
    clickRing.style.transform = `translate3d(${CLICK.x}px, ${CLICK.y}px, 0) translate(-50%, -50%) scale(${0.45 + ringP * 1.45})`;

    // The real 1120 ms card-to-report expansion. The clip rectangle starts at
    // the annual card inside the home capture and opens to the full screen.
    const revealP = prog(t, START_CLICK, 1.12);
    if (revealP > 0) {
      reveal.style.opacity = '1';
      const e = easeInOutCubic(revealP);
      const top = lerp(56.9, 0, e);
      const right = lerp(8.4, 0, e);
      const bottom = lerp(14.9, 0, e);
      const left = lerp(16.5, 0, e);
      const radius = lerp(28, 0, e);
      reveal.style.clipPath = revealP >= 1 ? 'none' : `inset(${top}% ${right}% ${bottom}% ${left}% round ${radius}px)`;
      const settle = 1 + 0.04 * easeInOutCubic(prog(t, 15.27, 2.73));
      revealImg.style.transform = `scale(${(1 + (1 - e) * 0.045) * settle})`;
      reveal.style.display = 'block';
    } else {
      reveal.style.opacity = '0';
      reveal.style.display = 'none';
    }

    const noteP = easeOutCubic(prog(t, 15.4, 0.45));
    const noteOut = 1 - easeOutCubic(prog(t, 17.88, 0.1));
    coverNote.style.opacity = String(noteP * noteOut);
    coverNote.style.transform = `translate3d(0, ${(1 - noteP) * -18 + Math.sin(t * 1.2) * 2}px, 0)`;
  }

  return { root, update };
}

const clamp01 = (x) => Math.max(0, Math.min(1, x));
