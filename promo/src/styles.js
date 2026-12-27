export function buildCSS(fontUrl) {
  return `
@font-face { font-family: 'Saira'; src: url("${fontUrl}") format('woff2'); font-weight: 400 800; font-stretch: 100% 125%; font-display: block; }
html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: #eef6ff; }
* { box-sizing: border-box; }
.film {
  position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; isolation: isolate;
  color: #0d2347; background: #eef6ff;
  font-family: "Noto Sans CJK SC", "Noto Sans SC", "HarmonyOS Sans SC", "PingFang SC", sans-serif;
  -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision;
}
.film img { pointer-events: none; user-select: none; }
.scene { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; }

/* ---------- living spatial background ---------- */
.film-bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; background: linear-gradient(135deg, #f8fbff 0%, #e8f2ff 45%, #d5e7ff 100%); }
.planet { position: absolute; border-radius: 50%; }
.planet-a { width: 1120px; height: 1120px; right: -320px; top: -460px; background: radial-gradient(circle at 45% 45%, rgba(84, 156, 255, .42), rgba(125, 184, 255, .16) 42%, transparent 70%); }
.planet-b { width: 1000px; height: 1000px; left: -380px; bottom: -520px; background: radial-gradient(circle at 55% 45%, rgba(154, 170, 255, .3), rgba(186, 169, 255, .12) 44%, transparent 72%); }
.planet-c { width: 820px; height: 820px; left: 590px; top: 280px; background: radial-gradient(circle, rgba(255, 255, 255, .82), rgba(255, 255, 255, .18) 45%, transparent 70%); }
.bg-grid { position: absolute; inset: -20%; opacity: .22; background-image: linear-gradient(rgba(47, 124, 255, .1) 1.2px, transparent 1.2px), linear-gradient(90deg, rgba(47, 124, 255, .1) 1.2px, transparent 1.2px); background-size: 132px 132px; transform: rotate(-8deg); }
.orbit { position: absolute; border-radius: 50%; border: 1.5px solid rgba(47, 124, 255, .17); }
.orbit-a { width: 1320px; height: 1320px; left: 900px; top: -260px; border-style: dashed; }
.orbit-b { width: 1000px; height: 1000px; left: -360px; top: 380px; border-color: rgba(112, 160, 255, .17); }
.orbit-c { width: 690px; height: 690px; left: 1180px; top: 560px; border-color: rgba(255, 255, 255, .7); }
.motes { position: absolute; inset: 0; }
.mote { position: absolute; border-radius: 50%; background: #4d95ff; box-shadow: 0 0 16px 4px rgba(110, 176, 255, .5); opacity: .35; }

/* ---------- chapter rail (the film's own 8-scene anchor) ---------- */
.rail { position: absolute; left: 50%; bottom: 20px; z-index: 90; display: flex; gap: 6px; transform: translate3d(-50%, 0, 0); visibility: hidden; opacity: 0; }
.rail-glow { position: absolute; top: 0; left: 0; z-index: 2; width: 110px; height: 68px; border-radius: 17px; opacity: 0; pointer-events: none; background: linear-gradient(100deg, transparent, rgba(150, 204, 255, .48), transparent); mix-blend-mode: screen; filter: blur(1px); }
.rail-tile {
  width: 110px; height: 68px; border-radius: 17px; padding: 9px 12px 7px; display: flex; flex-direction: column; justify-content: center; gap: 1px;
  background: rgba(7, 27, 58, .78); border: 1px solid rgba(255, 255, 255, .13); color: rgba(228, 242, 255, .58);
  box-shadow: 0 18px 40px rgba(10, 36, 84, .22); backdrop-filter: blur(14px);
}
.rail-num { font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 11px; letter-spacing: .08em; opacity: .62; }
.rail-label { font-size: 17px; font-weight: 650; letter-spacing: .02em; white-space: nowrap; }
.rail-tile.is-lit { background: rgba(7, 27, 58, .86); border-color: rgba(141, 198, 255, .64); color: #f8fbff; }
.rail-tile.is-lit .rail-num { color: #8ec7ff; opacity: .95; }
.rail-tile.is-done { background: rgba(47, 124, 255, .38); border-color: rgba(141, 198, 255, .45); color: #f4f9ff; }
.rail-tile.is-active { background: linear-gradient(135deg, #2f7cff, #1d5fe8); border-color: rgba(220, 240, 255, .9); color: #fff; box-shadow: 0 16px 36px rgba(47, 124, 255, .42); }

.cut-sweep { position: absolute; top: -15%; left: 0; width: 540px; height: 130%; z-index: 80; pointer-events: none; opacity: 0; background: linear-gradient(100deg, transparent 22%, rgba(255, 255, 255, .72) 48%, rgba(141, 198, 255, .34) 58%, transparent 78%); }

/* ---------- hook ---------- */
.hook { color: #0d2347; }
.hook-kicker { position: absolute; left: 120px; top: 78px; z-index: 3; font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 19px; letter-spacing: .28em; color: #2f7cff; text-transform: uppercase; }
.hook-year { position: absolute; left: 100px; top: 110px; z-index: 2; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 380px; line-height: .82; font-weight: 760; letter-spacing: -.065em; white-space: nowrap; background: linear-gradient(135deg, #0d2347 4%, #2f7cff 54%, #8ccaff 98%); -webkit-background-clip: text; background-clip: text; color: transparent; transform-origin: 32% 55%; }
.hook-ring { position: absolute; left: 474px; top: 354px; z-index: 1; border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%); }
.ring-a { width: 640px; height: 640px; border: 2px solid rgba(47, 124, 255, .38); }
.ring-b { width: 790px; height: 790px; border: 1.5px dashed rgba(106, 166, 255, .43); }
.hook-stats { position: absolute; left: 120px; top: 542px; z-index: 4; display: flex; gap: 14px; }
.hstat { width: 228px; height: 92px; padding: 12px 18px 11px; border-radius: 22px; display: flex; flex-direction: column; justify-content: center; background: rgba(255, 255, 255, .58); border: 1.5px solid rgba(255, 255, 255, .92); box-shadow: 0 20px 44px rgba(30, 80, 170, .13); backdrop-filter: blur(18px); }
.hstat-num { font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 44px; line-height: 1; font-weight: 700; letter-spacing: -.035em; color: #0d2347; font-variant-numeric: tabular-nums; }
.hstat-label { margin-top: 3px; font-size: 18px; color: #39537f; }
.hook-title { position: absolute; left: 120px; top: 648px; z-index: 4; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 74px; font-weight: 700; line-height: 1.14; letter-spacing: -.03em; color: #0d2347; }
.hook-line { display: block; height: 1.15em; overflow: hidden; }
.hook-line > span { display: block; transform-origin: left bottom; }
.hook-sub { position: absolute; left: 122px; top: 842px; z-index: 4; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 38px; font-weight: 520; letter-spacing: .02em; color: #2f7cff; }
.hook-char { position: absolute; z-index: 2; filter: drop-shadow(0 34px 42px rgba(24, 70, 150, .21)); }
.hook-full { right: 48px; top: 136px; width: 340px; transform-origin: 50% 100%; }
.hook-full img { display: block; width: 100%; height: auto; }
.hook-chibi { position: absolute; right: 392px; bottom: 168px; width: 182px; z-index: 3; filter: drop-shadow(0 20px 30px rgba(24, 70, 150, .2)); transform-origin: 50% 100%; }
.hook-face { position: absolute; right: 430px; top: 64px; width: 114px; height: 114px; z-index: 4; padding: 4px; border-radius: 50%; background: rgba(255, 255, 255, .66); box-shadow: 0 18px 40px rgba(24, 70, 150, .18), inset 0 0 0 1px rgba(255, 255, 255, .9); }
.hook-face img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
.hook-shadow { position: absolute; right: 392px; bottom: 146px; width: 182px; height: 26px; z-index: 1; border-radius: 50%; background: radial-gradient(ellipse, rgba(20, 60, 140, .22), transparent 70%); filter: blur(2px); }
.hook-light { position: absolute; left: 0; top: -300px; width: 330px; height: 1700px; z-index: 6; pointer-events: none; opacity: 0; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .8), transparent); mix-blend-mode: screen; }

/* ---------- desk / report opening ---------- */
.desk { background: #f6faff; }
.desk-view { position: absolute; left: 0; top: 0; width: 1920px; height: 900px; overflow: hidden; background: #f6faff; }
.desk-cam { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 50% 0%; }
.desk-img { display: block; width: 1920px; height: 1080px; object-fit: cover; object-position: 50% top; }
.desk-cursor { position: absolute; left: 0; top: 0; z-index: 7; width: 38px; height: 48px; transform-origin: 8px 8px; filter: drop-shadow(0 8px 14px rgba(7, 27, 58, .32)); }
.desk-click { position: absolute; left: 0; top: 0; z-index: 6; width: 84px; height: 84px; border-radius: 50%; border: 3px solid #2f7cff; box-shadow: 0 0 0 10px rgba(47, 124, 255, .16), 0 0 36px rgba(47, 124, 255, .42); opacity: 0; pointer-events: none; }
.desk-scan { position: absolute; top: -20%; left: 0; z-index: 4; width: 300px; height: 140%; opacity: 0; pointer-events: none; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .6), transparent); mix-blend-mode: screen; }
.desk-band { position: absolute; left: 0; top: 900px; width: 1920px; height: 180px; z-index: 5; overflow: hidden; color: #fff; background: linear-gradient(90deg, #061632 0%, #092858 58%, #0d3774 100%); box-shadow: 0 -16px 44px rgba(8, 34, 80, .2); }
.band-edge { position: absolute; left: 0; top: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #6fb4ff 22%, #d8edff 50%, #6fb4ff 78%, transparent); }
.band-panel { position: absolute; inset: 0; z-index: 2; display: flex; align-items: center; padding: 22px 80px 20px; opacity: 0; pointer-events: none; }
.band-a { flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; }
.band-b { justify-content: space-between; gap: 42px; }
.band-c { justify-content: space-between; gap: 30px; }
.band-kicker { font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 16px; letter-spacing: .18em; color: #84b7ff; text-transform: uppercase; margin-bottom: 7px; }
.band-title { font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 36px; line-height: 1.18; font-weight: 650; letter-spacing: -.015em; color: #fff; }
.band-a .band-title { font-size: 40px; }
.band-b .band-title { font-size: 33px; }
.band-c .band-title { font-size: 34px; }
.band-sub { margin-top: 3px; font-size: 18px; line-height: 1.45; color: rgba(218, 236, 255, .72); }
.band-b-copy { width: 420px; flex: none; }
.band-stats { flex: 1; display: flex; justify-content: flex-end; align-items: center; gap: 34px; }
.bstat { min-width: 154px; display: flex; flex-direction: column; }
.bnum { font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 48px; line-height: .95; font-weight: 700; letter-spacing: -.025em; color: #fff; font-variant-numeric: tabular-nums; }
.blabel { margin-top: 9px; font-size: 17px; color: rgba(196, 222, 255, .7); }
.band-c-copy { width: 570px; flex: none; }
.band-themes { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; max-width: 1060px; }
.band-theme { display: inline-flex; align-items: center; padding: 11px 17px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, .17); background: rgba(255, 255, 255, .055); font-size: 17px; color: rgba(225, 241, 255, .68); white-space: nowrap; }
.band-theme.is-on { background: #2f7cff; border-color: #9dcdff; color: #fff; font-weight: 650; box-shadow: 0 10px 28px rgba(47, 124, 255, .35); }
.band-sample { position: absolute; right: 80px; bottom: 17px; z-index: 3; font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 16px; letter-spacing: .08em; color: rgba(201, 225, 255, .62); }
.cover-reveal { position: absolute; inset: 0; z-index: 20; display: none; overflow: hidden; background: #eaf2ff; will-change: clip-path; }
.cover-note { position: absolute; left: 110px; top: 32px; z-index: 30; display: flex; align-items: center; gap: 14px; padding: 11px 20px; border-radius: 999px; border: 1px solid rgba(141, 198, 255, .36); background: rgba(7, 27, 58, .8); color: #fff; box-shadow: 0 18px 42px rgba(7, 27, 58, .2); backdrop-filter: blur(16px); opacity: 0; pointer-events: none; white-space: nowrap; }
.cover-note-tag { font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 14px; letter-spacing: .18em; color: #84b7ff; }
.cover-note-main { font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 31px; font-weight: 650; letter-spacing: -.01em; }
.cover-note-sub { font-size: 18px; color: rgba(219, 236, 255, .72); }
.cover-reveal img { display: block; width: 1920px; height: 1080px; object-fit: cover; transform-origin: 50% 50%; }

/* ---------- report montage ---------- */
.tour { background: #eaf2ff; }
.tour-stack { position: absolute; inset: 0; }
.tour-shot { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; display: none; transform-origin: 50% 50%; }
.tour-topshade { position: absolute; inset: 0; z-index: 5; pointer-events: none; background: linear-gradient(180deg, rgba(6, 22, 50, .08), transparent 16%, transparent 80%, rgba(6, 22, 50, .12)); }
.tour-sweep { position: absolute; left: 0; top: -15%; z-index: 6; width: 500px; height: 130%; opacity: 0; pointer-events: none; background: linear-gradient(100deg, transparent 25%, rgba(255, 255, 255, .7) 50%, transparent 75%); }

/* ---------- six themes ---------- */
.themes { overflow: hidden; }
.themes-ghost { position: absolute; right: 40px; bottom: -190px; z-index: 0; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 940px; line-height: .8; font-weight: 780; color: rgba(47, 124, 255, .075); letter-spacing: -.08em; transform-origin: 50% 60%; }
.themes-copy { position: absolute; left: 112px; top: 106px; z-index: 4; width: 600px; }
.themes-kicker { font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 17px; letter-spacing: .23em; color: #2f7cff; text-transform: uppercase; }
.themes-title { margin: 9px 0 8px; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 116px; line-height: .95; font-weight: 720; letter-spacing: -.04em; color: #0d2347; }
.themes-sub { margin: 0; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 40px; line-height: 1.15; font-weight: 650; letter-spacing: -.015em; color: #1d5fe8; }
.themes-line { margin: 18px 0 13px; font-size: 23px; line-height: 1.5; color: #39537f; }
.themes-foot { display: flex; align-items: center; gap: 10px; font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 18px; color: #2b4b7e; }
.themes-foot-dot { width: 11px; height: 11px; border-radius: 50%; background: #2f7cff; box-shadow: 0 0 0 5px rgba(47, 124, 255, .13), 0 0 18px rgba(47, 124, 255, .6); }
.themes-grid { position: absolute; left: 690px; top: 180px; z-index: 5; width: 1140px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px 24px; }
.theme-card { position: relative; opacity: 0; transform-origin: 50% 80%; }
.theme-card-frame { position: relative; height: 202px; border-radius: 20px; overflow: hidden; background: #fff; border: 1.5px solid rgba(255, 255, 255, .92); box-shadow: 0 24px 52px rgba(30, 70, 150, .17); }
.theme-card-frame img { display: block; width: 100%; height: 100%; object-fit: cover; }
.theme-card.is-featured .theme-card-frame { border: 3px solid #2f7cff; box-shadow: 0 30px 68px rgba(47, 124, 255, .3), 0 0 0 6px rgba(47, 124, 255, .11); }
.theme-badge { position: absolute; top: 13px; right: 13px; padding: 5px 11px; border-radius: 999px; background: #2f7cff; color: #fff; font-size: 16px; font-weight: 700; line-height: 1; box-shadow: 0 8px 20px rgba(47, 124, 255, .35); }
.theme-shine { position: absolute; top: 0; left: 0; width: 38%; height: 100%; opacity: 0; background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .8), transparent); transform: translateX(-150%) skewX(-18deg); pointer-events: none; }
.theme-card-label { display: flex; align-items: center; gap: 9px; margin-top: 10px; font-size: 21px; line-height: 1.2; font-weight: 600; color: #0d2347; }
.theme-dot { width: 14px; height: 14px; flex: none; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .65); }
.theme-dot-spatial { background: #2f7cff; }
.theme-dot-film { background: #b85c2e; }
.theme-dot-terminal { background: #4ee08a; }
.theme-dot-endfield { background: #e2d500; }
.theme-dot-brutalism { background: #ffeb00; }
.theme-dot-zero { background: #c6ddc8; }
.themes-friends { position: absolute; left: 44px; top: 490px; z-index: 3; width: 600px; height: 590px; pointer-events: none; }
.themes-full { position: absolute; left: 0; top: 10px; width: 300px; height: auto; filter: drop-shadow(0 30px 46px rgba(24, 70, 150, .2)); transform-origin: 50% 100%; }
.themes-chibi { position: absolute; left: 290px; top: 268px; width: 166px; height: auto; filter: drop-shadow(0 20px 30px rgba(24, 70, 150, .19)); transform-origin: 50% 100%; }
.themes-face { position: absolute; left: 354px; top: 80px; width: 108px; height: 108px; padding: 4px; border-radius: 50%; background: rgba(255, 255, 255, .66); box-shadow: 0 16px 36px rgba(24, 70, 150, .16); }
.themes-face img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
.themes-sweep { position: absolute; top: -15%; left: 0; z-index: 7; width: 460px; height: 130%; opacity: 0; pointer-events: none; background: linear-gradient(100deg, transparent 25%, rgba(255, 255, 255, .7) 50%, transparent 75%); }

/* ---------- landing ---------- */
.landing { overflow: hidden; }
.landing-ghost { position: absolute; right: 60px; top: 120px; z-index: 0; font-family: "Saira", sans-serif; font-size: 860px; line-height: .8; font-weight: 780; color: rgba(47, 124, 255, .08); letter-spacing: -.08em; transform-origin: 50% 55%; }
.landing-kicker { position: absolute; left: 118px; top: 80px; z-index: 3; font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 18px; letter-spacing: .24em; color: #2f7cff; text-transform: uppercase; }
.landing-title { position: absolute; left: 112px; top: 120px; z-index: 3; margin: 0; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 130px; line-height: 1.06; font-weight: 750; letter-spacing: -.04em; color: #0d2347; white-space: nowrap; }
.lchar { display: inline-block; will-change: transform; }
.landing-tagline { position: absolute; left: 118px; top: 322px; z-index: 3; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 64px; line-height: 1.15; font-weight: 650; letter-spacing: -.02em; color: #1d5fe8; }
.landing-sub { position: absolute; left: 120px; top: 418px; z-index: 3; font-size: 26px; color: #39537f; }
.landing-command { position: absolute; left: 112px; top: 496px; z-index: 4; width: 1090px; height: 98px; padding: 14px 26px 13px; border-radius: 24px; border: 1px solid rgba(141, 198, 255, .26); background: #071b3a; box-shadow: 0 26px 54px rgba(7, 27, 58, .27); display: flex; flex-direction: column; justify-content: center; gap: 5px; color: #fff; }
.cmd-label { font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 16px; letter-spacing: .18em; color: #84b7ff; text-transform: uppercase; }
.cmd-line { display: flex; align-items: center; gap: 8px; font-family: "JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace; font-size: 29px; line-height: 1.15; letter-spacing: -.02em; white-space: nowrap; }
.cmd-prompt { color: #6fb4ff; }
.cmd-text { color: #fff; }
.cmd-caret { color: #6fb4ff; }
.landing-chips { position: absolute; left: 120px; top: 614px; z-index: 3; display: flex; gap: 10px; }
.landing-chips span { display: inline-flex; padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, .92); background: rgba(255, 255, 255, .52); font-size: 20px; color: #39537f; box-shadow: 0 10px 24px rgba(30, 80, 170, .09); backdrop-filter: blur(12px); }
.landing-final { position: absolute; left: 118px; top: 728px; z-index: 3; font-family: "Saira", "Noto Sans CJK SC", sans-serif; font-size: 46px; line-height: 1.2; font-weight: 560; letter-spacing: -.01em; color: #0d2347; }
.landing-credit { position: absolute; left: 112px; top: 856px; z-index: 3; display: flex; flex-direction: column; gap: 5px; width: 1180px; padding-top: 10px; border-top: 1px solid rgba(13, 35, 71, .14); font-size: 19px; line-height: 1.35; color: #5d7393; opacity: 0; }
.landing-char { position: absolute; z-index: 2; filter: drop-shadow(0 34px 44px rgba(24, 70, 150, .22)); }
.landing-full { right: 52px; top: 196px; width: 360px; transform-origin: 50% 100%; }
.landing-full img { display: block; width: 100%; height: auto; }
.landing-chibi { position: absolute; right: 404px; top: 714px; width: 186px; z-index: 3; filter: drop-shadow(0 20px 30px rgba(24, 70, 150, .2)); transform-origin: 50% 100%; }
.landing-face { position: absolute; right: 448px; top: 112px; width: 112px; height: 112px; z-index: 4; padding: 4px; border-radius: 50%; background: rgba(255, 255, 255, .66); box-shadow: 0 18px 40px rgba(24, 70, 150, .17); }
.landing-face img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
.landing-light { position: absolute; left: 0; top: -15%; z-index: 6; width: 430px; height: 130%; opacity: 0; pointer-events: none; background: linear-gradient(100deg, transparent 25%, rgba(255, 255, 255, .8) 50%, transparent 75%); }
`;
}
