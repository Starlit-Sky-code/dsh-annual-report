# DSH Annual Report

DSH Annual Report (package `dsh-annual-report`) is a local-first DSH plugin for looking back at what you
actually finished.

## What is available now

- **Annual report**: scans the sessions stored on this machine, computes the year's statistics,
  and presents them as an eight-scene, animated story. Six themes, in the order the home picker shows them: Spatial UI
  (soft blue field, frosted floating windows, deep blur; **the default and first**), film (warm sepia,
  serif, sprocket edges, grain), terminal (green grid, scanlines, monospace), Endfield (industrial
  concrete/charcoal, signal yellow, Saira, contour lines, 1:1:4 tricolour mark), Brutalism (primary
  blocks, heavy black borders, hard shadows, zero radius) and Zero Interface (off-white/sage,
  ghost-outlined year, receding chrome). The
  last three follow the #04 / #55 / #18 rules of `ui-ux-pro-max-skill`, reimplemented in this project's
  CSS; #05 3D Hyperreal was removed on request.
- **Style before opening**: a "Report style" button group (six names with swatches) sits above the
  report card on the home desk; the choice is persisted and applied the next time the report opens.
  There is no theme picker inside the report.
- **Data visualization**: the twelve-month scene is a full-year calendar heatmap plus a 7×24 weekday ×
  hour message matrix; the numbers scene adds icons and user/AI counts. The home desk adds stacked
  monthly bars, a year heatmap, a 24-hour clock, weekday bars, a message split and file-type
  distribution. New fields (`daily`, `weekday`, `weekdayHour`, `messageHourly`, artifact types and kind
  counts) invalidate old annual caches by version.
- **Home annual desk**: a report-style picker, mascot ensemble, snapshot with icons, message split and
  averages, stacked month bars, year heatmap, hour/weekday charts, a **token mix ring** (input/output +
  cache share), the record book, tools, finished work with file types, persona, **recent-session cards with
  composition rings** and a guide;
  the whole report card is clickable. The home page now owns its vertical scroll, and report scenes
  scroll inside the viewport when taller than the screen. The token-mix and session-card structure is
  inspired by [dsh-context](https://github.com/bowenliang123/dsh-context)'s usage rings / session cards.
- **Card arrivals**: numbers, achievements, records, tools, timeline and home panels rotate six
  entrances per slot (left, right, up, down, zoom, angled tilt) at an 85 ms stagger; after arrival cards
  have no hover tilt, spotlight, flip, sheen or icon pop.
- **Mascot and the DeepSeek Big Fish bubbles**: the home header holds the full-body maid, a Q-version
  chibi and a text-only speech bubble. The Spatial UI report layers a bust and a chibi behind the glass
  cards; the closing keeps its chibi and text bubble. The face-avatar medallion and whale SVG were
  removed completely at the user's request. Roasts are local rules (no model call, no network).
- **Immersive mode**: the open report has **no top bar, theme switcher, skip button, close button,
  scene dots, pager or progress bar** from the first frame; moving the mouse, touching or pressing Tab
  does not bring them back. Esc closes; on touch, swipe down with two fingers. Arrow keys, Home/End,
  wheel and one-finger swipe turn pages. Pick the theme on the home desk beforehand.
- **Completed-work summary**: the report counts files delivered (successful `write` / `edit` /
  `apply_patch` calls), completed todo items, written reply characters, conversations, workspaces,
  tools and models, alongside time records (longest day, longest streak, deepest night, longest session).
- **Exports**: a 1080 px wide long PNG, a Markdown report, and a three-line share text.
- **Settings**: language, default report theme (all six, Spatial UI by default; old journal/gallery/
  hyper3d values fall back to Spatial UI), reduced motion, AI toggle, context token budget and report
  retention.
- **Icons**: in-house 24px stroke SVGs and inline SVG charts.

## How to use it

1. Open **DSH Annual Report** in the left sidebar (the only entry; pin it from **More** if needed).
2. Choose **Generate the 2026 report** (the first run reads your session history; later runs only
   read sessions that changed).
3. Choose the report style on the home desk before opening. Inside the report there is no chrome; turn
   scenes with the arrow keys, Home/End, a wheel or a one-finger swipe. Escape closes (two-finger swipe
   down on touch).
4. Export the long PNG, Markdown or share text from the last scene.

## Data and privacy

Everything is computed and stored on this machine in `$DSH_HOME/plugin-data/dsh-annual-report/`.
Upgrading from the old package name copies `plugin-data/dsh-threadline/` once and keeps the old
directory as a backup.
Statistics use the Asia/Shanghai calendar. The only network request is the user-triggered update check; no telemetry is sent. Only human-authored
user messages count as conversation turns; host-injected runtime context is excluded. The report
uses nothing but local session data and never estimates a missing metric — a missing field shows
as "No data".

## Known limits

- This milestone covers the annual report. Context plans, stage reviews and post-chat distillation
  are designed but not implemented yet, so the AI toggle and token budget have no visible effect yet.
- Requires DSH 0.3.0-rc.5 or a compatible 0.3.x release.
- PNG export runs in the browser with html-to-image; if it fails, export Markdown instead.
- The report covers the current calendar year; earlier years are not selectable yet.
