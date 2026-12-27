import sairaWoff2 from './assets/Saira-var.woff2'
import contoursSvg from './assets/contours.svg'

/** All client styles live in one exported string; the root component mounts it as a <style> element. */
export const STYLES = String.raw`
@font-face { font-family: 'Saira'; src: url("${sairaWoff2}") format('woff2'); font-weight: 400 800; font-stretch: 100% 125%; font-display: swap; }
/* ------------------------------------------------------------------ */
/* 年度报告 (annual report) overlay                                   */
/* ------------------------------------------------------------------ */
.tl-root {
  --tl-ease: cubic-bezier(.22, .8, .24, 1);
  --tl-ease-out: cubic-bezier(.16, .84, .28, 1);
  position: fixed;
  inset: 0;
  z-index: 9999;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--tl-bg);
  color: var(--tl-fg);
  font-family: var(--tl-font-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  line-height: 1.5;
}
.tl-root *, .tl-root *::before, .tl-root *::after { box-sizing: border-box; }
.tl-root button { font: inherit; }
.tl-root ::selection { background: var(--tl-accent); color: var(--tl-bg); }

.tl-root[data-theme="film"] {
  --tl-bg: #efe3cf;
  --tl-bg2: #e5d4b9;
  --tl-fg: #2b2117;
  --tl-muted: #7f6b52;
  --tl-accent: #b85c2e;
  --tl-accent2: #d99a4e;
  --tl-card: #f8efdf;
  --tl-card-border: rgba(62, 44, 26, .18);
  --tl-line: rgba(62, 44, 26, .2);
  --tl-glow: rgba(184, 92, 46, .32);
  --tl-font-display: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", STSong, SimSun, Georgia, serif;
  --tl-font-body: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", STSong, SimSun, Georgia, serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  --tl-radius: 10px;
  --tl-shadow: 0 24px 60px -32px rgba(70, 45, 20, .45);
  --tl-grain: .16;
  --tl-card-blur: none;
}
.tl-root[data-theme="terminal"] {
  --tl-bg: #040906;
  --tl-bg2: #07160e;
  --tl-fg: #d6ffe6;
  --tl-muted: #6b9b7e;
  --tl-accent: #3dff8b;
  --tl-accent2: #b7ff4d;
  --tl-card: rgba(10, 32, 20, .72);
  --tl-card-border: rgba(61, 255, 139, .24);
  --tl-line: rgba(61, 255, 139, .18);
  --tl-glow: rgba(61, 255, 139, .36);
  --tl-font-display: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --tl-font-body: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --tl-font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --tl-radius: 4px;
  --tl-shadow: 0 0 80px -34px rgba(61, 255, 139, .45);
  --tl-grain: 0;
  --tl-card-blur: blur(10px);
}
.tl-root[data-theme="journal"] {
  --tl-bg: #fbf5ec;
  --tl-bg2: #f4e8d8;
  --tl-fg: #46382e;
  --tl-muted: #9b8675;
  --tl-accent: #de8496;
  --tl-accent2: #f0b295;
  --tl-card: #fffaf3;
  --tl-card-border: rgba(70, 56, 46, .14);
  --tl-line: rgba(70, 56, 46, .14);
  --tl-glow: rgba(222, 132, 150, .32);
  --tl-font-display: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --tl-font-body: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, monospace;
  --tl-radius: 22px;
  --tl-shadow: 0 22px 46px -30px rgba(90, 60, 40, .38);
  --tl-grain: 0;
  --tl-card-blur: none;
}
.tl-root[data-theme="gallery"] {
  --tl-bg: #ffffff;
  --tl-bg2: #f4f4f1;
  --tl-fg: #0d0d0c;
  --tl-muted: #8b8b85;
  --tl-accent: #0d0d0c;
  --tl-accent2: #e5484d;
  --tl-card: #ffffff;
  --tl-card-border: #e7e7e2;
  --tl-line: #ecece8;
  --tl-glow: rgba(229, 72, 77, .28);
  --tl-font-display: "Inter", "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
  --tl-font-body: "Inter", "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, monospace;
  --tl-radius: 2px;
  --tl-shadow: 0 30px 60px -42px rgba(0, 0, 0, .32);
  --tl-grain: 0;
  --tl-card-blur: none;
}

/* ---------- ambient backdrop ---------- */
.tl-ambient { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
.tl-orb {
  position: absolute; border-radius: 50%;
  filter: blur(70px);
  opacity: .5;
  animation: tl-drift 22s ease-in-out infinite alternate;
}
.tl-orb-a { width: 52vw; height: 52vw; top: -22vw; right: -14vw; background: var(--tl-accent); opacity: .16; animation-duration: 26s; }
.tl-orb-b { width: 40vw; height: 40vw; bottom: -20vw; left: -12vw; background: var(--tl-accent2); opacity: .18; animation-duration: 32s; animation-delay: -6s; }
.tl-orb-c { width: 26vw; height: 26vw; top: 34%; left: 58%; background: var(--tl-accent); opacity: .1; animation-duration: 19s; animation-delay: -11s; }
@keyframes tl-drift {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-4vw, 4vh, 0) scale(1.12); }
}
.tl-grain {
  position: absolute; inset: -40%;
  opacity: var(--tl-grain);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E");
  background-size: 220px 220px;
  mix-blend-mode: multiply;
  animation: tl-grain-shift 1.4s steps(4) infinite;
}
@keyframes tl-grain-shift {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-2%, 1%); }
  50% { transform: translate(1%, -2%); }
  75% { transform: translate(2%, 2%); }
  100% { transform: translate(-1%, -1%); }
}
.tl-vignette {
  position: absolute; inset: 0;
  background: radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(40, 25, 10, .22) 100%);
  opacity: 0;
}
.tl-root[data-theme="film"] .tl-vignette { opacity: 1; }
.tl-crt-scan {
  position: absolute; inset: 0;
  background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0) 0 2px, rgba(0, 0, 0, .22) 2px 3px);
  opacity: 0;
}
.tl-root[data-theme="terminal"] .tl-crt-scan { opacity: .35; }
.tl-beam {
  position: absolute; left: 0; right: 0; top: -30%; height: 30%;
  background: linear-gradient(180deg, transparent, rgba(61, 255, 139, .07), transparent);
  animation: tl-beam 7s linear infinite;
  opacity: 0;
}
.tl-root[data-theme="terminal"] .tl-beam { opacity: 1; }
@keyframes tl-beam {
  from { transform: translateY(0); }
  to { transform: translateY(440%); }
}
.tl-paper-dots {
  position: absolute; inset: 0;
  background-image: radial-gradient(var(--tl-line) 1px, transparent 1.2px);
  background-size: 24px 24px;
  opacity: 0;
}
.tl-root[data-theme="journal"] .tl-paper-dots { opacity: .55; }
.tl-tape {
  position: absolute; width: 150px; height: 36px;
  background: rgba(240, 178, 149, .5);
  box-shadow: 0 1px 4px rgba(90, 60, 40, .12);
  opacity: 0;
  transform: rotate(-5deg);
}
.tl-root[data-theme="journal"] .tl-tape { opacity: 1; }
.tl-tape-a { top: 42px; left: 7%; transform: rotate(-6deg); }
.tl-tape-b { top: 96px; right: 6%; transform: rotate(4deg); background: rgba(222, 132, 150, .38); }
.tl-hairlines {
  position: absolute; inset: 0; opacity: 0;
  background:
    linear-gradient(90deg, transparent calc(50% - .5px), var(--tl-line) 50%, transparent calc(50% + .5px)),
    linear-gradient(0deg, transparent calc(50% - .5px), var(--tl-line) 50%, transparent calc(50% + .5px));
}
.tl-root[data-theme="gallery"] .tl-hairlines { opacity: .5; }
.tl-big-ring {
  position: absolute; width: min(64vw, 720px); height: min(64vw, 720px);
  right: -22vw; top: 50%; margin-top: calc(min(64vw, 720px) / -2);
  border-radius: 50%;
  border: 1px solid var(--tl-line);
  opacity: 0;
  animation: tl-spin 60s linear infinite;
}
.tl-root[data-theme="gallery"] .tl-big-ring { opacity: .7; }
.tl-big-ring::after {
  content: ""; position: absolute; inset: 12%;
  border-radius: 50%; border: 1px dashed var(--tl-line);
}
@keyframes tl-spin { to { transform: rotate(360deg); } }

/* ---------- top bar ---------- */
.tl-topbar {
  position: relative; z-index: 5;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 16px clamp(16px, 3.4vw, 40px) 6px;
}
.tl-brand { display: inline-flex; align-items: center; gap: 9px; font-family: var(--tl-font-mono); font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--tl-muted); white-space: nowrap; }
.tl-brand b { font-weight: 600; color: var(--tl-fg); letter-spacing: .12em; }
.tl-brand-year { color: var(--tl-accent); }
.tl-spacer { flex: 1 1 20px; }
.tl-themes {
  display: inline-flex; align-items: center; gap: 2px; padding: 4px;
  border: 1px solid var(--tl-card-border); border-radius: 999px;
  background: color-mix(in srgb, var(--tl-card) 72%, transparent);
  backdrop-filter: var(--tl-card-blur);
}
.tl-theme-btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 10px; border-radius: 999px; border: 1px solid transparent;
  background: transparent; cursor: pointer; font-size: 12px; color: var(--tl-muted);
  white-space: nowrap; transition: background .25s, color .25s, transform .25s;
}
.tl-theme-btn:hover { color: var(--tl-fg); }
.tl-theme-btn[aria-pressed="true"] { background: var(--tl-fg); color: var(--tl-bg); }
.tl-theme-btn:focus-visible { outline: 2px solid var(--tl-accent); outline-offset: 2px; }
.tl-swatch { width: 9px; height: 9px; border-radius: 50%; flex: none; box-shadow: 0 0 0 1px color-mix(in srgb, var(--tl-fg) 20%, transparent); }
.tl-swatch-film { background: linear-gradient(135deg, #efe3cf 45%, #b85c2e 55%); }
.tl-swatch-terminal { background: linear-gradient(135deg, #040906 40%, #3dff8b 60%); }
.tl-swatch-journal { background: linear-gradient(135deg, #fbf5ec 40%, #de8496 60%); }
.tl-swatch-gallery { background: linear-gradient(135deg, #ffffff 42%, #0d0d0c 58%); }
.tl-icon-btn {
  width: 34px; height: 34px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 50%; border: 1px solid var(--tl-card-border);
  background: color-mix(in srgb, var(--tl-card) 60%, transparent);
  cursor: pointer; color: var(--tl-fg);
  transition: transform .2s var(--tl-ease), background .2s, border-color .2s;
}
.tl-icon-btn:hover { transform: translateY(-1px); background: var(--tl-card); border-color: var(--tl-accent); }
.tl-icon-btn:focus-visible, .tl-arrow-btn:focus-visible, .tl-cta:focus-visible, .tl-action:focus-visible, .tl-nav button:focus-visible {
  outline: 2px solid var(--tl-accent); outline-offset: 3px;
}
.tl-icon-btn[aria-pressed="true"] { background: var(--tl-fg); color: var(--tl-bg); }
.tl-motion-btn { width: auto; border-radius: 999px; padding: 0 12px; gap: 6px; font-size: 12px; }

.tl-progress { position: absolute; top: 0; left: 0; right: 0; height: 2px; z-index: 6; background: var(--tl-line); }
.tl-progress-fill { display: block; height: 100%; background: linear-gradient(90deg, var(--tl-accent), var(--tl-accent2)); transform-origin: left; transform: scaleX(var(--p, 0)); transition: transform .55s var(--tl-ease); }

/* ---------- stage ---------- */
.tl-stage-wrap { position: relative; flex: 1 1 auto; min-height: 0; z-index: 2; }
.tl-stage {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  overflow-y: auto; overflow-x: hidden;
  overscroll-behavior: contain;
  padding: 0 clamp(18px, 5vw, 72px);
  scrollbar-width: thin;
  scrollbar-color: var(--tl-line) transparent;
}
.tl-stage-enter { animation: tl-stage-in .58s var(--tl-ease) both; }
.tl-stage-enter[data-dir="back"] { animation-name: tl-stage-in-back; }
@keyframes tl-stage-in { from { opacity: 0; transform: translateY(30px) scale(.986); } to { opacity: 1; transform: none; } }
@keyframes tl-stage-in-back { from { opacity: 0; transform: translateY(-30px) scale(.986); } to { opacity: 1; transform: none; } }
.tl-scene { width: 100%; max-width: 1140px; margin: auto; padding: clamp(14px, 2.4vh, 34px) 0; min-height: 100%; display: flex; flex-direction: column; justify-content: center; }

.tl-anim { opacity: 0; animation: tl-rise .8s var(--tl-ease-out) both; animation-delay: calc(var(--i, 0) * 80ms + 120ms); }
@keyframes tl-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes tl-fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

.tl-scene-head { margin-bottom: clamp(14px, 2.4vh, 28px); }
.tl-scene-title { font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(30px, 4.4vw, 58px); letter-spacing: -.02em; line-height: 1.1; margin: 0 0 10px; text-wrap: balance; }
.tl-scene-sub { font-size: clamp(13px, 1.15vw, 16px); color: var(--tl-muted); margin: 0; letter-spacing: .02em; line-height: 1.7; }
.tl-eyebrow { font-family: var(--tl-font-mono); font-size: clamp(11px, 1.05vw, 13px); letter-spacing: .26em; text-transform: uppercase; color: var(--tl-accent); margin: 0 0 20px; }

/* ---------- cover ---------- */
.tl-cover { position: relative; }
.tl-cover-copy { position: relative; z-index: 2; }
.tl-year { display: flex; font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(118px, 24vw, 304px); line-height: .82; letter-spacing: -.05em; margin: 0 0 26px -.04em; perspective: 900px; }
.tl-digit { display: inline-block; overflow: hidden; padding: 0 .012em .04em; }
.tl-digit-in { display: inline-block; animation: tl-digit-roll 1s var(--tl-ease-out) both; animation-delay: calc(var(--d, 0) * 95ms + 160ms); }
@keyframes tl-digit-roll {
  0% { opacity: 0; transform: translateY(115%) rotateX(52deg); }
  62% { opacity: 1; transform: translateY(-5%) rotateX(-7deg); }
  82% { transform: translateY(1.5%) rotateX(2deg); }
  100% { opacity: 1; transform: none; }
}
.tl-cover-tagline { font-size: clamp(17px, 1.9vw, 24px); line-height: 1.7; margin: 0 0 34px; max-width: 34em; letter-spacing: .01em; }
.tl-cover-tagline > span { display: block; }
.tl-cover-foot { margin: 22px 0 0; font-family: var(--tl-font-mono); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--tl-muted); }
.tl-cover-lowdata { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 18px; padding: 5px 12px; border-radius: 999px; border: 1px solid var(--tl-card-border); color: var(--tl-muted); font-size: 12px; background: color-mix(in srgb, var(--tl-card) 60%, transparent); }
.tl-cta {
  display: inline-flex; align-items: center; gap: 12px;
  padding: 15px 28px; border: none; border-radius: 999px;
  background: var(--tl-fg); color: var(--tl-bg);
  font-size: 15px; font-weight: 600; letter-spacing: .02em; cursor: pointer;
  box-shadow: 0 20px 46px -22px var(--tl-glow);
  transition: transform .28s var(--tl-ease), box-shadow .28s;
}
.tl-cta:hover { transform: translateY(-2px) scale(1.012); box-shadow: 0 28px 56px -20px var(--tl-glow); }
.tl-cta-arrow { display: inline-block; animation: tl-nudge 1.7s ease-in-out infinite; }
@keyframes tl-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(6px); } }
.tl-cover-threads { position: absolute; z-index: 0; right: -6%; top: 50%; width: min(48vw, 660px); height: 86%; transform: translateY(-50%); pointer-events: none; opacity: .85; }
.tl-root[data-theme="gallery"] .tl-cover-threads { opacity: .35; }
.tl-thread-draw { transform-box: fill-box; transform-origin: left center; animation: tl-thread 1.2s var(--tl-ease-out) both; animation-delay: calc(var(--d, 0) * 150ms + 280ms); }
@keyframes tl-thread { from { opacity: 0; transform: scaleX(0) translateY(14px); } to { opacity: 1; transform: none; } }

/* ---------- numbers ---------- */
.tl-numbers { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: minmax(0, auto); gap: clamp(10px, 1.3vw, 18px); }
.tl-metric {
  position: relative; overflow: hidden;
  padding: clamp(16px, 2vw, 28px);
  border-radius: var(--tl-radius);
  border: 1px solid var(--tl-card-border);
  background: var(--tl-card);
  box-shadow: var(--tl-shadow);
  backdrop-filter: var(--tl-card-blur);
  display: flex; flex-direction: column;
}
.tl-metric[data-anim] { opacity: 0; animation: tl-rise .8s var(--tl-ease-out) both; animation-delay: calc(var(--i, 0) * 90ms + 180ms); }
.tl-metric-label { display: flex; align-items: center; gap: 7px; font-family: var(--tl-font-mono); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--tl-muted); }
.tl-metric-label::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--tl-accent); flex: none; }
.tl-metric-num { font-family: var(--tl-font-display); font-weight: 600; font-variant-numeric: tabular-nums; font-size: clamp(32px, 4.4vw, 62px); line-height: .95; letter-spacing: -.035em; margin: 14px 0 8px; white-space: nowrap; }
.tl-metric[data-compact="true"] .tl-metric-num { font-size: clamp(24px, 3.4vw, 46px); letter-spacing: -.04em; }
.tl-metric-unit { font-size: 12.5px; color: var(--tl-muted); letter-spacing: .02em; }
.tl-metric.hero {
  grid-column: span 2; grid-row: span 2;
  min-height: clamp(210px, 34vh, 360px);
  justify-content: space-between;
  background: linear-gradient(145deg, var(--tl-card), color-mix(in srgb, var(--tl-accent) 14%, var(--tl-card)));
}
.tl-metric.hero .tl-metric-num { font-size: clamp(86px, 13vw, 178px); letter-spacing: -.06em; line-height: .82; margin: 18px 0 0; }
.tl-metric.hero .tl-metric-unit { font-size: 14px; }
.tl-metric.hero .tl-metric-label { font-size: 12px; }
.tl-metric-deco { position: absolute; right: -12%; bottom: -30%; width: 62%; aspect-ratio: 1; border-radius: 50%; border: 1px solid var(--tl-line); opacity: .55; pointer-events: none; }
.tl-metric-deco::after { content: ""; position: absolute; inset: 16%; border-radius: 50%; border: 1px dashed var(--tl-line); }
.tl-metric-deco.spin { animation: tl-spin 34s linear infinite; }
.tl-numbers-strip { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: clamp(12px, 1.8vh, 20px); align-items: center; }
.tl-numbers-strip span { font-size: 12.5px; color: var(--tl-muted); letter-spacing: .02em; }
.tl-numbers-strip b { color: var(--tl-fg); font-family: var(--tl-font-mono); font-weight: 600; font-size: 13px; margin-right: 4px; }
.tl-numbers-note { margin: clamp(12px, 2vh, 22px) 0 0; font-family: var(--tl-font-mono); font-size: 10.5px; letter-spacing: .08em; color: var(--tl-muted); opacity: .8; }

/* ---------- timeline ---------- */
.tl-timeline { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: clamp(20px, 3.4vw, 50px); align-items: end; }
.tl-bars { display: flex; align-items: stretch; gap: clamp(4px, .9vw, 12px); height: clamp(200px, 36vh, 360px); padding-top: 36px; }
.tl-bar-col { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; position: relative; }
.tl-bar-track { flex: 1 1 auto; width: 100%; display: flex; align-items: flex-end; min-height: 0; }
.tl-bar {
  width: 100%; min-height: 3px; height: calc(var(--h, 0) * 1%); position: relative;
  border-radius: 7px 7px 2px 2px;
  background: linear-gradient(180deg, var(--tl-accent2), var(--tl-accent));
  box-shadow: 0 0 26px -8px var(--tl-glow);
  transform-origin: bottom;
  animation: tl-bar-grow 1s var(--tl-ease-out) both;
  animation-delay: calc(var(--i, 0) * 52ms + 260ms);
}
.tl-bar-col[data-zero="true"] .tl-bar { opacity: .16; box-shadow: none; }
.tl-bar-col[data-peak="true"] .tl-bar { border-radius: 9px 9px 3px 3px; box-shadow: 0 0 34px -4px var(--tl-glow); }
.tl-bar-col[data-peak="true"]::before {
  content: ""; position: absolute; top: 0; left: 50%; width: 5px; height: 5px; margin-left: -2.5px; border-radius: 50%;
  background: var(--tl-accent2); box-shadow: 0 0 0 4px color-mix(in srgb, var(--tl-accent2) 25%, transparent);
  animation: tl-pulse 2.2s ease-in-out infinite;
}
@keyframes tl-pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: .45; } }
@keyframes tl-bar-grow { from { transform: scaleY(0); opacity: .1; } to { transform: scaleY(1); opacity: 1; } }
.tl-bar-month { font-family: var(--tl-font-mono); font-size: 11px; color: var(--tl-muted); letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.tl-bar-col[data-peak="true"] .tl-bar-month { color: var(--tl-fg); font-weight: 700; }
.tl-bar-tip {
  position: absolute; z-index: 3; bottom: calc(100% - 24px); left: 50%; transform: translateX(-50%) translateY(6px);
  padding: 4px 9px; border-radius: 8px; background: var(--tl-fg); color: var(--tl-bg);
  font-size: 11px; white-space: nowrap; opacity: 0; pointer-events: none;
  transition: opacity .2s, transform .2s;
}
.tl-bar-col:hover .tl-bar-tip, .tl-bar-col:focus-visible .tl-bar-tip { opacity: 1; transform: translateX(-50%); }
.tl-bar-col:focus-visible { outline: 2px solid var(--tl-accent); outline-offset: 3px; border-radius: 6px; }
.tl-timeline-side { display: flex; flex-direction: column; gap: 12px; padding-bottom: clamp(20px, 3vh, 34px); }
.tl-big-count { font-family: var(--tl-font-display); font-weight: 600; font-variant-numeric: tabular-nums; font-size: clamp(64px, 8.4vw, 124px); line-height: .84; letter-spacing: -.055em; }
.tl-big-count-sub { font-size: 12.5px; color: var(--tl-muted); letter-spacing: .1em; text-transform: uppercase; margin: 2px 0 10px; }
.tl-pill { display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; padding: 7px 13px; border-radius: 999px; border: 1px solid var(--tl-card-border); background: var(--tl-card); font-size: 12px; color: var(--tl-fg); }
.tl-pill b { color: var(--tl-accent); font-family: var(--tl-font-mono); }

/* ---------- achievements ---------- */
.tl-ach-grid { display: grid; grid-template-columns: 1.25fr 1fr 1fr; gap: clamp(10px, 1.3vw, 16px); perspective: 1400px; }
.tl-ach-card {
  position: relative; overflow: hidden;
  padding: clamp(14px, 1.6vw, 20px);
  border-radius: var(--tl-radius);
  border: 1px solid var(--tl-card-border);
  background: var(--tl-card);
  box-shadow: var(--tl-shadow);
  backdrop-filter: var(--tl-card-blur);
  display: flex; flex-direction: column;
  transform-style: preserve-3d;
  animation: tl-card-in .85s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 85ms + 160ms);
}
.tl-ach-card.tilt { transition: transform .2s ease-out; }
.tl-ach-card.tilt:hover { transform: perspective(1000px) rotateX(var(--tl-tilt-x, 0deg)) rotateY(var(--tl-tilt-y, 0deg)) translateY(-4px); }
.tl-ach-card.artifacts { grid-column: span 2; grid-row: span 2; }
.tl-ach-card::after {
  content: ""; position: absolute; inset: -40% -70%; pointer-events: none;
  background: linear-gradient(105deg, transparent 42%, color-mix(in srgb, var(--tl-accent) 20%, transparent) 50%, transparent 58%);
  transform: translateX(-80%) skewX(-10deg);
  animation: tl-shine 1.6s ease-out both;
  animation-delay: calc(var(--i, 0) * 85ms + 900ms);
}
@keyframes tl-card-in { from { opacity: 0; transform: translateY(46px) rotateX(9deg) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes tl-shine { 0% { transform: translateX(-80%) skewX(-10deg); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateX(120%) skewX(-10deg); opacity: 0; } }
.tl-ach-icon { width: 30px; height: 30px; border-radius: calc(var(--tl-radius) * .8); display: inline-flex; align-items: center; justify-content: center; color: var(--tl-accent); background: color-mix(in srgb, var(--tl-accent) 12%, transparent); margin-bottom: 8px; }
.tl-ach-title { margin: 0 0 7px; font-family: var(--tl-font-mono); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--tl-muted); }
.tl-ach-value { display: flex; align-items: baseline; gap: 8px; font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(26px, 3vw, 42px); line-height: .95; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.tl-ach-unit { font-family: var(--tl-font-body); font-size: 11.5px; font-weight: 400; color: var(--tl-muted); letter-spacing: .04em; }
.tl-ach-detail { margin: 8px 0 0; font-size: 12.5px; line-height: 1.6; color: var(--tl-muted); }
.tl-ach-card.artifacts .tl-ach-value { font-size: clamp(42px, 5vw, 72px); letter-spacing: -.045em; }
.tl-ach-artifacts { display: flex; flex-direction: column; gap: 5px; margin-top: 10px; }
.tl-ach-artifact { display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-radius: calc(var(--tl-radius) * .6); background: color-mix(in srgb, var(--tl-fg) 5%, transparent); font-size: 12.5px; animation: tl-fade-up .65s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 70ms + 520ms); }
.tl-ach-artifact .rank { font-family: var(--tl-font-mono); font-size: 10px; color: var(--tl-muted); width: 14px; flex: none; }
.tl-ach-artifact .name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--tl-font-mono); font-size: 11.5px; letter-spacing: -.01em; }
.tl-ach-artifact .edits { flex: none; font-size: 11px; color: var(--tl-muted); }
.tl-ach-more { margin-top: 2px; font-size: 11px; color: var(--tl-muted); }
.tl-ach-badge {
  position: absolute; top: 16px; right: 16px;
  width: 78px; height: 78px; border-radius: 50%;
  border: 2px solid var(--tl-accent); color: var(--tl-accent);
  display: flex; align-items: center; justify-content: center; text-align: center;
  font-size: 11px; font-weight: 700; line-height: 1.3; letter-spacing: .04em;
  transform: rotate(8deg);
  animation: tl-stamp .9s var(--tl-ease-out) backwards;
  animation-delay: 620ms;
  background: color-mix(in srgb, var(--tl-accent) 6%, transparent);
}

/* ---------- records ---------- */
.tl-records { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: clamp(10px, 1.5vw, 20px); perspective: 1200px; }
.tl-record {
  position: relative; min-height: clamp(170px, 24vh, 220px);
  padding: clamp(16px, 1.9vw, 24px);
  border-radius: var(--tl-radius);
  border: 1px solid var(--tl-card-border);
  background: linear-gradient(160deg, var(--tl-card), color-mix(in srgb, var(--tl-accent) 7%, var(--tl-card)));
  box-shadow: var(--tl-shadow);
  backdrop-filter: var(--tl-card-blur);
  display: flex; flex-direction: column; justify-content: space-between;
  transform-style: preserve-3d;
  animation: tl-flip-in .9s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 105ms + 180ms);
  transition: transform .25s var(--tl-ease);
}
.tl-record:hover { transform: translateY(-4px); }
@keyframes tl-flip-in { from { opacity: 0; transform: rotateY(-92deg) translateY(18px); } to { opacity: 1; transform: rotateY(0) translateY(0); } }
.tl-record-kicker { font-family: var(--tl-font-mono); font-size: 10.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--tl-muted); }
.tl-record-main { font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(27px, 3.2vw, 44px); letter-spacing: -.025em; line-height: 1.02; margin: 12px 0 8px; overflow-wrap: anywhere; }
.tl-record-main .small { font-size: .58em; letter-spacing: 0; color: var(--tl-muted); font-family: var(--tl-font-body); font-weight: 400; margin-left: 6px; }
.tl-record-main.tl-record-compact { font-size: clamp(22px, 2.7vw, 36px); line-height: 1.08; white-space: nowrap; overflow-wrap: normal; }
.tl-record-detail { font-size: 12px; line-height: 1.55; color: var(--tl-muted); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.tl-clock { position: absolute; top: 14px; right: 14px; width: 54px; height: 54px; opacity: .9; }
.tl-clock-dial { fill: none; stroke: var(--tl-line); stroke-width: 1.4; }
.tl-clock-tick { stroke: var(--tl-muted); stroke-linecap: round; }
.tl-clock-hand { stroke: var(--tl-accent); stroke-width: 2.2; stroke-linecap: round; transform-origin: 27px 27px; animation: tl-hand 1.1s var(--tl-ease-out) both; animation-delay: 420ms; }
@keyframes tl-hand { from { transform: rotate(-140deg); } to { transform: rotate(var(--angle, 0deg)); } }
.tl-clock-sec { stroke: var(--tl-accent2); stroke-width: 1; stroke-linecap: round; opacity: .7; transform-origin: 27px 27px; animation: tl-spin 22s linear infinite; }

/* ---------- tools ---------- */
.tl-tools-layout { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(20px, 3.4vw, 50px); align-items: start; }
.tl-subhead { margin: 0 0 14px; font-family: var(--tl-font-mono); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--tl-muted); }
.tl-tool-row { display: grid; grid-template-columns: 22px minmax(74px, 130px) minmax(0, 1fr) 62px; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--tl-line); }
.tl-tool-row:last-child { border-bottom: none; }
.tl-tool-rank { font-family: var(--tl-font-mono); font-size: 10.5px; color: var(--tl-muted); }
.tl-tool-name { font-size: 13.5px; font-weight: 600; letter-spacing: .01em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-tool-track { height: 8px; border-radius: 999px; overflow: hidden; background: color-mix(in srgb, var(--tl-fg) 7%, transparent); }
.tl-tool-fill { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--tl-accent), var(--tl-accent2)); transform-origin: left; animation: tl-bar-x .95s var(--tl-ease-out) both; animation-delay: calc(var(--i, 0) * 80ms + 260ms); }
@keyframes tl-bar-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.tl-tool-count { font-family: var(--tl-font-mono); font-size: 11.5px; color: var(--tl-muted); text-align: right; font-variant-numeric: tabular-nums; }
.tl-workspace { display: flex; align-items: center; gap: 11px; padding: 11px 14px; margin-bottom: 8px; border-radius: calc(var(--tl-radius) * .7); border: 1px solid var(--tl-card-border); background: var(--tl-card); box-shadow: var(--tl-shadow); animation: tl-fade-up .7s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 80ms + 260ms); }
.tl-workspace-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tl-accent); flex: none; }
.tl-workspace-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13.5px; font-weight: 600; }
.tl-workspace-count { font-family: var(--tl-font-mono); font-size: 11.5px; color: var(--tl-muted); white-space: nowrap; }
.tl-model-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 16px; }
.tl-model-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--tl-card-border); background: color-mix(in srgb, var(--tl-card) 70%, transparent); font-size: 11.5px; color: var(--tl-fg); }
.tl-model-chip b { font-family: var(--tl-font-mono); font-weight: 600; color: var(--tl-accent); }
.tl-donut-wrap { display: flex; align-items: center; gap: clamp(14px, 2vw, 26px); margin-bottom: 8px; }
.tl-donut { position: relative; width: clamp(96px, 10vw, 132px); height: clamp(96px, 10vw, 132px); flex: none; }
.tl-donut svg { display: block; width: 100%; height: 100%; transform: rotate(-90deg); }
.tl-donut-circle { fill: none; stroke: color-mix(in srgb, var(--tl-fg) 7%, transparent); stroke-width: 8; }
.tl-donut-seg { fill: none; stroke: var(--tl-accent); stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 1.1s var(--tl-ease-out); }
.tl-donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; line-height: 1.15; }
.tl-donut-center b { font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(20px, 2.2vw, 28px); letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.tl-donut-center span { font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--tl-muted); }
.tl-donut-legend { font-size: 12px; color: var(--tl-muted); line-height: 1.8; }
.tl-donut-legend b { color: var(--tl-fg); font-weight: 600; }

/* ---------- persona ---------- */
.tl-persona { display: flex; flex-direction: column; align-items: center; text-align: center; gap: clamp(12px, 2.2vh, 26px); position: relative; }
.tl-seal { position: relative; width: clamp(168px, 19vw, 236px); height: clamp(168px, 19vw, 236px); display: grid; place-items: center; animation: tl-stamp 1.05s var(--tl-ease-out) both; animation-delay: 180ms; }
.tl-seal-ring { position: absolute; inset: 0; animation: tl-spin 30s linear infinite; }
.tl-seal-core { position: relative; width: 60%; aspect-ratio: 1; height: auto; border-radius: 50%; border: 2px solid var(--tl-accent); color: var(--tl-accent); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-family: var(--tl-font-display); font-weight: 700; letter-spacing: .1em; font-size: clamp(13px, 1.4vw, 17px); background: color-mix(in srgb, var(--tl-accent) 7%, transparent); }
.tl-seal-core small { font-family: var(--tl-font-mono); font-size: 8.5px; font-weight: 400; letter-spacing: .18em; opacity: .8; }
@keyframes tl-stamp { 0% { opacity: 0; transform: scale(2.1) rotate(-18deg); } 62% { opacity: 1; } 100% { opacity: 1; transform: scale(1) rotate(-6deg); } }
.tl-persona-title { margin: 0; font-family: var(--tl-font-display); font-size: clamp(42px, 6.6vw, 92px); font-weight: 600; letter-spacing: .04em; line-height: 1.05; animation: tl-title-in 1s var(--tl-ease-out) both; animation-delay: 460ms; }
@keyframes tl-title-in { from { opacity: 0; letter-spacing: .32em; transform: translateY(18px); } to { opacity: 1; letter-spacing: .04em; transform: none; } }
.tl-persona-comment { margin: 0; max-width: 30em; font-size: clamp(15px, 1.6vw, 20px); line-height: 1.7; }
.tl-persona-note { margin: 0; font-family: var(--tl-font-mono); font-size: 10.5px; letter-spacing: .12em; color: var(--tl-muted); text-transform: uppercase; }
.tl-persona-traits { display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; }

/* ---------- closing ---------- */
.tl-closing { position: relative; text-align: center; }
.tl-closing-title { margin: 0 0 18px; font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(42px, 6.2vw, 90px); letter-spacing: -.025em; line-height: 1.08; text-wrap: balance; }
.tl-closing-summary { margin: 0 auto 32px; max-width: 38em; font-size: clamp(14px, 1.4vw, 17px); line-height: 1.75; color: var(--tl-muted); }
.tl-closing-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
.tl-action { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--tl-card-border); background: var(--tl-card); color: var(--tl-fg); font-size: 13px; font-weight: 600; cursor: pointer; box-shadow: var(--tl-shadow); transition: transform .22s var(--tl-ease), box-shadow .22s; }
.tl-action.primary { background: var(--tl-fg); color: var(--tl-bg); border-color: transparent; }
.tl-action:hover:not(:disabled) { transform: translateY(-2px); }
.tl-action:disabled { opacity: .55; cursor: progress; }
.tl-closing-foot { margin: 28px 0 0; font-family: var(--tl-font-mono); font-size: 10.5px; letter-spacing: .08em; color: var(--tl-muted); }
.tl-particles { position: absolute; inset: -15%; pointer-events: none; z-index: -1; overflow: hidden; }
.tl-particle { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: var(--tl-accent); opacity: .5; animation: tl-float 9s ease-in-out infinite alternate; animation-delay: calc(var(--i, 0) * -1.35s); }
@keyframes tl-float { from { opacity: .15; transform: translate(0, 8px) scale(.7); } to { opacity: .75; transform: translate(var(--dx, 0px), var(--dy, -20px)) scale(1.2); } }
.tl-closing-again { display: inline-flex; align-items: center; align-self: center; gap: 6px; margin-top: 18px; background: none; border: none; padding: 4px 8px; font-size: 12px; color: var(--tl-muted); cursor: pointer; text-decoration: underline; text-underline-offset: 4px; }
.tl-closing-again:hover { color: var(--tl-fg); }

/* ---------- empty ---------- */
.tl-empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px; }
.tl-empty-year { font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(120px, 22vw, 260px); letter-spacing: -.05em; line-height: .85; color: var(--tl-accent); opacity: .22; }
.tl-empty-title { margin: 0; font-family: var(--tl-font-display); font-size: clamp(24px, 3vw, 38px); font-weight: 600; letter-spacing: -.01em; }
.tl-empty-body { margin: 0; max-width: 28em; font-size: 14px; line-height: 1.7; color: var(--tl-muted); }

/* ---------- navigation ---------- */
.tl-nav { position: absolute; right: clamp(4px, 1.8vw, 20px); top: 50%; transform: translateY(-50%); z-index: 5; display: flex; flex-direction: column; gap: 2px; }
.tl-nav button { position: relative; width: 24px; height: 24px; padding: 0; border: none; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.tl-nav button::before { content: ""; display: block; width: 9px; height: 9px; border-radius: 50%; border: 1px solid var(--tl-muted); background: transparent; transition: transform .3s var(--tl-ease), background .3s, border-color .3s, box-shadow .3s; }
.tl-nav button[aria-current="true"]::before { background: var(--tl-accent); border-color: var(--tl-accent); transform: scale(1.4); box-shadow: 0 0 0 4px color-mix(in srgb, var(--tl-accent) 22%, transparent); }
.tl-nav-label { position: absolute; right: 18px; top: 50%; transform: translateY(-50%) translateX(6px); opacity: 0; white-space: nowrap; padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--tl-bg) 88%, transparent); font-size: 11px; letter-spacing: .08em; color: var(--tl-muted); pointer-events: none; transition: opacity .2s, transform .2s; }
.tl-nav button:hover .tl-nav-label, .tl-nav button:focus-visible .tl-nav-label, .tl-nav button[aria-current="true"] .tl-nav-label { opacity: 1; transform: translateY(-50%); }
.tl-bottombar { position: relative; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px clamp(16px, 3.6vw, 42px) 18px; }
.tl-arrow-btn { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 17px; border-radius: 999px; border: 1px solid var(--tl-card-border); background: color-mix(in srgb, var(--tl-card) 68%, transparent); backdrop-filter: var(--tl-card-blur); color: var(--tl-fg); font-size: 12.5px; cursor: pointer; transition: transform .22s var(--tl-ease), border-color .22s, background .22s; }
.tl-arrow-btn:hover:not(:disabled) { transform: translateY(-1px); border-color: var(--tl-accent); background: var(--tl-card); }
.tl-arrow-btn:disabled { opacity: .32; cursor: default; }
.tl-scene-counter { font-family: var(--tl-font-mono); font-size: 11.5px; letter-spacing: .16em; color: var(--tl-muted); font-variant-numeric: tabular-nums; }

.tl-toast { position: fixed; left: 50%; bottom: 86px; z-index: 20; padding: 10px 18px; border-radius: 999px; background: var(--tl-fg); color: var(--tl-bg); font-size: 12.5px; opacity: 0; pointer-events: none; transform: translateX(-50%) translateY(8px); transition: opacity .25s, transform .25s; }
.tl-toast[data-show="true"] { opacity: 1; transform: translateX(-50%); }

/* ---------- reduced / skipped motion ---------- */
.tl-root[data-skip="1"] *, .tl-root[data-skip="1"] *::before, .tl-root[data-skip="1"] *::after {
  animation: none !important;
  transition: none !important;
}
.tl-root[data-skip="1"] .tl-anim, .tl-root[data-skip="1"] .tl-metric[data-anim] { opacity: 1; }

/* ---------- export sheet ---------- */
.tl-export-host { position: fixed; left: -20000px; top: 0; width: 1080px; z-index: -1; pointer-events: none; }
.tl-export-root { position: relative; width: 1080px; overflow: hidden; background: var(--tl-bg); color: var(--tl-fg); font-family: var(--tl-font-body); isolation: isolate; }
.tl-export-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; background:
  radial-gradient(60% 320px at 88% 2%, color-mix(in srgb, var(--tl-accent) 18%, transparent), transparent 72%),
  radial-gradient(50% 360px at 4% 34%, color-mix(in srgb, var(--tl-accent2) 14%, transparent), transparent 72%),
  radial-gradient(60% 340px at 92% 74%, color-mix(in srgb, var(--tl-accent) 10%, transparent), transparent 72%); }
.tl-export-root *, .tl-export-root *::before, .tl-export-root *::after { box-sizing: border-box; animation: none !important; transition: none !important; }
.tl-export-root .tl-anim, .tl-export-root .tl-metric[data-anim] { opacity: 1 !important; }
.tl-export-scene { position: relative; z-index: 1; min-height: 860px; padding: 72px 76px; display: flex; flex-direction: column; justify-content: center; border-bottom: 1px solid var(--tl-line); overflow: hidden; }
.tl-export-root .tl-records { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.tl-export-scene .tl-cover, .tl-export-scene .tl-scene-head { position: relative; z-index: 1; }
.tl-export-root .tl-year { font-size: 240px; margin-bottom: 30px; }
.tl-export-root .tl-cover-tagline { font-size: 26px; max-width: 30em; }
.tl-export-root .tl-eyebrow { font-size: 14px; }
.tl-export-root .tl-scene-title { font-size: 54px; }
.tl-export-root .tl-scene-sub { font-size: 17px; }
.tl-export-root .tl-metric.hero .tl-metric-num { font-size: 150px; }
.tl-export-root .tl-metric-num { font-size: 52px; }
.tl-export-root .tl-metric { min-height: 150px; padding: 24px; }
.tl-export-root .tl-metric.hero { min-height: 340px; }
.tl-export-root .tl-big-count { font-size: 112px; }
.tl-export-root .tl-bars { height: 330px; }
.tl-export-root .tl-ach-card.artifacts .tl-ach-value { font-size: 78px; }
.tl-export-root .tl-ach-value { font-size: 44px; }
.tl-export-root .tl-record-main { font-size: 40px; }
.tl-export-root .tl-record { min-height: 210px; }
.tl-export-root .tl-seal { width: 232px; height: 232px; }
.tl-export-root .tl-persona-title { font-size: 86px; }
.tl-export-root .tl-closing-title { font-size: 78px; }
.tl-export-root .tl-cover-threads { width: 560px; }
.tl-export-root .tl-export-foot { display: flex; justify-content: space-between; gap: 16px; padding: 22px 76px; font-family: var(--tl-font-mono); font-size: 12px; letter-spacing: .06em; color: var(--tl-muted); background: var(--tl-bg); }

@media (max-width: 900px) {
  .tl-numbers { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tl-metric.hero { grid-column: span 2; grid-row: span 1; min-height: 180px; }
  .tl-metric.hero .tl-metric-num { font-size: clamp(72px, 20vw, 120px); }
  .tl-timeline { grid-template-columns: 1fr; align-items: start; }
  .tl-timeline-side { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 12px; padding-bottom: 0; }
  .tl-big-count { font-size: clamp(48px, 12vw, 76px); }
  .tl-ach-grid { grid-template-columns: 1fr 1fr; }
  .tl-ach-card.artifacts { grid-column: span 2; grid-row: span 1; }
  .tl-tools-layout { grid-template-columns: 1fr; }
  .tl-nav { display: none; }
  .tl-theme-btn span.tl-theme-text { display: none; }
  .tl-theme-btn { padding: 7px 9px; }
  .tl-motion-btn span { display: none; }
}
@media (max-width: 620px) {
  .tl-stage { padding: 0 16px; }
  .tl-brand { display: none; }
  .tl-cover-threads { opacity: .25; right: -30%; width: 100vw; }
  .tl-ach-grid { grid-template-columns: 1fr; }
  .tl-ach-card.artifacts { grid-column: span 1; }
  .tl-records { grid-template-columns: 1fr; }
  .tl-record { min-height: 140px; }
  .tl-arrow-btn span { display: none; }
  .tl-bars { gap: 4px; height: 190px; }
  .tl-bar-month { font-size: 9.5px; }
}

/* ------------------------------------------------------------------ */
/* Threadline main page (uses the host DSH theme tokens)              */
/* ------------------------------------------------------------------ */
.tl-home { max-width: 1080px; margin: 0 auto; padding: clamp(22px, 4vw, 52px) clamp(18px, 3vw, 40px) 60px; color: var(--dsw-alias-label-primary); }
.tl-home-eyebrow { display: inline-flex; align-items: center; gap: 9px; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); margin: 0 0 16px; }
.tl-home-eyebrow svg { color: var(--dsw-alias-brand-primary); }
.tl-home-title { margin: 0 0 12px; font-size: clamp(30px, 4vw, 46px); line-height: 1.16; font-weight: 650; letter-spacing: -.02em; text-wrap: balance; }
.tl-home-sub { margin: 0 0 30px; max-width: 40em; font-size: 15px; line-height: 1.75; color: var(--dsw-alias-label-secondary); }
.tl-thread-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 34px; padding: 0; list-style: none; }
.tl-thread-row li { display: inline-flex; align-items: center; gap: 8px; padding: 7px 13px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
.tl-thread-row li::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.tl-annual-card { position: relative; overflow: hidden; border-radius: 20px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); box-shadow: 0 30px 70px -50px rgba(0, 0, 0, .5); padding: clamp(22px, 3.2vw, 38px); }
.tl-annual-card::before { content: ""; position: absolute; width: 380px; height: 380px; right: -140px; top: -190px; border-radius: 50%; background: var(--dsw-alias-brand-primary); opacity: .12; filter: blur(40px); animation: tl-home-float 9s ease-in-out infinite alternate; }
@keyframes tl-home-float { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(-24px, 26px, 0) scale(1.12); } }
.tl-annual-top { position: relative; display: flex; align-items: flex-start; gap: 20px; flex-wrap: wrap; }
.tl-annual-year { font-size: clamp(58px, 8.6vw, 112px); font-weight: 650; line-height: .86; letter-spacing: -.055em; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }
.tl-annual-copy { flex: 1 1 260px; min-width: 0; padding-top: 4px; }
.tl-annual-kicker { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); margin: 0 0 8px; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); }
.tl-annual-heading { margin: 0 0 8px; font-size: clamp(18px, 2vw, 24px); font-weight: 620; letter-spacing: -.01em; }
.tl-annual-desc { margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--dsw-alias-label-secondary); max-width: 36em; }
.tl-annual-stats { position: relative; display: flex; flex-wrap: wrap; gap: 8px 26px; margin: 24px 0 0; padding: 16px 0 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.tl-annual-stat { display: flex; align-items: baseline; gap: 7px; }
.tl-annual-stat b { font-size: 20px; font-weight: 650; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.tl-annual-stat span { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tl-annual-actions { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 22px; }
.tl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 18px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-size: 13.5px; font-weight: 550; cursor: pointer; transition: transform .18s ease, background .18s ease, border-color .18s ease; }
.tl-btn:hover:not(:disabled) { transform: translateY(-1px); background: var(--dsw-alias-bg-layer-1); border-color: var(--dsw-alias-brand-primary); }
.tl-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.tl-btn.primary { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); border-color: transparent; }
.tl-btn.primary:hover:not(:disabled) { background: var(--dsw-alias-label-primary); opacity: .9; }
.tl-btn:disabled { opacity: .55; cursor: progress; }
.tl-annual-meta { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tl-annual-error { margin: 14px 0 0; padding: 10px 13px; border-radius: 10px; border: 1px solid var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); font-size: 12.5px; line-height: 1.6; }
.tl-scan { position: relative; margin-top: 22px; padding: 16px; border-radius: 14px; background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); }
.tl-scan-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; font-size: 13px; }
.tl-scan-spinner { width: 15px; height: 15px; color: var(--dsw-alias-brand-primary); animation: tl-home-spin 1.1s linear infinite; flex: none; }
@keyframes tl-home-spin { to { transform: rotate(360deg); } }
.tl-scan-track { height: 5px; border-radius: 999px; background: var(--dsw-alias-border-l1); overflow: hidden; }
.tl-scan-fill { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--dsw-alias-state-success-primary)); transform-origin: left; transition: transform .35s ease; transform: scaleX(var(--p, 0)); }
.tl-scan-meta { display: flex; justify-content: space-between; gap: 14px; margin-top: 9px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.tl-home-privacy { display: flex; align-items: center; gap: 8px; margin-top: 22px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tl-home-privacy svg { flex: none; opacity: .8; }
.tl-home-note { margin: 16px 0 0; font-size: 12px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }

/* settings section */
.tl-settings { max-width: 760px; margin: 0 auto; padding: 26px clamp(18px, 3vw, 40px) 60px; color: var(--dsw-alias-label-primary); }
.tl-settings h2 { margin: 0 0 8px; font-size: 22px; font-weight: 620; letter-spacing: -.01em; }
.tl-settings-desc { margin: 0 0 24px; font-size: 13px; color: var(--dsw-alias-label-secondary); line-height: 1.7; }
.tl-field { padding: 16px 0; border-top: 1px solid var(--dsw-alias-border-l1); display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
.tl-field-label { font-size: 13.5px; font-weight: 550; margin: 0 0 4px; }
.tl-field-help { margin: 0; font-size: 12px; line-height: 1.65; color: var(--dsw-alias-label-secondary); max-width: 34em; }
.tl-field-control { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tl-select, .tl-input { height: 36px; padding: 0 11px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; }
.tl-select:focus-visible, .tl-input:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.tl-chip-btn { height: 34px; padding: 0 13px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-size: 12px; cursor: pointer; }
.tl-chip-btn[aria-pressed="true"] { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); border-color: transparent; }
.tl-switch-btn { height: 28px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); font-size: 12px; cursor: pointer; color: var(--dsw-alias-label-primary); }
.tl-switch-btn[aria-pressed="true"] { background: var(--dsw-alias-state-success-primary); border-color: transparent; color: #fff; }
.tl-settings-status { margin: 18px 0 0; font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
.tl-settings-status.error { color: var(--dsw-alias-state-error-primary); }
.tl-settings-foot { margin: 26px 0 0; padding-top: 16px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 12px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }
.tl-settings-section { margin-top: 32px; padding-top: 22px; border-top: 1px solid var(--dsw-alias-border-l1); }
.tl-settings-section h3 { margin: 0 0 5px; font-size: 15px; font-weight: 620; letter-spacing: -.01em; }
.tl-settings-section h4 { margin: 0 0 8px; font-size: 13px; font-weight: 600; }
.tl-quick-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
.tl-quick-card { min-width: 0; display: flex; flex-direction: column; gap: 5px; padding: 13px 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.tl-quick-label { font-size: 11.5px; line-height: 1.3; color: var(--dsw-alias-label-secondary); }
.tl-quick-value { font-size: 21px; line-height: 1.15; font-weight: 650; letter-spacing: -.02em; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.tl-quick-detail { overflow: hidden; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); white-space: nowrap; text-overflow: ellipsis; }
.tl-about-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
.tl-about-card { min-width: 0; padding: 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.tl-about-card p { margin: 4px 0; font-size: 12px; line-height: 1.65; color: var(--dsw-alias-label-secondary); }
.tl-about-card a { color: var(--dsw-alias-brand-primary); text-decoration: none; }
.tl-about-card a:hover { text-decoration: underline; }
.tl-about-card .tl-btn { margin-top: 10px; }
.tl-about-links { display: flex; flex-direction: column; gap: 5px; margin: 0; padding: 0; list-style: none; font-size: 12.5px; line-height: 1.5; }
.tl-about-links li { min-width: 0; }
.tl-about-url { display: block; overflow-wrap: anywhere; margin-top: 1px; font-size: 10.5px; color: var(--dsw-alias-label-secondary); }
.tl-update-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 5px 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tl-update-row code { font-size: 12px; color: var(--dsw-alias-label-primary); }
.tl-update-ok { color: var(--dsw-alias-state-success-primary) !important; }
.tl-update-error { color: var(--dsw-alias-state-error-primary) !important; }
.tl-about-credit { padding: 8px 10px; border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent); font-size: 11px !important; line-height: 1.6 !important; }
.tl-about-subtitle { margin-top: 12px !important; font-weight: 550; color: var(--dsw-alias-label-primary) !important; }
.tl-about-hint { font-size: 11.5px !important; opacity: .8; }
.tl-about-copyright { margin-top: 18px; padding-top: 12px; text-align: center; border-top: 1px solid var(--dsw-alias-border-l1); }
@media (max-width: 720px) { .tl-quick-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tl-about-grid { grid-template-columns: 1fr; } }
@media (max-width: 420px) { .tl-quick-grid { grid-template-columns: 1fr; } }

/* ------------------------------------------------------------------ */
/* Motion pack: rich entrances, ambient micro-animations, hover feel   */
/* ------------------------------------------------------------------ */

/* Entrance fill switches to backwards so hover transforms still work after an entrance ends. */
.tl-anim { opacity: 1; animation-fill-mode: backwards; }
.tl-metric[data-anim] { opacity: 1; animation-fill-mode: backwards; }
.tl-bar { animation-fill-mode: backwards; }
.tl-tool-fill { animation-fill-mode: backwards; }

.tl-char {
  display: inline-block; white-space: pre;
  animation: tl-char-in .62s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--ci, 0) * var(--cd, 14ms) + var(--cb, 0ms));
  will-change: transform, opacity;
}
@keyframes tl-char-in {
  from { opacity: 0; transform: translateY(.58em) rotateX(-52deg); }
  to { opacity: 1; transform: none; }
}

/* cover atmosphere */
.tl-year { position: relative; isolation: isolate; }
.tl-year-glow {
  position: absolute; left: 6%; top: 14%; width: 64%; height: 66%;
  border-radius: 50%; z-index: -1; pointer-events: none;
  background: radial-gradient(circle, color-mix(in srgb, var(--tl-accent) 34%, transparent), transparent 68%);
  filter: blur(36px); opacity: .55;
  animation: tl-breathe 7.5s ease-in-out infinite;
}
@keyframes tl-breathe {
  0%, 100% { opacity: .42; transform: scale(.94); }
  50% { opacity: .72; transform: scale(1.08); }
}
.tl-cover-dust { position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.tl-dust {
  position: absolute; width: var(--s, 3px); height: var(--s, 3px); border-radius: 50%;
  background: var(--tl-accent); opacity: .3;
  animation: tl-dust-float var(--dur, 10s) ease-in-out infinite alternate;
  animation-delay: calc(var(--i, 0) * -1.15s);
}
@keyframes tl-dust-float {
  from { opacity: .06; transform: translate(0, 10px) scale(.65); }
  to { opacity: .55; transform: translate(var(--dx, 0px), var(--dy, -20px)) scale(1.25); }
}

/* CTA sheen + halo */
.tl-cta {
  position: relative;
  background-image:
    linear-gradient(100deg, transparent 34%, color-mix(in srgb, var(--tl-bg) 42%, transparent) 50%, transparent 66%),
    linear-gradient(var(--tl-fg), var(--tl-fg));
  background-size: 230% 100%, 100% 100%;
  background-position: 140% 0, 0 0;
}
.tl-cta.tl-anim {
  animation: tl-rise .8s var(--tl-ease-out) backwards, tl-cta-sheen 4.6s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * 80ms + 120ms), 1.6s;
}
@keyframes tl-cta-sheen {
  0%, 58% { background-position: 140% 0, 0 0; }
  100% { background-position: -70% 0, 0 0; }
}
.tl-cta::after {
  content: ""; position: absolute; inset: -3px; border-radius: inherit;
  border: 1px solid var(--tl-accent); opacity: 0; pointer-events: none;
  animation: tl-cta-ring 3.6s ease-out infinite; animation-delay: 1.7s;
}
@keyframes tl-cta-ring {
  0% { opacity: .5; transform: scale(.98); }
  65%, 100% { opacity: 0; transform: scale(1.16); }
}
.tl-cta:active { transform: translateY(0) scale(.97); }
.tl-cta:hover .tl-cta-arrow { animation-duration: .85s; }

/* controls feedback */
.tl-root button { -webkit-tap-highlight-color: transparent; }
.tl-arrow-btn, .tl-action, .tl-icon-btn, .tl-theme-btn { transition-property: transform, background, border-color, color, box-shadow; }
.tl-arrow-btn:active:not(:disabled), .tl-action:active:not(:disabled), .tl-icon-btn:active, .tl-theme-btn:active { transform: scale(.96); }
.tl-arrow-btn svg { transition: transform .25s var(--tl-ease); }
.tl-arrow-btn:last-child:hover:not(:disabled) svg { transform: translateX(3px); }
.tl-arrow-btn:first-child:hover:not(:disabled) svg { transform: translateX(-3px); }
.tl-theme-btn .tl-swatch { transition: transform .45s cubic-bezier(.34, 1.56, .64, 1); }
.tl-theme-btn[aria-pressed="true"] .tl-swatch { transform: rotate(180deg) scale(1.18); }
.tl-icon-btn:hover svg { animation: tl-icon-wiggle .55s var(--tl-ease-out); }
@keyframes tl-icon-wiggle {
  0% { transform: rotate(0deg); }
  40% { transform: rotate(-12deg) scale(1.08); }
  75% { transform: rotate(8deg); }
  100% { transform: rotate(0deg); }
}
.tl-nav button[aria-current="true"]::after {
  content: ""; position: absolute; inset: 2px; border-radius: 50%;
  border: 1px solid var(--tl-accent); opacity: 0; pointer-events: none;
  animation: tl-dot-pulse 2.6s ease-out infinite;
}
@keyframes tl-dot-pulse {
  0% { opacity: .55; transform: scale(.55); }
  70%, 100% { opacity: 0; transform: scale(1.35); }
}
.tl-nav button:hover::before { transform: scale(1.25); border-color: var(--tl-accent); }
.tl-progress-fill { position: relative; overflow: hidden; }
.tl-progress-fill::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 70px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, #fff 55%, transparent), transparent);
  animation: tl-progress-sheen 2.8s ease-in-out infinite;
}
@keyframes tl-progress-sheen {
  from { transform: translateX(-90px); }
  to { transform: translateX(110vw); }
}
.tl-toast[data-show="true"] { animation: tl-toast-pop .34s cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes tl-toast-pop {
  from { opacity: 0; transform: translateX(-50%) translateY(12px) scale(.9); }
  to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
}
.tl-theme-wash {
  position: absolute; inset: 0; z-index: 4; pointer-events: none; opacity: 0;
  background: radial-gradient(80% 70% at 85% 4%, color-mix(in srgb, var(--tl-accent) 30%, transparent), transparent 62%);
  animation: tl-theme-wash .9s var(--tl-ease-out) both;
}
@keyframes tl-theme-wash {
  from { opacity: .7; transform: scale(1.06); }
  to { opacity: 0; transform: scale(1); }
}

/* numbers: hover lift + periodic sheen + breathing dots */
.tl-metric { transition: transform .38s var(--tl-ease), box-shadow .38s var(--tl-ease), border-color .38s; }
.tl-metric:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--tl-accent) 44%, var(--tl-card-border));
  box-shadow: 0 32px 74px -34px var(--tl-glow);
}
.tl-metric::after {
  content: ""; position: absolute; inset: -40% -50%; pointer-events: none; opacity: 0;
  background: linear-gradient(106deg, transparent 42%, color-mix(in srgb, var(--tl-accent) 16%, transparent) 50%, transparent 58%);
  transform: translateX(-140%) skewX(-12deg);
  animation: tl-metric-sweep 6.4s ease-in-out infinite;
  animation-delay: calc(var(--i, 0) * 520ms + 2.4s);
}
@keyframes tl-metric-sweep {
  0%, 78% { transform: translateX(-140%) skewX(-12deg); opacity: 0; }
  84% { opacity: 1; }
  100% { transform: translateX(140%) skewX(-12deg); opacity: 0; }
}
.tl-metric-label::before { animation: tl-dot-breathe 3.4s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 420ms); }
@keyframes tl-dot-breathe {
  0%, 100% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 0 transparent; }
  50% { transform: scale(1.5); opacity: .65; box-shadow: 0 0 0 4px color-mix(in srgb, var(--tl-accent) 18%, transparent); }
}

/* timeline: auto-cycling highlight + label reveals */
.tl-bar-col[data-active="true"] .tl-bar { box-shadow: 0 0 36px -4px var(--tl-glow); }
.tl-bar-col[data-active="true"] .tl-bar-month { color: var(--tl-fg); font-weight: 700; }
.tl-bar-col[data-active="true"]::after {
  content: ""; position: absolute; top: 22px; left: 50%; width: 6px; height: 6px; margin-left: -3px;
  border-radius: 50%; background: var(--tl-accent2); pointer-events: none;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--tl-accent2) 22%, transparent);
  animation: tl-bob 1.5s ease-in-out infinite;
}
@keyframes tl-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}
.tl-bar-month { animation: tl-fade-up .55s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 52ms + 520ms); }
.tl-bar-col[data-zero="false"]:hover .tl-bar,
.tl-bar-col[data-active="true"]:hover .tl-bar { transform: scaleY(1.035); transition: transform .3s var(--tl-ease); }
.tl-timeline-side > * { animation: tl-rise .75s var(--tl-ease-out) backwards; }
.tl-timeline-side > :nth-child(1) { animation-delay: .24s; }
.tl-timeline-side > :nth-child(2) { animation-delay: .42s; }
.tl-timeline-side > :nth-child(3) { animation-delay: .54s; }
.tl-timeline-side > :nth-child(4) { animation-delay: .66s; }

/* achievements: spotlight, icon pop, badge glow */
.tl-ach-card.tilt::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: 0;
  background: radial-gradient(230px circle at var(--tl-mx, 50%) var(--tl-my, 50%), color-mix(in srgb, var(--tl-accent) 20%, transparent), transparent 70%);
  transition: opacity .3s; pointer-events: none;
}
.tl-ach-card.tilt:hover::before { opacity: 1; }
.tl-ach-card.tilt:hover {
  border-color: color-mix(in srgb, var(--tl-accent) 42%, var(--tl-card-border));
  box-shadow: 0 32px 72px -32px var(--tl-glow);
}
.tl-ach-card:hover .tl-ach-icon { animation: tl-icon-pop .55s var(--tl-ease-out); }
@keyframes tl-icon-pop {
  0% { transform: scale(1) rotate(0deg); }
  38% { transform: scale(1.2) rotate(-9deg); }
  70% { transform: scale(.96) rotate(4deg); }
  100% { transform: scale(1) rotate(0deg); }
}
.tl-ach-artifact { transition: transform .28s var(--tl-ease), background .28s; }
.tl-ach-artifact:hover { transform: translateX(6px); background: color-mix(in srgb, var(--tl-accent) 12%, transparent); }
.tl-ach-artifact:hover .edits { color: var(--tl-accent); }
.tl-ach-badge { animation: tl-stamp .9s var(--tl-ease-out) both, tl-badge-glow 3.8s ease-in-out 1.9s infinite; animation-delay: 620ms, 1.9s; }
.tl-ach-badge::before {
  content: ""; position: absolute; inset: -6px; border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--tl-accent) 55%, transparent);
  animation: tl-spin 16s linear infinite; pointer-events: none;
}
@keyframes tl-badge-glow {
  0%, 100% { box-shadow: 0 0 0 0 transparent; }
  50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--tl-accent) 14%, transparent); }
}

/* records: tilt + spotlight + icon wiggle */
.tl-record.tilt-record { overflow: hidden; transition: transform .22s ease-out, border-color .25s, box-shadow .25s; }
.tl-record.tilt-record:hover {
  transform: perspective(1000px) rotateX(var(--tl-tilt-x, 0deg)) rotateY(var(--tl-tilt-y, 0deg)) translateY(-4px);
  border-color: color-mix(in srgb, var(--tl-accent) 42%, var(--tl-card-border));
  box-shadow: 0 30px 66px -30px var(--tl-glow);
}
.tl-record.tilt-record::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: 0;
  background: radial-gradient(220px circle at var(--tl-mx, 50%) var(--tl-my, 50%), color-mix(in srgb, var(--tl-accent) 18%, transparent), transparent 70%);
  transition: opacity .3s; pointer-events: none;
}
.tl-record.tilt-record:hover::before { opacity: 1; }
.tl-record:hover .tl-record-kicker svg { animation: tl-icon-pop .5s var(--tl-ease-out); }

/* tools: rotating halo, bar tips, row feedback, chip pops */
.tl-donut { isolation: isolate; }
.tl-donut::before {
  content: ""; position: absolute; inset: -10%; border-radius: 50%; z-index: -1; pointer-events: none;
  background: conic-gradient(from 0deg, transparent 0 30%, color-mix(in srgb, var(--tl-accent) 40%, transparent) 42%, transparent 52% 80%, color-mix(in srgb, var(--tl-accent2) 30%, transparent) 88%, transparent 96%);
  filter: blur(9px); opacity: .6; animation: tl-spin 9s linear infinite;
}
.tl-tool-row { border-radius: 8px; transition: transform .25s var(--tl-ease), background .25s; }
.tl-tool-row:hover { transform: translateX(4px); background: color-mix(in srgb, var(--tl-fg) 4%, transparent); }
.tl-tool-row:hover .tl-tool-name { color: var(--tl-accent); }
.tl-tool-fill { position: relative; }
.tl-tool-fill::after {
  content: ""; position: absolute; top: 50%; right: 0; width: 6px; height: 6px; margin-top: -3px;
  border-radius: 50%; background: var(--tl-accent2); box-shadow: 0 0 10px 2px var(--tl-glow); opacity: 0;
  animation: tl-tip-glow 2.6s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 130ms + .9s);
}
@keyframes tl-tip-glow {
  0%, 100% { transform: scale(.6); opacity: 0; }
  50% { transform: scale(1.15); opacity: 1; }
}
.tl-workspace { transition: transform .25s var(--tl-ease), border-color .25s, background .25s; }
.tl-workspace:hover {
  transform: translateX(5px);
  border-color: color-mix(in srgb, var(--tl-accent) 40%, var(--tl-card-border));
  background: color-mix(in srgb, var(--tl-card) 80%, var(--tl-accent) 6%);
}
.tl-model-chip { animation: tl-pop-in .55s cubic-bezier(.34, 1.56, .64, 1) backwards; animation-delay: calc(var(--i, 0) * 80ms + 520ms); }
@keyframes tl-pop-in {
  from { opacity: 0; transform: translateY(8px) scale(.86); }
  to { opacity: 1; transform: none; }
}

/* persona: aura, halo ring, orbits, title glow, trait pops */
.tl-persona { position: relative; }
.tl-persona::before {
  content: ""; position: absolute; left: 50%; top: 38%; z-index: -1; pointer-events: none;
  width: min(64vw, 560px); height: min(64vw, 560px);
  margin-left: calc(min(64vw, 560px) / -2); margin-top: calc(min(64vw, 560px) / -2);
  border-radius: 50%; filter: blur(30px); opacity: .7;
  background: conic-gradient(from 0deg, transparent 0 16%, color-mix(in srgb, var(--tl-accent) 22%, transparent) 24%, transparent 32% 52%, color-mix(in srgb, var(--tl-accent2) 18%, transparent) 60%, transparent 68% 100%);
  animation: tl-spin 28s linear infinite;
}
.tl-seal::before {
  content: ""; position: absolute; inset: 7%; border-radius: 50%; border: 1px solid var(--tl-accent);
  opacity: 0; pointer-events: none; animation: tl-halo 3.6s ease-out 1.2s infinite;
}
@keyframes tl-halo {
  0% { opacity: .55; transform: scale(.86); }
  70%, 100% { opacity: 0; transform: scale(1.36); }
}
.tl-orbit { position: absolute; inset: 0; z-index: 2; pointer-events: none; animation: tl-spin var(--od, 14s) linear infinite; }
.tl-orbit i {
  position: absolute; top: 1%; left: 50%; width: 5px; height: 5px; margin-left: -2.5px; border-radius: 50%;
  background: var(--tl-accent); box-shadow: 0 0 10px 2px var(--tl-glow);
}
.tl-orbit-b { animation-direction: reverse; --od: 23s; }
.tl-orbit-b i { background: var(--tl-accent2); width: 4px; height: 4px; }
.tl-orbit-c { --od: 31s; }
.tl-orbit-c i { width: 3px; height: 3px; opacity: .75; }
.tl-persona-title { animation: tl-title-in 1s var(--tl-ease-out) backwards, tl-title-glow 4.8s ease-in-out 1.6s infinite; animation-delay: 460ms, 1.6s; }
@keyframes tl-title-glow {
  0%, 100% { text-shadow: 0 0 0 transparent; }
  50% { text-shadow: 0 0 34px color-mix(in srgb, var(--tl-accent) 48%, transparent); }
}
.tl-persona-traits .tl-pill { animation: tl-pop-in .6s cubic-bezier(.34, 1.56, .64, 1) backwards; }
.tl-persona-traits .tl-pill:nth-child(1) { animation-delay: .72s; }
.tl-persona-traits .tl-pill:nth-child(2) { animation-delay: .84s; }
.tl-persona-traits .tl-pill:nth-child(3) { animation-delay: .96s; }
.tl-persona-note { animation: tl-fade-up .7s var(--tl-ease-out) backwards; animation-delay: 1.08s; }

/* closing: soft aura, particle size variance, action sheen */
.tl-closing::before {
  content: ""; position: absolute; left: 50%; top: 44%; z-index: -1; pointer-events: none;
  width: min(78vw, 720px); height: min(78vw, 720px);
  margin-left: calc(min(78vw, 720px) / -2); margin-top: calc(min(78vw, 720px) / -2);
  border-radius: 50%; filter: blur(14px); opacity: .75;
  background: radial-gradient(circle, color-mix(in srgb, var(--tl-accent) 16%, transparent), transparent 66%);
  animation: tl-breathe 6.5s ease-in-out infinite;
}
.tl-particle { width: var(--sz, 4px); height: var(--sz, 4px); animation-duration: var(--dur, 9s); }
.tl-action { position: relative; overflow: hidden; }
.tl-action::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(105deg, transparent 28%, color-mix(in srgb, #fff 34%, transparent) 50%, transparent 72%);
  transform: translateX(-130%) skewX(-16deg); transition: transform .65s var(--tl-ease);
}
.tl-action:hover:not(:disabled)::before { transform: translateX(130%) skewX(-16deg); }
.tl-action svg { transition: transform .3s var(--tl-ease); }
.tl-action:hover:not(:disabled) svg { transform: scale(1.12) rotate(-4deg); }
.tl-closing-again:hover svg { animation: tl-spin .9s var(--tl-ease); }

/* extra micro-animations: scene accent line, thread twinkle, next-arrow nudge */
.tl-scene-head { position: relative; }
.tl-scene-head::before {
  content: ""; position: absolute; top: -16px; left: 0; width: 36px; height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, var(--tl-accent), transparent);
  transform-origin: left; animation: tl-line-in .8s var(--tl-ease-out) .12s backwards;
}
@keyframes tl-line-in {
  from { opacity: 0; transform: scaleX(0); }
  to { opacity: 1; transform: scaleX(1); }
}
.tl-thread-draw circle {
  transform-box: fill-box; transform-origin: center;
  animation: tl-twinkle 3.2s ease-in-out infinite;
  animation-delay: calc(var(--d, 0) * 420ms + .6s);
}
@keyframes tl-twinkle {
  0%, 100% { opacity: .35; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.3); }
}
.tl-bottombar .tl-arrow-btn:last-child:not(:disabled) svg { animation: tl-arrow-nudge 2.4s ease-in-out infinite; }
@keyframes tl-arrow-nudge {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(3px); }
}
.tl-theme-btn:hover { transform: translateY(-1px); }

/* export sheet: drop decorative pseudo-elements that would freeze mid-frame */
.tl-export-root .tl-metric::after,
.tl-export-root .tl-ach-card::after,
.tl-export-root .tl-ach-card.tilt::before,
.tl-export-root .tl-year-glow,
.tl-export-root .tl-cover-dust,
.tl-export-root .tl-orbit,
.tl-export-root .tl-theme-wash,
.tl-export-root .tl-progress { display: none !important; }
.tl-export-root .tl-persona::before,
.tl-export-root .tl-closing::before,
.tl-export-root .tl-seal::before,
.tl-export-root .tl-donut::before,
.tl-export-root .tl-tool-fill::after,
.tl-export-root .tl-ach-badge::before,
.tl-export-root .tl-cta::after { display: none !important; }

/* home page micro-animations */
.tl-home { --tl-ease: cubic-bezier(.22, .8, .24, 1); --tl-ease-out: cubic-bezier(.16, .84, .28, 1); }
.tl-home-eyebrow { animation: tl-home-in .6s var(--tl-ease-out) backwards; }
.tl-home-title { animation: tl-home-in .7s var(--tl-ease-out) .06s backwards; }
.tl-home-sub { animation: tl-home-in .7s var(--tl-ease-out) .12s backwards; }
@keyframes tl-home-in {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}
.tl-thread-row li { animation: tl-home-in .6s var(--tl-ease-out) backwards; }
.tl-thread-row li:nth-child(1) { animation-delay: .18s; }
.tl-thread-row li:nth-child(2) { animation-delay: .26s; }
.tl-thread-row li:nth-child(3) { animation-delay: .34s; }
.tl-thread-row li::before { animation: tl-dot-breathe 3s ease-in-out infinite; }
.tl-thread-row li:nth-child(2)::before { animation-delay: .5s; }
.tl-thread-row li:nth-child(3)::before { animation-delay: 1s; }
.tl-annual-card { animation: tl-home-in .8s var(--tl-ease-out) .2s backwards; }
.tl-annual-card::after {
  content: ""; position: absolute; inset: -30% -10%; pointer-events: none;
  background: linear-gradient(105deg, transparent 42%, color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent) 50%, transparent 58%);
  transform: translateX(-140%) skewX(-12deg);
  animation: tl-metric-sweep 7s ease-in-out 2s infinite;
}
.tl-annual-card > * { position: relative; z-index: 1; }
.tl-annual-year { animation: tl-home-year .9s var(--tl-ease-out) .28s backwards; }
@keyframes tl-home-year {
  from { opacity: 0; transform: translateY(26px) scale(.94); }
  to { opacity: 1; transform: none; }
}
.tl-btn svg { transition: transform .3s var(--tl-ease); }
.tl-btn:hover:not(:disabled) svg { transform: rotate(10deg) scale(1.1); }
.tl-btn:active:not(:disabled) { transform: scale(.97); }
.tl-scan-fill { position: relative; overflow: hidden; }
.tl-scan-fill::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 60px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .55), transparent);
  animation: tl-progress-sheen 1.4s linear infinite;
}
.tl-home[data-reduced="true"] *,
.tl-home[data-reduced="true"] *::before,
.tl-home[data-reduced="true"] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  .tl-home *, .tl-home *::before, .tl-home *::after { animation: none !important; transition: none !important; }
}
.tl-root[data-skip="1"] .tl-ach-card::after,
.tl-root[data-skip="1"] .tl-progress-fill::after,
.tl-home[data-reduced="true"] .tl-scan-fill::after { display: none !important; }
@media (prefers-reduced-motion: reduce) {
  .tl-home .tl-scan-fill::after { display: none; }
}

/* ------------------------------------------------------------------ */
/* Cinematic pass: push transitions, camera drift, card flips          */
/* ------------------------------------------------------------------ */

.tl-root { --tl-px: 0; --tl-py: 0; }
.tl-orb { translate: calc(var(--tl-px, 0) * 26px) calc(var(--tl-py, 0) * 18px); transition: translate .8s ease-out; }
.tl-big-ring { translate: calc(var(--tl-px, 0) * 10px) calc(var(--tl-py, 0) * 8px); }
.tl-cover-threads { translate: calc(var(--tl-px, 0) * 12px) calc(var(--tl-py, 0) * 8px); transition: translate .8s ease-out; }

.tl-stage-wrap { perspective: 1900px; }
.tl-stage { transform-style: preserve-3d; backface-visibility: hidden; }
.tl-stage-entering { animation: tl-cine-in-right .78s var(--tl-ease-out) backwards; }
.tl-stage-entering[data-enter="left"] { animation-name: tl-cine-in-left; }
.tl-stage-entering[data-enter="top"] { animation-name: tl-cine-in-top; }
.tl-stage-entering[data-enter="bottom"] { animation-name: tl-cine-in-bottom; }
.tl-stage-entering[data-enter="zoom"] { animation-name: tl-cine-in-zoom; }
.tl-stage-leaving {
  pointer-events: none;
  animation: tl-cine-out-right .78s cubic-bezier(.5, .05, .7, .2) both;
}
.tl-stage-leaving[data-enter="left"] { animation-name: tl-cine-out-left; }
.tl-stage-leaving[data-enter="top"] { animation-name: tl-cine-out-top; }
.tl-stage-leaving[data-enter="bottom"] { animation-name: tl-cine-out-bottom; }
.tl-stage-leaving[data-enter="zoom"] { animation-name: tl-cine-out-zoom; }
@keyframes tl-cine-in-right {
  0% { opacity: 0; transform: translate3d(12%, 1%, 0) rotateY(-9deg) scale(.94); }
  55% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-right {
  0%, 22% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate3d(-11%, -1%, 0) rotateY(8deg) scale(.96); }
}
@keyframes tl-cine-in-left {
  0% { opacity: 0; transform: translate3d(-12%, 1%, 0) rotateY(9deg) scale(.94); }
  55% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-left {
  0%, 22% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate3d(11%, -1%, 0) rotateY(-8deg) scale(.96); }
}
@keyframes tl-cine-in-top {
  0% { opacity: 0; transform: translate3d(0, -10%, 0) rotateX(-7deg) scale(.95); }
  55% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-top {
  0%, 22% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate3d(0, 9%, 0) rotateX(6deg) scale(.96); }
}
@keyframes tl-cine-in-bottom {
  0% { opacity: 0; transform: translate3d(0, 10%, 0) rotateX(7deg) scale(.95); }
  55% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-bottom {
  0%, 22% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translate3d(0, -9%, 0) rotateX(-6deg) scale(.96); }
}
@keyframes tl-cine-in-zoom {
  0% { opacity: 0; transform: scale(.86); }
  55% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-zoom {
  0%, 22% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: scale(1.08); }
}
.tl-cine-sweep {
  position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: 0;
  background: linear-gradient(105deg, transparent 28%, color-mix(in srgb, var(--tl-accent) 14%, transparent) 50%, transparent 72%);
  animation: tl-cine-sweep .8s var(--tl-ease-out) both;
}
.tl-cine-sweep[data-enter="top"], .tl-cine-sweep[data-enter="bottom"] {
  background: linear-gradient(180deg, transparent 28%, color-mix(in srgb, var(--tl-accent) 14%, transparent) 50%, transparent 72%);
  animation-name: tl-cine-sweep-y;
}
.tl-cine-sweep[data-enter="zoom"] {
  background: radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--tl-accent) 16%, transparent), transparent 60%);
  animation-name: tl-cine-sweep-zoom;
}
@keyframes tl-cine-sweep {
  0% { opacity: 0; transform: translateX(-55%); }
  30% { opacity: .9; }
  100% { opacity: 0; transform: translateX(55%); }
}
@keyframes tl-cine-sweep-y {
  0% { opacity: 0; transform: translateY(-55%); }
  30% { opacity: .9; }
  100% { opacity: 0; transform: translateY(55%); }
}
@keyframes tl-cine-sweep-zoom {
  0% { opacity: 0; transform: scale(.6); }
  40% { opacity: .85; }
  100% { opacity: 0; transform: scale(1.5); }
}

/* count-up settle pulse */
.tl-count { display: inline-block; }
.tl-count.tl-count-settled { animation: tl-count-settle .62s var(--tl-ease-out); }
@keyframes tl-count-settle {
  0% { transform: scale(1.055); text-shadow: 0 0 26px var(--tl-glow); }
  100% { transform: none; text-shadow: 0 0 0 transparent; }
}

/* records: dealt-card entrance + two-sided flip reveal */
.tl-record.tilt-record {
  overflow: visible;
  animation: tl-record-rise .8s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 100ms + .08s);
}
@keyframes tl-record-rise {
  from { opacity: 0; transform: translateY(28px) scale(.97); }
  to { opacity: 1; transform: none; }
}
.tl-record-inner {
  position: relative; width: 100%; height: 100%; flex: 1 1 auto; min-height: 0;
  transform-style: preserve-3d;
  animation: tl-record-flip .95s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 105ms + .26s);
}
@keyframes tl-record-flip {
  0% { opacity: .25; transform: rotateY(180deg); }
  45% { opacity: 1; }
  100% { opacity: 1; transform: rotateY(0deg); }
}
.tl-record-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.tl-record-back { position: relative; display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; }
.tl-record-front {
  position: absolute; inset: 0; transform: rotateY(180deg);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  border-radius: inherit; pointer-events: none;
}
.tl-record-front-index { font-family: var(--tl-font-display); font-weight: 600; font-size: clamp(38px, 4.6vw, 60px); line-height: 1; letter-spacing: -.04em; color: color-mix(in srgb, var(--tl-fg) 22%, transparent); }
.tl-record-front-icon { display: inline-flex; color: var(--tl-accent); }
.tl-record-front-kicker { font-family: var(--tl-font-mono); font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--tl-muted); text-align: center; }

/* film projector weave + grain flicker (film theme only) */
.tl-root[data-theme="film"] .tl-cover-threads { animation: tl-gate-weave 4.8s steps(8) infinite; }
@keyframes tl-gate-weave {
  0%, 100% { translate: 0 0; }
  25% { translate: .7px -.5px; }
  50% { translate: -.6px .4px; }
  75% { translate: .4px .6px; }
}
.tl-root[data-theme="film"] .tl-grain { animation: tl-grain-shift 1.4s steps(4) infinite, tl-grain-flicker 4.6s steps(4) infinite; }
@keyframes tl-grain-flicker {
  0%, 100% { opacity: .14; }
  35% { opacity: .19; }
  70% { opacity: .11; }
}

.tl-export-root .tl-record-inner { animation: none !important; transform: none !important; opacity: 1 !important; }
.tl-export-root .tl-record-front { display: none !important; }
.tl-root[data-skip="1"] .tl-stage-entering,
.tl-root[data-skip="1"] .tl-stage-leaving { animation: none !important; }

/* ------------------------------------------------------------------ */
/* Cinematic overlap pass: deeper two-layer overlap, diagonal axes,    */
/* calm cards with a click-to-expand report.                            */
/* ------------------------------------------------------------------ */

.tl-stage-entering[data-enter="ne"] { animation-name: tl-cine-in-ne; }
.tl-stage-entering[data-enter="sw"] { animation-name: tl-cine-in-sw; }
.tl-stage-leaving[data-enter="ne"] { animation-name: tl-cine-out-ne; }
.tl-stage-leaving[data-enter="sw"] { animation-name: tl-cine-out-sw; }
@keyframes tl-cine-in-right {
  0% { opacity: 0; transform: translate3d(13%, 1%, 0) rotateY(-10deg) scale(.93); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-right {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(-12%, -1%, 0) rotateY(9deg) scale(.95); }
}
@keyframes tl-cine-in-left {
  0% { opacity: 0; transform: translate3d(-13%, 1%, 0) rotateY(10deg) scale(.93); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-left {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(12%, -1%, 0) rotateY(-9deg) scale(.95); }
}
@keyframes tl-cine-in-top {
  0% { opacity: 0; transform: translate3d(0, -11%, 0) rotateX(-8deg) scale(.94); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-top {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(0, 10%, 0) rotateX(7deg) scale(.95); }
}
@keyframes tl-cine-in-bottom {
  0% { opacity: 0; transform: translate3d(0, 11%, 0) rotateX(8deg) scale(.94); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-bottom {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(0, -10%, 0) rotateX(-7deg) scale(.95); }
}
@keyframes tl-cine-in-ne {
  0% { opacity: 0; transform: translate3d(10%, -9%, 0) rotateY(-8deg) rotateX(5deg) scale(.92); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-ne {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(-10%, 9%, 0) rotateY(8deg) rotateX(-5deg) scale(.95); }
}
@keyframes tl-cine-in-sw {
  0% { opacity: 0; transform: translate3d(-10%, 9%, 0) rotateY(8deg) rotateX(-5deg) scale(.92); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-sw {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: translate3d(10%, -9%, 0) rotateY(-8deg) rotateX(5deg) scale(.95); }
}
@keyframes tl-cine-in-zoom {
  0% { opacity: 0; transform: scale(.86); }
  20% { opacity: 0; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}
@keyframes tl-cine-out-zoom {
  0% { opacity: 1; transform: none; }
  22% { opacity: 0; }
  100% { opacity: 0; transform: scale(1.08); }
}

/* ---------- calm cards: no tilt, sheen, flip or hover bounce ---------- */
@keyframes tl-card-in {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}
.tl-metric { transition: none; }
.tl-metric:hover { transform: none; border-color: var(--tl-card-border); box-shadow: var(--tl-shadow); }
.tl-metric::after { display: none !important; }
.tl-metric-label::before { animation: none; }
.tl-ach-card::after { display: none !important; }
.tl-ach-card:hover .tl-ach-icon { animation: none; }
.tl-ach-artifact { transition: none; }
.tl-ach-artifact:hover { transform: none; background: color-mix(in srgb, var(--tl-fg) 5%, transparent); }
.tl-ach-artifact:hover .edits { color: var(--tl-muted); }
.tl-ach-badge::before { display: none !important; }
.tl-ach-badge {
  animation: tl-stamp .9s var(--tl-ease-out) backwards;
  animation-delay: 620ms;
}
.tl-record {
  transition: none;
  animation: tl-record-rise .8s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 100ms + .08s);
}
@keyframes tl-record-rise {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: none; }
}
.tl-record:hover { transform: none; }
.tl-record:hover .tl-record-kicker svg { animation: none; }
.tl-clock-hand { animation: none; }
.tl-clock-sec { display: none; }
.tl-donut::before { animation: none; }
.tl-tool-row { transition: none; }
.tl-tool-row:hover { transform: none; background: transparent; }
.tl-tool-row:hover .tl-tool-name { color: var(--tl-fg); }
.tl-tool-fill::after { display: none; }
.tl-workspace { transition: none; }
.tl-workspace:hover { transform: none; border-color: var(--tl-card-border); background: var(--tl-card); }
.tl-model-chip { animation: none; }

/* ---------- home: report desk ---------- */
.tl-home { max-width: 1240px; }
.tl-home-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(150px, 212px);
  gap: clamp(18px, 3vw, 40px);
  align-items: center;
  margin-bottom: 26px;
}
.tl-home-head-copy { min-width: 0; }
.tl-home-eyebrow, .tl-home-title, .tl-home-sub, .tl-annual-card { animation: none; }
.tl-home-eyebrow { margin-bottom: 14px; }
.tl-home-title { margin: 0 0 14px; font-size: clamp(32px, 4.2vw, 52px); line-height: 1.12; letter-spacing: -.025em; }
.tl-home-sub { margin: 0 0 20px; max-width: 44em; font-size: 15px; line-height: 1.8; }
.tl-home-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.tl-home-chips li {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 6px 12px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.tl-home-chips li::before { content: ""; width: 4px; height: 4px; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.tl-home-mascot { position: relative; justify-self: end; align-self: center; width: min(212px, 100%); padding-top: 34px; }
.tl-home-mascot::before {
  content: ""; position: absolute; inset: 22% 2% 2% 2%; z-index: 0; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent), transparent 68%);
  filter: blur(14px); pointer-events: none;
}
.tl-home-mascot img {
  position: relative; z-index: 1; display: block; width: 100%; height: auto; max-height: 296px;
  object-fit: contain; user-select: none; pointer-events: none;
  filter: drop-shadow(0 16px 26px rgba(0, 0, 0, .28));
}
.tl-home-mascot-bubble {
  position: absolute; top: 0; left: 0; z-index: 2; margin: 0; max-width: 160px;
  padding: 6px 11px; border-radius: 12px 12px 12px 4px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px; line-height: 1.45;
}
.tl-annual-card { cursor: pointer; outline: none; transition: none; }
.tl-annual-card::before { animation: none; }
.tl-annual-card::after { display: none; }
.tl-annual-card:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 3px; }
.tl-annual-card > * { position: relative; z-index: 1; }
.tl-annual-stats { gap: 8px 22px; }
.tl-annual-hint {
  margin-left: auto; display: inline-flex; align-items: center; gap: 6px;
  font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap;
}
.tl-annual-hint svg { opacity: .8; }

/* ---------- home dashboard ---------- */
.tl-home-dash { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 14px; margin-top: 22px; }
.tl-panel {
  grid-column: span 12; min-width: 0;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1);
  padding: 18px 20px;
}
.tl-panel-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.tl-panel-head h3 {
  margin: 0; font-size: 11.5px; font-weight: 650; letter-spacing: .14em; text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
  font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace);
}
.tl-panel-head span { font-size: 11.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 55%; }
.tl-panel-snapshot { grid-column: span 7; }
.tl-panel-months { grid-column: span 5; }
.tl-panel-records, .tl-panel-tools, .tl-panel-completed { grid-column: span 4; }
.tl-panel-persona { grid-column: span 5; }
.tl-panel-sessions { grid-column: span 7; }
.tl-panel-scenes { grid-column: span 12; }
.tl-home-dash-empty .tl-panel-scenes { grid-column: span 7; }
.tl-home-dash-empty .tl-panel-sessions { grid-column: span 5; }
.tl-panel-note { grid-column: span 12; }
.tl-snap-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px 18px; }
.tl-snap-item { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-left: 12px; border-left: 1px solid var(--dsw-alias-border-l1); }
.tl-snap-item:nth-child(4n+1) { padding-left: 0; border-left: 0; }
.tl-snap-value { font-size: clamp(20px, 2vw, 28px); font-weight: 650; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1.05; overflow-wrap: anywhere; }
.tl-snap-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-mini-bars { display: flex; align-items: flex-end; gap: 5px; height: 148px; }
.tl-mini-bar { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; }
.tl-mini-bar-track {
  flex: 1 1 auto; width: 100%; max-width: 18px; display: flex; align-items: flex-end;
  border-radius: 4px 4px 2px 2px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  overflow: hidden;
}
.tl-mini-bar-fill {
  display: block; width: 100%; min-height: 2px; border-radius: 4px 4px 2px 2px;
  background: linear-gradient(180deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent));
}
.tl-mini-bar-label { font-size: 10px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.tl-dash-rows { display: flex; flex-direction: column; gap: 10px; }
.tl-dash-row {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; align-items: baseline;
  padding-bottom: 9px;
  border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 60%, transparent);
}
.tl-dash-row:last-child { border-bottom: 0; padding-bottom: 0; }
.tl-dash-row-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); letter-spacing: .03em; }
.tl-dash-row-value { font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -.01em; text-align: right; }
.tl-dash-row-detail { grid-column: 1 / -1; font-size: 11.5px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-dash-tools { display: flex; flex-direction: column; gap: 11px; }
.tl-dash-tool { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px 10px; align-items: center; }
.tl-dash-tool-name { font-size: 12px; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-dash-tool-count { font-size: 11.5px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.tl-dash-tool-track { grid-column: 1 / -1; height: 4px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); overflow: hidden; }
.tl-dash-tool-fill { display: block; height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); opacity: .75; }
.tl-dash-ws { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
.tl-dash-ws-label { width: 100%; margin-bottom: 2px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-dash-ws-chip { display: inline-flex; gap: 5px; padding: 3px 9px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); font-size: 11.5px; overflow-wrap: anywhere; }
.tl-dash-empty { margin: 0; font-size: 12px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }
.tl-dash-artifacts { display: flex; flex-direction: column; gap: 7px; }
.tl-dash-art { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: 12px; }
.tl-dash-art-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); }
.tl-dash-art-edits { flex: none; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.tl-dash-more { margin: 10px 0 0; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-dash-facts { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-dash-facts b { color: var(--dsw-alias-label-primary); font-weight: 600; margin-right: 4px; font-variant-numeric: tabular-nums; }
.tl-dash-persona-title { margin: 0 0 6px; font-size: clamp(20px, 2.2vw, 28px); font-weight: 650; letter-spacing: -.02em; }
.tl-dash-persona-comment { margin: 0 0 10px; font-size: 12.5px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }
.tl-dash-persona-meta { display: flex; flex-wrap: wrap; gap: 6px; }
.tl-dash-persona-meta span { display: inline-flex; padding: 3px 9px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); font-size: 11px; color: var(--dsw-alias-label-primary); }
.tl-session-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.tl-session-list li { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding: 8px 0; border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 60%, transparent); }
.tl-session-list li:first-child { padding-top: 0; }
.tl-session-list li:last-child { border-bottom: 0; padding-bottom: 0; }
.tl-session-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; }
.tl-session-meta { flex: none; max-width: 48%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tl-scene-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 14px; }
.tl-scene-item {
  display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 10px; align-items: baseline;
  padding: 9px 11px; border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 70%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
}
.tl-scene-item-num { grid-row: span 2; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 11px; color: var(--dsw-alias-brand-primary); opacity: .85; }
.tl-scene-item-name { font-size: 12.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-scene-item-desc { grid-column: 2; font-size: 11px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-note-list { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }
.tl-home-privacy { margin-top: 26px; }
.tl-home-foot { margin: 8px 0 0 23px; font-size: 11px; line-height: 1.6; color: var(--dsw-alias-label-secondary); opacity: .82; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); overflow-wrap: anywhere; }

/* ---------- closing mascot ---------- */
.tl-closing-mascot {
  position: absolute; right: clamp(8px, 4vw, 44px); bottom: clamp(4px, 3vh, 26px);
  width: clamp(64px, 9vw, 112px); height: auto; opacity: .94;
  pointer-events: none; user-select: none;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, .25));
}

@media (max-width: 1040px) {
  .tl-panel-snapshot, .tl-panel-months, .tl-panel-persona, .tl-panel-sessions { grid-column: span 12; }
  .tl-home-dash-empty .tl-panel-scenes, .tl-home-dash-empty .tl-panel-sessions { grid-column: span 12; }
}
@media (max-width: 860px) {
  .tl-home-head { grid-template-columns: minmax(0, 1fr); }
  .tl-home-mascot { display: none; }
  .tl-panel-records, .tl-panel-tools, .tl-panel-completed { grid-column: span 12; }
  .tl-snap-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tl-snap-item:nth-child(4n+1) { padding-left: 12px; border-left: 1px solid var(--dsw-alias-border-l1); }
  .tl-snap-item:nth-child(odd) { padding-left: 0; border-left: 0; }
  .tl-scene-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .tl-session-list li { flex-direction: column; align-items: flex-start; gap: 2px; }
  .tl-session-meta { max-width: 100%; }
  .tl-closing-mascot { width: 54px; opacity: .85; }
}

/* ------------------------------------------------------------------ */
/* Mascot speech, immersive chrome, stronger themes, extra micro-motion */
/* ------------------------------------------------------------------ */

/* ---------- speech bubbles (DeepSeek Big Fish) ---------- */
.tl-speech {
  position: relative; width: 100%;
  display: flex; flex-direction: column; gap: 4px;
  padding: 9px 12px 10px;
  border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  box-shadow: 0 12px 26px -18px rgba(0, 0, 0, .5);
  text-align: left;
}
.tl-speech::after {
  content: ""; position: absolute; left: 22px; bottom: -6px;
  width: 10px; height: 10px; transform: rotate(45deg);
  background: var(--dsw-alias-bg-layer-2);
  border-right: 1px solid var(--dsw-alias-border-l1);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.tl-speech-name {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace);
  font-size: 10.5px; font-weight: 650; letter-spacing: .06em;
  color: var(--dsw-alias-brand-primary);
}
.tl-speech-name::before {
  content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor;
  animation: tl-speech-dot 2.8s ease-in-out infinite;
}
.tl-speech-text { margin: 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.tl-speech-pop { animation: tl-speech-in .55s cubic-bezier(.16, .84, .28, 1) backwards; }
@keyframes tl-speech-in {
  from { opacity: 0; transform: translateY(8px) scale(.96); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-speech-dot {
  0%, 100% { opacity: .45; transform: scale(.8); }
  50% { opacity: 1; transform: scale(1.25); }
}
.tl-home-bubble {
  position: absolute; top: 0; left: 0; z-index: 2;
  width: min(236px, 100%);
  animation-delay: .25s;
}
.tl-speech-closing {
  border-color: var(--tl-card-border);
  background: var(--tl-card);
  box-shadow: var(--tl-shadow);
  backdrop-filter: var(--tl-card-blur);
  color: var(--tl-fg);
}
.tl-speech-closing::after {
  left: 50%; margin-left: -5px;
  background: var(--tl-card);
  border-color: var(--tl-card-border);
}
.tl-speech-closing .tl-speech-name { color: var(--tl-accent); }
.tl-speech-closing .tl-speech-text { color: var(--tl-muted); }
.tl-export-root .tl-speech,
.tl-export-root .tl-speech * { animation: none !important; opacity: 1 !important; transform: none !important; }

.tl-home-head { grid-template-columns: minmax(0, 1fr) minmax(170px, 236px); }
.tl-home-mascot { width: 100%; padding-top: 86px; animation: tl-mascot-float 7s ease-in-out infinite; }
.tl-home-mascot::before { animation: tl-mascot-glow 6s ease-in-out infinite; }
.tl-home-mascot img { animation: none; }
@keyframes tl-mascot-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
@keyframes tl-mascot-glow {
  0%, 100% { opacity: .8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.07); }
}

.tl-closing-mascot-wrap {
  position: absolute; z-index: 2;
  right: clamp(10px, 4vw, 48px); bottom: clamp(40px, 6vh, 64px);
  width: min(238px, 27vw);
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  pointer-events: none;
}
.tl-closing-mascot {
  position: static; right: auto; bottom: auto;
  width: clamp(64px, 9vw, 104px); height: auto; opacity: .95;
  animation: tl-mascot-float 7.4s ease-in-out infinite;
}

/* ---------- immersive chrome after the cover ---------- */
.tl-topbar, .tl-progress, .tl-nav, .tl-bottombar {
  transition: opacity .5s cubic-bezier(.22, .8, .24, 1), transform .95s cubic-bezier(.16, 1, .3, 1);
  will-change: transform, opacity;
}
.tl-root[data-chrome="0"] .tl-topbar { opacity: 0; pointer-events: none; transform: translateY(calc(-100% - 18px)); transition-delay: .08s; }
.tl-root[data-chrome="0"] .tl-progress { opacity: 0; transform: translateY(-4px) scaleX(.92); transition-delay: 0s; }
.tl-root[data-chrome="0"] .tl-nav { opacity: 0; pointer-events: none; transform: translateX(calc(100% + 22px)); transition-delay: .16s; }
.tl-root[data-chrome="0"] .tl-bottombar { opacity: 0; pointer-events: none; transform: translateY(calc(100% + 20px)); transition-delay: .22s; }

/* ---------- themes: more distinct materials and typography ---------- */
.tl-theme-decor { position: absolute; pointer-events: none; opacity: 0; }

/* film: sprocket strips on both edges */
.tl-root[data-theme="film"] .tl-theme-decor-a,
.tl-root[data-theme="film"] .tl-theme-decor-b {
  top: 0; bottom: 0; width: 24px; opacity: .42;
  background-image: radial-gradient(circle at 12px 14px, rgba(43, 33, 23, .62) 0 3px, transparent 3.4px);
  background-size: 24px 32px;
}
.tl-root[data-theme="film"] .tl-theme-decor-a { left: 0; }
.tl-root[data-theme="film"] .tl-theme-decor-b { right: 0; }
.tl-root[data-theme="film"] .tl-scene-title { font-weight: 500; }
.tl-root[data-theme="film"] .tl-cover-tagline { font-family: var(--tl-font-display); }
.tl-root[data-theme="film"] .tl-eyebrow { letter-spacing: .22em; }

/* terminal: green grid, sweeping scan beam, prompt prefix and blocky panels */
.tl-root[data-theme="terminal"] .tl-theme-decor-a {
  inset: 0; opacity: .55;
  background-image:
    linear-gradient(rgba(61, 255, 139, .07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(61, 255, 139, .07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 50% 40%, #000 20%, transparent 84%);
}
.tl-root[data-theme="terminal"] .tl-theme-decor-b {
  left: 0; right: 0; top: 0; height: 90px; opacity: .55;
  background: linear-gradient(180deg, transparent, rgba(61, 255, 139, .08), transparent);
  animation: tl-terminal-sweep 10s linear infinite;
}
@keyframes tl-terminal-sweep {
  from { transform: translateY(-120px); }
  to { transform: translateY(110vh); }
}
.tl-root[data-theme="terminal"] .tl-eyebrow::before { content: "> "; }
.tl-root[data-theme="terminal"] .tl-brand-year::after {
  content: "\258C"; margin-left: 3px; color: var(--tl-accent);
  animation: tl-blink 1.2s steps(2) infinite;
}
@keyframes tl-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
.tl-root[data-theme="terminal"] .tl-scene-title { text-transform: uppercase; font-weight: 500; letter-spacing: -.01em; }
.tl-root[data-theme="terminal"] .tl-metric,
.tl-root[data-theme="terminal"] .tl-ach-card,
.tl-root[data-theme="terminal"] .tl-record,
.tl-root[data-theme="terminal"] .tl-workspace {
  border-radius: 0; box-shadow: none;
  border-color: rgba(61, 255, 139, .32);
  background: linear-gradient(180deg, rgba(61, 255, 139, .07), rgba(4, 9, 6, .74));
  backdrop-filter: blur(4px);
}
.tl-root[data-theme="terminal"] .tl-cta,
.tl-root[data-theme="terminal"] .tl-action,
.tl-root[data-theme="terminal"] .tl-icon-btn,
.tl-root[data-theme="terminal"] .tl-arrow-btn,
.tl-root[data-theme="terminal"] .tl-theme-btn { border-radius: 0; }

/* journal: ruled paper, binder margin, wavy underlines and dashed cards */
.tl-root[data-theme="journal"] .tl-paper-dots {
  background-image: repeating-linear-gradient(transparent 0 33px, rgba(70, 56, 46, .09) 33px 34px);
  background-size: 100% 34px;
  opacity: .7;
}
.tl-root[data-theme="journal"] .tl-theme-decor-a {
  left: 28px; top: 0; bottom: 0; width: 28px; opacity: 1;
  border-right: 1.5px solid rgba(222, 132, 150, .32);
  background-image: radial-gradient(circle at 14px 24px, rgba(70, 56, 46, .16) 0 4px, transparent 4.4px);
  background-size: 28px 58px;
}
.tl-root[data-theme="journal"] .tl-scene-title {
  text-decoration: underline;
  text-decoration-style: wavy;
  text-decoration-color: rgba(222, 132, 150, .7);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 10px;
}
.tl-root[data-theme="journal"] .tl-metric,
.tl-root[data-theme="journal"] .tl-ach-card,
.tl-root[data-theme="journal"] .tl-record,
.tl-root[data-theme="journal"] .tl-workspace {
  border-style: dashed;
  box-shadow: 0 14px 30px -24px rgba(90, 60, 40, .4);
}
.tl-root[data-theme="journal"] .tl-ach-badge { border-style: dashed; }
.tl-root[data-theme="journal"] .tl-tape { animation: tl-tape-sway 7s ease-in-out infinite; }
@keyframes tl-tape-sway {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -3px; }
}

/* gallery: stark white room, no particles, frame and hairline grid */
.tl-root[data-theme="gallery"] .tl-orb,
.tl-root[data-theme="gallery"] .tl-cover-dust,
.tl-root[data-theme="gallery"] .tl-grain { display: none; }
.tl-root[data-theme="gallery"] .tl-cover-threads { opacity: .16; }
.tl-root[data-theme="gallery"] .tl-theme-decor-a { inset: 20px; opacity: 1; border: 1px solid rgba(13, 13, 12, .14); }
.tl-root[data-theme="gallery"] .tl-theme-decor-b { display: none; }
.tl-root[data-theme="gallery"] .tl-scene-title { font-weight: 300; letter-spacing: -.04em; }
.tl-root[data-theme="gallery"] .tl-cover-tagline { font-weight: 300; }
.tl-root[data-theme="gallery"] .tl-year { font-weight: 300; letter-spacing: -.07em; }
.tl-root[data-theme="gallery"] .tl-eyebrow { color: var(--tl-accent2); }
.tl-root[data-theme="gallery"] .tl-metric,
.tl-root[data-theme="gallery"] .tl-ach-card,
.tl-root[data-theme="gallery"] .tl-record,
.tl-root[data-theme="gallery"] .tl-workspace {
  border-radius: 0; box-shadow: none; backdrop-filter: none;
}
.tl-root[data-theme="gallery"] .tl-cta,
.tl-root[data-theme="gallery"] .tl-action,
.tl-root[data-theme="gallery"] .tl-icon-btn,
.tl-root[data-theme="gallery"] .tl-arrow-btn,
.tl-root[data-theme="gallery"] .tl-theme-btn { border-radius: 0; }

/* ---------- extra micro-motion (non-card surfaces) ---------- */
@keyframes tl-soft-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
@keyframes tl-soft-glow {
  0%, 100% { opacity: .65; }
  50% { opacity: 1; }
}
@keyframes tl-chip-dot {
  0%, 100% { transform: scale(1); opacity: .75; }
  50% { transform: scale(1.6); opacity: 1; }
}
@keyframes tl-hint-nudge {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(4px); }
}
@keyframes tl-line-grow {
  from { transform: scaleX(0); opacity: 0; }
  to { transform: scaleX(1); opacity: 1; }
}
@keyframes tl-swatch-glow {
  0%, 100% { box-shadow: 0 0 0 1px color-mix(in srgb, var(--tl-fg) 20%, transparent), 0 0 0 0 transparent; }
  50% { box-shadow: 0 0 0 1px color-mix(in srgb, var(--tl-fg) 20%, transparent), 0 0 0 4px color-mix(in srgb, var(--tl-accent) 22%, transparent); }
}
.tl-home-eyebrow svg { animation: tl-soft-float 4.8s ease-in-out infinite; }
.tl-home-chips li::before { animation: tl-chip-dot 3.4s ease-in-out infinite; }
.tl-home-chips li:nth-child(2)::before { animation-delay: .4s; }
.tl-home-chips li:nth-child(3)::before { animation-delay: .8s; }
.tl-home-chips li:nth-child(4)::before { animation-delay: 1.2s; }
.tl-home-privacy svg { animation: tl-soft-glow 5s ease-in-out infinite; }
.tl-annual-hint svg { animation: tl-hint-nudge 2.6s ease-in-out infinite; }
.tl-panel-head h3::before {
  content: ""; display: inline-block; width: 14px; height: 1px; margin-right: 8px;
  vertical-align: middle; background: var(--dsw-alias-brand-primary);
  transform-origin: left; animation: tl-line-grow .8s cubic-bezier(.16, .84, .28, 1) both;
}
.tl-brand svg { animation: tl-soft-float 5.4s ease-in-out infinite; }
.tl-theme-btn[aria-pressed="true"] .tl-swatch { animation: tl-swatch-glow 3.6s ease-in-out infinite; }

@media (max-width: 900px) {
  .tl-root[data-theme="journal"] .tl-theme-decor-a { display: none; }
  .tl-root[data-theme="film"] .tl-theme-decor-a,
  .tl-root[data-theme="film"] .tl-theme-decor-b { display: none; }
}
@media (max-width: 720px) {
  .tl-root[data-theme="gallery"] .tl-theme-decor-a { inset: 10px; }
  .tl-closing-mascot-wrap {
    position: static; right: auto; bottom: auto;
    width: min(210px, 82vw); margin: 18px auto 0; gap: 6px;
  }
  .tl-speech-closing { padding: 7px 10px 8px; }
  .tl-speech-closing .tl-speech-name { font-size: 9.5px; }
  .tl-speech-closing .tl-speech-text { font-size: 10.5px; }
  .tl-closing-mascot { width: 60px; }
}
.tl-export-root .tl-closing-mascot-wrap {
  position: absolute; right: 48px; bottom: 56px; width: 238px; margin: 0; gap: 10px;
}
.tl-export-root .tl-speech-closing { padding: 9px 12px 10px; }
.tl-export-root .tl-speech-closing .tl-speech-name { font-size: 10.5px; }
.tl-export-root .tl-speech-closing .tl-speech-text { font-size: 12px; }
.tl-export-root .tl-closing-mascot { width: 104px; animation: none !important; }

/* ------------------------------------------------------------------ */
/* Card arrivals: the direction changes from card to card, not one     */
/* repeated fade-up. Cards stay still after arriving (no hover lift).  */
/* ------------------------------------------------------------------ */
[data-card-enter] {
  animation-duration: .8s;
  animation-timing-function: cubic-bezier(.16, .84, .28, 1);
  animation-fill-mode: backwards;
  animation-delay: calc(var(--i, 0) * 85ms + 120ms);
}
[data-card-enter="left"] { animation-name: tl-card-enter-left; }
[data-card-enter="right"] { animation-name: tl-card-enter-right; }
[data-card-enter="up"] { animation-name: tl-card-enter-up; }
[data-card-enter="down"] { animation-name: tl-card-enter-down; }
[data-card-enter="zoom"] { animation-name: tl-card-enter-zoom; }
[data-card-enter="tilt"] { animation-name: tl-card-enter-tilt; }
@keyframes tl-card-enter-left {
  from { opacity: 0; transform: translate3d(-46px, 12px, 0) rotateY(8deg) scale(.96); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-card-enter-right {
  from { opacity: 0; transform: translate3d(46px, 10px, 0) rotateY(-8deg) scale(.96); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-card-enter-up {
  from { opacity: 0; transform: translate3d(0, 46px, 0) rotateX(7deg) scale(.96); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-card-enter-down {
  from { opacity: 0; transform: translate3d(0, -42px, 0) rotateX(-7deg) scale(.96); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-card-enter-zoom {
  from { opacity: 0; transform: scale(.82) rotate(-1.6deg); }
  to { opacity: 1; transform: none; }
}
@keyframes tl-card-enter-tilt {
  from { opacity: 0; transform: perspective(900px) rotateY(-20deg) translate3d(-28px, 6px, 0) scale(.94); }
  to { opacity: 1; transform: none; }
}
.tl-numbers { perspective: 1400px; }
.tl-home-dash { perspective: 1600px; }
.tl-export-root [data-card-enter] { animation: none !important; opacity: 1 !important; transform: none !important; }


/* ------------------------------------------------------------------ */
/* 终末地 (Endfield-style Swiss industrial precision)                     */
/* Palette/geometry/font principles are implemented from scratch;       */
/* Saira (SIL OFL 1.1) is bundled from the endfield-ui-skill repo.       */
/* ------------------------------------------------------------------ */
.tl-swatch-endfield { background: linear-gradient(135deg, #f2e200 0 42%, #191919 42% 58%, #f2f2f2 58%); }
.tl-root[data-theme="endfield"] {
  --tl-bg: #f2f2f2;
  --tl-bg2: #e6e6e6;
  --tl-fg: #191919;
  --tl-muted: #5e5e5e;
  --tl-accent: #6e5600;
  --tl-accent2: #ff7a00;
  --tl-card: #ffffff;
  --tl-card-border: #cfcfcf;
  --tl-line: #d6d6d6;
  --tl-glow: rgba(242, 226, 0, .5);
  --tl-font-display: "Saira", "HarmonyOS Sans SC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --tl-font-body: "Saira", "HarmonyOS Sans SC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --tl-font-mono: "Saira", "JetBrains Mono", "SFMono-Regular", Consolas, monospace;
  --tl-radius: 2px;
  --tl-shadow: 0 6px 20px rgba(0, 0, 0, .06), 0 2px 8px rgba(0, 0, 0, .04);
  --tl-grain: 0;
  --tl-card-blur: none;
  font-stretch: 112%;
  background:
    linear-gradient(115deg, rgba(255, 255, 255, .75), transparent 46%),
    radial-gradient(ellipse at 78% 12%, rgba(255, 255, 255, .9), transparent 55%),
    var(--tl-bg);
}
.tl-root[data-theme="endfield"] .tl-theme-decor-a {
  inset: -4% -2% -8% -2%; opacity: 1;
  background: url("${contoursSvg}") right -6% bottom -14% / min(92vw, 1080px) auto no-repeat;
}
.tl-root[data-theme="endfield"] .tl-theme-decor-b {
  inset: auto 0 0 0; height: 24vh; opacity: .55;
  background: repeating-linear-gradient(-45deg, rgba(25, 25, 25, .055) 0 2px, transparent 2px 12px);
  mask-image: linear-gradient(to top, #000, transparent);
}
.tl-root[data-theme="endfield"] .tl-orb,
.tl-root[data-theme="endfield"] .tl-cover-dust { display: none; }
.tl-root[data-theme="endfield"] .tl-cover-threads { opacity: .2; }
.tl-root[data-theme="endfield"] .tl-topbar {
  background-color: #171717;
  background-image: repeating-linear-gradient(-45deg, rgba(255, 255, 255, .035) 0 2px, transparent 2px 10px);
  color: #f5f5f5;
  padding-bottom: 13px;
  border-bottom: 1px solid #383838;
}
.tl-root[data-theme="endfield"] .tl-topbar::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 3px;
  background: linear-gradient(90deg, #ff00f0 0 16.67%, #fffa00 16.67% 33.33%, #00ffa2 33.33% 100%);
}
.tl-root[data-theme="endfield"] .tl-brand b,
.tl-root[data-theme="endfield"] .tl-brand-year { color: #ffffff; }
.tl-root[data-theme="endfield"] .tl-brand svg { color: #f2e200; }
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn {
  color: #c9c9c9; border-radius: 2px; border-color: rgba(255, 255, 255, .16);
}
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn:hover { color: #ffffff; border-color: #f2e200; }
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn[aria-pressed="true"] {
  background: #f2e200; color: #191919; border-color: transparent;
}
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn[aria-pressed="true"] .tl-theme-text { color: #191919; }
.tl-root[data-theme="endfield"] .tl-topbar .tl-icon-btn {
  color: #f5f5f5; border-color: rgba(255, 255, 255, .24); background: rgba(255, 255, 255, .06); border-radius: 9999px;
}
.tl-root[data-theme="endfield"] .tl-topbar .tl-icon-btn:hover { background: rgba(255, 255, 255, .14); border-color: #f2e200; }
.tl-root[data-theme="endfield"] .tl-theme-btn[aria-pressed="true"] .tl-swatch { animation: none; }
.tl-root[data-theme="endfield"] .tl-progress { background: #d6d6d6; }
.tl-root[data-theme="endfield"] .tl-progress-fill { background: #f2e200; box-shadow: 0 0 0 1px rgba(25, 25, 25, .25); }
.tl-root[data-theme="endfield"] .tl-eyebrow { font-weight: 700; letter-spacing: .16em; font-stretch: 125%; color: #6e5600; }
.tl-root[data-theme="endfield"] .tl-eyebrow::before { content: "// "; color: #191919; }
.tl-root[data-theme="endfield"] .tl-scene-title { font-weight: 700; letter-spacing: -.025em; }
.tl-root[data-theme="endfield"] .tl-scene-head::after {
  content: ""; position: absolute; right: 0; top: -16px; width: 86px; height: 8px;
  background: repeating-linear-gradient(-45deg, #191919 0 2px, transparent 2px 6px);
  opacity: .65;
}
.tl-root[data-theme="endfield"] .tl-year {
  font-family: "Saira", "HarmonyOS Sans SC", "Noto Sans SC", sans-serif;
  font-weight: 800; font-stretch: 112%; letter-spacing: -.04em;
}
.tl-root[data-theme="endfield"] .tl-cover-tagline { font-weight: 400; letter-spacing: .005em; }
.tl-root[data-theme="endfield"] .tl-cover-foot,
.tl-root[data-theme="endfield"] .tl-scene-counter,
.tl-root[data-theme="endfield"] .tl-metric-label,
.tl-root[data-theme="endfield"] .tl-ach-title,
.tl-root[data-theme="endfield"] .tl-record-kicker {
  font-family: var(--tl-font-mono); font-weight: 600; letter-spacing: .13em; font-stretch: 125%;
}
.tl-root[data-theme="endfield"] .tl-metric-num,
.tl-root[data-theme="endfield"] .tl-ach-value,
.tl-root[data-theme="endfield"] .tl-big-count,
.tl-root[data-theme="endfield"] .tl-record-main,
.tl-root[data-theme="endfield"] .tl-closing-title {
  font-family: "Saira", "HarmonyOS Sans SC", "Noto Sans SC", sans-serif;
  font-weight: 800; font-stretch: 112%; letter-spacing: -.035em;
}
.tl-root[data-theme="endfield"] .tl-metric,
.tl-root[data-theme="endfield"] .tl-ach-card,
.tl-root[data-theme="endfield"] .tl-record,
.tl-root[data-theme="endfield"] .tl-workspace {
  border-radius: 2px; border-color: #cfcfcf; background: #ffffff; box-shadow: var(--tl-shadow);
  backdrop-filter: none;
}
.tl-root[data-theme="endfield"] .tl-metric.hero {
  background:
    linear-gradient(135deg, #ffffff 0 55%, #f7f7f0 78%, #f2e200 165%);
}
.tl-root[data-theme="endfield"] .tl-ach-badge {
  background: #f2e200; border-color: #191919; color: #191919; border-width: 2px; border-style: solid;
}
.tl-root[data-theme="endfield"] .tl-cta,
.tl-root[data-theme="endfield"] .tl-action.primary {
  background-color: #f2e200; color: #191919; border-color: #191919;
  background-image:
    linear-gradient(100deg, transparent 34%, rgba(25, 25, 25, .12) 50%, transparent 66%),
    linear-gradient(#f2e200, #f2e200);
  box-shadow: 0 0 0 1px #191919, var(--tl-shadow);
  font-weight: 700; letter-spacing: .01em;
}
.tl-root[data-theme="endfield"] .tl-cta {
  border-radius: 2px; padding: 15px 28px 15px 48px; gap: 12px;
}
.tl-root[data-theme="endfield"] .tl-cta::before {
  content: ""; position: absolute; left: 16px; top: 50%; width: 5px; height: 18px; margin-top: -9px;
  background: #191919; border-radius: 1px;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  transition: clip-path .22s cubic-bezier(.22, 1, .36, 1), transform .22s cubic-bezier(.22, 1, .36, 1);
}
.tl-root[data-theme="endfield"] .tl-cta:hover::before {
  transform: translateX(1px); clip-path: polygon(0 0, 100% 50%, 0 100%, 0 100%);
}
.tl-root[data-theme="endfield"] .tl-cta::after,
.tl-root[data-theme="endfield"] .tl-action::before { display: none; }
.tl-root[data-theme="endfield"] .tl-action {
  border-radius: 9999px; background: #ffffff; color: #191919; border-color: #191919;
  box-shadow: 0 0 0 1px #191919, 0 6px 20px rgba(0, 0, 0, .06);
}
.tl-root[data-theme="endfield"] .tl-arrow-btn {
  border-radius: 2px; background: #ffffff; border-color: #cfcfcf; color: #191919; box-shadow: none;
}
.tl-root[data-theme="endfield"] .tl-arrow-btn:hover:not(:disabled) { border-color: #191919; background: #f2f2f2; }
.tl-root[data-theme="endfield"] .tl-nav button::before { border-radius: 2px; border-color: #5e5e5e; }
.tl-root[data-theme="endfield"] .tl-nav button[aria-current="true"]::before {
  background: #f2e200; border-color: #191919; box-shadow: 0 0 0 3px rgba(25, 25, 25, .14);
}
.tl-root[data-theme="endfield"] .tl-metric-label::before { border-radius: 0; background: #191919; }
.tl-root[data-theme="endfield"] .tl-metric-deco { opacity: .5; border-color: #191919; }
.tl-root[data-theme="endfield"] .tl-tool-fill { background: linear-gradient(90deg, #8b8b8b, #191919); }
.tl-root[data-theme="endfield"] .tl-donut-seg { stroke: #191919; }
.tl-root[data-theme="endfield"] .tl-model-chip {
  border-radius: 2px; background: #f2f2f2; border-color: #cfcfcf; color: #191919;
}
.tl-root[data-theme="endfield"] .tl-model-chip b { color: #191919; }
.tl-root[data-theme="endfield"] .tl-pill {
  border-radius: 2px; background: #ffffff; border-color: #cfcfcf; color: #191919;
}
.tl-root[data-theme="endfield"] .tl-persona-title { font-weight: 800; font-stretch: 112%; }
.tl-root[data-theme="endfield"] .tl-toast { border-radius: 2px; background: #191919; color: #f2e200; }
.tl-root[data-theme="endfield"] .tl-speech-closing { border-radius: 2px; border-color: #191919; background: #ffffff; }
.tl-root[data-theme="endfield"] .tl-speech-closing::after { background: #ffffff; border-color: #191919; }
.tl-root[data-theme="endfield"] .tl-speech-closing .tl-speech-name { color: #6e5600; }
.tl-root[data-theme="endfield"] .tl-speech-closing .tl-speech-text { color: #191919; }


/* Scenes may be taller than the viewport (e.g. achievements at 758px high):
   never let the flex column shrink the scene; let the stage scroll vertically. */
.tl-scene { flex: 0 0 auto; }
.tl-stage { touch-action: pan-y; }


/* ------------------------------------------------------------------ */
/* Data visuals: year heatmap, hour clock, weekday bars, file types    */
/* ------------------------------------------------------------------ */
.tl-panel-calendar { grid-column: span 8; }
.tl-panel-rhythm { grid-column: span 4; }
.tl-chart-label { margin: 0 0 8px; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); }
.tl-heatmap { display: block; width: 100%; height: auto; color: inherit; overflow: visible; }
.tl-heat-label { fill: currentColor; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 9px; opacity: .55; }
.tl-heat-cell { fill: currentColor; }
.tl-heat-cell[data-level="0"] { opacity: .07; }
.tl-heat-cell[data-level="1"] { opacity: .2; }
.tl-heat-cell[data-level="2"] { opacity: .38; }
.tl-heat-cell[data-level="3"] { opacity: .6; }
.tl-heat-cell[data-level="4"] { opacity: .9; }
.tl-heat-legend { display: flex; align-items: center; gap: 5px; margin-top: 10px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tl-heat-legend i { width: 10px; height: 10px; border-radius: 2px; background: currentColor; display: inline-block; }
.tl-heat-legend i[data-level="0"] { opacity: .08; }
.tl-heat-legend i[data-level="1"] { opacity: .2; }
.tl-heat-legend i[data-level="2"] { opacity: .38; }
.tl-heat-legend i[data-level="3"] { opacity: .6; }
.tl-heat-legend i[data-level="4"] { opacity: .9; }
.tl-rhythm-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; align-items: center; }
.tl-rhythm-chart { min-width: 0; }
.tl-hourclock { display: block; width: 100%; max-width: 190px; height: auto; margin: 0 auto; color: inherit; }
.tl-hour-ring { fill: none; stroke: currentColor; stroke-width: 1; opacity: .14; }
.tl-hour-spoke { stroke: currentColor; stroke-width: 3; stroke-linecap: round; opacity: .3; }
.tl-hour-spoke[data-zero="true"] { opacity: .12; }
.tl-hour-spoke[data-peak="true"] { stroke: var(--dsw-alias-brand-primary, #6e5600); opacity: 1; stroke-width: 3.8; }
.tl-hour-label { fill: currentColor; opacity: .5; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 9px; }
.tl-hour-center-main { fill: currentColor; font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-weight: 600; font-size: 19px; font-variant-numeric: tabular-nums; }
.tl-hour-center-sub { fill: currentColor; opacity: .55; font-size: 8px; letter-spacing: .12em; text-transform: uppercase; }
.tl-weekbars { display: flex; align-items: flex-end; gap: 6px; height: 112px; color: inherit; }
.tl-weekbar { flex: 1 1 0; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; gap: 5px; }
.tl-weekbar-track { flex: 1 1 auto; width: 100%; max-width: 18px; display: flex; align-items: flex-end; border-radius: 3px; background: color-mix(in srgb, currentColor 8%, transparent); overflow: hidden; }
.tl-weekbar-fill { display: block; width: 100%; min-height: 2px; border-radius: 3px 3px 0 0; background: currentColor; opacity: .32; }
.tl-weekbar[data-peak="true"] .tl-weekbar-fill { background: var(--dsw-alias-brand-primary, #6e5600); opacity: 1; }
.tl-weekbar-label { font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 10px; line-height: 1; color: var(--dsw-alias-label-secondary, currentColor); }
.tl-snap-label { display: inline-flex; align-items: center; gap: 6px; }
.tl-snap-label svg { opacity: .78; flex: none; }
.tl-msg-split { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--dsw-alias-border-l1); }
.tl-msg-split .tl-chart-label { margin-bottom: 7px; }
.tl-msg-split-bar { display: flex; height: 8px; border-radius: 999px; overflow: hidden; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); }
.tl-msg-split-you { display: block; height: 100%; background: var(--dsw-alias-brand-primary); }
.tl-msg-split-ai { display: block; height: 100%; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent); }
.tl-msg-split-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 7px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-msg-split-legend span { display: inline-flex; align-items: center; gap: 6px; }
.tl-msg-split-legend i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }
.tl-split-you { background: var(--dsw-alias-brand-primary); }
.tl-split-ai { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent); }
.tl-snap-foot { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 10px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-filetypes { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
.tl-filetype { display: grid; grid-template-columns: 46px minmax(0, 1fr) auto; gap: 8px; align-items: center; margin-top: 5px; font-size: 11px; }
.tl-filetype-name { font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-filetype-track { height: 4px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); overflow: hidden; }
.tl-filetype-fill { display: block; height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); opacity: .72; }
.tl-filetype-count { color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.tl-root .tl-heatmap { color: var(--tl-fg); }
.tl-root .tl-heat-label { font-family: var(--tl-font-mono); }
.tl-root .tl-hourclock { color: var(--tl-fg); }
.tl-root .tl-hour-spoke { stroke: var(--tl-fg); }
.tl-root .tl-hour-spoke[data-peak="true"] { stroke: var(--tl-accent); }
.tl-root .tl-hour-label { font-family: var(--tl-font-mono); }
.tl-root .tl-hour-center-main { font-family: var(--tl-font-mono); }
.tl-root .tl-weekbars { color: var(--tl-fg); }
.tl-root .tl-weekbar-track { background: color-mix(in srgb, var(--tl-fg) 8%, transparent); }
.tl-root .tl-weekbar-fill { background: var(--tl-fg); opacity: .38; }
.tl-root .tl-weekbar[data-peak="true"] .tl-weekbar-fill { background: var(--tl-accent); opacity: 1; }
.tl-root .tl-weekbar-label { color: var(--tl-muted); font-family: var(--tl-font-mono); }
.tl-root .tl-heat-legend { color: var(--tl-muted); }
@media (max-width: 1040px) {
  .tl-panel-calendar, .tl-panel-rhythm { grid-column: span 12; }
}
@media (max-width: 520px) {
  .tl-rhythm-grid { grid-template-columns: minmax(0, 1fr); }
  .tl-weekbars { height: 92px; }
}


/* ------------------------------------------------------------------ */
/* Months dashboard: daily heatmap, weekday × hour matrix, stacked bars */
/* ------------------------------------------------------------------ */
.tl-months-layout { display: grid; grid-template-columns: minmax(0, 1fr) 210px; gap: clamp(18px, 3vw, 44px); align-items: start; }
.tl-months-main { min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.tl-months-heat { padding: 12px 14px 8px; border: 1px solid var(--tl-card-border); border-radius: var(--tl-radius); background: color-mix(in srgb, var(--tl-card) 58%, transparent); box-shadow: var(--tl-shadow); }
.tl-months-minis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.tl-months-minis--single { grid-template-columns: minmax(0, 1fr); }
.tl-mini-chart { min-width: 0; padding: 12px 14px; border: 1px solid var(--tl-card-border); border-radius: var(--tl-radius); background: color-mix(in srgb, var(--tl-card) 52%, transparent); }
.tl-mini-chart .tl-subhead { margin: 0 0 8px; }
.tl-chart-note { margin: 8px 0 0; font-size: 10.5px; line-height: 1.5; color: var(--tl-muted); letter-spacing: .02em; }
.tl-months-layout .tl-timeline-side { padding-bottom: 0; gap: 10px; }
.tl-weekhour { display: flex; flex-direction: column; gap: 3px; }
.tl-weekhour-row { display: grid; grid-template-columns: 26px repeat(24, minmax(0, 1fr)); gap: 3px; align-items: center; }
.tl-weekhour-day { font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 9px; color: var(--dsw-alias-label-secondary, currentColor); }
.tl-weekhour-cell { display: block; width: 100%; aspect-ratio: 1.45 / 1; border-radius: 1px; background: currentColor; opacity: .08; }
.tl-weekhour-cell[data-level="1"] { opacity: .2; }
.tl-weekhour-cell[data-level="2"] { opacity: .38; }
.tl-weekhour-cell[data-level="3"] { opacity: .6; }
.tl-weekhour-cell[data-level="4"] { opacity: .9; }
.tl-weekhour-axis { display: grid; grid-template-columns: 26px repeat(24, minmax(0, 1fr)); gap: 3px; }
.tl-weekhour-axis span { font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 8px; color: var(--dsw-alias-label-secondary, currentColor); text-align: center; }
.tl-root .tl-weekhour-cell { background: var(--tl-fg); }
.tl-root .tl-weekhour-day, .tl-root .tl-weekhour-axis span { color: var(--tl-muted); font-family: var(--tl-font-mono); }
.tl-mini-bar-stack { display: flex; flex-direction: column-reverse; width: 100%; border-radius: 4px 4px 2px 2px; overflow: hidden; }
.tl-mini-bar-user { display: block; width: 100%; background: var(--dsw-alias-brand-primary); }
.tl-mini-bar-ai { display: block; width: 100%; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent); }
.tl-mini-bar-legend { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 8px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tl-mini-bar-legend span { display: inline-flex; align-items: center; gap: 5px; }
.tl-mini-bar-legend i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }
@media (max-width: 780px) {
  .tl-months-layout { grid-template-columns: minmax(0, 1fr); }
  .tl-months-layout .tl-timeline-side { flex-direction: row; flex-wrap: wrap; align-items: center; }
  .tl-months-minis { grid-template-columns: minmax(0, 1fr); }
}

.tl-metric-label svg { flex: none; opacity: .72; }

/* The host's main column clips instead of scrolling, so the plugin page owns
   its vertical scroll. */
.tl-home { box-sizing: border-box; height: 100%; max-height: 100%; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; scrollbar-width: thin; }

/* Endfield topbar fixes: the theme pill rail must be dark, not a light pill. */
.tl-root[data-theme="endfield"] .tl-themes {
  background: rgba(255, 255, 255, .05); border-color: rgba(255, 255, 255, .16);
  border-radius: 2px; backdrop-filter: none;
}
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn { color: #ededed; border-color: rgba(255, 255, 255, .14); }
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-btn:hover { color: #ffffff; }
.tl-root[data-theme="endfield"] .tl-brand { color: rgba(255, 255, 255, .66); }
.tl-root[data-theme="endfield"] .tl-topbar .tl-theme-current { color: #f5f5f5; }
.tl-panel-tools .tl-panel-head span { max-width: 64%; white-space: normal; text-align: right; line-height: 1.4; overflow: visible; text-overflow: clip; }



/* ------------------------------------------------------------------ */
/* Seven themes, compact theme rail                                    */
/* ------------------------------------------------------------------ */
.tl-swatch-brutalism { border-radius: 1px; background: linear-gradient(135deg, #ffff00 0 25%, #ff0000 25% 50%, #0000ff 50% 75%, #00dd22 75% 100%); }
.tl-swatch-spatial { background: linear-gradient(135deg, #ffffff 0 35%, #9cc6ff 35% 66%, #4b8dff 66% 100%); }
.tl-swatch-zero { background: radial-gradient(circle at 38% 34%, #ffffff 0 25%, #dcebdd 70%, #b8d6c0 100%); }
.tl-themes { gap: 3px; padding: 4px 6px; }
.tl-theme-current {
  align-self: center; padding: 0 4px 0 2px; white-space: nowrap;
  font-family: var(--tl-font-mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--tl-muted);
}
.tl-theme-btn { width: 23px; height: 23px; padding: 0; justify-content: center; gap: 0; }
.tl-root .tl-theme-btn[aria-pressed="true"] { background: transparent; color: var(--tl-fg); box-shadow: 0 0 0 2px var(--tl-fg); }
.tl-theme-btn .tl-swatch { width: 12px; height: 12px; }
.tl-root .tl-theme-btn[aria-pressed="true"] .tl-swatch { animation: none; }
@media (max-width: 560px) { .tl-theme-current { display: none; } }

/* ------------------------------------------------------------------ */
/* Brutalism (UI UX Pro Max style 04): raw blocks, primary colours,    */
/* zero radius, visible borders, hard offset shadows.                  */
/* ------------------------------------------------------------------ */
.tl-root[data-theme="brutalism"] {
  --tl-bg: #ffff00; --tl-bg2: #ffffff; --tl-fg: #000000; --tl-muted: #1a1a1a;
  --tl-accent: #ff0000; --tl-accent2: #0000ff;
  --tl-card: #ffffff; --tl-card-border: #000000; --tl-line: #000000;
  --tl-glow: rgba(0, 0, 255, .35);
  --tl-font-display: "Arial Black", "Helvetica Neue", Impact, "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-body: "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  --tl-radius: 0px; --tl-shadow: 8px 8px 0 #000000; --tl-grain: 0; --tl-card-blur: none;
  background: #ffff00;
}
.tl-root[data-theme="brutalism"] .tl-theme-decor-a {
  inset: 5vh -27vw auto auto; width: 36vw; height: 34vh; opacity: 1;
  background: #00dd22; border: 10px solid #000; transform: rotate(3deg);
}
.tl-root[data-theme="brutalism"] .tl-theme-decor-b {
  inset: auto auto 2vh -9vw; width: 16vw; height: 22vh; opacity: 1;
  background: #0000ff; border: 10px solid #000; transform: rotate(-4deg);
}
.tl-root[data-theme="brutalism"] .tl-theme-decor-c {
  inset: 0; opacity: 1;
  background-image:
    linear-gradient(rgba(0, 0, 0, .11) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, .11) 1px, transparent 1px);
  background-size: 72px 72px;
}
.tl-root[data-theme="brutalism"] .tl-theme-decor-d {
  inset: 13vh 1.5vw auto auto; width: 8vw; height: 8vw; opacity: 1;
  background: #ffffff; border: 8px solid #000; box-shadow: 10px 10px 0 #ff0000; transform: rotate(7deg);
}
.tl-root[data-theme="brutalism"] .tl-orb,
.tl-root[data-theme="brutalism"] .tl-grain,
.tl-root[data-theme="brutalism"] .tl-vignette,
.tl-root[data-theme="brutalism"] .tl-crt-scan,
.tl-root[data-theme="brutalism"] .tl-paper-dots,
.tl-root[data-theme="brutalism"] .tl-tape,
.tl-root[data-theme="brutalism"] .tl-hairlines,
.tl-root[data-theme="brutalism"] .tl-big-ring,
.tl-root[data-theme="brutalism"] .tl-beam,
.tl-root[data-theme="brutalism"] .tl-cover-dust,
.tl-root[data-theme="brutalism"] .tl-cover-threads,
.tl-root[data-theme="brutalism"] .tl-year-glow,
.tl-root[data-theme="brutalism"] .tl-theme-wash { display: none; }
.tl-root[data-theme="brutalism"] .tl-topbar {
  background: #000000; color: #ffffff; padding-bottom: 12px; border-bottom: 1px solid #000000;
}
.tl-root[data-theme="brutalism"] .tl-brand { color: #ffffff; font-weight: 800; letter-spacing: .14em; }
.tl-root[data-theme="brutalism"] .tl-brand b { color: #ffff00; font-weight: 900; }
.tl-root[data-theme="brutalism"] .tl-brand-year { color: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-brand svg { color: #ffff00; }
.tl-root[data-theme="brutalism"] .tl-themes {
  background: #ffffff; border: 3px solid #000; border-radius: 0; padding: 3px 5px; gap: 2px; backdrop-filter: none;
}
.tl-root[data-theme="brutalism"] .tl-theme-current { color: #000000; font-weight: 800; letter-spacing: .08em; }
.tl-root[data-theme="brutalism"] .tl-topbar .tl-theme-btn { color: #000; border-radius: 0; border: 2px solid transparent; }
.tl-root[data-theme="brutalism"] .tl-topbar .tl-theme-btn[aria-pressed="true"] { background: #000; color: #ffff00; box-shadow: none; }
.tl-root[data-theme="brutalism"] .tl-topbar .tl-theme-btn[aria-pressed="true"] .tl-swatch { transform: none; }
.tl-root[data-theme="brutalism"] .tl-topbar .tl-icon-btn {
  color: #000; background: #fff; border: 3px solid #000; border-radius: 0; box-shadow: 4px 4px 0 #ff0000; backdrop-filter: none;
}
.tl-root[data-theme="brutalism"] .tl-topbar .tl-icon-btn:hover { background: #ffff00; border-color: #000; transform: none; }
.tl-root[data-theme="brutalism"] .tl-progress { height: 8px; background: #ffffff; }
.tl-root[data-theme="brutalism"] .tl-progress-fill { background: #ff0000; transition: none; }
.tl-root[data-theme="brutalism"] .tl-scene-title {
  font-family: var(--tl-font-display); font-weight: 900; letter-spacing: -.045em; line-height: .95; text-transform: uppercase;
}
.tl-root[data-theme="brutalism"] .tl-eyebrow {
  display: inline-block; padding: 5px 12px; background: #000; color: #ffff00; font-weight: 900; letter-spacing: .15em;
}
.tl-root[data-theme="brutalism"] .tl-scene-sub { color: #000; font-weight: 700; letter-spacing: 0; }
.tl-root[data-theme="brutalism"] .tl-scene-head::before { background: #000; height: 4px; border-radius: 0; }
.tl-root[data-theme="brutalism"] .tl-scene-head::after {
  content: ""; position: absolute; right: 0; top: -10px; width: 96px; height: 20px;
  background: #ff0000; border: 4px solid #000; box-shadow: 6px 6px 0 #0000ff;
}
.tl-root[data-theme="brutalism"] .tl-year {
  font-weight: 900; letter-spacing: -.07em;
  text-shadow: 8px 8px 0 #ff0000, 16px 16px 0 #0000ff;
}
.tl-root[data-theme="brutalism"] .tl-cover-tagline { color: #000; font-weight: 800; }
.tl-root[data-theme="brutalism"] .tl-cover-foot {
  display: inline-block; padding: 4px 9px; background: #000; color: #ffff00; font-weight: 800;
}
.tl-root[data-theme="brutalism"] .tl-cover-lowdata {
  border: 3px solid #000; border-radius: 0; background: #fff; box-shadow: 4px 4px 0 #000;
}
.tl-root[data-theme="brutalism"] .tl-metric,
.tl-root[data-theme="brutalism"] .tl-ach-card,
.tl-root[data-theme="brutalism"] .tl-record,
.tl-root[data-theme="brutalism"] .tl-workspace,
.tl-root[data-theme="brutalism"] .tl-mini-chart,
.tl-root[data-theme="brutalism"] .tl-months-heat,
.tl-root[data-theme="brutalism"] .tl-pill,
.tl-root[data-theme="brutalism"] .tl-model-chip,
.tl-root[data-theme="brutalism"] .tl-speech-closing {
  border-radius: 0 !important; border: 4px solid #000; background: #ffffff;
  box-shadow: 10px 10px 0 #000; backdrop-filter: none;
}
.tl-root[data-theme="brutalism"] .tl-metric:nth-child(2),
.tl-root[data-theme="brutalism"] .tl-metric:nth-child(4) { box-shadow: 10px 10px 0 #0000ff; }
.tl-root[data-theme="brutalism"] .tl-metric:nth-child(3),
.tl-root[data-theme="brutalism"] .tl-metric:nth-child(5) { box-shadow: 10px 10px 0 #ff0000; }
.tl-root[data-theme="brutalism"] .tl-metric.hero {
  background: #000000; color: #ffff00; box-shadow: 12px 12px 0 #ff0000;
}
.tl-root[data-theme="brutalism"] .tl-metric.hero .tl-metric-label,
.tl-root[data-theme="brutalism"] .tl-metric.hero .tl-metric-unit { color: #ffff00; }
.tl-root[data-theme="brutalism"] .tl-metric.hero .tl-metric-label::before { background: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-metric.hero .tl-metric-deco { border-color: #ffff00; }
.tl-root[data-theme="brutalism"] .tl-metric-label { color: #000; font-weight: 800; letter-spacing: .08em; }
.tl-root[data-theme="brutalism"] .tl-metric-label::before { width: 9px; height: 9px; border-radius: 0; background: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-metric-num,
.tl-root[data-theme="brutalism"] .tl-ach-value,
.tl-root[data-theme="brutalism"] .tl-big-count,
.tl-root[data-theme="brutalism"] .tl-record-main,
.tl-root[data-theme="brutalism"] .tl-donut-center b,
.tl-root[data-theme="brutalism"] .tl-closing-title { font-weight: 900; letter-spacing: -.05em; }
.tl-root[data-theme="brutalism"] .tl-ach-card:nth-child(2) { background: #00dd22; box-shadow: 10px 10px 0 #000; }
.tl-root[data-theme="brutalism"] .tl-ach-card:nth-child(3) { box-shadow: 10px 10px 0 #ff0000; }
.tl-root[data-theme="brutalism"] .tl-ach-card:nth-child(4) { box-shadow: 10px 10px 0 #0000ff; }
.tl-root[data-theme="brutalism"] .tl-ach-card:nth-child(5) { box-shadow: 10px 10px 0 #00dd22; }
.tl-root[data-theme="brutalism"] .tl-ach-card::after { display: none; }
.tl-root[data-theme="brutalism"] .tl-ach-badge {
  border-radius: 0; border: 4px solid #000; color: #000; background: #ffff00;
  box-shadow: 4px 4px 0 #000; font-weight: 900;
}
.tl-root[data-theme="brutalism"] .tl-ach-icon {
  border: 3px solid #000; border-radius: 0; color: #000; background: #ffff00;
}
.tl-root[data-theme="brutalism"] .tl-record:nth-child(2n) { background: #00dd22; }
.tl-root[data-theme="brutalism"] .tl-record:nth-child(2n + 1) { box-shadow: 10px 10px 0 #0000ff; }
.tl-root[data-theme="brutalism"] .tl-swatch { border-radius: 0; box-shadow: 0 0 0 1.5px #000; }
.tl-root[data-theme="brutalism"] .tl-pill b { color: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-tool-track { height: 12px; border-radius: 0; background: #000; }
.tl-root[data-theme="brutalism"] .tl-tool-fill { border-radius: 0; background: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-donut-circle { stroke: rgba(0, 0, 0, .14); }
.tl-root[data-theme="brutalism"] .tl-donut-seg { stroke: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-heat-cell[data-level="4"] { fill: #ff0000; opacity: 1; }
.tl-root[data-theme="brutalism"] .tl-weekhour-cell[data-level="4"] { background: #ff0000; opacity: 1; }
.tl-root[data-theme="brutalism"] .tl-cta,
.tl-root[data-theme="brutalism"] .tl-action.primary {
  border: 4px solid #000; border-radius: 0; background: #000; color: #ffff00;
  box-shadow: 10px 10px 0 #ff0000; font-weight: 900; text-transform: uppercase; letter-spacing: .04em;
  background-image: none; transition: none;
}
.tl-root[data-theme="brutalism"] .tl-cta.tl-anim {
  animation: tl-rise .8s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 80ms + 120ms);
}
.tl-root[data-theme="brutalism"] .tl-cta::after { display: none; }
.tl-root[data-theme="brutalism"] .tl-cta:hover { transform: translate(-3px, -3px); box-shadow: 14px 14px 0 #ff0000; }
.tl-root[data-theme="brutalism"] .tl-action {
  border: 3px solid #000; border-radius: 0; background: #fff; color: #000; box-shadow: 6px 6px 0 #000; transition: none;
}
.tl-root[data-theme="brutalism"] .tl-arrow-btn {
  border: 3px solid #000; border-radius: 0; background: #fff; color: #000; box-shadow: 5px 5px 0 #000; backdrop-filter: none; transition: none;
}
.tl-root[data-theme="brutalism"] .tl-arrow-btn:hover:not(:disabled) { transform: none; background: #ffff00; border-color: #000; }
.tl-root[data-theme="brutalism"] .tl-nav button::before { border-radius: 0; border: 3px solid #000; width: 12px; height: 12px; }
.tl-root[data-theme="brutalism"] .tl-nav button[aria-current="true"]::before { background: #ff0000; border-color: #000; box-shadow: none; transform: scale(1.15); }
.tl-root[data-theme="brutalism"] .tl-nav-label { background: #000; color: #ffff00; border-radius: 0; }
.tl-root[data-theme="brutalism"] .tl-record,
.tl-root[data-theme="brutalism"] .tl-action,
.tl-root[data-theme="brutalism"] .tl-arrow-btn,
.tl-root[data-theme="brutalism"] .tl-icon-btn,
.tl-root[data-theme="brutalism"] .tl-theme-btn { transition: none; }
.tl-root[data-theme="brutalism"] .tl-record:hover { transform: translate(-4px, -4px); box-shadow: 14px 14px 0 #000; }
.tl-root[data-theme="brutalism"] .tl-speech-closing::after { border: 4px solid #000; border-radius: 0; background: #fff; }
.tl-root[data-theme="brutalism"] .tl-speech-closing .tl-speech-name { color: #ff0000; }
.tl-root[data-theme="brutalism"] .tl-speech-closing .tl-speech-text { color: #000; }
.tl-root[data-theme="brutalism"] .tl-toast { border-radius: 0; background: #000; color: #ffff00; border: 3px solid #fff; }
.tl-root[data-theme="brutalism"] .tl-subhead,
.tl-root[data-theme="brutalism"] .tl-ach-title,
.tl-root[data-theme="brutalism"] .tl-record-kicker,
.tl-root[data-theme="brutalism"] .tl-persona-note,
.tl-root[data-theme="brutalism"] .tl-closing-foot { font-weight: 800; letter-spacing: .1em; color: #000; }

/* ------------------------------------------------------------------ */
/* Spatial UI (VisionOS) (UI UX Pro Max style 55): frosted windows,     */
/* deep blur, floating panes, soft blue field, gaze-depth shadows.      */
/* ------------------------------------------------------------------ */
.tl-root[data-theme="spatial"] {
  --tl-bg: #eaf2ff; --tl-bg2: #dce9ff; --tl-fg: #0d2347; --tl-muted: #52688c;
  --tl-accent: #2f7cff; --tl-accent2: #9dd0ff;
  --tl-card: rgba(255, 255, 255, .58); --tl-card-border: rgba(255, 255, 255, .82);
  --tl-line: rgba(30, 80, 160, .12); --tl-glow: rgba(47, 124, 255, .35);
  --tl-font-display: "Saira", -apple-system, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-body: "Saira", -apple-system, "SF Pro Text", "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  --tl-radius: 28px; --tl-shadow: 0 24px 60px rgba(42, 86, 160, .16), 0 2px 8px rgba(42, 86, 160, .08);
  --tl-grain: 0; --tl-card-blur: blur(40px) saturate(165%);
  background:
    radial-gradient(55% 55% at 82% 10%, rgba(205, 232, 255, .95), transparent 60%),
    radial-gradient(50% 50% at 12% 86%, rgba(223, 214, 255, .85), transparent 62%),
    radial-gradient(50% 45% at 50% 48%, rgba(255, 255, 255, .95), transparent 66%),
    linear-gradient(150deg, #f7faff 0%, #e6f0ff 52%, #eef6ff 100%);
}
.tl-root[data-theme="spatial"] .tl-theme-decor-a {
  top: 10vh; right: 4vw; bottom: auto; left: auto; width: clamp(190px, 25vw, 370px); height: clamp(170px, 32vh, 340px);
  border-radius: 38px; opacity: .7;
  background: linear-gradient(155deg, rgba(255, 255, 255, .8), rgba(255, 255, 255, .3) 55%, rgba(255, 255, 255, .55));
  border: 1px solid rgba(255, 255, 255, .9);
  box-shadow: 0 40px 80px rgba(50, 100, 190, .18), inset 0 1px 0 #fff;
  backdrop-filter: blur(26px) saturate(150%); transform: rotate(-8deg);
}
.tl-root[data-theme="spatial"] .tl-theme-decor-b {
  top: 47vh; left: 5vw; bottom: auto; right: auto; width: clamp(180px, 22vw, 330px); height: clamp(150px, 26vh, 280px);
  border-radius: 34px; opacity: .55;
  background: linear-gradient(160deg, rgba(85, 150, 255, .55), rgba(190, 220, 255, .35));
  border: 1px solid rgba(255, 255, 255, .75);
  box-shadow: 0 36px 70px rgba(49, 105, 210, .2), inset 0 1px 0 rgba(255, 255, 255, .7);
  backdrop-filter: blur(22px); transform: rotate(7deg);
}
.tl-root[data-theme="spatial"] .tl-theme-decor-c {
  top: 8vh; left: 45vw; width: 18vw; height: 18vw; opacity: .8;
  border-radius: 50%; background: radial-gradient(circle, rgba(255, 255, 255, .9), transparent 68%); filter: blur(6px);
}
.tl-root[data-theme="spatial"] .tl-theme-decor-d {
  inset: auto 0 0 0; height: 40vh; opacity: .6;
  background: linear-gradient(0deg, rgba(255, 255, 255, .65), transparent);
}
.tl-root[data-theme="spatial"] .tl-grain,
.tl-root[data-theme="spatial"] .tl-vignette,
.tl-root[data-theme="spatial"] .tl-crt-scan,
.tl-root[data-theme="spatial"] .tl-paper-dots,
.tl-root[data-theme="spatial"] .tl-tape,
.tl-root[data-theme="spatial"] .tl-hairlines,
.tl-root[data-theme="spatial"] .tl-big-ring,
.tl-root[data-theme="spatial"] .tl-beam { display: none; }
.tl-root[data-theme="spatial"] .tl-cover-threads { opacity: .24; }
.tl-root[data-theme="spatial"] .tl-orb { opacity: .32; filter: blur(85px); }
.tl-root[data-theme="spatial"] .tl-topbar {
  background: rgba(255, 255, 255, .4); border-bottom: 1px solid rgba(255, 255, 255, .7);
  backdrop-filter: blur(30px) saturate(160%); padding-bottom: 12px;
}
.tl-root[data-theme="spatial"] .tl-brand { color: #385680; }
.tl-root[data-theme="spatial"] .tl-brand b { color: #0d2347; }
.tl-root[data-theme="spatial"] .tl-brand-year { color: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-brand svg { color: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-themes {
  background: rgba(255, 255, 255, .5); border: 1px solid rgba(255, 255, 255, .85);
  box-shadow: 0 10px 30px rgba(50, 100, 180, .12), inset 0 1px 0 rgba(255, 255, 255, .9);
  backdrop-filter: blur(24px) saturate(150%);
}
.tl-root[data-theme="spatial"] .tl-theme-current { color: #3c5b8a; }
.tl-root[data-theme="spatial"] .tl-topbar .tl-theme-btn { color: #314b76; }
.tl-root[data-theme="spatial"] .tl-topbar .tl-theme-btn[aria-pressed="true"] { color: #0d2347; background: rgba(47, 124, 255, .14); box-shadow: 0 0 0 1px #2f7cff; }
.tl-root[data-theme="spatial"] .tl-topbar .tl-icon-btn {
  background: rgba(255, 255, 255, .55); border-color: rgba(255, 255, 255, .9); color: #0d2347;
  box-shadow: 0 10px 26px rgba(50, 100, 180, .14), inset 0 1px 0 #fff; backdrop-filter: blur(24px);
}
.tl-root[data-theme="spatial"] .tl-progress { background: rgba(47, 124, 255, .12); }
.tl-root[data-theme="spatial"] .tl-progress-fill { background: linear-gradient(90deg, #9dd0ff, #2f7cff); }
.tl-root[data-theme="spatial"] .tl-year { color: #1a4f9c; text-shadow: none; font-weight: 700; }
.tl-root[data-theme="spatial"] .tl-digit-in {
  background: linear-gradient(180deg, #1b4b8f 0%, #3b82f6 55%, #79b8ff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.tl-root[data-theme="spatial"] .tl-year-glow {
  background: radial-gradient(circle, rgba(47, 124, 255, .38), transparent 68%); opacity: .75;
}
.tl-root[data-theme="spatial"] .tl-cover-tagline { color: #314b73; font-weight: 400; }
.tl-root[data-theme="spatial"] .tl-cover-foot { color: #5c76a1; }
.tl-root[data-theme="spatial"] .tl-cover-lowdata {
  background: rgba(255, 255, 255, .45); border-color: rgba(255, 255, 255, .8); color: #3c5b8a; backdrop-filter: blur(20px);
}
.tl-root[data-theme="spatial"] .tl-scene-title { font-weight: 600; letter-spacing: -.035em; color: #0d2347; }
.tl-root[data-theme="spatial"] .tl-eyebrow { color: #2f7cff; letter-spacing: .26em; }
.tl-root[data-theme="spatial"] .tl-scene-sub { color: #506184; }
.tl-root[data-theme="spatial"] .tl-scene-head::before { background: linear-gradient(90deg, #2f7cff, transparent); }
.tl-root[data-theme="spatial"] .tl-scene-head::after {
  content: ""; position: absolute; right: 0; top: -12px; width: 96px; height: 10px; border-radius: 999px;
  background: linear-gradient(90deg, rgba(255, 255, 255, .9), rgba(120, 170, 255, .6));
  box-shadow: 0 8px 30px rgba(47, 124, 255, .25);
}
.tl-root[data-theme="spatial"] .tl-metric,
.tl-root[data-theme="spatial"] .tl-ach-card,
.tl-root[data-theme="spatial"] .tl-record,
.tl-root[data-theme="spatial"] .tl-workspace,
.tl-root[data-theme="spatial"] .tl-mini-chart,
.tl-root[data-theme="spatial"] .tl-months-heat,
.tl-root[data-theme="spatial"] .tl-pill,
.tl-root[data-theme="spatial"] .tl-model-chip,
.tl-root[data-theme="spatial"] .tl-speech-closing {
  border-radius: 28px; border: 1px solid rgba(255, 255, 255, .85);
  background: linear-gradient(155deg, rgba(255, 255, 255, .76), rgba(255, 255, 255, .36));
  box-shadow: 0 26px 60px rgba(42, 86, 160, .16), 0 4px 12px rgba(42, 86, 160, .08), inset 0 1px 0 rgba(255, 255, 255, .95), inset 0 -20px 40px rgba(160, 195, 255, .12);
  backdrop-filter: var(--tl-card-blur);
}
.tl-root[data-theme="spatial"] .tl-metric.hero {
  background:
    radial-gradient(110% 110% at 82% 8%, rgba(255, 255, 255, .9), transparent 56%),
    linear-gradient(145deg, rgba(255, 255, 255, .82), rgba(172, 209, 255, .45));
}
.tl-root[data-theme="spatial"] .tl-metric-label { color: #4f6890; }
.tl-root[data-theme="spatial"] .tl-metric-num { font-weight: 650; }
.tl-root[data-theme="spatial"] .tl-metric.hero .tl-metric-num { color: #1d5cff; }
.tl-root[data-theme="spatial"] .tl-ach-icon { color: #2f7cff; background: rgba(47, 124, 255, .12); border-radius: 16px; }
.tl-root[data-theme="spatial"] .tl-ach-badge { border-color: #2f7cff; color: #1d5cff; background: rgba(47, 124, 255, .06); }
.tl-root[data-theme="spatial"] .tl-pill { background: rgba(255, 255, 255, .45); border-color: rgba(255, 255, 255, .8); box-shadow: 0 8px 24px rgba(42, 86, 160, .08); }
.tl-root[data-theme="spatial"] .tl-pill b { color: #1d5cff; }
.tl-root[data-theme="spatial"] .tl-model-chip { background: rgba(255, 255, 255, .45); }
.tl-root[data-theme="spatial"] .tl-tool-track { background: rgba(30, 80, 160, .1); }
.tl-root[data-theme="spatial"] .tl-tool-fill { background: linear-gradient(90deg, #6fa9ff, #2f7cff); }
.tl-root[data-theme="spatial"] .tl-donut-circle { stroke: rgba(30, 80, 160, .12); }
.tl-root[data-theme="spatial"] .tl-donut-seg { stroke: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-cta {
  background: linear-gradient(180deg, #5aa1ff, #2f7cff 60%, #1e5dd8);
  color: #fff; border: 1px solid rgba(255, 255, 255, .5); border-radius: 999px; font-weight: 650;
  box-shadow: 0 14px 34px rgba(47, 124, 255, .35), inset 0 2px 0 rgba(255, 255, 255, .45), inset 0 -8px 14px rgba(0, 0, 0, .15);
}
.tl-root[data-theme="spatial"] .tl-cta.tl-anim { animation: tl-rise .8s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 80ms + 120ms); }
.tl-root[data-theme="spatial"] .tl-cta::after { display: none; }
.tl-root[data-theme="spatial"] .tl-cta:hover { transform: translateY(-2px); box-shadow: 0 20px 42px rgba(47, 124, 255, .42), inset 0 2px 0 rgba(255, 255, 255, .45); }
.tl-root[data-theme="spatial"] .tl-action {
  background: rgba(255, 255, 255, .45); color: #0d2347; border-color: rgba(255, 255, 255, .8);
  backdrop-filter: blur(22px); box-shadow: 0 10px 26px rgba(42, 86, 160, .12);
}
.tl-root[data-theme="spatial"] .tl-action.primary { background: linear-gradient(180deg, #4a94ff, #2f7cff); color: #fff; border-color: rgba(255, 255, 255, .45); box-shadow: 0 10px 28px rgba(47, 124, 255, .35); }
.tl-root[data-theme="spatial"] .tl-arrow-btn {
  background: rgba(255, 255, 255, .45); border-color: rgba(255, 255, 255, .8); color: #17335f;
  backdrop-filter: blur(22px); box-shadow: 0 8px 22px rgba(42, 86, 160, .1);
}
.tl-root[data-theme="spatial"] .tl-arrow-btn:hover:not(:disabled) { background: rgba(255, 255, 255, .75); border-color: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-nav button::before { border-color: rgba(30, 70, 140, .35); background: rgba(255, 255, 255, .4); }
.tl-root[data-theme="spatial"] .tl-nav button[aria-current="true"]::before { background: #2f7cff; border-color: #2f7cff; box-shadow: 0 0 0 4px rgba(47, 124, 255, .18); }
.tl-root[data-theme="spatial"] .tl-nav-label { background: rgba(255, 255, 255, .88); color: #2b4b7a; box-shadow: 0 8px 22px rgba(42, 86, 160, .12); }
.tl-root[data-theme="spatial"] .tl-heatmap { color: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-heatmap .tl-heat-label { fill: #5b6b8a; }
.tl-root[data-theme="spatial"] .tl-heat-legend i { background: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-weekhour-cell { background: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-weekhour-day, .tl-root[data-theme="spatial"] .tl-weekhour-axis span { color: #5b6b8a; }
.tl-root[data-theme="spatial"] .tl-speech-closing::after { background: rgba(255, 255, 255, .82); border-color: rgba(255, 255, 255, .9); }
.tl-root[data-theme="spatial"] .tl-speech-closing .tl-speech-name { color: #2f7cff; }
.tl-root[data-theme="spatial"] .tl-speech-closing .tl-speech-text { color: #334b6b; }
.tl-root[data-theme="spatial"] .tl-toast { background: #0d2347; color: #fff; }
.tl-root[data-theme="spatial"] .tl-seal-core { border-color: #2f7cff; color: #1d5cff; background: rgba(47, 124, 255, .08); }
.tl-root[data-theme="spatial"] .tl-persona-note,
.tl-root[data-theme="spatial"] .tl-closing-foot,
.tl-root[data-theme="spatial"] .tl-subhead,
.tl-root[data-theme="spatial"] .tl-ach-title,
.tl-root[data-theme="spatial"] .tl-record-kicker { color: #506184; }

/* ------------------------------------------------------------------ */
/* Zero Interface (UI UX Pro Max style 18): ambient light, receding     */
/* chrome, ghosted numbers, pale glass cards, sage feedback only.      */
/* ------------------------------------------------------------------ */
.tl-root[data-theme="zero"] {
  --tl-bg: #f7faf7; --tl-bg2: #eef5ef; --tl-fg: #31443a; --tl-muted: #80958a;
  --tl-accent: #8dbb9e; --tl-accent2: #d6e8da;
  --tl-card: rgba(255, 255, 255, .48); --tl-card-border: rgba(255, 255, 255, .65);
  --tl-line: rgba(120, 150, 130, .16); --tl-glow: rgba(141, 187, 158, .3);
  --tl-font-display: "Saira", "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-body: "Saira", "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  --tl-font-mono: "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  --tl-radius: 32px; --tl-shadow: 0 18px 60px rgba(80, 120, 90, .07);
  --tl-grain: 0; --tl-card-blur: blur(16px) saturate(115%);
  background:
    radial-gradient(55% 55% at 82% 6%, rgba(214, 238, 221, .9), transparent 62%),
    radial-gradient(50% 50% at 8% 92%, rgba(230, 241, 232, .95), transparent 65%),
    #f7faf7;
}
.tl-root[data-theme="zero"] .tl-theme-decor-a {
  top: -24vh; right: -16vw; width: 62vw; height: 62vw; border-radius: 50%; opacity: .9;
  background: radial-gradient(circle, rgba(205, 235, 216, .85), transparent 68%); filter: blur(40px);
}
.tl-root[data-theme="zero"] .tl-theme-decor-b {
  bottom: -28vh; left: -18vw; width: 62vw; height: 62vw; border-radius: 50%; opacity: .9;
  background: radial-gradient(circle, rgba(228, 241, 231, .95), transparent 68%); filter: blur(40px);
}
.tl-root[data-theme="zero"] .tl-theme-decor-c {
  top: 15vh; left: 14vw; width: 72vw; height: 72vw; border-radius: 50%; opacity: .7;
  box-shadow: 0 0 0 60px rgba(120, 150, 130, .035), 0 0 0 140px rgba(120, 150, 130, .025);
}
.tl-root[data-theme="zero"] .tl-theme-decor-d {
  top: 12vh; right: 8vw; width: 12px; height: 12px; border-radius: 50%; opacity: .8;
  background: #8dbb9e; box-shadow: 0 0 40px 12px rgba(141, 187, 158, .55);
  animation: tl-zero-breathe 5s ease-in-out infinite;
}
@keyframes tl-zero-breathe {
  0%, 100% { opacity: .45; transform: scale(.85); }
  50% { opacity: .9; transform: scale(1.15); }
}
.tl-root[data-theme="zero"] .tl-orb,
.tl-root[data-theme="zero"] .tl-grain,
.tl-root[data-theme="zero"] .tl-vignette,
.tl-root[data-theme="zero"] .tl-crt-scan,
.tl-root[data-theme="zero"] .tl-paper-dots,
.tl-root[data-theme="zero"] .tl-tape,
.tl-root[data-theme="zero"] .tl-hairlines,
.tl-root[data-theme="zero"] .tl-big-ring,
.tl-root[data-theme="zero"] .tl-beam { display: none; }
.tl-root[data-theme="zero"] .tl-cover-dust { opacity: .35; }
.tl-root[data-theme="zero"] .tl-cover-threads { opacity: .14; }
.tl-root[data-theme="zero"] .tl-year-glow { display: none; }
.tl-root[data-theme="zero"] .tl-theme-wash { background: radial-gradient(80% 70% at 85% 4%, rgba(141, 187, 158, .22), transparent 62%); }
.tl-root[data-theme="zero"] .tl-topbar { background: transparent; border-bottom: none; padding-bottom: 5px; }
.tl-root[data-theme="zero"] .tl-brand { color: #879c90; }
.tl-root[data-theme="zero"] .tl-brand b { color: #4d6557; }
.tl-root[data-theme="zero"] .tl-brand-year { color: #8dbb9e; }
.tl-root[data-theme="zero"] .tl-brand svg { color: #9cc0a8; }
.tl-root[data-theme="zero"] .tl-themes { background: rgba(255, 255, 255, .3); border-color: rgba(255, 255, 255, .6); backdrop-filter: blur(16px); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7); }
.tl-root[data-theme="zero"] .tl-theme-current { color: #7e9387; }
.tl-root[data-theme="zero"] .tl-topbar .tl-theme-btn { color: #5f7a6d; }
.tl-root[data-theme="zero"] .tl-topbar .tl-theme-btn[aria-pressed="true"] { color: #405849; background: transparent; box-shadow: 0 0 0 1px #8dbb9e; }
.tl-root[data-theme="zero"] .tl-topbar .tl-icon-btn {
  color: #5f7a6d; background: rgba(255, 255, 255, .3); border-color: rgba(255, 255, 255, .6); box-shadow: none; backdrop-filter: blur(14px);
}
.tl-root[data-theme="zero"] .tl-progress { height: 1px; background: rgba(120, 150, 130, .16); }
.tl-root[data-theme="zero"] .tl-progress-fill { background: linear-gradient(90deg, #c7ddcf, #8dbb9e); }
.tl-root[data-theme="zero"] .tl-year {
  color: rgba(95, 125, 107, .1); -webkit-text-stroke: 2px rgba(95, 125, 107, .4);
  letter-spacing: -.06em; font-weight: 400; text-shadow: none;
}
.tl-root[data-theme="zero"] .tl-cover-tagline { color: #566e60; font-weight: 300; font-size: clamp(18px, 1.9vw, 26px); }
.tl-root[data-theme="zero"] .tl-cover-foot { color: #96ab9e; }
.tl-root[data-theme="zero"] .tl-cover-lowdata { background: rgba(255, 255, 255, .35); border-color: rgba(255, 255, 255, .6); color: #6f8778; }
.tl-root[data-theme="zero"] .tl-scene-title { font-weight: 300; letter-spacing: -.02em; color: #33483a; }
.tl-root[data-theme="zero"] .tl-eyebrow { color: #8ea696; letter-spacing: .3em; }
.tl-root[data-theme="zero"] .tl-scene-sub { color: #81958a; }
.tl-root[data-theme="zero"] .tl-scene-head::before { background: linear-gradient(90deg, #9cc0a8, transparent); opacity: .5; width: 48px; }
.tl-root[data-theme="zero"] .tl-scene-head::after { display: none; }
.tl-root[data-theme="zero"] .tl-metric,
.tl-root[data-theme="zero"] .tl-ach-card,
.tl-root[data-theme="zero"] .tl-record,
.tl-root[data-theme="zero"] .tl-workspace,
.tl-root[data-theme="zero"] .tl-mini-chart,
.tl-root[data-theme="zero"] .tl-months-heat,
.tl-root[data-theme="zero"] .tl-pill,
.tl-root[data-theme="zero"] .tl-model-chip,
.tl-root[data-theme="zero"] .tl-speech-closing {
  border-radius: 32px; border: 1px solid rgba(255, 255, 255, .65);
  background: rgba(255, 255, 255, .42);
  box-shadow: 0 18px 50px rgba(80, 120, 90, .06), inset 0 1px 0 rgba(255, 255, 255, .9);
  backdrop-filter: var(--tl-card-blur);
}
.tl-root[data-theme="zero"] .tl-metric.hero {
  background: radial-gradient(110% 110% at 82% 8%, rgba(213, 236, 220, .85), transparent 56%), rgba(255, 255, 255, .36);
}
.tl-root[data-theme="zero"] .tl-metric-label { color: #8aa093; font-weight: 500; }
.tl-root[data-theme="zero"] .tl-metric-label::before { background: #8dbb9e; }
.tl-root[data-theme="zero"] .tl-metric-num,
.tl-root[data-theme="zero"] .tl-ach-value,
.tl-root[data-theme="zero"] .tl-big-count,
.tl-root[data-theme="zero"] .tl-record-main,
.tl-root[data-theme="zero"] .tl-donut-center b { font-weight: 450; letter-spacing: -.035em; color: #3a5043; }
.tl-root[data-theme="zero"] .tl-closing-title,
.tl-root[data-theme="zero"] .tl-persona-title { font-weight: 300; }
.tl-root[data-theme="zero"] .tl-ach-icon { color: #6c9a80; background: rgba(141, 187, 158, .15); border-radius: 50%; }
.tl-root[data-theme="zero"] .tl-ach-badge { border: 1px solid #9cc3a9; color: #6c9a80; background: rgba(255, 255, 255, .35); font-weight: 500; }
.tl-root[data-theme="zero"] .tl-record { background: rgba(255, 255, 255, .38); }
.tl-root[data-theme="zero"] .tl-pill { background: rgba(255, 255, 255, .35); border-color: rgba(255, 255, 255, .65); box-shadow: none; color: #566e60; }
.tl-root[data-theme="zero"] .tl-pill b { color: #6c9a80; }
.tl-root[data-theme="zero"] .tl-tool-track { background: rgba(120, 150, 130, .13); }
.tl-root[data-theme="zero"] .tl-tool-fill { background: linear-gradient(90deg, #a9c9b6, #cfe3d6); }
.tl-root[data-theme="zero"] .tl-donut-circle { stroke: rgba(120, 150, 130, .14); }
.tl-root[data-theme="zero"] .tl-donut-seg { stroke: #8dbb9e; }
.tl-root[data-theme="zero"] .tl-cta {
  background: linear-gradient(180deg, rgba(255, 255, 255, .95), rgba(214, 235, 220, .9));
  color: #2d4b3a; border: 1px solid rgba(255, 255, 255, .95); border-radius: 999px; font-weight: 500;
  box-shadow: 0 18px 46px rgba(80, 120, 90, .14), inset 0 1px 0 #fff; backdrop-filter: blur(18px);
}
.tl-root[data-theme="zero"] .tl-cta.tl-anim { animation: tl-rise .8s var(--tl-ease-out) backwards; animation-delay: calc(var(--i, 0) * 80ms + 120ms); }
.tl-root[data-theme="zero"] .tl-cta::after { display: none; }
.tl-root[data-theme="zero"] .tl-cta:hover { transform: translateY(-2px); box-shadow: 0 24px 54px rgba(80, 120, 90, .18), inset 0 1px 0 #fff; }
.tl-root[data-theme="zero"] .tl-action {
  background: rgba(255, 255, 255, .4); color: #405849; border-color: rgba(255, 255, 255, .7);
  box-shadow: 0 10px 28px rgba(80, 120, 90, .08); backdrop-filter: blur(18px);
}
.tl-root[data-theme="zero"] .tl-action.primary { background: #d5e8da; color: #2d4b3a; border-color: rgba(255, 255, 255, .9); box-shadow: 0 12px 30px rgba(80, 120, 90, .12); }
.tl-root[data-theme="zero"] .tl-arrow-btn {
  background: rgba(255, 255, 255, .35); border-color: rgba(255, 255, 255, .65); color: #70887a;
  box-shadow: none; backdrop-filter: blur(12px);
}
.tl-root[data-theme="zero"] .tl-arrow-btn:hover:not(:disabled) { background: rgba(255, 255, 255, .7); border-color: rgba(141, 187, 158, .5); }
.tl-root[data-theme="zero"] .tl-nav button::before { border-color: rgba(120, 150, 130, .4); background: rgba(255, 255, 255, .3); }
.tl-root[data-theme="zero"] .tl-nav button[aria-current="true"]::before { background: #8dbb9e; border-color: #8dbb9e; box-shadow: 0 0 0 4px rgba(141, 187, 158, .16); }
.tl-root[data-theme="zero"] .tl-nav-label { background: rgba(255, 255, 255, .82); color: #566e60; box-shadow: 0 8px 24px rgba(80, 120, 90, .1); }
.tl-root[data-theme="zero"] .tl-heatmap { color: #8fb8a0; }
.tl-root[data-theme="zero"] .tl-heatmap .tl-heat-label { fill: #8ea696; }
.tl-root[data-theme="zero"] .tl-heat-legend i { background: #8fb8a0; }
.tl-root[data-theme="zero"] .tl-weekhour-cell { background: #8fb8a0; }
.tl-root[data-theme="zero"] .tl-speech-closing::after { background: rgba(255, 255, 255, .75); border-color: rgba(255, 255, 255, .8); }
.tl-root[data-theme="zero"] .tl-speech-closing .tl-speech-name { color: #6c9a80; }
.tl-root[data-theme="zero"] .tl-speech-closing .tl-speech-text { color: #51695b; }
.tl-root[data-theme="zero"] .tl-toast { background: #dcebdd; color: #33483a; }
.tl-root[data-theme="zero"] .tl-seal-core { border-color: #8dbb9e; color: #6c9a80; background: rgba(141, 187, 158, .08); }
.tl-root[data-theme="zero"] .tl-persona-note,
.tl-root[data-theme="zero"] .tl-closing-foot,
.tl-root[data-theme="zero"] .tl-subhead,
.tl-root[data-theme="zero"] .tl-ach-title,
.tl-root[data-theme="zero"] .tl-record-kicker { color: #8ea696; }



/* ------------------------------------------------------------------ */
/* Home: report-style picker before opening, token mix, session cards  */
/* ------------------------------------------------------------------ */
.tl-home-stylebar {
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px;
  margin: 0 0 18px; padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 84%, transparent);
  animation: tl-home-in .6s var(--tl-ease-out) .16s backwards;
}
.tl-home-stylebar-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.tl-home-stylebar-label { display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 650; color: var(--dsw-alias-label-primary); }
.tl-home-stylebar-label svg { color: var(--dsw-alias-brand-primary); }
.tl-home-stylebar-hint { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-home-stylebar-options { display: flex; flex-wrap: wrap; gap: 6px; margin-left: auto; }
.tl-home-style-btn {
  display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 11px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font-size: 12px; cursor: pointer; transition: background .2s, border-color .2s, transform .2s, box-shadow .2s;
}
.tl-home-style-btn:hover { border-color: var(--dsw-alias-brand-primary); transform: translateY(-1px); }
.tl-home-style-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.tl-home-style-btn[aria-pressed="true"] {
  background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); border-color: transparent;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
}
.tl-style-swatch { display: inline-block; width: 12px; height: 12px; border-radius: 50%; flex: none; }
.tl-home-style-btn[aria-pressed="true"] .tl-style-swatch { animation: tl-home-swatch-pulse 2.8s ease-in-out infinite; }
@keyframes tl-home-swatch-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.18); }
}
.tl-home-style-btn:active { transform: scale(.96); }

.tl-miniring { position: relative; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.tl-miniring svg { display: block; width: 100%; height: 100%; transform: rotate(-90deg); }
.tl-miniring-track { stroke: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent); }
.tl-miniring-seg { stroke-linecap: butt; }
.tl-miniring-seg-1 { stroke: var(--dsw-alias-brand-primary); }
.tl-miniring-seg-2 { stroke: var(--dsw-alias-state-success-primary, #22c55e); }
.tl-miniring-seg-3, .tl-miniring-seg-4 { stroke: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, #f59e0b); }
.tl-miniring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; line-height: 1.05; text-align: center; }
.tl-miniring-center b { font-weight: 650; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.tl-miniring-center span { font-size: 9.5px; color: var(--dsw-alias-label-secondary); letter-spacing: .02em; }

.tl-session-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.tl-session-card {
  display: flex; align-items: center; gap: 11px; min-width: 0;
  padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 64%, transparent);
  transition: border-color .2s, background .2s, transform .2s;
  animation: tl-fade-up .65s var(--tl-ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 55ms + .08s);
}
.tl-session-card:hover { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, var(--dsw-alias-border-l1)); background: var(--dsw-alias-bg-layer-2); transform: translateY(-1px); }
.tl-session-card .tl-miniring { width: 56px; height: 56px; }
.tl-session-card .tl-miniring-center b { font-size: 13px; }
.tl-session-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1 1 auto; }
.tl-session-card .tl-session-title {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  white-space: normal; font-size: 13px; line-height: 1.32; overflow-wrap: anywhere;
}
.tl-session-card .tl-session-meta { max-width: none; font-size: 11px; }
.tl-session-extra { font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }

.tl-panel-tokens { grid-column: span 12; }
.tl-token-layout { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(170px, 220px); align-items: center; gap: clamp(18px, 3vw, 42px); }
.tl-token-ring { display: flex; align-items: center; justify-content: center; }
.tl-token-ring .tl-miniring-center b { font-size: 21px; }
.tl-token-ring .tl-miniring-center span { font-size: 10.5px; }
.tl-token-legend { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.tl-token-row { display: grid; grid-template-columns: 10px 48px minmax(50px, 1fr) 86px 48px; align-items: center; gap: 8px; font-size: 12.5px; }
.tl-token-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; background: var(--dsw-alias-brand-primary); }
.tl-token-dot-output { background: var(--dsw-alias-state-success-primary, #22c55e); }
.tl-token-name { color: var(--dsw-alias-label-primary); }
.tl-token-track { height: 8px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); overflow: hidden; }
.tl-token-track > span { display: block; height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); }
.tl-token-row-output .tl-token-track > span { background: var(--dsw-alias-state-success-primary, #22c55e); }
.tl-token-value { font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); font-size: 12px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.tl-token-pct { font-size: 11.5px; color: var(--dsw-alias-label-secondary); text-align: right; font-variant-numeric: tabular-nums; }
.tl-token-cache { display: flex; flex-direction: column; gap: 3px; min-width: 0; padding-left: clamp(14px, 2vw, 24px); border-left: 1px solid var(--dsw-alias-border-l1); }
.tl-token-cache-kicker { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--dsw-alias-label-secondary); font-family: var(--ds-font-family-code, "SFMono-Regular", Menlo, Consolas, monospace); }
.tl-token-cache b { font-size: clamp(24px, 2.5vw, 34px); font-weight: 650; letter-spacing: -.04em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.tl-token-cache-share { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.tl-token-cache-track { height: 6px; margin-top: 5px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); overflow: hidden; }
.tl-token-cache-track > span { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--dsw-alias-state-success-primary, #22c55e), color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, var(--dsw-alias-state-success-primary, #22c55e))); }
.tl-token-note { margin: 12px 0 0; font-size: 11.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); }
@media (max-width: 900px) {
  .tl-home-stylebar-options { margin-left: 0; }
  .tl-token-layout { grid-template-columns: auto minmax(0, 1fr); }
  .tl-token-cache { grid-column: 1 / -1; padding: 10px 0 0; border-left: 0; border-top: 1px solid var(--dsw-alias-border-l1); }
}
@media (max-width: 620px) {
  .tl-home-stylebar-options { width: 100%; }
  .tl-home-style-btn { height: 34px; }
  .tl-session-cards { grid-template-columns: 1fr; }
  .tl-token-layout { grid-template-columns: 1fr; }
  .tl-token-ring { justify-content: flex-start; }
  .tl-token-row { grid-template-columns: 10px 42px minmax(44px, 1fr) auto; }
  .tl-token-pct { display: none; }
}



/* ------------------------------------------------------------------ */
/* Cinema pass: ambient motes, pointer light, opening veil and chrome  */
/* retreating to all four edges; readability / icon scale.             */
/* ------------------------------------------------------------------ */
.tl-open-veil {
  position: absolute; inset: 0; z-index: 4; pointer-events: none; opacity: 0;
  background: radial-gradient(circle at 50% 46%, transparent 26%, color-mix(in srgb, var(--tl-bg) 66%, #000) 100%);
  animation: tl-open-veil 1.75s cubic-bezier(.16, 1, .3, 1) both;
}
@keyframes tl-open-veil {
  0% { opacity: .82; transform: scale(1.035); }
  48% { opacity: .32; }
  100% { opacity: 0; transform: scale(1); }
}
.tl-ambient-motes { position: absolute; inset: 0; pointer-events: none; color: var(--tl-accent); opacity: .8; }
.tl-ambient-motes i {
  position: absolute; display: block; border-radius: 50%; background: currentColor;
  box-shadow: 0 0 10px currentColor; opacity: 0;
  animation: tl-mote-float 11s ease-in-out infinite alternate;
}
@keyframes tl-mote-float {
  0% { opacity: 0; transform: translate3d(0, 16px, 0) scale(.55); }
  32% { opacity: .52; }
  68% { opacity: .28; }
  100% { opacity: 0; transform: translate3d(var(--dx, 12px), var(--dy, -24px), 0) scale(1.12); }
}
.tl-pointer-glow {
  position: absolute; width: 54vmax; height: 54vmax; left: 50%; top: 50%; margin: -27vmax 0 0 -27vmax;
  border-radius: 50%; pointer-events: none; opacity: .5;
  background: radial-gradient(circle, color-mix(in srgb, var(--tl-accent) 18%, transparent), transparent 64%);
  filter: blur(30px);
  transform: translate(calc(var(--tl-px, 0) * 15vmax), calc(var(--tl-py, 0) * 11vmax));
  transition: transform 1s var(--tl-ease-out), opacity .7s;
}
.tl-root[data-theme="brutalism"] .tl-open-veil,
.tl-root[data-theme="brutalism"] .tl-ambient-motes,
.tl-root[data-theme="brutalism"] .tl-pointer-glow { display: none; }
.tl-root .tl-brand svg { filter: drop-shadow(0 0 10px var(--tl-glow)); animation: tl-soft-float 5.6s ease-in-out infinite; }
.tl-counter-pop { animation: tl-counter-pop .62s var(--tl-ease-out) both; }
@keyframes tl-counter-pop {
  0% { opacity: 0; transform: translateY(7px) scale(.92); letter-spacing: .3em; }
  100% { opacity: 1; transform: none; letter-spacing: .16em; }
}
.tl-home-stylebar-label svg { animation: tl-soft-float 5.2s ease-in-out infinite; }
.tl-style-swatch { transition: transform .35s cubic-bezier(.34, 1.56, .64, 1); }
.tl-home-style-btn:hover .tl-style-swatch, .tl-home-style-btn:focus-visible .tl-style-swatch { transform: rotate(14deg) scale(1.12); }

/* Larger, more legible scale. Kept moderate so the dense dashboard and the
   eight report scenes still fit 1263×758 and 390×844. */
.tl-root .tl-brand { font-size: 12.5px; letter-spacing: .16em; gap: 10px; }
.tl-root .tl-icon-btn { width: 40px; height: 40px; }
.tl-root .tl-motion-btn { width: auto; white-space: nowrap; padding: 0 14px; gap: 8px; font-size: 13px; }
.tl-root .tl-arrow-btn { height: 44px; padding: 0 20px; font-size: 13.5px; gap: 10px; }
.tl-root .tl-scene-counter { font-size: 12.5px; }
.tl-root .tl-scene-title { font-size: clamp(34px, 4.7vw, 64px); }
.tl-root .tl-scene-sub { font-size: clamp(14px, 1.22vw, 17.5px); }
.tl-root .tl-eyebrow { font-size: clamp(12px, 1.05vw, 14px); }
.tl-root .tl-metric-label { font-size: 12px; }
.tl-root .tl-metric-unit { font-size: 13.5px; }
.tl-root .tl-metric-num { font-size: clamp(34px, 4.7vw, 68px); }
.tl-root .tl-metric.hero .tl-metric-num { font-size: clamp(92px, 13.4vw, 190px); }
.tl-root .tl-metric.hero .tl-metric-unit { font-size: 15px; }
.tl-root .tl-numbers-strip span { font-size: 13.5px; }
.tl-root .tl-numbers-strip b { font-size: 14px; }
.tl-root .tl-numbers-note { font-size: 11.5px; }
.tl-root .tl-big-count-sub { font-size: 13.5px; }
.tl-root .tl-pill { font-size: 13px; }
.tl-root .tl-ach-title { font-size: 12px; }
.tl-root .tl-ach-value { font-size: clamp(28px, 3.2vw, 46px); }
.tl-root .tl-ach-unit { font-size: 12.5px; }
.tl-root .tl-ach-detail { font-size: 13.5px; }
.tl-root .tl-ach-artifact { font-size: 13.5px; }
.tl-root .tl-ach-artifact .rank { font-size: 11px; }
.tl-root .tl-ach-artifact .edits { font-size: 12px; }
.tl-root .tl-ach-more { font-size: 12px; }
.tl-root .tl-ach-badge { font-size: 12px; }
.tl-root .tl-ach-icon { width: 36px; height: 36px; }
.tl-root .tl-record-kicker { font-size: 11.5px; }
.tl-root .tl-record-main { font-size: clamp(29px, 3.4vw, 48px); }
.tl-root .tl-record-detail { font-size: 13.2px; }
.tl-root .tl-tool-name { font-size: 14.5px; }
.tl-root .tl-tool-rank { font-size: 11.5px; }
.tl-root .tl-tool-count { font-size: 12.5px; }
.tl-root .tl-subhead { font-size: 12px; }
.tl-root .tl-workspace-name { font-size: 14.5px; }
.tl-root .tl-workspace-count { font-size: 12.5px; }
.tl-root .tl-model-chip { font-size: 12.5px; }
.tl-root .tl-donut-center b { font-size: clamp(22px, 2.4vw, 31px); }
.tl-root .tl-donut-legend { font-size: 13px; }
.tl-root .tl-persona-note { font-size: 11.5px; }
.tl-root .tl-persona-comment { font-size: clamp(16px, 1.7vw, 21px); }
.tl-root .tl-closing-summary { font-size: clamp(15px, 1.45vw, 18px); }
.tl-root .tl-closing-foot { font-size: 11.5px; }
.tl-root .tl-closing-again { font-size: 13px; }
.tl-root .tl-speech-text { font-size: 13px; }
.tl-root .tl-chart-label { font-size: 11.5px; }
.tl-root .tl-heat-label { font-size: 10px; }
.tl-root .tl-heat-legend { font-size: 12px; }
.tl-root .tl-weekhour-day { font-size: 10px; }
.tl-root .tl-weekhour-axis span { font-size: 9px; }
.tl-root .tl-chart-note { font-size: 11.5px; }
.tl-root .tl-hour-label { font-size: 10px; }
.tl-root .tl-hour-center-main { font-size: 21px; }
.tl-root .tl-hour-center-sub { font-size: 9px; }
.tl-root .tl-weekbar-label { font-size: 11px; }
.tl-root .tl-nav-label { font-size: 12px; }
.tl-home .tl-home-eyebrow { font-size: 12.5px; gap: 11px; }
.tl-home .tl-home-title { font-size: clamp(35px, 4.5vw, 58px); }
.tl-home .tl-home-sub { font-size: 16px; }
.tl-home .tl-home-chips li { font-size: 12.5px; padding: 7px 13px; }
.tl-home .tl-home-stylebar-label { font-size: 13px; }
.tl-home .tl-home-stylebar-hint { font-size: 12px; }
.tl-home .tl-home-style-btn { font-size: 12.5px; height: 34px; }
.tl-home .tl-panel-head h3 { font-size: 12.5px; }
.tl-home .tl-panel-head span { font-size: 12.5px; }
.tl-home .tl-snap-value { font-size: clamp(22px, 2.2vw, 31px); }
.tl-home .tl-snap-label { font-size: 12.5px; }
.tl-home .tl-annual-year { font-size: clamp(60px, 9vw, 118px); }
.tl-home .tl-annual-heading { font-size: clamp(19px, 2.05vw, 26px); }
.tl-home .tl-annual-desc { font-size: 14.5px; }
.tl-home .tl-annual-stat b { font-size: 22px; }
.tl-home .tl-annual-stat span { font-size: 13px; }
.tl-home .tl-btn { min-height: 44px; font-size: 14.5px; }
.tl-home .tl-annual-hint { font-size: 13px; }
.tl-home .tl-annual-meta { font-size: 13px; }
.tl-home .tl-home-privacy { font-size: 13px; }
.tl-home .tl-dash-row-label, .tl-home .tl-dash-row-value { font-size: 13px; }
.tl-home .tl-dash-row-detail { font-size: 12px; }
.tl-home .tl-home-mascot-bubble { font-size: 13px; }


.tl-token-track > span, .tl-token-cache-track > span {
  transform-origin: left center;
  animation: tl-token-grow 1.15s var(--tl-ease-out) both;
  animation-delay: .18s;
}
@keyframes tl-token-grow {
  from { transform: scaleX(0); opacity: .2; }
  to { transform: none; opacity: 1; }
}
.tl-home .tl-home-eyebrow svg { filter: drop-shadow(0 0 12px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)); }


@media (max-width: 860px) {
  .tl-home-head { grid-template-columns: minmax(0, 1fr); }
  .tl-home-mascot { display: none; }
  .tl-home-stylebar { padding: 11px 12px; }
}



/* ------------------------------------------------------------------ */
/* Mascot ensemble: speech avatars, chibi / Big Fish companions, etc.  */
/* ------------------------------------------------------------------ */
.tl-home-mascot > .tl-home-chibi {
  position: absolute; z-index: 2; left: -64px; bottom: 2px; width: 112px; height: auto; max-height: none;
  filter: drop-shadow(0 16px 26px rgba(20, 50, 110, .26)); pointer-events: none;
  animation: tl-home-chibi-float 6.6s ease-in-out -1.2s infinite;
}
@keyframes tl-home-chibi-float {
  0%, 100% { transform: translateY(0) rotate(-1.5deg); }
  50% { transform: translateY(-7px) rotate(2deg); }
}
@media (max-width: 1100px) {
  .tl-home-mascot > .tl-home-chibi { display: none; }
}

/* The Spatial UI theme keeps extra companions behind the glass, so they add
   presence without sitting on top of the data. */
.tl-spatial-friends { display: none; }
.tl-root[data-theme="spatial"] .tl-spatial-friends {
  display: block; position: absolute; inset: 0; z-index: 1; overflow: hidden; pointer-events: none;
}
.tl-friend { position: absolute; pointer-events: none; user-select: none; }
.tl-friend-bust {
  right: 1.5vw; bottom: -4vh; width: clamp(190px, 23vw, 350px); height: auto; opacity: .9;
  filter: drop-shadow(0 36px 58px rgba(30, 84, 178, .26));
  animation: tl-friend-bob 8.6s ease-in-out infinite;
}
.tl-friend-chibi {
  right: 20vw; top: 9vh; width: clamp(112px, 13vw, 188px); height: auto; opacity: .94;
  filter: drop-shadow(0 20px 36px rgba(30, 84, 178, .23));
  animation: tl-friend-bob 7.1s ease-in-out -1.4s infinite;
}
@keyframes tl-friend-bob {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
  50% { transform: translate3d(0, -10px, 0) rotate(1.2deg); }
}
.tl-root[data-theme="spatial"][data-scene="closing"] .tl-friend-bust,
.tl-root[data-theme="spatial"][data-scene="closing"] .tl-friend-chibi { opacity: .28; }
@media (max-width: 900px) {
  .tl-friend-bust { display: none; }
  .tl-friend-chibi { right: 4vw; top: 11vh; width: 104px; opacity: .85; }
  .tl-root[data-theme="spatial"]:not([data-scene="cover"]) .tl-friend-chibi { display: none; }
}

`
