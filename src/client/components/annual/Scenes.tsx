import React from 'react'
import type { AnnualData } from '../../../shared/types.ts'
import type { Lang, StringKey, T } from '../../strings.ts'
import { compactNumber, formatDate, formatDuration, formatNumber, formatShortDate, pad2, seeded } from '../../format.ts'
import { useCountUp } from '../../hooks.ts'
import { Icon } from '../icons.tsx'
import type { IconName } from '../icons.tsx'
import { MascotSpeech, mascotRoast } from '../MascotSpeech.tsx'
import { cardEnter } from './enter.ts'
import { WeekdayHourHeatmap, YearHeatmap } from '../Charts.tsx'
import mascotChibi from '../../assets/mascot-chibi.webp'

export interface SceneProps {
  data: AnnualData
  lang: Lang
  t: T
  skip: boolean
  uid: string
}

function cssVars(vars: Record<string, string | number>): React.CSSProperties {
  return vars as React.CSSProperties
}

/** Splits a string into characters that rise in one after another (micro-animation). */
function StaggerText({
  text,
  baseDelay = 0,
  charDelay = 14,
  className,
}: {
  text: string
  baseDelay?: number
  charDelay?: number
  className?: string
}): React.ReactElement {
  const tokens = /[\u3400-\u9fff]/.test(text) ? Array.from(text) : text.split(/(\s+)/).filter((token) => token.length > 0)
  return (
    <span className={className} aria-label={text}>
      {tokens.map((char, index) => (
        <span
          key={`${index}-${char}`}
          className="tl-char"
          aria-hidden="true"
          style={cssVars({ '--ci': index, '--cd': `${charDelay}ms`, '--cb': `${baseDelay}ms` })}
        >
          {/^\s+$/.test(char) ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}

export function personaView(data: AnnualData, lang: Lang, t: T): { title: string; comment: string; time: string; role: string } | undefined {
  const persona = data.persona
  if (!persona) return undefined
  if (persona.source === 'rule' && persona.key) {
    const [timeKey = 'day', roleKey = 'explorer'] = persona.key.split('.')
    const time = t(`persona.${timeKey}` as StringKey)
    const role = t(`persona.${roleKey}` as StringKey)
    const roleOut = lang === 'en' ? role.charAt(0).toLowerCase() + role.slice(1) : role
    return {
      title: lang === 'zh' ? `${time}${roleOut}` : `${time} ${roleOut}`,
      comment: t(`persona.comment.${timeKey}` as StringKey),
      time,
      role,
    }
  }
  return { title: persona.title, comment: persona.comment || '', time: '', role: '' }
}

function Count({ value, lang, skip, compact = false, delay = 0 }: { value: number; lang: Lang; skip: boolean; compact?: boolean; delay?: number }): React.ReactElement {
  const animated = useCountUp(value, 900, skip, delay)
  const rounded = Math.round(animated)
  const [settled, setSettled] = React.useState(skip)
  React.useEffect(() => {
    if (skip) {
      setSettled(true)
      return
    }
    setSettled(false)
    const timer = setTimeout(() => setSettled(true), delay + 980)
    return () => clearTimeout(timer)
  }, [value, skip, delay])
  return <span className={`tl-count${settled ? ' tl-count-settled' : ''}`}>{compact ? compactNumber(rounded, lang) : formatNumber(rounded, lang)}</span>
}

/* ------------------------------- cover ------------------------------- */

function CoverThreads(): React.ReactElement {
  const paths = [
    { d: 'M0 96 C 150 20, 260 190, 420 108 S 640 40, 760 120', accent: true, width: 1.8, dash: '0' },
    { d: 'M0 178 C 130 96, 280 268, 430 176 S 650 116, 760 196', accent: false, width: 1.4, dash: '0' },
    { d: 'M0 260 C 160 176, 270 340, 420 252 S 640 196, 760 268', accent: true, width: 1.6, dash: '0' },
    { d: 'M0 334 C 140 270, 280 400, 430 322 S 640 280, 760 340', accent: false, width: 1.1, dash: '0' },
  ]
  return (
    <div className="tl-cover-threads" aria-hidden="true">
      <svg viewBox="0 0 760 420" width="100%" height="100%" fill="none" preserveAspectRatio="xMaxYMid meet">
        {paths.map((line, index) => (
          <g key={index} className="tl-thread-draw" style={cssVars({ '--d': index })}>
            <path
              d={line.d}
              stroke={line.accent ? 'var(--tl-accent)' : 'var(--tl-fg)'}
              strokeOpacity={line.accent ? 0.75 : 0.22}
              strokeWidth={line.width}
              strokeLinecap="round"
            />
            <circle cx="760" cy={line.d.includes('96') ? 120 : line.d.includes('178') ? 196 : line.d.includes('260') ? 268 : 340} r="3.2" fill={line.accent ? 'var(--tl-accent)' : 'var(--tl-fg)'} fillOpacity={line.accent ? 0.85 : 0.3} />
          </g>
        ))}
      </svg>
    </div>
  )
}

function CoverDust(): React.ReactElement {
  return (
    <div className="tl-cover-dust" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span
          key={index}
          className="tl-dust"
          style={cssVars({
            left: `${(seeded(index, 5) * 92 + 4).toFixed(1)}%`,
            top: `${(seeded(index, 9) * 84 + 8).toFixed(1)}%`,
            '--i': index,
            '--s': `${(seeded(index, 15) * 3 + 2).toFixed(1)}px`,
            '--dur': `${(seeded(index, 21) * 7 + 7).toFixed(1)}s`,
            '--dx': `${(seeded(index, 27) * 40 - 20).toFixed(0)}px`,
            '--dy': `${(seeded(index, 33) * 46 - 30).toFixed(0)}px`,
          })}
        />
      ))}
    </div>
  )
}

export function CoverScene({ data, lang, t, skip, goNext }: SceneProps & { goNext?: () => void }): React.ReactElement {
  const year = String(data.year)
  const lowData = data.totals.sessions < 3
  const line1 = t('cover.line1', { year, sessions: formatNumber(data.totals.sessions, lang) })
  const line2 = data.totals.activeDays > 0 ? t('cover.line2', { days: formatNumber(data.totals.activeDays, lang) }) : t('cover.line2Zero')
  return (
    <div className="tl-scene tl-cover">
      <CoverThreads />
      <CoverDust />
      <div className="tl-cover-copy">
        <p className="tl-eyebrow">
          <StaggerText text={t('cover.eyebrow', { year })} baseDelay={120} charDelay={18} />
        </p>
        {lowData ? (
          <div className="tl-cover-lowdata tl-anim" style={cssVars({ '--i': 1 })}>
            <Icon name="spark" size={14} />
            {t('cover.lowData')}
          </div>
        ) : null}
        <div className="tl-year" role="img" aria-label={year}>
          <span className="tl-year-glow" aria-hidden="true" />
          {year.split('').map((digit, index) => (
            <span className="tl-digit" key={`${digit}-${index}`}>
              <span className="tl-digit-in" style={cssVars({ '--d': index })}>
                {digit}
              </span>
            </span>
          ))}
        </div>
        <p className="tl-cover-tagline">
          <span>
            <StaggerText text={line1} baseDelay={560} charDelay={17} />
          </span>
          <span>
            <StaggerText text={line2} baseDelay={980} charDelay={17} />
          </span>
        </p>
        {goNext ? (
          <button type="button" className="tl-cta tl-anim" style={cssVars({ '--i': 3 })} onClick={goNext}>
            {t('cover.start')}
            <span className="tl-cta-arrow" aria-hidden="true">
              →
            </span>
          </button>
        ) : null}
        <p className="tl-cover-foot tl-anim" style={cssVars({ '--i': 4 })}>
          {t('cover.foot', { nextYear: data.year + 1 })}
        </p>
      </div>
    </div>
  )
}

/* ------------------------------ numbers ------------------------------ */

function MetricCard({
  kicker,
  value,
  icon,
  lang,
  skip,
  index,
  hero = false,
  compact = false,
  unavailable = false,
  note,
}: {
  kicker: string
  value: number
  icon: IconName
  lang: Lang
  skip: boolean
  index: number
  hero?: boolean
  compact?: boolean
  unavailable?: boolean
  note?: string
}): React.ReactElement {
  return (
    <article className={`tl-metric${hero ? ' hero' : ''}`} data-card-enter={cardEnter('numbers', index)} data-compact={compact ? 'true' : 'false'} style={cssVars({ '--i': index })}>
      <span className="tl-metric-label">
        <Icon name={icon} size={16} />
        {kicker}
      </span>
      <div>
        <div className="tl-metric-num">
          {unavailable ? '—' : <Count value={value} lang={lang} skip={skip} compact={compact} delay={120 + index * 90} />}
        </div>
        {note ? <div className="tl-metric-unit">{note}</div> : null}
      </div>
      {hero ? <span className="tl-metric-deco spin" aria-hidden="true" /> : null}
    </article>
  )
}

export function NumbersScene({ data, lang, t, skip }: SceneProps): React.ReactElement {
  const { totals, completed } = data
  const missing = new Set(data.missing)
  const tokens = totals.tokens
  const tokenTotal = tokens ? tokens.input + tokens.output : 0
  const metrics: Array<{ value: number; key: StringKey; icon: IconName; compact?: boolean; unavailable?: boolean }> = [
    { value: totals.messages, key: 'numbers.messages', icon: 'message' },
    { value: totals.activeDays, key: 'numbers.days', icon: 'calendar' },
    {
      value: totals.toolCalls || 0,
      key: 'numbers.tools',
      icon: 'wrench',
      unavailable: missing.has('toolCalls') && !totals.toolCalls,
    },
    {
      value: tokenTotal,
      key: 'numbers.tokens',
      icon: 'tokens',
      compact: true,
      unavailable: missing.has('tokens'),
    },
  ]
  const strip: Array<{ label: string; value: string }> = []
  if ((totals.outputChars || 0) > 0) strip.push({ label: t('numbers.output'), value: compactNumber(totals.outputChars || 0, lang) })
  if (completed.artifactCount > 0) strip.push({ label: t('numbers.artifacts'), value: formatNumber(completed.artifactCount, lang) })
  if (completed.tasksCompleted > 0) strip.push({ label: t('ach.tasks.title'), value: formatNumber(completed.tasksCompleted, lang) })
  if (totals.messages > 0) {
    strip.push({ label: t('numbers.userMessages'), value: formatNumber(totals.userMessages, lang) })
    strip.push({ label: t('numbers.aiMessages'), value: formatNumber(Math.max(0, totals.messages - totals.userMessages), lang) })
  }

  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('numbers.title')}</h2>
        <p className="tl-scene-sub">{t('numbers.sub')}</p>
      </div>
      <div className="tl-numbers">
        <article className="tl-metric hero" data-card-enter={cardEnter('numbers', 0)} style={cssVars({ '--i': 0 })}>
          <span className="tl-metric-label">
            <Icon name="chat" size={16} />
            {t('numbers.sessions')}
          </span>
          <div>
            <div className="tl-metric-num">
              <Count value={totals.sessions} lang={lang} skip={skip} delay={120} />
            </div>
            <div className="tl-metric-unit">{t('numbers.heroNote')}</div>
          </div>
          <span className="tl-metric-deco spin" aria-hidden="true" />
        </article>
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.key}
            kicker={t(metric.key)}
            value={metric.value}
            icon={metric.icon}
            lang={lang}
            skip={skip}
            index={index + 1}
            compact={metric.compact}
            unavailable={metric.unavailable}
            note={metric.unavailable ? t('numbers.unavailable') : undefined}
          />
        ))}
      </div>
      {strip.length > 0 ? (
        <div className="tl-numbers-strip tl-anim" style={cssVars({ '--i': 5 })}>
          {strip.map((item, index) => (
            <span key={index}>
              <b>{item.value}</b>
              {item.label}
            </span>
          ))}
        </div>
      ) : null}
      <p className="tl-numbers-note tl-anim" style={cssVars({ '--i': 6 })}>
        {t('numbers.note')}
      </p>
    </div>
  )
}

/* ------------------------------ timeline ----------------------------- */

export function TimelineScene({ data, lang, t, skip }: SceneProps): React.ReactElement {
  const peak = data.monthly.reduce((best, row) => (row.messages > best.messages ? row : best), data.monthly[0])
  const streak = data.records.longestStreak
  const first = data.completed.firstDay?.date
  const last = data.completed.lastDay?.date
  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('timeline.title')}</h2>
        <p className="tl-scene-sub">{t('timeline.sub', { days: formatNumber(data.totals.activeDays, lang) })}</p>
      </div>
      <div className="tl-months-layout">
        <div className="tl-months-main">
          <div className="tl-months-heat" data-card-enter={cardEnter('timeline', 0)} style={cssVars({ '--i': 0 })}>
            <YearHeatmap year={data.year} daily={data.daily} lang={lang} t={t} />
            <div className="tl-heat-legend" aria-hidden="true">
              <span>{t('chart.less')}</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <i key={level} data-level={level} />
              ))}
              <span>{t('chart.more')}</span>
            </div>
          </div>
          <div className="tl-months-minis tl-months-minis--single">
            <div className="tl-mini-chart" data-card-enter={cardEnter('timeline', 1)} style={cssVars({ '--i': 1 })}>
              <h3 className="tl-subhead">{t('chart.weekdayHour')}</h3>
              <WeekdayHourHeatmap matrix={data.weekdayHour} lang={lang} t={t} />
              <p className="tl-chart-note">{t('chart.weekdayHourNote')}</p>
            </div>
          </div>
        </div>
        <div className="tl-timeline-side">
          <div data-card-enter={cardEnter('timeline', 3)} style={cssVars({ '--i': 3 })}>
            <div className="tl-big-count">
              <Count value={data.totals.activeDays} lang={lang} skip={skip} delay={260} />
            </div>
            <div className="tl-big-count-sub">{t('numbers.days')}</div>
          </div>
          {peak && peak.messages > 0 ? (
            <span className="tl-pill" data-card-enter={cardEnter('timeline', 4)} style={cssVars({ '--i': 4 })}>
              <b>{t('timeline.peak', { month: peak.month })}</b>
            </span>
          ) : null}
          {streak ? (
            <span className="tl-pill" data-card-enter={cardEnter('timeline', 5)} style={cssVars({ '--i': 5 })}>
              <b>{t('timeline.streak', { days: streak.days })}</b>
            </span>
          ) : null}
          {peak && peak.messages > 0 ? (
            <span className="tl-pill" data-card-enter={cardEnter('timeline', 6)} style={cssVars({ '--i': 6 })}>
              {t('timeline.messages', { n: formatNumber(peak.messages, lang) })}
            </span>
          ) : null}
          {first && last ? (
            <span className="tl-pill" data-card-enter={cardEnter('timeline', 7)} style={cssVars({ '--i': 7 })}>
              {formatShortDate(first, lang)} → {formatShortDate(last, lang)}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------- achievements --------------------------- */

function AchCard({
  icon,
  title,
  value,
  unit,
  detail,
  index,
  lang,
  skip,
  className = '',
  compact = false,
  badge,
  children,
}: {
  icon: IconName
  title: string
  value: number
  unit: string
  detail: string
  index: number
  lang: Lang
  skip: boolean
  className?: string
  compact?: boolean
  badge?: string
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <article className={`tl-ach-card ${className}`} data-card-enter={cardEnter('achievements', index)} style={cssVars({ '--i': index })}>
      <span className="tl-ach-icon">
        <Icon name={icon} size={20} />
      </span>
      <h3 className="tl-ach-title">{title}</h3>
      <div className="tl-ach-value">
        <Count value={value} lang={lang} skip={skip} compact={compact} delay={260 + index * 80} />
        <span className="tl-ach-unit">{unit}</span>
      </div>
      <p className="tl-ach-detail">{detail}</p>
      {badge ? <span className="tl-ach-badge">{badge}</span> : null}
      {children}
    </article>
  )
}

export function AchievementsScene({ data, lang, t, skip }: SceneProps): React.ReactElement {
  const { completed, totals } = data
  const artifacts = completed.artifacts
  const totalEdits = artifacts.reduce((sum, item) => sum + item.edits, 0)
  const topWorkspace = data.topWorkspaces[0]
  const topTool = data.topTools[0]
  let cardIndex = 0
  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('achievements.title')}</h2>
        <p className="tl-scene-sub">{t('achievements.sub')}</p>
      </div>
      <div className="tl-ach-grid">
        <ArtifactsCard
          index={cardIndex++}
          artifacts={artifacts}
          artifactCount={completed.artifactCount}
          totalEdits={totalEdits}
          sessions={totals.sessions}
          tasksCompleted={completed.tasksCompleted}
          lang={lang}
          t={t}
          skip={skip}
        />
        {completed.tasksCompleted > 0 ? (
          <AchCard
            icon="check"
            title={t('ach.tasks.title')}
            value={completed.tasksCompleted}
            unit={t('ach.tasks.unit')}
            detail={t('ach.tasks.detail', { count: formatNumber(completed.tasksCompleted, lang) })}
            index={cardIndex++}
            lang={lang}
            skip={skip}
          />
        ) : null}
        {(totals.outputChars || 0) > 0 ? (
          <AchCard
            icon="pen"
            title={t('ach.output.title')}
            value={totals.outputChars || 0}
            unit={t('ach.output.unit')}
            compact
            detail={t('ach.output.detail', { count: formatNumber(totals.outputChars || 0, lang) })}
            index={cardIndex++}
            lang={lang}
            skip={skip}
          />
        ) : null}
        <AchCard
          icon="chat"
          title={t('ach.sessions.title')}
          value={totals.sessions}
          unit={t('ach.sessions.unit')}
          detail={t('ach.sessions.detail', { sessions: formatNumber(totals.sessions, lang), withArtifacts: formatNumber(completed.sessionsWithArtifacts, lang) })}
          index={cardIndex++}
          lang={lang}
          skip={skip}
        />
        {topWorkspace ? (
          <AchCard
            icon="folder"
            title={t('ach.workspace.title')}
            value={topWorkspace.sessions}
            unit={t('ach.workspace.unit')}
            detail={`${topWorkspace.name} · ${t('ach.workspace.detail', { sessions: formatNumber(topWorkspace.sessions, lang) })}`}
            index={cardIndex++}
            lang={lang}
            skip={skip}
          />
        ) : null}
        {topTool ? (
          <AchCard
            icon="wrench"
            title={t('ach.tool.title')}
            value={topTool.count}
            unit={t('ach.tool.unit')}
            detail={`${topTool.name} · ${t('ach.tool.detail', { count: formatNumber(topTool.count, lang) })}`}
            index={cardIndex++}
            lang={lang}
            skip={skip}
          />
        ) : null}
      </div>
    </div>
  )
}

function ArtifactsCard({
  index,
  artifacts,
  artifactCount,
  totalEdits,
  sessions,
  tasksCompleted,
  lang,
  t,
  skip,
}: {
  index: number
  artifacts: AnnualData['completed']['artifacts']
  artifactCount: number
  totalEdits: number
  sessions: number
  tasksCompleted: number
  lang: Lang
  t: T
  skip: boolean
}): React.ReactElement {
  return (
    <article className="tl-ach-card artifacts" data-card-enter={cardEnter('achievements', index)} style={cssVars({ '--i': index })}>
      <span className="tl-ach-icon">
        <Icon name="file" size={20} />
      </span>
      <h3 className="tl-ach-title">{t('ach.artifacts.title')}</h3>
      {artifacts.length > 0 ? (
        <>
          <div className="tl-ach-value">
            <Count value={artifactCount} lang={lang} skip={skip} delay={240} />
            <span className="tl-ach-unit">{t('ach.artifacts.unit')}</span>
          </div>
          <p className="tl-ach-detail">{t('ach.artifacts.detail', { count: formatNumber(artifactCount, lang), edits: formatNumber(totalEdits, lang) })}</p>
          <div className="tl-ach-artifacts">
            {artifacts.slice(0, 5).map((artifact, artifactIndex) => {
              const name = artifact.path.split(/[\\/]+/).filter(Boolean).pop() || artifact.path
              return (
                <div className="tl-ach-artifact" key={artifact.path} style={cssVars({ '--i': artifactIndex })}>
                  <span className="rank">{pad2(artifactIndex + 1)}</span>
                  <span className="name" title={artifact.path}>
                    {name}
                  </span>
                  <span className="edits">{t('ach.artifacts.edits', { count: artifact.edits })}</span>
                </div>
              )
            })}
            {artifacts.length > 5 ? <span className="tl-ach-more">{t('ach.artifacts.more', { count: artifacts.length - 5 })}</span> : null}
          </div>
        </>
      ) : (
        <>
          <div className="tl-ach-value">
            <Count value={sessions} lang={lang} skip={skip} delay={240} />
            <span className="tl-ach-unit">{t('ach.sessions.unit')}</span>
          </div>
          <p className="tl-ach-detail">{t('ach.artifacts.empty')}</p>
        </>
      )}
      {tasksCompleted > 0 ? <span className="tl-ach-badge">{t('ach.badge', { count: tasksCompleted })}</span> : null}
    </article>
  )
}

/* ------------------------------ records ------------------------------ */

interface RecordCard {
  icon: IconName
  kicker: string
  main: React.ReactNode
  detail: string
  detailTitle?: string
  clockAngle?: number
  compact?: boolean
}

function RecordCardItem({ card, index }: { card: RecordCard; index: number }): React.ReactElement {
  return (
    <article className="tl-record" data-card-enter={cardEnter('records', index)} style={cssVars({ '--i': index })}>
      {card.clockAngle !== undefined ? (
        <svg className="tl-clock" viewBox="0 0 54 54" aria-hidden="true">
          <circle className="tl-clock-dial" cx="27" cy="27" r="22" />
          {[0, 90, 180, 270].map((angle) => (
            <line key={angle} className="tl-clock-tick" x1="27" y1="5" x2="27" y2="8" strokeWidth="1.6" transform={`rotate(${angle} 27 27)`} />
          ))}
          <line className="tl-clock-hand" x1="27" y1="27" x2="27" y2="12" transform={`rotate(${card.clockAngle} 27 27)`} />
          <circle cx="27" cy="27" r="2" fill="var(--tl-accent)" />
        </svg>
      ) : null}
      <span className="tl-record-kicker">
        <Icon name={card.icon} size={14} /> {card.kicker}
      </span>
      <div className={`tl-record-main${card.compact ? ' tl-record-compact' : ''}`}>{card.main}</div>
      <span className="tl-record-detail" title={card.detailTitle || card.detail}>
        {card.detail}
      </span>
    </article>
  )
}

export function RecordsScene({ data, lang, t }: SceneProps): React.ReactElement {
  const { records } = data
  const cards: RecordCard[] = []
  if (records.longestStreak) {
    cards.push({
      icon: 'flame',
      kicker: t('records.streak.title'),
      main: (
        <>
          {formatNumber(records.longestStreak.days, lang)}
          <span className="small">{t('records.days', { n: '' }).trim()}</span>
        </>
      ),
      detail: t('records.streak.detail', {
        from: formatShortDate(records.longestStreak.from, lang),
        to: formatShortDate(records.longestStreak.to, lang),
      }),
    })
  }
  if (records.longestDay) {
    cards.push({
      icon: 'calendar',
      kicker: t('records.day.title'),
      main: (
        <>
          {formatNumber(records.longestDay.messages, lang)}
          <span className="small">{t('records.messagesUnit')}</span>
        </>
      ),
      detail: t('records.day.detail', { date: formatShortDate(records.longestDay.date, lang), n: formatNumber(records.longestDay.messages, lang) }),
    })
  }
  if (records.latestNight) {
    cards.push({
      icon: 'moon',
      kicker: t('records.night.title'),
      main: <>{pad2(records.latestNight.hour)}:00</>,
      detail: t('records.night.detail', { date: formatShortDate(records.latestNight.date, lang), time: `${pad2(records.latestNight.hour)}:00` }),
      clockAngle: records.latestNight.hour * 30,
    })
  }
  if (records.longestConversation) {
    const title = records.longestConversation.title || records.longestConversation.sessionId
    cards.push({
      icon: 'chat',
      kicker: t('records.session.title'),
      main: <>{formatDuration(records.longestConversation.durationMs, lang)}</>,
      compact: true,
      detail: title,
      detailTitle: title,
    })
  } else if (records.longestSession) {
    const title = records.longestSession.title || records.longestSession.sessionId
    cards.push({
      icon: 'chat',
      kicker: t('records.session.title'),
      main: (
        <>
          {formatNumber(records.longestSession.messages, lang)}
          <span className="small">{t('records.messagesUnit')}</span>
        </>
      ),
      detail: title,
      detailTitle: title,
    })
  }
  if (cards.length < 2 && data.topModels[0]) {
    cards.push({
      icon: 'code',
      kicker: t('records.model.title'),
      main: <>{data.topModels[0].name}</>,
      detail: t('records.model.detail', { sessions: formatNumber(data.topModels[0].sessions, lang) }),
    })
  }
  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('records.title')}</h2>
        <p className="tl-scene-sub">{t('records.sub')}</p>
      </div>
      <div className="tl-records">
        {cards.map((card, index) => (
          <RecordCardItem key={card.kicker} card={card} index={index} />
        ))}
      </div>
    </div>
  )
}

/* ------------------------------- tools ------------------------------- */

function Donut({ data, lang, t, skip }: { data: AnnualData; lang: Lang; t: T; skip: boolean }): React.ReactElement {
  const total = data.totals.toolCalls || 0
  const top = data.topTools
  const topSum = top.reduce((sum, item) => sum + item.count, 0)
  const others = Math.max(0, total - topSum)
  const segments = [...top.map((item) => ({ label: item.name, value: item.count })), ...(others > 0 ? [{ label: t('tools.others'), value: others }] : [])]
  const sum = Math.max(1, segments.reduce((acc, item) => acc + item.value, 0))
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const ref = React.useRef<SVGSVGElement>(null)
  const key = segments.map((item) => `${item.label}:${item.value}`).join('|')
  React.useEffect(() => {
    if (skip || !ref.current) return
    const nodes = Array.from(ref.current.querySelectorAll<SVGCircleElement>('.tl-donut-seg'))
    let start = 0
    nodes.forEach((node, index) => {
      const segment = segments[index]
      if (!segment) return
      const length = (segment.value / sum) * circumference
      const offset = -start
      start += length
      node.animate(
        [
          { strokeDasharray: `0 ${circumference}`, strokeDashoffset: 0, opacity: 0.15 },
          { strokeDasharray: `${Math.max(0, length - 2)} ${circumference}`, strokeDashoffset: offset, opacity: 1 },
        ],
        { duration: 900, delay: 280 + index * 90, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' },
      )
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, skip])
  let startAngle = 0
  return (
    <div className="tl-donut-wrap">
      <div className="tl-donut">
        <svg ref={ref} viewBox="0 0 100 100">
          <circle className="tl-donut-circle" cx="50" cy="50" r={radius} />
          {segments.map((segment, index) => {
            const length = (segment.value / sum) * circumference
            const offset = -startAngle
            startAngle += length
            return (
              <circle
                key={segment.label + index}
                className="tl-donut-seg"
                cx="50"
                cy="50"
                r={radius}
                opacity={1 - index * 0.14}
                strokeDasharray={`${Math.max(0, length - 2)} ${circumference}`}
                strokeDashoffset={offset}
              />
            )
          })}
        </svg>
        <div className="tl-donut-center">
          <b>{compactNumber(total, lang)}</b>
          <span>{t('numbers.tools')}</span>
        </div>
      </div>
      <div className="tl-donut-legend">
        {segments.slice(0, 3).map((segment, index) => (
          <div key={segment.label + index}>
            {segment.label} · <b>{formatNumber(segment.value, lang)}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ToolsScene({ data, lang, t, skip }: SceneProps): React.ReactElement {
  const total = data.totals.toolCalls || 0
  const maxTool = Math.max(1, ...data.topTools.map((item) => item.count))
  const hasTools = data.topTools.length > 0
  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('tools.title')}</h2>
        <p className="tl-scene-sub">{t('tools.sub')}</p>
      </div>
      <div className="tl-tools-layout" style={hasTools ? undefined : { gridTemplateColumns: '1fr' }}>
        {hasTools ? (
          <div>
            <Donut data={data} lang={lang} t={t} skip={skip} />
            <h3 className="tl-subhead">{t('tools.tools')}</h3>
            <div>
              {data.topTools.map((tool, index) => (
                <div className="tl-tool-row" data-card-enter={cardEnter('tools', index)} style={cssVars({ '--i': index })} key={tool.name}>
                  <span className="tl-tool-rank">{pad2(index + 1)}</span>
                  <span className="tl-tool-name" title={tool.name}>
                    {tool.name}
                  </span>
                  <span className="tl-tool-track">
                    <span className="tl-tool-fill" style={cssVars({ '--i': index, width: `${Math.max(4, Math.round((tool.count / maxTool) * 100))}%` })} />
                  </span>
                  <span className="tl-tool-count">{formatNumber(tool.count, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div>
          {data.topWorkspaces.length > 0 ? (
            <>
              <h3 className="tl-subhead">{t('tools.workspaces')}</h3>
              <div>
                {data.topWorkspaces.map((workspace, index) => (
                  <div className="tl-workspace" data-card-enter={cardEnter('tools', index + 1)} style={cssVars({ '--i': index + 1 })} key={workspace.name}>
                    <span className="tl-workspace-dot" aria-hidden="true" />
                    <span className="tl-workspace-name" title={workspace.name}>
                      {workspace.name}
                    </span>
                    <span className="tl-workspace-count">{t('tools.sessions', { count: formatNumber(workspace.sessions, lang) })}</span>
                  </div>
                ))}
              </div>
            </>
          ) : null}
          {data.topModels.length > 0 ? (
            <>
              <h3 className="tl-subhead" style={{ marginTop: 20 }}>
                {t('tools.models')}
              </h3>
              <div className="tl-model-chips">
                {data.topModels.map((model, index) => (
                  <span className="tl-model-chip" data-card-enter={cardEnter('tools', index + 2)} style={cssVars({ '--i': index + 2 })} key={model.name}>
                    <b>{model.name}</b> · {formatNumber(model.sessions, lang)}
                  </span>
                ))}
              </div>
            </>
          ) : null}
          {total > 0 ? <p className="tl-ach-more" style={{ marginTop: 16 }}>{t('tools.calls', { count: formatNumber(total, lang) })}</p> : null}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ persona ------------------------------ */

export function PersonaScene({ data, lang, t, uid, skip }: SceneProps): React.ReactElement | null {
  const view = personaView(data, lang, t)
  if (!view) return null
  const pathId = `${uid}-seal-circle`
  const ringText = `${t('persona.seal')} · ${data.year} · ${t('persona.seal')} · ${data.year} · `
  return (
    <div className="tl-scene">
      <div className="tl-scene-head tl-anim" style={cssVars({ '--i': 0 })}>
        <h2 className="tl-scene-title">{t('persona.title')}</h2>
      </div>
      <div className="tl-persona">
        <div className="tl-seal">
          <span className="tl-orbit tl-orbit-a" aria-hidden="true">
            <i />
          </span>
          <span className="tl-orbit tl-orbit-b" aria-hidden="true">
            <i />
          </span>
          <span className="tl-orbit tl-orbit-c" aria-hidden="true">
            <i />
          </span>
          <svg className="tl-seal-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id={pathId} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
            </defs>
            <circle cx="100" cy="100" r="98" fill="none" stroke="var(--tl-line)" strokeWidth="1" />
            <circle cx="100" cy="100" r="54" fill="none" stroke="var(--tl-line)" strokeWidth="1" strokeDasharray="2 5" />
            <text fill="var(--tl-muted)" fontSize="9.6" letterSpacing="2.4" fontFamily="var(--tl-font-mono)">
              <textPath href={`#${pathId}`}>{ringText}</textPath>
            </text>
          </svg>
          <div className="tl-seal-core">
            <span>{view.time}</span>
            <small>{data.year}</small>
          </div>
        </div>
        <h3 className="tl-persona-title">{view.title}</h3>
        <p className="tl-persona-comment">{view.comment}</p>
        <div className="tl-persona-traits tl-anim" style={cssVars({ '--i': 3 })}>
          <span className="tl-pill">
            <b>{view.time}</b> · {view.role}
          </span>
          <span className="tl-pill">
            <b>{formatNumber(data.totals.activeDays, lang)}</b> {t('numbers.days')}
          </span>
          {data.topTools[0] ? (
            <span className="tl-pill">
              <b>{data.topTools[0].name}</b>
            </span>
          ) : null}
        </div>
        <p className="tl-persona-note">{t('persona.rule')} · {t('persona.traits')}</p>
      </div>
    </div>
  )
}

/* ------------------------------ closing ------------------------------ */

export interface ClosingActions {
  exportPng: () => void
  exportMd: () => void
  copyShare: () => void
  replay: () => void
}

export function ClosingScene({
  data,
  lang,
  t,
  actions,
  busyPng = false,
  version,
}: SceneProps & { actions?: ClosingActions; busyPng?: boolean; version?: string }): React.ReactElement {
  const particles = Array.from({ length: 14 }, (_, index) => ({
    left: `${(seeded(index, 3) * 100).toFixed(1)}%`,
    top: `${(seeded(index, 7) * 100).toFixed(1)}%`,
    dx: `${(seeded(index, 11) * 60 - 30).toFixed(0)}px`,
    dy: `${(seeded(index, 13) * 50 - 40).toFixed(0)}px`,
    size: `${(seeded(index, 17) * 3.4 + 2.2).toFixed(1)}px`,
    duration: `${(seeded(index, 19) * 6 + 7).toFixed(1)}s`,
  }))
  return (
    <div className="tl-scene tl-closing">
      <div className="tl-particles" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            key={index}
            className="tl-particle"
            style={cssVars({
              '--i': index,
              left: particle.left,
              top: particle.top,
              '--dx': particle.dx,
              '--dy': particle.dy,
              '--sz': particle.size,
              '--dur': particle.duration,
            })}
          />
        ))}
      </div>
      <h2 className="tl-closing-title tl-anim" style={cssVars({ '--i': 0 })}>
        {t('closing.line', { nextYear: data.year + 1 })}
      </h2>
      <p className="tl-closing-summary tl-anim" style={cssVars({ '--i': 1 })}>
        {t('closing.summary', {
          sessions: formatNumber(data.totals.sessions, lang),
          messages: formatNumber(data.totals.messages, lang),
          days: formatNumber(data.totals.activeDays, lang),
        })}
      </p>
      {actions ? (
        <div className="tl-closing-actions tl-anim" style={cssVars({ '--i': 2 })}>
          <button type="button" className="tl-action primary" onClick={actions.exportPng} disabled={busyPng}>
            <Icon name="image" size={18} />
            {busyPng ? t('closing.exporting') : t('closing.exportPng')}
          </button>
          <button type="button" className="tl-action" onClick={actions.exportMd}>
            <Icon name="download" size={18} />
            {t('closing.exportMd')}
          </button>
          <button type="button" className="tl-action" onClick={actions.copyShare}>
            <Icon name="copy" size={18} />
            {t('closing.copyShare')}
          </button>
        </div>
      ) : null}
      {actions ? (
        <button type="button" className="tl-closing-again" onClick={actions.replay}>
          <Icon name="refresh" size={15} />
          {t('closing.again')}
        </button>
      ) : null}
      <p className="tl-closing-foot tl-anim" style={cssVars({ '--i': 3 })}>
        {t('closing.privacy', { version: version || '0.1.3' })}
      </p>
      <div className="tl-closing-mascot-wrap">
        <MascotSpeech className="tl-speech-closing" name={t('mascot.name')} text={mascotRoast(data, t, lang)} />
        <img className="tl-closing-mascot" src={mascotChibi} alt="" draggable={false} />
      </div>
    </div>
  )
}
