import { CHAPTERS, SHOTS, TIMELINE, W, H } from './design.js';
import { createHook } from './scenes/hook.js';
import { createDesk } from './scenes/desk.js';
import { createTour } from './scenes/tour.js';
import { createThemes } from './scenes/themes.js';
import { createLanding } from './scenes/landing.js';
import { easeInOutSine, easeOutCubic, prog, clamp } from './util.js';

const MOTES = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 173 + 97) % 1920),
  y: ((i * 307 + 151) % 1080),
  size: 2 + (i % 5) * 0.7,
  phase: (i * 0.137) % 1,
  speed: 0.6 + (i % 7) * 0.08,
  depth: 0.4 + (i % 5) * 0.12,
}));

export function createFilm() {
  const el = document.createElement('div');
  el.className = 'film';

  const bg = document.createElement('div');
  bg.className = 'film-bg';
  bg.innerHTML = `
    <div class="planet planet-a"></div>
    <div class="planet planet-b"></div>
    <div class="planet planet-c"></div>
    <div class="bg-grid"></div>
    <div class="orbit orbit-a"></div>
    <div class="orbit orbit-b"></div>
    <div class="orbit orbit-c"></div>
    <div class="motes"></div>
  `;
  const motesEl = bg.querySelector('.motes');
  const moteEls = MOTES.map((m) => {
    const d = document.createElement('span');
    d.className = 'mote';
    d.style.width = `${m.size}px`;
    d.style.height = `${m.size}px`;
    d.style.left = `${m.x}px`;
    d.style.top = `${m.y}px`;
    motesEl.append(d);
    return d;
  });
  const planetA = bg.querySelector('.planet-a');
  const planetB = bg.querySelector('.planet-b');
  const planetC = bg.querySelector('.planet-c');
  const orbitA = bg.querySelector('.orbit-a');
  const orbitB = bg.querySelector('.orbit-b');
  const orbitC = bg.querySelector('.orbit-c');

  const scenes = [
    { name: 'hook', ...createHook(), range: TIMELINE.hook },
    { name: 'desk', ...createDesk(), range: TIMELINE.desk },
    { name: 'tour', ...createTour(), range: TIMELINE.tour },
    { name: 'themes', ...createThemes(), range: TIMELINE.themes },
    { name: 'landing', ...createLanding(), range: TIMELINE.landing },
  ];
  for (const scene of scenes) {
    scene.root.style.display = 'none';
    el.append(scene.root);
  }
  el.append(bg);

  const sweep = document.createElement('div');
  sweep.className = 'cut-sweep';
  el.append(sweep);

  const rail = document.createElement('div');
  rail.className = 'rail';
  const tileEls = CHAPTERS.map((chapter) => {
    const tile = document.createElement('div');
    tile.className = 'rail-tile';
    tile.innerHTML = `<span class="rail-num">${chapter.num}</span><span class="rail-label">${chapter.label}</span>`;
    rail.append(tile);
    return tile;
  });
  const railGlow = document.createElement('div');
  railGlow.className = 'rail-glow';
  rail.append(railGlow);
  el.append(rail);

  // Background stays animated for the entire film. Imported screenshots
  // cover it when needed; the light field and particles remain continuous
  // through the designed cross-fades.
  function updateBackground(t) {
    const a = Math.sin(t * 0.22) * 46;
    const b = Math.cos(t * 0.17) * 36;
    planetA.style.transform = `translate3d(${a}px, ${b}px, 0) scale(${1.02 + Math.sin(t * 0.31) * 0.05})`;
    planetB.style.transform = `translate3d(${-b * 0.8}px, ${a * 0.7}px, 0) scale(${0.98 + Math.cos(t * 0.27) * 0.06})`;
    planetC.style.transform = `translate3d(${Math.sin(t * 0.13) * 30}px, ${Math.cos(t * 0.19) * 28}px, 0)`;
    orbitA.style.transform = `rotate(${t * 1.25}deg) scale(${1 + Math.sin(t * 0.23) * 0.04})`;
    orbitB.style.transform = `rotate(${-t * 0.8 + 40}deg) scale(${1 + Math.cos(t * 0.21) * 0.03})`;
    orbitC.style.transform = `rotate(${t * 0.55 + 120}deg)`;
    moteEls.forEach((mote, i) => {
      const m = MOTES[i];
      const x = Math.sin(t * m.speed + m.phase * 6.4) * 26;
      const y = Math.cos(t * (m.speed * 0.83) + m.phase * 4.1) * 22 - ((t * 7 * m.depth) % 54);
      const swell = 0.55 + 0.35 * Math.sin(t * (1.2 + m.phase) + i);
      mote.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      mote.style.opacity = String(0.24 + 0.32 * swell);
    });
  }

  function railState(t) {
    // Hook: the eight chapter cards are introduced as a motif.
    if (t >= 1.95 && t < 3.0) {
      return {
        alpha: easeOutCubic(prog(t, 1.95, 0.32)),
        mode: 'all',
        active: -1,
      };
    }
    // Report montage: the rail is the video's own chapter track.
    if (t >= 18.0 && t < 24.0) {
      const alpha = easeOutCubic(prog(t, 18.0, 0.2));
      const active = Math.max(0, SHOTS.findIndex((shot) => t >= shot.start && t < shot.end));
      return { alpha, mode: 'tour', active: active === -1 ? SHOTS.length - 1 : active };
    }
    // Landing: the same eight cards close the film.
    if (t >= 28.0) {
      return { alpha: easeOutCubic(prog(t, 28.0, 0.28)), mode: 'all', active: -1 };
    }
    return { alpha: 0, mode: 'hidden', active: -1 };
  }

  function updateRail(t) {
    const state = railState(t);
    rail.style.opacity = String(state.alpha);
    rail.style.transform = `translate3d(-50%, ${(1 - state.alpha) * 14}px, 0)`;
    rail.style.visibility = state.alpha > 0.005 ? 'visible' : 'hidden';
    const gp = ((t - 1.95) % 2.7) / 1.25;
    const glowOn = state.alpha > 0.01 && gp >= 0 && gp < 1;
    railGlow.style.opacity = glowOn ? String(state.alpha * Math.sin(Math.PI * gp) * 0.68) : '0';
    railGlow.style.transform = `translateX(${easeInOutSine(Math.max(0, Math.min(1, gp))) * 812}px)`;
    tileEls.forEach((tile, i) => {
      const active = state.mode === 'tour' && i === state.active;
      const done = state.mode === 'tour' && i < state.active;
      const lit = state.mode === 'all';
      tile.classList.toggle('is-active', active);
      tile.classList.toggle('is-done', done);
      tile.classList.toggle('is-lit', lit);
      const lift = active ? -5 : 0;
      const p = state.mode === 'all' ? prog(t, 1.95 + i * 0.045, 0.35) : 1;
      const y = active ? lift : (1 - easeOutCubic(p)) * 10;
      tile.style.transform = `translate3d(0, ${y}px, 0)`;
    });
  }

  function updateSweep(t) {
    let p = 0;
    for (const cut of [3.0, 24.0, 28.0]) {
      if (t >= cut - 0.14 && t <= cut + 0.45) {
        p = prog(t, cut - 0.14, 0.59);
        break;
      }
    }
    const s = Math.sin(Math.PI * clamp(p, 0, 1));
    sweep.style.opacity = String(s * 0.48);
    sweep.style.transform = `translate3d(${(-40 + 180 * easeInOutSine(p))}%, 0, 0) skewX(-15deg)`;
  }

  function sceneForTime(t) {
    for (let i = 0; i < scenes.length; i += 1) {
      const [start, end] = scenes[i].range;
      const isLast = i === scenes.length - 1;
      if (t >= start && (t < end || (isLast && t <= end + 0.01))) return i;
    }
    return scenes.length - 1;
  }

  function update(t) {
    updateBackground(t);
    updateRail(t);
    updateSweep(t);
    const current = sceneForTime(t);
    scenes.forEach((scene, i) => {
      const [start, end] = scene.range;
      const isCurrent = i === current;
      // Hard cuts are cleaner on the opaque hook/desk and cover/cover edges;
      // the two designed cross-fades (24 s and 28 s) keep their short overlap.
      const fade = i === 0 || i === 1 ? 0 : TIMELINE.fade;
      const fading = fade > 0 && t >= end && t < end + fade && i !== scenes.length - 1;
      if (isCurrent) {
        scene.root.style.display = 'block';
        scene.root.style.zIndex = '10';
        scene.root.style.opacity = '1';
        scene.update(t);
      } else if (fading) {
        scene.root.style.display = 'block';
        scene.root.style.zIndex = '20';
        scene.root.style.opacity = String(1 - easeOutCubic(prog(t, end, fade)));
        scene.update(end - 0.0001);
      } else {
        scene.root.style.display = 'none';
      }
    });
  }

  // The poster uses the film's own type and composition; not the DSH icon,
  // which was removed from the product desk at the user's request.
  return { el, update };
}
