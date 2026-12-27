import React from 'react'
import { createPortal } from 'react-dom'
import type { AnnualData, ThemeId } from '../../../shared/types.ts'
import type { Lang, T } from '../../strings.ts'
import { formatNumber } from '../../format.ts'
import { useReducedMotion } from '../../hooks.ts'
import mascotBust from '../../assets/mascot-bust.webp'
import mascotChibi from '../../assets/mascot-chibi.webp'
import { sceneIdsFor } from './scene-list.ts'
import type { SceneId } from './scene-list.ts'
import {
  AchievementsScene,
  ClosingScene,
  CoverScene,
  NumbersScene,
  PersonaScene,
  RecordsScene,
  TimelineScene,
  ToolsScene,
} from './Scenes.tsx'
import { AnnualExportSheet } from './AnnualExportSheet.tsx'
import { copyText, downloadMarkdown, exportAnnualPng, shareTextFor } from '../../export.ts'

export interface AnnualReviewProps {
  data: AnnualData
  lang: Lang
  t: T
  initialTheme: ThemeId
  reduceMotion: boolean
  version: string
  onClose: () => void
  /** Viewport rectangle of the card that opened the report; the overlay expands from it. */
  expandFrom?: ExpandOrigin | null
}

export interface ExpandOrigin {
  top: number
  left: number
  right: number
  bottom: number
  radius?: number
}

const EXPORT_BACKGROUND: Record<ThemeId, string> = {
  film: '#efe3cf',
  terminal: '#040906',
  endfield: '#f2f2f2',
  brutalism: '#ffff00',
  spatial: '#e8f1ff',
  zero: '#f7faf7',
}

/** Whole-screen push transition duration; must be longer than the CSS cinematics. */
const TRANSITION_MS = 780

type EnterAxis = 'right' | 'left' | 'top' | 'bottom' | 'ne' | 'sw' | 'zoom'

/** Each scene enters from its own direction; backward navigation mirrors it. */
const SCENE_AXIS: Record<SceneId, EnterAxis> = {
  cover: 'zoom',
  numbers: 'right',
  months: 'bottom',
  achievements: 'top',
  records: 'left',
  tools: 'ne',
  persona: 'sw',
  closing: 'zoom',
}

const OPPOSITE_AXIS: Record<EnterAxis, EnterAxis> = {
  right: 'left',
  left: 'right',
  top: 'bottom',
  bottom: 'top',
  ne: 'sw',
  sw: 'ne',
  zoom: 'zoom',
}

interface SceneLayer {
  key: string
  scene: SceneId
  index: number
  state: 'current' | 'leaving'
  enterAxis: EnterAxis
  exitAxis?: EnterAxis
  entering: boolean
}

const AMBIENT_MOTES = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${((index * 13) % 17) / 10}s`,
  duration: `${9 + (index % 6) * 1.6}s`,
  size: `${2 + (index % 4)}px`,
  driftX: `${((index % 5) - 2) * 9}px`,
  driftY: `${-16 - (index % 4) * 6}px`,
}))

function ThemeBackground(): React.ReactElement {
  return (
    <div className="tl-ambient" aria-hidden="true">
      <span className="tl-orb tl-orb-a" />
      <span className="tl-orb tl-orb-b" />
      <span className="tl-orb tl-orb-c" />
      <span className="tl-pointer-glow" />
      <span className="tl-ambient-motes">
        {AMBIENT_MOTES.map((mote, index) => (
          <i
            key={index}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
              '--dx': mote.driftX,
              '--dy': mote.driftY,
            } as React.CSSProperties}
          />
        ))}
      </span>
      <span className="tl-grain" />
      <span className="tl-vignette" />
      <span className="tl-crt-scan" />
      <span className="tl-beam" />
      <span className="tl-paper-dots" />
      <span className="tl-tape tl-tape-a" />
      <span className="tl-tape tl-tape-b" />
      <span className="tl-hairlines" />
      <span className="tl-big-ring" />
      <span className="tl-theme-decor tl-theme-decor-a" />
      <span className="tl-theme-decor tl-theme-decor-b" />
      <span className="tl-theme-decor tl-theme-decor-c" />
      <span className="tl-theme-decor tl-theme-decor-d" />
    </div>
  )
}

function SpatialFriends(): React.ReactElement {
  return (
    <div className="tl-spatial-friends" aria-hidden="true">
      <img className="tl-friend tl-friend-bust" src={mascotBust} alt="" draggable={false} />
      <img className="tl-friend tl-friend-chibi" src={mascotChibi} alt="" draggable={false} />
    </div>
  )
}

export function AnnualReview({ data, lang, t, initialTheme, reduceMotion, version, onClose, expandFrom }: AnnualReviewProps): React.ReactElement {
  const theme = initialTheme
  const osReduced = useReducedMotion()
  const scenes = React.useMemo(() => sceneIdsFor(data), [data])
  const empty = data.totals.messages === 0
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  indexRef.current = index
  const [dir, setDir] = React.useState(1)
  const [navToken, setNavToken] = React.useState(0)
  const navTokenRef = React.useRef(0)
  const [layers, setLayers] = React.useState<SceneLayer[]>(() => {
    const first = scenes[0] || 'cover'
    return [{ key: '0-0', scene: first, index: 0, state: 'current', enterAxis: SCENE_AXIS[first] || 'right', entering: true }]
  })
  const layersRef = React.useRef(layers)
  layersRef.current = layers
  const layerTimers = React.useRef(new Map<string, ReturnType<typeof setTimeout>>())
  const pointerFrame = React.useRef<number | undefined>(undefined)
  const pointerRef = React.useRef({ x: 0, y: 0 })
  const goRef = React.useRef<(delta: number) => void>(() => {})
  const jumpRef = React.useRef<(target: number) => void>(() => {})
  const [toast, setToast] = React.useState('')
  const [busyPng, setBusyPng] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const sheetRef = React.useRef<HTMLDivElement>(null)
  const openerRef = React.useRef<Element | null>(null)
  const inertState = React.useRef<Array<{ element: HTMLElement; wasInert: boolean }>>([])
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const wheelRef = React.useRef({ at: 0, acc: 0 })
  const touchRef = React.useRef<{ x: number; y: number } | null>(null)
  const twoFingerRef = React.useRef<Map<number, { x: number; y: number }> | null>(null)
  const total = scenes.length
  const currentScene = layers.find((layer) => layer.state === 'current')?.scene || 'cover'
  const skip = reduceMotion || osReduced
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '') || 'tl'

  React.useEffect(() => {
    openerRef.current = document.activeElement
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const overlay = rootRef.current
    const states: Array<{ element: HTMLElement; wasInert: boolean }> = []
    if (overlay) {
      for (const child of Array.from(document.body.children)) {
        if (child === overlay || !(child instanceof HTMLElement)) continue
        states.push({ element: child, wasInert: child.hasAttribute('inert') })
        child.setAttribute('inert', '')
      }
    }
    inertState.current = states
    const focusTimer = setTimeout(() => rootRef.current?.focus(), 30)
    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = original
      for (const { element, wasInert } of inertState.current) {
        if (!wasInert) element.removeAttribute('inert')
      }
      inertState.current = []
      if (toastTimer.current) clearTimeout(toastTimer.current)
      for (const timer of layerTimers.current.values()) clearTimeout(timer)
      layerTimers.current.clear()
      if (pointerFrame.current && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(pointerFrame.current)
      const recorded = openerRef.current as HTMLElement | null
      const opener =
        recorded && recorded !== document.body && recorded.isConnected && typeof recorded.focus === 'function'
          ? recorded
          : document.querySelector<HTMLElement>('.tl-home .tl-btn.primary')
      if (opener && typeof opener.focus === 'function' && !opener.hasAttribute('disabled')) {
        try {
          opener.focus()
        } catch {
          /* the opener may have been removed with the page */
        }
      }
    }
  }, [])

  // The report card grows into the full-screen report instead of cutting to it.
  React.useEffect(() => {
    if (skip || !expandFrom) return
    const el = rootRef.current
    if (!el || typeof el.animate !== 'function') return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const top = Math.max(0, expandFrom.top)
    const left = Math.max(0, expandFrom.left)
    const right = Math.max(0, vw - expandFrom.right)
    const bottom = Math.max(0, vh - expandFrom.bottom)
    try {
      const animation = el.animate(
        [
          {
            clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round ${expandFrom.radius ?? 18}px)`,
          },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        ],
        { duration: 1120, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'both' },
      )
      return () => {
        try {
          animation.cancel()
        } catch {
          /* the view may be gone already */
        }
      }
    } catch {
      return undefined
    }
    // Expand once, from the rectangle captured when the card was clicked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const showToast = (message: string): void => {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }

  const scheduleLayerTimer = (key: string, ms: number, fn: () => void): void => {
    const existing = layerTimers.current.get(key)
    if (existing) clearTimeout(existing)
    layerTimers.current.set(
      key,
      setTimeout(() => {
        layerTimers.current.delete(key)
        fn()
      }, ms),
    )
  }

  const navigateTo = (target: number, direction: number): void => {
    if (empty) return
    const current = indexRef.current
    const next = Math.max(0, Math.min(total - 1, target))
    if (next === current) return
    const token = navTokenRef.current + 1
    navTokenRef.current = token
    indexRef.current = next
    setDir(direction)
    setIndex(next)
    setNavToken(token)
    const targetScene = scenes[next] || 'cover'
    const baseAxis = SCENE_AXIS[targetScene] || 'right'
    const enterAxis = direction > 0 ? baseAxis : OPPOSITE_AXIS[baseAxis]
    if (skip) {
      for (const timer of layerTimers.current.values()) clearTimeout(timer)
      layerTimers.current.clear()
      setLayers([{ key: `${next}-${token}`, scene: targetScene, index: next, state: 'current', enterAxis, entering: false }])
      return
    }
    const activeKeys = layersRef.current.filter((layer) => layer.state === 'current').map((layer) => layer.key)
    setLayers((previous) => {
      const marked = previous.map((layer) =>
        layer.state === 'current' ? { ...layer, state: 'leaving' as const, entering: false, exitAxis: enterAxis } : layer,
      )
      const allLeaving = marked.filter((layer) => layer.state === 'leaving')
      const keep = allLeaving.slice(-2)
      const dropped = allLeaving.slice(0, Math.max(0, allLeaving.length - keep.length))
      for (const layer of dropped) {
        const timer = layerTimers.current.get(layer.key)
        if (timer) {
          clearTimeout(timer)
          layerTimers.current.delete(layer.key)
        }
      }
      const fresh: SceneLayer = { key: `${next}-${token}`, scene: targetScene, index: next, state: 'current', enterAxis, entering: true }
      return [...keep, fresh]
    })
    // Existing layers keep animating while they leave; the incoming layer's content starts
    // immediately, so the two scenes overlap for the whole push.
    for (const key of activeKeys) {
      scheduleLayerTimer(key, TRANSITION_MS, () => {
        setLayers((previous) => previous.filter((layer) => layer.key !== key))
      })
    }
    const freshKey = `${next}-${token}`
    scheduleLayerTimer(freshKey, TRANSITION_MS, () => {
      setLayers((previous) => previous.map((layer) => (layer.key === freshKey ? { ...layer, entering: false } : layer)))
    })
  }

  const go = (delta: number): void => {
    if (empty) return
    navigateTo(indexRef.current + delta, delta > 0 ? 1 : -1)
  }

  const jump = (target: number): void => {
    if (empty) return
    const current = indexRef.current
    navigateTo(target, target > current ? 1 : -1)
  }

  goRef.current = go
  jumpRef.current = jump

  React.useEffect(() => {
    if (!skip) return
    for (const timer of layerTimers.current.values()) clearTimeout(timer)
    layerTimers.current.clear()
    setLayers((previous) => previous.filter((layer) => layer.state === 'current').map((layer) => ({ ...layer, entering: false })))
  }, [skip])

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (skip || event.pointerType === 'touch') return
    const width = Math.max(1, window.innerWidth)
    const height = Math.max(1, window.innerHeight)
    pointerRef.current = {
      x: (event.clientX / width - 0.5) * 2,
      y: (event.clientY / height - 0.5) * 2,
    }
    if (pointerFrame.current) return
    const apply = (): void => {
      pointerFrame.current = undefined
      const root = rootRef.current
      if (!root) return
      root.style.setProperty('--tl-px', pointerRef.current.x.toFixed(3))
      root.style.setProperty('--tl-py', pointerRef.current.y.toFixed(3))
    }
    if (typeof requestAnimationFrame === 'function') pointerFrame.current = requestAnimationFrame(apply)
    else apply()
  }

  const resetPointer = (): void => {
    pointerRef.current = { x: 0, y: 0 }
    const root = rootRef.current
    if (!root) return
    root.style.setProperty('--tl-px', '0')
    root.style.setProperty('--tl-py', '0')
  }

  // Handle keys at the document level so Esc / arrows still work after a download moves focus
  // to <body>, and consume them before the host's own window-level shortcuts see them.
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || event.isComposing) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key === 'Tab') {
        const root = rootRef.current
        if (!root) return
        const candidates = Array.from(
          root.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
        ).filter(
          (el) =>
            !el.hasAttribute('disabled') &&
            el.getAttribute('aria-hidden') !== 'true' &&
            !el.closest('[aria-hidden="true"]') &&
            el.tabIndex >= 0,
        )
        if (candidates.length === 0) {
          event.preventDefault()
          return
        }
        const first = candidates[0]
        const last = candidates[candidates.length - 1]
        const active = document.activeElement as HTMLElement | null
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault()
            event.stopPropagation()
            last.focus()
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault()
          event.stopPropagation()
          first.focus()
        }
        return
      }
      const target = event.target as HTMLElement | null
      const tag = target?.tagName || ''
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if ((tag === 'BUTTON' || tag === 'A') && (event.key === ' ' || event.key === 'Enter')) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === ' ' || event.key === 'PageDown') {
        event.preventDefault()
        event.stopPropagation()
        goRef.current(1)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        event.stopPropagation()
        goRef.current(-1)
      } else if (event.key === 'Home') {
        event.preventDefault()
        event.stopPropagation()
        jumpRef.current(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        event.stopPropagation()
        jumpRef.current(total - 1)
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
    // go/jump read refs and total/empty/onClose are the only render values used.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [empty, total, onClose])

  const onWheel = (event: React.WheelEvent<HTMLDivElement>): void => {
    if (empty || Math.abs(event.deltaY) < Math.abs(event.deltaX) * 1.2) return
    const stage = stageRef.current
    if (stage && stage.scrollHeight > stage.clientHeight + 6) return
    const now = Date.now()
    if (now - wheelRef.current.at > 650) {
      wheelRef.current.acc = 0
      wheelRef.current.at = now
    }
    wheelRef.current.acc += event.deltaY
    if (Math.abs(wheelRef.current.acc) > 48) {
      go(wheelRef.current.acc > 0 ? 1 : -1)
      wheelRef.current.acc = 0
      wheelRef.current.at = now + 400
    }
  }

  // Two fingers down means the reader wants out. No chrome is painted, so this
  // and Escape are the only exits once the report is open.
  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
    if (event.touches.length >= 2) {
      twoFingerRef.current = new Map(
        Array.from(event.touches).map((touch) => [touch.identifier, { x: touch.clientX, y: touch.clientY }]),
      )
      touchRef.current = null
      return
    }
    twoFingerRef.current = null
    const touch = event.touches[0]
    touchRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null
  }

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
    const twoFinger = twoFingerRef.current
    if (twoFinger) {
      const touch = event.changedTouches[0]
      const start = touch ? twoFinger.get(touch.identifier) : undefined
      if (touch && start) {
        const dy = touch.clientY - start.y
        const dx = touch.clientX - start.x
        if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
          twoFingerRef.current = null
          event.preventDefault()
          onClose()
          return
        }
      }
      if (event.touches.length === 0) twoFingerRef.current = null
      return
    }
    const start = touchRef.current
    touchRef.current = null
    const touch = event.changedTouches[0]
    if (!start || !touch) return
    const stage = stageRef.current
    if (stage && stage.scrollHeight > stage.clientHeight + 6) return
    const dy = touch.clientY - start.y
    const dx = touch.clientX - start.x
    if (Math.abs(dy) > 56 && Math.abs(dy) > Math.abs(dx)) go(dy < 0 ? 1 : -1)
  }

  const onTouchCancel = (): void => {
    touchRef.current = null
    twoFingerRef.current = null
  }

  const dialogProps = {
    role: 'dialog',
    'aria-modal': true,
    'aria-label': t('home.annual.title', { year: data.year }),
  }

  const sceneProps = { data, lang, t, skip, uid }

  const renderScene = (id: SceneId): React.ReactElement => {
    switch (id) {
      case 'cover':
        return <CoverScene {...sceneProps} goNext={() => go(1)} />
      case 'numbers':
        return <NumbersScene {...sceneProps} />
      case 'months':
        return <TimelineScene {...sceneProps} />
      case 'achievements':
        return <AchievementsScene {...sceneProps} />
      case 'records':
        return <RecordsScene {...sceneProps} />
      case 'tools':
        return <ToolsScene {...sceneProps} />
      case 'persona':
        return <PersonaScene {...sceneProps} />
      case 'closing':
        return (
          <ClosingScene
            {...sceneProps}
            version={version}
            busyPng={busyPng}
            actions={{
              exportPng: handleExportPng,
              exportMd: handleExportMd,
              copyShare: handleCopyShare,
              replay: () => jump(0),
            }}
          />
        )
      default:
        return <span />
    }
  }

  const handleExportPng = (): void => {
    const node = sheetRef.current
    if (!node || busyPng) return
    setBusyPng(true)
    const background = EXPORT_BACKGROUND[theme]
    exportAnnualPng(node, { year: data.year, background })
      .catch(() => showToast(t('closing.exportFail')))
      .finally(() => setBusyPng(false))
  }

  const handleExportMd = (): void => {
    downloadMarkdown(data, lang, t, version)
    showToast(t('closing.mdSaved'))
  }

  const handleCopyShare = (): void => {
    void copyText(shareTextFor(data, lang, t)).then((ok) => showToast(ok ? t('closing.copied') : t('closing.copyFail')))
  }

  const overlay = (
    <div
      ref={rootRef}
      className="tl-root"
      data-theme={theme}
      data-skip={skip ? '1' : '0'}
      data-scene={currentScene}
      data-annual={data.year}
      tabIndex={-1}
      onWheel={onWheel}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
      {...dialogProps}
    >
      <ThemeBackground />
      <span className="tl-theme-wash" key={theme} aria-hidden="true" />
      <span className="tl-open-veil" aria-hidden="true" />
      {theme === 'spatial' ? <SpatialFriends /> : null}
      <div className="tl-stage-wrap">
        {empty ? (
          <div className="tl-stage">
            <div className="tl-scene">
              <div className="tl-empty">
                <div className="tl-empty-year" aria-hidden="true">
                  {data.year}
                </div>
                <h2 className="tl-empty-title">{t('empty.title')}</h2>
                <p className="tl-empty-body">{t('empty.body')}</p>
                <button type="button" className="tl-cta" onClick={onClose}>
                  {t('empty.cta')}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {layers.map((layer) => (
              <div
                key={layer.key}
                ref={layer.state === 'current' ? stageRef : undefined}
                className={`tl-stage${layer.state === 'leaving' ? ' tl-stage-leaving' : ''}${layer.entering ? ' tl-stage-entering' : ''}`}
                data-dir={dir > 0 ? 'fwd' : 'back'}
                data-enter={layer.state === 'leaving' ? layer.exitAxis || 'right' : layer.enterAxis}
                aria-hidden={layer.state === 'leaving' ? 'true' : undefined}
              >
                <React.Suspense fallback={null}>{renderScene(layer.scene)}</React.Suspense>
              </div>
            ))}
            {layers.some((layer) => layer.state === 'leaving') ? (
              <span
                className="tl-cine-sweep"
                key={`sweep-${navToken}`}
                data-enter={layers[layers.length - 1]?.enterAxis || 'right'}
                aria-hidden="true"
              />
            ) : null}
          </>
        )}
      </div>

      <div className="tl-toast" data-show={toast ? 'true' : 'false'} role="status">
        {toast}
      </div>

      {!empty ? (
        <div className="tl-export-host" aria-hidden="true">
          <AnnualExportSheet ref={sheetRef} data={data} lang={lang} t={t} theme={theme} uid={`${uid}x`} version={version} />
        </div>
      ) : null}
    </div>
  )

  return createPortal(overlay, document.body)
}
