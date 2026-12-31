# Changelog

## 0.1.3 — 2026-12-27

Compatibility update for DSH 0.4.

### Changed

- Raised `engines.dsh` from `^0.3.0-rc.5` to `^0.4.0-rc.2` so DSH 0.4 no longer skips the bundle
  or disables its plugin row as incompatible. The session query, session persistence, Web route,
  sidebar and settings APIs used by the plugin are unchanged in 0.4.0-rc.2.
- README, English README, detail docs and the in-app version surfaces now name 0.1.3 and DSH 0.4.

## 0.1.2 — 2026-12-27

First working milestone: the annual report.

### Added

- Local session indexing through the running DSH `sessionQuery` / `sessionPersistence` services,
  with revision-based incremental reuse, corrupt-session skipping and an Asia/Shanghai calendar.
- Annual statistics: conversations, messages, user messages, active days, active hours, top tools,
  workspaces and models, token totals (input + output), reply characters, completed todo items and
  delivered files from successful write/edit/apply_patch calls.
- Annual records: longest day, longest streak, deepest night and longest session; rule-based
  persona with a stable key the client localizes.
- Full-screen annual report: eight scenes (cover, numbers, months, achievements, records, tools,
  persona, closing), keyboard/wheel/touch navigation, a skip-animation toggle and reduced-motion
  support. Themes: film, terminal, Endfield and the three ui-ux-pro-max styles added below; Spatial UI
  is the default (journal, minimal gallery and 3D Hyperreal were removed).
- Export: 1080 px long PNG via html-to-image, Markdown report and share text; Markdown follows the
  active language.
- Host routes under `/api/annual-report` with session admission, same-origin checks, a custom write
  header, a 1 MB body limit, atomic JSON writes and a persisted one-at-a-time job queue.
- One left-sidebar entry (label **DSH 年度报告** / **DSH Annual Report**), its main page and a settings
  section; bilingual zh/en copy. Version 0.1.2.
- Local anime mascot artwork (transparent WebP, bundled into the client): full-body standing figure on
  the home page, small chibi figure in the report closing scene.

### Home

- Rewritten promotional copy: after opening, the headline is **「你有一份年度报告待查收。」** with a
  more concrete subtitle and four informative chips (scenes, themes, local computation, export).
- Dense report desk instead of a single card: annual snapshot (8 metrics), twelve-month bar chart,
  record book, top tools/workspaces/models, finished work, persona, recent sessions and an eight-item
  guide to the report. A "how it is counted" panel and index/data footer add context.
- The whole report card is clickable; clicking it expands the full-screen report from the card's
  rectangle (clip-path WAAPI expansion). Buttons still do their own action.
- Cards on this page are static: no floating orb, sweep, sheen, hover tilt or entrance animation.
- When no report exists yet the desk still shows the scene guide, recent sessions and counting notes.

### Motion and cinematics

- Scene transitions keep both scenes alive at once: the outgoing layer continues its content
  animations while it leaves, and the incoming layer starts immediately; navigation no longer locks
  for the whole transition, so rapid turns stack up to two leaving layers.
- Overlap is explicit: the old layer stays opaque for the first 35% and fades out while the new one is
  fully opaque at 45%.
- Each scene enters from its own direction: cover and closing zoom, numbers from the right, months
  from below, achievements from above, records from the left, tools diagonally from the top-right,
  persona diagonally from the bottom-left. Backward navigation mirrors the axis; the outgoing layer
  leaves the opposite way. Sweeps follow horizontal, vertical, diagonal or radial axes.
- Count-ups settle with a pulse and glow; the cover year rolls with an overshoot bounce.
- Pointer-driven camera drift moves the ambient orbs, the big ring and the cover threads.
- Film theme adds grain flicker and a subtle projector gate weave on the cover threads.
- Card-level flashiness removed: no tilt, cursor spotlight, flip, rotating badge ring, sheen sweeps,
  icon pops, row slides or hover lifts on achievement/record/metric/tool/workspace cards or model chips.
  Chart motion, scene titles, background ambience and transitions remain.
- Report cards keep simple fade/rise entrances only.
- Reduced motion / skip disables every animation and swaps scenes instantly; the export sheet is
  animation-free and all decorative pseudo-elements are hidden.

### Package identity and naming

- Renamed the npm package from `dsh-threadline` to **`dsh-annual-report`**. The client module id, the
  bundle row id (`annual-report`), the API prefix (`/api/annual-report`), the write header
  (`x-dsh-annual-report`), the sidebar/main/settings slot ids and the export filenames now follow the
  new name. Export downloads are `dsh-annual-report-<year>.png` and `.md`.
- Normalized the display names to **DSH 年度报告** and **DSH Annual Report** (the non-standard
  underscore form is gone) across the sidebar, settings, closing credit, long-image
  footer, plugin locale metadata and docs.
- Renamed the local data directory to `plugin-data/dsh-annual-report/`; the first start copies data
  from the old `plugin-data/dsh-threadline/` directory and leaves the old one as a backup. The
  existing cached report, index and settings are preserved by this copy.

### Immersive report

- The report opens in full immersion: no chrome at all. See the pure-immersion pass below for the final
  interaction (Esc / two-finger swipe to close; no mouse- or Tab-revealed controls).

### Theme differentiation

- **Film**: sprocket strips down both edges, serif typography, warm grain and projector weave.
- **Terminal**: green grid, sweeping scan beam, prompt-prefixed eyebrow, blinking brand cursor,
  square HUD panels and a 0-radius button set.
- **Endfield** (new; replaces journal and minimal gallery): concrete-grey body, charcoal hardware top
  bar with 1:1:4 tricolour mark, signal-yellow actions, Saira wide numerals, sharp 2px cards,
  topographic contour background and 45° micro-stripes.

### DeepSeek Big Fish speech bubbles

- Both mascots now have a speech bubble signed **DeepSeek 大肥鱼 / DeepSeek Big Fish** with a roast
  chosen by local rules from the report's real numbers (night owl, tool calls, output characters,
  delivered files, streaks, conversations, low-data "underwater" line). No model call or network is
  involved; the same deterministic line appears on the home page and closing scene.
- The bubble carries a name tag, a pulsing name dot and a soft pop-in; mobile closing moves the bubble
  and chibi into normal flow below the footer so they never cover the foot line.

### More micro-motion

- Mascot drift + glow breathing, speech bubble pop-in, home chip dots breathing in sequence,
  click-to-expand hint arrow nudging, panel-head rule drawing in, brand glyph floating, active theme
  swatch glowing, terminal cursor blinking, journal tape swaying. Reduced-motion still disables all of
  this; the export sheet remains static.


### Varied card arrivals, cleaner turns, real scrolling

- Cards in numbers, achievements, records, tools, the timeline side and the home panels now cycle
  through six entrances per slot (left, right, up, down, zoom, angled tilt) with an 85 ms stagger;
  adjacent cards use different directions. Cards remain still after arrival (no hover tilt/sheen/etc.).
- Scene turns no longer double-expose two readable scenes: the outgoing layer fades out by 22% of the
  turn while the incoming one fades in from 20% to 62%. Both layers still animate at the same time.
- Fixed vertical scrolling: the DSH main column clips its child, so the home page now owns its
  scroll container; report scenes no longer shrink inside the flex column, and the wheel scrolls the
  scene while there is room instead of changing the page.

### More data and better charts

- New annual fields: `daily`, `weekday`, `weekdayHour` (7×24), `messageHourly`, monthly user counts,
  `artifactTypes`, and tool/workspace/model kind counts. The annual cache record is versioned (v2) so
  older cached reports recompute instead of showing empty new charts.
- Home adds a **year calendar heatmap**, a **24-hour radial clock**, **weekday bars**, a you/AI
  message split with daily averages, **stacked monthly bars** and a **file-type distribution**.
- The report's twelve-month scene becomes a **full-year heatmap + a 7×24 weekday × hour message
  matrix** (labelled as message timing, not time worked), retaining the active-days count, busiest
  month, streak and date range. The numbers scene adds icons and user/AI message counts.
- Icons are hand-drawn 24px stroke SVGs; charts are inline SVG/DOM. No third-party icon dependency.

### Design reference and licensing notes

- The Endfield theme adapts the design language of `endfield-ui-skill` (PolyForm Noncommercial) but
  its code, CSS and assets were not copied into this MIT project; only the OFL Saira font is bundled
  (license in `docs/Saira-OFL.txt`). See `docs/endfield-style-notes.md`.
- Data-visualization patterns were informed by open-source year-in-review/analytics projects; the
  survey is in `docs/research-data-visualization.md`.

### Six report themes: Spatial UI default, Brutalism, Zero Interface

- The existing film, terminal and Endfield themes are kept. Three more themes implement the ui-ux-pro-max
  rules (MIT) named in the request: Brutalism (#04), Spatial UI / VisionOS (#55) and Zero Interface (#18).
  CSS, decorations and controls were written from scratch; no repo code or images were copied. Notes and
  style IDs: `docs/ui-ux-pro-max-themes.md`.
- **Spatial UI is now the default** (`DEFAULT_THEME = 'spatial'`); the home picker and report fallback
  also default to it. Settings that hold another valid theme keep that choice; obsolete
  `journal` / `gallery` / `hyper3d` values fall back to **Spatial UI**.
- A 3D & Hyperrealism (#05) theme was added during the theme round but removed at the user's request.
  It is gone from `THEMES`, the store whitelist, settings, CSS, home pickers, docs and screenshots.
- **Style is chosen before the report opens**: the home desk has a "Report style" bar above the report
  card with six named swatch buttons; the report itself has no theme picker. The choice goes through the
  settings API and the report reads it as `initialTheme`.
- The settings page lists all six names; the home chip says "6 套视觉主题". Tests cover selecting Film on
  the desk, the default Spatial theme, and accepting a new theme through HTTP.

### Pure immersion, a cast of mascots and a richer desk

- **No surrounding chrome at all**: the report no longer renders a top bar, theme switcher, skip button,
  close button, scene dots, bottom pager or progress bar — not even a transient one. Moving the pointer,
  touching or pressing Tab does not reveal anything. A first attempt at auto-hide-and-reveal was removed
  after the user clarified that all of it must stay hidden. The report is dismissed with **Esc**
  (touch: swipe down with two fingers); arrow keys / Home / End / wheel / one-finger swipe turn pages.
- **Style-before-open picker**: the home desk shows the current style plus six named swatch buttons;
  clicking persists `theme` through the settings API. The report uses that saved value.
- **More mascots**: `mascot-bust.webp` is a new transparent crop of the existing local illustration. The
  home header shows the full-body maid, a chibi beside her and a text-only speech bubble; the Spatial UI
  report lays a bust and chibi behind the glass cards. The face-avatar medallion and whale SVG were
  later removed completely at the user's request (see the removal note below).
- **Mascot / logo removal (follow-up)**: the home eyebrow's ThreadlineGlyph logo, the face-avatar medallion (home bubble, report cover, promo) and the whale SVG (home, report, promo) were removed completely. Speech bubbles are text-only. The remaining Spatial UI companions are the bust and the chibi.
- **Card-to-report expansion**: 620 ms → **1120 ms**, `cubic-bezier(.16, 1, .3, 1)`, `fill: both`, with a
  fading vignette veil. Reduced motion opens instantly.
- **More cinematic layers**: 14 ambient drifting motes, a pointer-following soft glow driven by the
  existing `--tl-px/--tl-py` values, the opening veil, and the home style-swatch pulse / hover rotation
  and growing token bars.
- **Typography and icon scale**: home title up to 58 px, larger KPI numbers, scene titles, metric /
  record / achievement numerals, chart labels, buttons and counters; icon buttons 34→40 px, action
  icons 15→18 px, icon containers 30→36 px. The 390×844 home header's late grid override was fixed with a
  later mobile media query (title 354 px wide, no horizontal overflow).
- **Data patterns learned from "上下文洞察" (dsh-context, Apache-2.0)**: the home desk now has a
  **Token mix** panel (input/output ring, per-segment bars and percentages, cache read/write separated
  from 「Token 用量」 with its share of all tokens) and **recent-session cards** with a you / AI
  composition ring, message count, workspace/date and message/token counts. Only the information
  structure and visual grammar were borrowed; the data comes from the existing local `/annual` and
  `/sessions` endpoints.
- Verification: `pnpm verify` 33 tests pass. Browser at 1440×900: default theme Spatial; home picker
  has six labels with Spatial selected; report has zero `.tl-topbar`, `.tl-bottombar`, `.tl-nav`,
  `.tl-progress`, `.tl-themes`, `.tl-motion-btn`; four Spatial friends render; no chrome appears after
  pointer moves; Esc closes; opening animation reports 1120 ms at the new bezier; export is 1080×7043.
  No pageerror / console error.

### Year glance, project settings and demo-only promo data

- Added a **year at a glance** block to Settings: latest work hour, longest conversation (session time span), longest streak and busiest day. The records scene now highlights the longest conversation duration as well.
- Added an **About the project** Settings block: author, version, MIT / Saira licensing, fish-girl borrowing statement, GitHub profile, author email, QQ group, community market indexes, and an explicit **Check for updates** button.
- Added `GET /api/annual-report/update`, which contacts the npm registry only when the user clicks the button. The rest of the plugin still computes locally and sends no telemetry. `ANNUAL_CACHE_VERSION` is now 3 so existing annual caches regenerate with the longest-conversation field.
- Added author / asset statements (`docs/CREDITS.md`), the borrowing notice for the community-created fish-girl character, and the fictional-demo-profile declaration. README and docs screenshots now use a fully fictional profile; promo video, cover, screenshots and copy scripts use invented data only.
- Promo recut: new cover with **「你有一份2026年度 DSH报告待查收。」**, latest-work/longest-chat highlights, author/credit footer, and an end-credit line in the film. Verification: `pnpm verify` 37 tests pass.

### Not yet

- Context plans and `agent/pre-step` injection.
- Stage reviews, evidence editing and Markdown export.
- Post-chat distillation card, `/thread-summary`, long-term preferences.
