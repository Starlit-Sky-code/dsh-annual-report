import React from 'react'
import type { AnnualData, JobState, SessionSummary, Settings, ThemeId } from '../../shared/types.ts'
import { currentYear } from '../../shared/time.ts'
import { THEMES } from '../../shared/constants.ts'
import { api } from '../api.ts'
import { STYLES } from '../styles.ts'
import { makeT } from '../strings.ts'
import type { Lang, StringKey, T } from '../strings.ts'
import { useHostLocale, resolveLang } from '../locale.ts'
import { basename, compactNumber, formatDateTime, formatNumber, formatShortDate, pad2 } from '../format.ts'
import { Icon } from '../components/icons.tsx'
import type { IconName } from '../components/icons.tsx'
import { HourClock, MiniRing, WeekBars, YearHeatmap } from '../components/Charts.tsx'
import { AnnualReview } from '../components/annual/AnnualReview.tsx'
import type { ExpandOrigin } from '../components/annual/AnnualReview.tsx'
import { SCENE_LABEL_KEYS } from '../components/annual/scene-list.ts'
import type { SceneId } from '../components/annual/scene-list.ts'
import { personaView } from '../components/annual/Scenes.tsx'
import { cardEnter } from '../components/annual/enter.ts'
import { MascotSpeech, mascotRoast } from '../components/MascotSpeech.tsx'
import mascotFull from '../assets/mascot-full.webp'
import mascotChibi from '../assets/mascot-chibi.webp'

export interface ClientContextLike {
  get(name: string): any
}

interface Overview {
  year: number
  currentYear: number
  generated: boolean
  generatedAt?: string
  totals?: AnnualData['totals']
  sessionsIndexed: number
  indexUpdatedAt?: string
  skipped: number
}

const SCENE_ORDER: SceneId[] = ['cover', 'numbers', 'months', 'achievements', 'records', 'tools', 'persona', 'closing']

const THEME_KEYS: Record<ThemeId, StringKey> = {
  film: 'theme.film',
  terminal: 'theme.terminal',
  endfield: 'theme.endfield',
  brutalism: 'theme.brutalism',
  spatial: 'theme.spatial',
  zero: 'theme.zero',
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function ThemePicker({ t, active, onPick }: { t: T; active: ThemeId; onPick: (theme: ThemeId) => void }): React.ReactElement {
  return (
    <div className="tl-home-stylebar" role="group" aria-label={t('home.theme')}>
      <div className="tl-home-stylebar-copy">
        <span className="tl-home-stylebar-label">
          <Icon name="sparkles" size={20} />
          {t('home.theme')}
        </span>
        <span className="tl-home-stylebar-hint">{t('home.themeHint')}</span>
      </div>
      <div className="tl-home-stylebar-options">
        {THEMES.map((id) => {
          const label = t(THEME_KEYS[id])
          return (
            <button
              key={id}
              type="button"
              className="tl-home-style-btn"
              aria-pressed={active === id}
              aria-label={label}
              title={label}
              onClick={() => onPick(id)}
            >
              <span className={`tl-style-swatch tl-swatch-${id}`} aria-hidden="true" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Panel(props: { className?: string; title: string; meta?: string; index?: number; children: React.ReactNode }): React.ReactElement {
  const index = props.index ?? 0
  return (
    <section
      className={`tl-panel ${props.className || ''}`}
      data-card-enter={cardEnter('home', index)}
      style={{ '--i': index } as React.CSSProperties}
    >
      <header className="tl-panel-head">
        <h3>{props.title}</h3>
        {props.meta ? <span>{props.meta}</span> : null}
      </header>
      {props.children}
    </section>
  )
}

function DashRow(props: { label: string; value: string; detail?: string }): React.ReactElement {
  return (
    <div className="tl-dash-row">
      <span className="tl-dash-row-label">{props.label}</span>
      <span className="tl-dash-row-value">{props.value}</span>
      {props.detail ? <span className="tl-dash-row-detail">{props.detail}</span> : null}
    </div>
  )
}

function ScenesPanel({ t, index = 10 }: { t: T; index?: number }): React.ReactElement {
  return (
    <Panel className="tl-panel-scenes" title={t('dash.scenes')} index={index}>
      <div className="tl-scene-grid">
        {SCENE_ORDER.map((id, i) => (
          <div className="tl-scene-item" key={id}>
            <span className="tl-scene-item-num" aria-hidden="true">
              {pad2(i + 1)}
            </span>
            <span className="tl-scene-item-name">{t(SCENE_LABEL_KEYS[id])}</span>
            <span className="tl-scene-item-desc">{t(`scene.desc.${id}` as StringKey)}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function SessionsPanel({ sessions, lang, t, index = 9 }: { sessions: SessionSummary[]; lang: Lang; t: T; index?: number }): React.ReactElement {
  return (
    <Panel className="tl-panel-sessions" title={t('dash.sessions')} meta={`${t('dash.msgSplit.you')} / ${t('dash.msgSplit.ai')}`} index={index}>
      {sessions.length > 0 ? (
        <ul className="tl-session-cards">
          {sessions.slice(0, 6).map((session, cardIndex) => {
            const user = session.userMessageCount
            const ai = Math.max(0, session.messageCount - user)
            const tokens = session.tokens ? session.tokens.input + session.tokens.output : undefined
            return (
              <li key={session.sessionId} className="tl-session-card" style={{ '--i': cardIndex } as React.CSSProperties}>
                <MiniRing
                  segments={[user, ai]}
                  size={56}
                  stroke={8}
                  label={`${session.title}: ${t('dash.msgSplit.you')} ${formatNumber(user, lang)}, ${t('dash.msgSplit.ai')} ${formatNumber(ai, lang)}`}
                >
                  <b>{formatNumber(session.messageCount, lang)}</b>
                </MiniRing>
                <div className="tl-session-copy">
                  <span className="tl-session-title" title={session.title}>
                    {session.title}
                  </span>
                  <span className="tl-session-meta">
                    {session.workspaceName ? `${session.workspaceName} · ` : ''}
                    {formatDateTime(session.updatedAt, lang)}
                  </span>
                  <span className="tl-session-extra">
                    {t('dash.msgSplit.you')} {formatNumber(user, lang)} · {t('dash.msgSplit.ai')} {formatNumber(ai, lang)}
                    {tokens !== undefined ? ` · ${compactNumber(tokens, lang)} ${t('dash.sessions.tokens')}` : ''}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="tl-dash-empty">{t('dash.sessionsEmpty')}</p>
      )}
    </Panel>
  )
}

function NotePanel({ t, index = 2 }: { t: T; index?: number }): React.ReactElement {
  return (
    <Panel className="tl-panel-note" title={t('dash.note.title')} index={index}>
      <ul className="tl-note-list">
        <li>{t('dash.note.1')}</li>
        <li>{t('dash.note.2')}</li>
        <li>{t('dash.note.3')}</li>
      </ul>
    </Panel>
  )
}

function SnapshotPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const totals = annual.totals
  const tokenTotal = totals.tokens ? totals.tokens.input + totals.tokens.output : undefined
  const items: Array<{ key: string; label: string; value: string; icon: IconName }> = [
    { key: 'sessions', label: t('dash.metric.sessions'), value: formatNumber(totals.sessions, lang), icon: 'chat' },
    { key: 'messages', label: t('dash.metric.messages'), value: formatNumber(totals.messages, lang), icon: 'message' },
    { key: 'days', label: t('dash.metric.days'), value: formatNumber(totals.activeDays, lang), icon: 'calendar' },
    { key: 'tools', label: t('dash.metric.tools'), value: formatNumber(totals.toolCalls || 0, lang), icon: 'wrench' },
    { key: 'output', label: t('dash.metric.output'), value: compactNumber(totals.outputChars || 0, lang), icon: 'text' },
    { key: 'artifacts', label: t('dash.metric.artifacts'), value: formatNumber(totals.artifacts || 0, lang), icon: 'file' },
    { key: 'tasks', label: t('dash.metric.tasks'), value: formatNumber(totals.tasksCompleted || annual.completed.tasksCompleted || 0, lang), icon: 'check' },
    { key: 'tokens', label: t('dash.metric.tokens'), value: tokenTotal === undefined ? '—' : compactNumber(tokenTotal, lang), icon: 'tokens' },
  ]
  const aiMessages = Math.max(0, totals.messages - totals.userMessages)
  const youPercent = totals.messages > 0 ? Math.max(3, Math.round((totals.userMessages / totals.messages) * 100)) : 0
  const avgMessages = totals.activeDays > 0 ? Math.round(totals.messages / totals.activeDays) : 0
  const avgTokens = tokenTotal !== undefined && totals.activeDays > 0 ? Math.round(tokenTotal / totals.activeDays) : undefined
  return (
    <Panel className="tl-panel-snapshot" title={t('dash.snapshot')} meta={`${annual.year}`} index={0}>
      <div className="tl-snap-grid">
        {items.map((item) => (
          <div className="tl-snap-item" key={item.key}>
            <span className="tl-snap-value">{item.value}</span>
            <span className="tl-snap-label">
              <Icon name={item.icon} size={16} />
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div className="tl-msg-split" role="img" aria-label={`${t('dash.msgSplit')}: ${t('dash.msgSplit.you')} ${formatNumber(totals.userMessages, lang)}, ${t('dash.msgSplit.ai')} ${formatNumber(aiMessages, lang)}`}>
        <span className="tl-chart-label">{t('dash.msgSplit')}</span>
        <div className="tl-msg-split-bar">
          <span className="tl-msg-split-you" style={{ width: `${youPercent}%` }} />
          <span className="tl-msg-split-ai" style={{ width: `${100 - youPercent}%` }} />
        </div>
        <div className="tl-msg-split-legend">
          <span>
            <i className="tl-split-you" />
            {t('dash.msgSplit.you')} · {formatNumber(totals.userMessages, lang)}
          </span>
          <span>
            <i className="tl-split-ai" />
            {t('dash.msgSplit.ai')} · {formatNumber(aiMessages, lang)}
          </span>
        </div>
      </div>
      <div className="tl-snap-foot">
        <span>{t('dash.avg.day', { n: formatNumber(avgMessages, lang) })}</span>
        {avgTokens !== undefined ? <span>{t('dash.avg.tokens', { n: compactNumber(avgTokens, lang) })}</span> : null}
      </div>
    </Panel>
  )
}

function MonthsPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const peak = Math.max(1, ...annual.monthly.map((row) => row.messages))
  return (
    <Panel className="tl-panel-months" title={t('dash.months')} meta={t('timeline.sub', { days: formatNumber(annual.totals.activeDays, lang) })} index={1}>
      <div className="tl-mini-bars" role="img" aria-label={t('timeline.title')}>
        {annual.monthly.map((row) => {
          const user = row.userMessages ?? 0
          const ai = Math.max(0, row.messages - user)
          const userPercent = row.messages > 0 ? Math.min(100, Math.round((user / row.messages) * 100)) : 0
          return (
            <div
              className="tl-mini-bar"
              key={row.month}
              title={`${row.month}${t('timeline.monthUnit')} · ${t('timeline.messages', { n: formatNumber(row.messages, lang) })} · ${formatNumber(user, lang)} ${t('numbers.userMessages')} · ${formatNumber(ai, lang)} ${t('numbers.aiMessages')}`}
            >
              <span className="tl-mini-bar-track">
                <span className="tl-mini-bar-stack" style={{ height: `${Math.round((row.messages / peak) * 100)}%` }}>
                  <span className="tl-mini-bar-user" style={{ height: `${userPercent}%` }} />
                  <span className="tl-mini-bar-ai" style={{ height: `${100 - userPercent}%` }} />
                </span>
              </span>
              <span className="tl-mini-bar-label">{row.month}</span>
            </div>
          )
        })}
      </div>
      <div className="tl-mini-bar-legend" aria-hidden="true">
        <span>
          <i className="tl-split-you" />
          {t('dash.msgSplit.you')}
        </span>
        <span>
          <i className="tl-split-ai" />
          {t('dash.msgSplit.ai')}
        </span>
      </div>
    </Panel>
  )
}

function CalendarPanel({ annual, lang, t, index }: { annual: AnnualData; lang: Lang; t: T; index?: number }): React.ReactElement {
  const first = annual.completed.firstDay?.date
  const last = annual.completed.lastDay?.date
  const meta = first && last ? `${formatShortDate(first, lang)} → ${formatShortDate(last, lang)}` : undefined
  return (
    <Panel className="tl-panel-calendar" title={t('dash.calendar')} meta={meta} index={index}>
      <YearHeatmap year={annual.year} daily={annual.daily} lang={lang} t={t} />
      <div className="tl-heat-legend" aria-hidden="true">
        <span>{t('chart.less')}</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <i key={level} data-level={level} />
        ))}
        <span>{t('chart.more')}</span>
      </div>
    </Panel>
  )
}

function RhythmPanel({ annual, lang, t, index }: { annual: AnnualData; lang: Lang; t: T; index?: number }): React.ReactElement {
  return (
    <Panel className="tl-panel-rhythm" title={t('dash.rhythm')} index={index}>
      <div className="tl-rhythm-grid">
        <div className="tl-rhythm-chart">
          <p className="tl-chart-label">{t('chart.hours')}</p>
          <HourClock hours={annual.messageHourly || annual.hourly} t={t} />
        </div>
        <div className="tl-rhythm-chart">
          <p className="tl-chart-label">{t('chart.weekdays')}</p>
          <WeekBars weekday={annual.weekday} lang={lang} t={t} />
        </div>
      </div>
    </Panel>
  )
}

function TokensPanel({ annual, lang, t, index }: { annual: AnnualData; lang: Lang; t: T; index?: number }): React.ReactElement {
  const tokens = annual.totals.tokens
  const input = tokens?.input ?? 0
  const output = tokens?.output ?? 0
  const cache = tokens?.cache ?? 0
  const used = input + output
  const all = used + cache
  const cacheShare = all > 0 ? cache / all : 0
  const rows = [
    { key: 'input', label: t('dash.tokens.input'), value: input, percent: used > 0 ? (input / used) * 100 : 0 },
    { key: 'output', label: t('dash.tokens.output'), value: output, percent: used > 0 ? (output / used) * 100 : 0 },
  ]
  return (
    <Panel className="tl-panel-tokens" title={t('dash.tokens')} meta={t('dash.tokens.meta')} index={index}>
      {tokens ? (
        <>
          <div className="tl-token-layout">
            <div className="tl-token-ring">
              <MiniRing
                segments={[input, output]}
                size={136}
                stroke={13}
                label={`${t('dash.tokens.used')} ${compactNumber(used, lang)} · ${t('dash.tokens.input')} ${compactNumber(input, lang)} · ${t('dash.tokens.output')} ${compactNumber(output, lang)}`}
              >
                <b>{compactNumber(used, lang)}</b>
                <span>{t('dash.tokens.used')}</span>
              </MiniRing>
            </div>
            <div className="tl-token-legend">
              {rows.map((row) => (
                <div className={`tl-token-row tl-token-row-${row.key}`} key={row.key}>
                  <span className={`tl-token-dot tl-token-dot-${row.key}`} aria-hidden="true" />
                  <span className="tl-token-name">{row.label}</span>
                  <span className="tl-token-track" aria-hidden="true">
                    <span style={{ width: `${Math.max(3, row.percent)}%` }} />
                  </span>
                  <span className="tl-token-value">{compactNumber(row.value, lang)}</span>
                  <span className="tl-token-pct">{row.percent.toFixed(1)}%</span>
                </div>
              ))}
            </div>
            <div className="tl-token-cache">
              <span className="tl-token-cache-kicker">{t('dash.tokens.cache')}</span>
              <b>{compactNumber(cache, lang)}</b>
              <span className="tl-token-cache-share">{t('dash.tokens.cacheShare', { pct: `${(cacheShare * 100).toFixed(1)}%` })}</span>
              <span className="tl-token-cache-track" aria-hidden="true">
                <span style={{ width: `${Math.max(3, Math.min(100, cacheShare * 100))}%` }} />
              </span>
            </div>
          </div>
          <p className="tl-token-note">{t('dash.tokens.note')}</p>
        </>
      ) : (
        <p className="tl-dash-empty">{t('common.noData')}</p>
      )}
    </Panel>
  )
}

function RecordsPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const records = annual.records
  return (
    <Panel className="tl-panel-records" title={t('dash.records')} index={5}>
      <div className="tl-dash-rows">
        {records.longestStreak ? (
          <DashRow
            label={t('records.streak.title')}
            value={t('records.days', { n: formatNumber(records.longestStreak.days, lang) })}
            detail={`${formatShortDate(records.longestStreak.from, lang)} → ${formatShortDate(records.longestStreak.to, lang)}`}
          />
        ) : null}
        {records.longestDay ? (
          <DashRow
            label={t('records.day.title')}
            value={t('records.messages', { n: formatNumber(records.longestDay.messages, lang) })}
            detail={formatShortDate(records.longestDay.date, lang)}
          />
        ) : null}
        {records.latestNight ? (
          <DashRow
            label={t('records.night.title')}
            value={`${pad2(records.latestNight.hour)}:00`}
            detail={formatShortDate(records.latestNight.date, lang)}
          />
        ) : null}
        {records.longestSession ? (
          <DashRow
            label={t('records.session.title')}
            value={t('records.messages', { n: formatNumber(records.longestSession.messages, lang) })}
            detail={records.longestSession.title || records.longestSession.sessionId}
          />
        ) : null}
      </div>
    </Panel>
  )
}

function ToolsPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const tools = annual.topTools.slice(0, 3)
  const top = Math.max(1, tools[0]?.count || 0)
  return (
    <Panel className="tl-panel-tools" title={t('dash.tools')} meta={t('dash.toolsMeta', { tools: formatNumber(annual.totals.toolKinds ?? annual.topTools.length, lang), workspaces: formatNumber(annual.totals.workspaceKinds ?? annual.topWorkspaces.length, lang), models: formatNumber(annual.totals.modelKinds ?? annual.topModels.length, lang) })} index={6}>
      {tools.length > 0 ? (
        <div className="tl-dash-tools">
          {tools.map((tool) => (
            <div className="tl-dash-tool" key={tool.name}>
              <span className="tl-dash-tool-name" title={tool.name}>
                {tool.name}
              </span>
              <span className="tl-dash-tool-count">{t('tools.calls', { count: formatNumber(tool.count, lang) })}</span>
              <span className="tl-dash-tool-track">
                <span className="tl-dash-tool-fill" style={{ width: `${Math.max(4, Math.round((tool.count / top) * 100))}%` }} />
              </span>
            </div>
          ))}
        </div>
      ) : null}
      {annual.topWorkspaces.length > 0 ? (
        <div className="tl-dash-ws">
          <span className="tl-dash-ws-label">{t('tools.workspaces')}</span>
          {annual.topWorkspaces.slice(0, 3).map((workspace) => (
            <span className="tl-dash-ws-chip" key={workspace.name}>
              {workspace.name} · {formatNumber(workspace.sessions, lang)}
            </span>
          ))}
        </div>
      ) : null}
      {annual.topModels.length > 0 ? (
        <div className="tl-dash-ws">
          <span className="tl-dash-ws-label">{t('tools.models')}</span>
          {annual.topModels.slice(0, 2).map((model) => (
            <span className="tl-dash-ws-chip" key={model.name}>
              {model.name} · {formatNumber(model.sessions, lang)}
            </span>
          ))}
        </div>
      ) : null}
    </Panel>
  )
}

function CompletedPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const artifacts = annual.completed.artifacts.slice(0, 5)
  const totalEdits = annual.completed.artifacts.reduce((sum, artifact) => sum + artifact.edits, 0)
  return (
    <Panel className="tl-panel-completed" title={t('dash.completed')} meta={t('ach.artifacts.detail', { count: formatNumber(annual.completed.artifactCount, lang), edits: formatNumber(totalEdits, lang) })} index={7}>
      {artifacts.length > 0 ? (
        <div className="tl-dash-artifacts">
          {artifacts.map((artifact) => (
            <div className="tl-dash-art" key={artifact.path}>
              <span className="tl-dash-art-name" title={artifact.path}>
                {basename(artifact.path)}
              </span>
              <span className="tl-dash-art-edits">{t('ach.artifacts.edits', { count: formatNumber(artifact.edits, lang) })}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="tl-dash-empty">{t('common.noData')}</p>
      )}
      {annual.completed.artifactCount > artifacts.length ? (
        <p className="tl-dash-more">{t('ach.artifacts.more', { count: formatNumber(annual.completed.artifactCount - artifacts.length, lang) })}</p>
      ) : null}
      {annual.artifactTypes && annual.artifactTypes.length > 0 ? (
        <div className="tl-filetypes">
          <p className="tl-chart-label">{t('dash.fileTypes')}</p>
          {annual.artifactTypes.slice(0, 5).map((type, _index, list) => {
            const peak = Math.max(1, ...list.map((entry) => entry.count))
            return (
              <div className="tl-filetype" key={type.ext}>
                <span className="tl-filetype-name">.{type.ext}</span>
                <span className="tl-filetype-track">
                  <span className="tl-filetype-fill" style={{ width: `${Math.max(4, Math.round((type.count / peak) * 100))}%` }} />
                </span>
                <span className="tl-filetype-count">{formatNumber(type.count, lang)}</span>
              </div>
            )
          })}
        </div>
      ) : null}
      <div className="tl-dash-facts">
        <span>
          <b>{formatNumber(annual.completed.tasksCompleted, lang)}</b>
          {t('dash.metric.tasks')}
        </span>
        <span>
          <b>{formatNumber(annual.totals.outputChars || 0, lang)}</b>
          {t('dash.metric.output')}
        </span>
      </div>
    </Panel>
  )
}

function PersonaPanel({ annual, lang, t }: { annual: AnnualData; lang: Lang; t: T }): React.ReactElement {
  const view = personaView(annual, lang, t)
  return (
    <Panel className="tl-panel-persona" title={t('dash.persona')} index={8}>
      {view ? (
        <>
          <p className="tl-dash-persona-title">{view.title}</p>
          {view.comment ? <p className="tl-dash-persona-comment">{view.comment}</p> : null}
          <div className="tl-dash-persona-meta">
            <span>{view.time}</span>
            <span>{view.role}</span>
            <span>{t('persona.rule')}</span>
          </div>
        </>
      ) : (
        <p className="tl-dash-empty">{t('common.noData')}</p>
      )}
    </Panel>
  )
}

export function ThreadlinePage({ ctx }: { ctx: ClientContextLike }): React.ReactElement {
  const hostActive = useHostLocale(ctx.get('locale'))
  const [settings, setSettings] = React.useState<Settings | null>(null)
  const [lang, setLang] = React.useState<'zh' | 'en'>('zh')
  const [year, setYear] = React.useState<number>(() => currentYear())
  const [overview, setOverview] = React.useState<Overview | null>(null)
  const [phase, setPhase] = React.useState<'idle' | 'scanning' | 'error'>('idle')
  const [error, setError] = React.useState('')
  const [job, setJob] = React.useState<JobState | null>(null)
  const [report, setReport] = React.useState<AnnualData | null>(null)
  const [annual, setAnnual] = React.useState<AnnualData | null>(null)
  const [sessions, setSessions] = React.useState<SessionSummary[]>([])
  const [reviewOpen, setReviewOpen] = React.useState(false)
  const [opening, setOpening] = React.useState(false)
  const [expandFrom, setExpandFrom] = React.useState<ExpandOrigin | null>(null)
  const [version, setVersion] = React.useState('0.1.3')
  const alive = React.useRef(true)
  const cardRef = React.useRef<HTMLElement>(null)
  const t = React.useMemo(() => makeT(lang), [lang])

  React.useEffect(() => () => {
    alive.current = false
  }, [])

  React.useEffect(() => {
    const settingsLang = settings?.lang
    setLang(resolveLang(settingsLang, hostActive))
  }, [settings?.lang, hostActive])

  const refreshOverview = React.useCallback(async (targetYear: number): Promise<void> => {
    try {
      const next = await api.get<Overview>(`/overview?year=${targetYear}`)
      if (!alive.current) return
      setOverview(next)
      setYear(next.currentYear || targetYear)
    } catch {
      /* overview is advisory; generation surfaces its own error */
    }
  }, [])

  const loadExtras = React.useCallback(async (generated: boolean, targetYear: number): Promise<void> => {
    try {
      const list = await api.get<{ items: SessionSummary[] }>('/sessions?limit=8')
      if (alive.current) setSessions(Array.isArray(list.items) ? list.items : [])
    } catch {
      if (alive.current) setSessions([])
    }
    if (!generated) {
      if (alive.current) setAnnual(null)
      return
    }
    try {
      const loaded = await api.get<{ data: AnnualData }>(`/annual/${targetYear}`)
      if (alive.current) setAnnual(loaded.data)
    } catch {
      /* the overview says it exists; the card still offers the on-demand read */
    }
  }, [])

  React.useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const [loadedSettings, loadedOverview, loadedVersion] = await Promise.all([
          api.get<Settings>('/settings').catch(() => null),
          api.get<Overview>(`/overview?year=${currentYear()}`).catch(() => null),
          api.get<{ version?: string }>('/version').catch(() => null),
        ])
        if (cancelled) return
        if (loadedSettings) setSettings(loadedSettings)
        if (loadedVersion?.version) setVersion(loadedVersion.version)
        const targetYear = loadedOverview?.currentYear || currentYear()
        if (loadedOverview) {
          setOverview(loadedOverview)
          setYear(targetYear)
        }
        void loadExtras(Boolean(loadedOverview?.generated), targetYear)
      } catch {
        /* page still renders with defaults */
      }
    })()
    return () => {
      cancelled = true
    }
  }, [loadExtras])

  const onThemeChange = React.useCallback((theme: Settings['theme']) => {
    setSettings((current) => (current ? { ...current, theme } : current))
    void api.put('/settings', { theme }).catch(() => {})
  }, [])

  const captureOrigin = (): ExpandOrigin | null => {
    const node = cardRef.current
    if (!node) return null
    const rect = node.getBoundingClientRect()
    const radius = Number.parseFloat(window.getComputedStyle(node).borderRadius) || 20
    return { top: rect.top, left: rect.left, right: rect.right, bottom: rect.bottom, radius }
  }

  const generate = async (force: boolean): Promise<void> => {
    if (phase === 'scanning') return
    setPhase('scanning')
    setError('')
    setReport(null)
    try {
      const submitted = await api.post<JobState>('/annual/generate', { year, force })
      if (!alive.current) return
      setJob(submitted)
      let state = submitted
      let attempts = 0
      while (true) {
        await sleep(320)
        if (!alive.current) return
        attempts += 1
        const next = await api.get<JobState>(`/jobs/${submitted.id}`)
        state = next
        if (!alive.current) return
        setJob(next)
        if (next.status === 'succeeded') break
        if (next.status === 'failed' || next.status === 'canceled') {
          throw new Error(next.error?.message || t('home.annual.error', { message: next.status }))
        }
        if (attempts > 1200) throw new Error('Timed out while waiting for the annual report job.')
      }
      const loaded = await api.get<{ data: AnnualData }>(`/annual/${year}`)
      if (!alive.current) return
      const origin = captureOrigin()
      setAnnual(loaded.data)
      setReport(loaded.data)
      setExpandFrom(origin)
      setReviewOpen(true)
      setPhase('idle')
      void refreshOverview(year)
      void loadExtras(true, year)
    } catch (err) {
      if (!alive.current) return
      setPhase('error')
      setError((err as Error).message || String(err))
    }
  }

  const openReport = async (): Promise<void> => {
    if (opening) return
    const origin = captureOrigin()
    setOpening(true)
    setError('')
    try {
      const loaded = await api.get<{ data: AnnualData }>(`/annual/${year}`)
      if (!alive.current) return
      setAnnual(loaded.data)
      setReport(loaded.data)
      setExpandFrom(origin)
      setReviewOpen(true)
      void loadExtras(true, year)
    } catch (err) {
      setError((err as Error).message || String(err))
    } finally {
      if (alive.current) setOpening(false)
    }
  }

  const closeReview = (): void => {
    setReviewOpen(false)
    setExpandFrom(null)
    void refreshOverview(year)
    void loadExtras(true, year)
  }

  const scanning = phase === 'scanning'
  const progress = bookingProgress(job)
  const generated = Boolean(overview?.generated)
  const totals = overview?.totals
  const sessionCount = annual?.source?.sessionsIndexed ?? overview?.sessionsIndexed ?? 0

  const onCardClick = (event: React.MouseEvent<HTMLElement>): void => {
    const target = event.target as HTMLElement | null
    if (target?.closest('button, a')) return
    if (scanning) return
    if (generated) void openReport()
    else void generate(false)
  }

  const onCardKeyDown = (event: React.KeyboardEvent<HTMLElement>): void => {
    if (event.target !== event.currentTarget) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (scanning) return
    if (generated) void openReport()
    else void generate(false)
  }

  return (
    <div className="tl-home" data-reduced={settings?.reducedMotion ? 'true' : 'false'}>
      <style>{STYLES}</style>

      <div className="tl-home-head">
        <div className="tl-home-head-copy">
          <p className="tl-home-eyebrow">{t('home.eyebrow')}</p>
          <h1 className="tl-home-title">{t('home.title')}</h1>
          <p className="tl-home-sub">{t('home.subtitle')}</p>
          <ul className="tl-home-chips" aria-hidden="true">
            <li>{t('home.chip.scenes')}</li>
            <li>{t('home.chip.themes')}</li>
            <li>{t('home.chip.local')}</li>
            <li>{t('home.chip.share')}</li>
          </ul>
        </div>
        <div className="tl-home-mascot">
          <MascotSpeech
            className="tl-home-bubble"
            name={t('mascot.name')}
            text={annual ? mascotRoast(annual, t, lang) : t('home.mascot.line')}
          />
          <img src={mascotFull} alt="" draggable={false} />
          <img className="tl-home-chibi" src={mascotChibi} alt="" draggable={false} />
        </div>
      </div>

      <ThemePicker t={t} active={settings?.theme ?? 'spatial'} onPick={onThemeChange} />

      <section
        ref={cardRef}
        className={`tl-annual-card${generated ? ' is-ready' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={generated ? t('home.annual.title', { year }) : t('home.annual.generate', { year })}
        onClick={onCardClick}
        onKeyDown={onCardKeyDown}
      >
        <div className="tl-annual-top">
          <div className="tl-annual-year" aria-hidden="true">
            {year}
          </div>
          <div className="tl-annual-copy">
            <p className="tl-annual-kicker">{t('home.annual.eyebrow')}</p>
            <h2 className="tl-annual-heading">{t('home.annual.title', { year })}</h2>
            <p className="tl-annual-desc">{t('home.annual.desc')}</p>
          </div>
        </div>

        {generated && totals ? (
          <div className="tl-annual-stats">
            <span className="tl-annual-stat">
              <b>{formatNumber(totals.sessions, lang)}</b>
              <span>{t('home.stats.sessions')}</span>
            </span>
            <span className="tl-annual-stat">
              <b>{formatNumber(totals.activeDays, lang)}</b>
              <span>{t('home.stats.days')}</span>
            </span>
            {!overview?.totals || (totals.toolCalls || 0) > 0 ? (
              <span className="tl-annual-stat">
                <b>{formatNumber(totals.toolCalls || 0, lang)}</b>
                <span>{t('home.stats.tools')}</span>
              </span>
            ) : null}
            <span className="tl-annual-stat">
              <b>{formatNumber(totals.messages, lang)}</b>
              <span>{t('dash.metric.messages')}</span>
            </span>
          </div>
        ) : null}

        <div className="tl-annual-actions">
          {generated ? (
            <>
              <button type="button" className="tl-btn primary" onClick={() => void openReport()} disabled={scanning} aria-busy={opening}>
                <Icon name="sparkles" size={18} />
                {t('home.annual.view')}
              </button>
              <button type="button" className="tl-btn" onClick={() => void generate(true)} disabled={scanning}>
                <Icon name="refresh" size={17} />
                {t('home.annual.regenerate')}
              </button>
            </>
          ) : (
            <button type="button" className="tl-btn primary" onClick={() => void generate(false)} disabled={scanning}>
              <Icon name={scanning ? 'refresh' : 'sparkles'} size={18} />
              {scanning ? t('home.generating') : t('home.annual.generate', { year })}
            </button>
          )}
          <span className="tl-annual-meta">
            {generated && overview?.generatedAt
              ? t('home.annual.ready', { date: formatDateTime(overview.generatedAt, lang) })
              : t('home.annual.empty')}
          </span>
          {generated ? (
            <span className="tl-annual-hint">
              <Icon name="arrowRight" size={15} />
              {t('home.card.expand')}
            </span>
          ) : null}
        </div>

        {scanning ? (
          <div className="tl-scan" role="status">
            <div className="tl-scan-head">
              <Icon name="refresh" size={17} className="tl-scan-spinner" />
              <span>{job?.meta?.stage === 'stats' ? t('numbers.title') : t('home.annual.scanning')}</span>
            </div>
            <div className="tl-scan-track">
              <span className="tl-scan-fill" style={{ '--p': Math.max(0.04, progress) } as React.CSSProperties} />
            </div>
            <div className="tl-scan-meta">
              <span>
                {typeof job?.meta?.total === 'number' && typeof job?.meta?.scanned === 'number'
                  ? t('home.annual.scanned', { scanned: formatNumber(job.meta.scanned as number, lang), total: formatNumber(job.meta.total as number, lang) })
                  : t('home.annual.scanning')}
              </span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <p className="tl-home-note" style={{ marginTop: 10 }}>
              {t('home.annual.scanNote')}
            </p>
          </div>
        ) : null}

        {error ? (
          <div className="tl-annual-error" role="alert">
            {t('home.annual.error', { message: error })}
          </div>
        ) : null}
        {phase === 'error' ? (
          <div className="tl-annual-actions">
            <button type="button" className="tl-btn" onClick={() => void generate(false)}>
              {t('home.annual.retry')}
            </button>
          </div>
        ) : null}
      </section>

      {annual ? (
        <div className="tl-home-dash">
          <SnapshotPanel annual={annual} lang={lang} t={t} />
          <MonthsPanel annual={annual} lang={lang} t={t} />
          <CalendarPanel annual={annual} lang={lang} t={t} index={2} />
          <RhythmPanel annual={annual} lang={lang} t={t} index={3} />
          <TokensPanel annual={annual} lang={lang} t={t} index={4} />
          <RecordsPanel annual={annual} lang={lang} t={t} />
          <ToolsPanel annual={annual} lang={lang} t={t} />
          <CompletedPanel annual={annual} lang={lang} t={t} />
          <PersonaPanel annual={annual} lang={lang} t={t} />
          <SessionsPanel sessions={sessions} lang={lang} t={t} />
          <ScenesPanel t={t} />
        </div>
      ) : (
        <div className="tl-home-dash tl-home-dash-empty">
          <ScenesPanel t={t} index={0} />
          <SessionsPanel sessions={sessions} lang={lang} t={t} index={1} />
          <NotePanel t={t} index={2} />
        </div>
      )}

      <p className="tl-home-privacy">
        <Icon name="shield" size={17} />
        {t('home.privacy')}
      </p>
      <p className="tl-home-foot">{t('home.footer.data', { count: formatNumber(sessionCount, lang), version })}</p>

      {reviewOpen && report ? (
        <AnnualReview
          data={report}
          lang={lang}
          t={t}
          initialTheme={settings?.theme || 'spatial'}
          reduceMotion={Boolean(settings?.reducedMotion)}
          version={version}
          expandFrom={expandFrom}
          onClose={closeReview}
        />
      ) : null}
    </div>
  )
}

function bookingProgress(job: JobState | null): number {
  if (!job) return 0
  if (job.status === 'succeeded') return 1
  return Math.max(0, Math.min(1, (job.progress || 0) / 100))
}
