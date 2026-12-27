import { ASSETS, SHOTS } from '../design.js';
import { easeInOutCubic, easeOutCubic, prog } from '../util.js';

export function createTour() {
  const root = document.createElement('div');
  root.className = 'scene tour';
  root.innerHTML = `
    <div class="tour-stack">
      ${SHOTS.map((shot, i) => `<img class="tour-shot" data-i="${i}" src="${ASSETS[shot.src]}" alt="">`).join('')}
    </div>
    <div class="tour-topshade"></div>
    <div class="tour-sweep"></div>
  `;
  const shots = SHOTS.map((shot, i) => ({
    ...shot,
    el: root.querySelector(`.tour-shot[data-i="${i}"]`),
  }));
  const sweep = root.querySelector('.tour-sweep');

  function activeIndex(t) {
    const i = shots.findIndex((shot) => t >= shot.start && t < shot.end);
    return i === -1 ? shots.length - 1 : i;
  }

  function setShot(el, i, local, opacity, zIndex) {
    el.style.display = 'block';
    el.style.opacity = String(opacity);
    el.style.zIndex = String(zIndex);
    const s = (i === 0 ? 1.04 : 1) + 0.038 * easeInOutCubic(local);
    const dx = (i % 2 === 0 ? -1 : 1) * 9 * Math.sin(local * Math.PI);
    const dy = 4 * Math.sin(local * Math.PI);
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${s})`;
  }

  function update(t) {
    const a = activeIndex(t);
    const shot = shots[a];
    const local = prog(t, shot.start, shot.end - shot.start);
    shots.forEach((s, i) => {
      if (i === a) {
        setShot(s.el, i, local, 1, 10);
      } else if (i === a - 1 && t - shot.start < 0.2) {
        // The outgoing capture fades on top of the incoming one, so every
        // cut lands with the next scene already fully painted underneath.
        const fade = 1 - easeOutCubic(prog(t, shot.start, 0.2));
        setShot(s.el, i, 1, fade, 20);
      } else {
        s.el.style.display = 'none';
      }
    });

    // A small report-card-like light streak crossing the screen at each cut.
    let p = 0;
    for (const s of shots) {
      if (t >= s.start && t < s.start + 0.5) {
        p = prog(t, s.start, 0.5);
        break;
      }
    }
    sweep.style.opacity = String(Math.sin(Math.PI * p) * 0.38);
    sweep.style.transform = `translate3d(${-40 + easeInOutCubic(p) * 140}%, 0, 0) skewX(-18deg)`;
  }

  return { root, update };
}
