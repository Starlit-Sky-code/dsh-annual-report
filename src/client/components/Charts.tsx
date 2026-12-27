import React from 'react'
import type { Lang, StringKey, T } from '../strings.ts'
import { formatNumber, formatShortDate, pad2 } from '../format.ts'

function levelFor(value: number, max: number): number {
  if (value <= 0) return 0
  return Math.min(4, Math.max(1, Math.ceil(Math.sqrt(value / Math.max(1, max)) * 4)))
}

/** A GitHub-style calendar heatmap built as an SVG, one cell per day of the year. */
export function YearHeatmap({
  year,
  daily,
  lang,
  t,
}: {
  year: number
  daily: Array<{ date: string; messages: number }> | undefined
  lang: Lang
  t: T
}): React.ReactElement {
  const entries = daily || []
  const byDate = new Map(entries.map((entry) => [entry.date, entry.messages]))
  const max = Math.max(1, ...entries.map((entry) => entry.messages))
  const startDow = new Date(Date.UTC(year, 0, 1)).getUTCDay()
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  const daysInYear = leap ? 366 : 365
  const weeks = Math.ceil((startDow + daysInYear) / 7)
  const cell = 13
  const step = 15
  const left = 24
  const top = 18
  const width = left + weeks * step + 2
  const height = top + 7 * step + 2
  const monthNames = Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'short', timeZone: 'UTC' }).format(
      new Date(Date.UTC(year, month, 1)),
    ),
  )
  const monthStarts: Array<{ month: number; x: number }> = []
  for (let month = 0; month < 12; month += 1) {
    const first = new Date(Date.UTC(year, month, 1))
    const offset = Math.round((first.getTime() - Date.UTC(year, 0, 1)) / 86400000)
    monthStarts.push({ month, x: left + Math.floor((startDow + offset) / 7) * step })
  }
  const cells: React.ReactElement[] = []
  for (let offset = 0; offset < daysInYear; offset += 1) {
    const date = new Date(Date.UTC(year, 0, 1 + offset))
    const key = date.toISOString().slice(0, 10)
    const messages = byDate.get(key) || 0
    const week = Math.floor((startDow + offset) / 7)
    const dow = (startDow + offset) % 7
    cells.push(
      <rect
        key={key}
        className="tl-heat-cell"
        data-level={levelFor(messages, max)}
        x={left + week * step}
        y={top + dow * step}
        width={cell}
        height={cell}
        rx="2"
      >
        {messages > 0 ? (
          <title>{t('chart.dayTitle', { date: formatShortDate(key, lang), messages: formatNumber(messages, lang) })}</title>
        ) : null}
      </rect>,
    )
  }
  return (
    <svg
      className="tl-heatmap"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${t('dash.calendar')} ${year}`}
    >
      {monthStarts.map(({ month, x }) => (
        <text key={month} x={x} y={11} className="tl-heat-label">
          {monthNames[month]}
        </text>
      ))}
      {[1, 3, 5].map((dow) => (
        <text key={dow} x={0} y={top + dow * step + 10} className="tl-heat-label">
          {t(`weekday.${(dow + 6) % 7}` as StringKey)}
        </text>
      ))}
      {cells}
    </svg>
  )
}

/** 24 spokes, one per hour; the busiest hour is highlighted. */
export function HourClock({ hours, t }: { hours: number[] | undefined; t: T }): React.ReactElement {
  const values = Array.from({ length: 24 }, (_, index) => (hours && hours[index]) || 0)
  const max = Math.max(1, ...values)
  const peak = values.indexOf(Math.max(...values))
  const total = values.reduce((sum, value) => sum + value, 0)
  const cx = 120
  const cy = 120
  const inner = 56
  const spokes = values.map((value, hour) => {
    const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2
    const length = value > 0 ? 4 + Math.sqrt(value / max) * 42 : 3
    return (
      <line
        key={hour}
        className="tl-hour-spoke"
        data-peak={hour === peak && total > 0 ? 'true' : 'false'}
        data-zero={value === 0 ? 'true' : 'false'}
        x1={cx + Math.cos(angle) * inner}
        y1={cy + Math.sin(angle) * inner}
        x2={cx + Math.cos(angle) * (inner + length)}
        y2={cy + Math.sin(angle) * (inner + length)}
      />
    )
  })
  return (
    <svg className="tl-hourclock" viewBox="0 0 240 240" role="img" aria-label={t('chart.hours')}>
      <circle className="tl-hour-ring" cx={cx} cy={cy} r={inner} />
      {spokes}
      {[0, 6, 12, 18].map((hour) => {
        const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2
        return (
          <text
            key={hour}
            className="tl-hour-label"
            x={cx + Math.cos(angle) * 108}
            y={cy + Math.sin(angle) * 108 + 3}
            textAnchor="middle"
          >
            {pad2(hour)}
          </text>
        )
      })}
      <text className="tl-hour-center-main" x={cx} y={cy + 2} textAnchor="middle">
        {total > 0 ? `${pad2(peak)}:00` : '—'}
      </text>
      <text className="tl-hour-center-sub" x={cx} y={cy + 18} textAnchor="middle">
        {t('chart.peak')}
      </text>
    </svg>
  )
}

/** Seven compact bars for messages per weekday (Monday first). */
export function WeekBars({
  weekday,
  lang,
  t,
}: {
  weekday: number[] | undefined
  lang: Lang
  t: T
}): React.ReactElement {
  const values = Array.from({ length: 7 }, (_, index) => (weekday && weekday[index]) || 0)
  const max = Math.max(1, ...values)
  const peak = values.indexOf(Math.max(...values))
  return (
    <div className="tl-weekbars" role="img" aria-label={t('chart.weekdays')}>
      {values.map((value, index) => {
        const label = t(`weekday.${index}` as StringKey)
        return (
          <div className="tl-weekbar" data-peak={index === peak && value > 0 ? 'true' : 'false'} key={index} title={`${label} · ${formatNumber(value, lang)}`}>
            <span className="tl-weekbar-track">
              <span className="tl-weekbar-fill" style={{ height: value > 0 ? `${Math.max(6, Math.round((value / max) * 100))}%` : '0%' }} />
            </span>
            <span className="tl-weekbar-label">{label}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Weekday (Mon–Sun) × hour (0–23) matrix of message timestamps. */
export function WeekdayHourHeatmap({
  matrix,
  lang,
  t,
}: {
  matrix: number[][] | undefined
  lang: Lang
  t: T
}): React.ReactElement {
  const rows = Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: 24 }, (_, hour) => (matrix && matrix[day] && matrix[day][hour]) || 0),
  )
  const max = Math.max(1, ...rows.flat())
  return (
    <div className="tl-weekhour" role="img" aria-label={t('chart.weekdayHour')}>
      {rows.map((row, day) => (
        <div className="tl-weekhour-row" key={day}>
          <span className="tl-weekhour-day">{t(`weekday.${day}` as StringKey)}</span>
          {row.map((value, hour) => (
            <span
              key={hour}
              className="tl-weekhour-cell"
              data-level={levelFor(value, max)}
              title={
                value > 0
                  ? t('chart.slotTitle', {
                      day: t(`weekday.${day}` as StringKey),
                      hour: pad2(hour),
                      messages: formatNumber(value, lang),
                    })
                  : undefined
              }
            />
          ))}
        </div>
      ))}
      <div className="tl-weekhour-axis" aria-hidden="true">
        <span />
        {Array.from({ length: 24 }, (_, hour) => (
          <span key={hour}>{hour % 3 === 0 ? pad2(hour) : ''}</span>
        ))}
      </div>
    </div>
  )
}

/** A compact two-or-more-segment ring, used on the home desk for token and session composition. */
export function MiniRing({
  segments,
  size = 48,
  stroke = 8,
  label,
  children,
}: {
  segments: number[]
  size?: number
  stroke?: number
  label: string
  children?: React.ReactNode
}): React.ReactElement {
  const values = segments.map((value) => Math.max(0, value))
  const total = values.reduce((sum, value) => sum + value, 0)
  const radius = 42
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className="tl-miniring" style={{ width: size, height: size }} role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="tl-miniring-track" cx="50" cy="50" r={radius} fill="none" strokeWidth={stroke} />
        {values.map((value, index) => {
          const length = total > 0 ? (value / total) * circumference : 0
          const element = (
            <circle
              key={index}
              className={`tl-miniring-seg tl-miniring-seg-${Math.min(index + 1, 4)}`}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              strokeWidth={stroke}
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-offset}
            />
          )
          offset += length
          return element
        })}
      </svg>
      <span className="tl-miniring-center">{children}</span>
    </div>
  )
}
