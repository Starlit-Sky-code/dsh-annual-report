import React from 'react'
import type { AnnualData } from '../../shared/types.ts'
import type { Lang, T } from '../strings.ts'
import { compactNumber, formatNumber, pad2 } from '../format.ts'

/** A deterministic, local roast written in the voice of DeepSeek Big Fish. */
export function mascotRoast(data: AnnualData, t: T, lang: Lang): string {
  const totals = data.totals
  const records = data.records
  const sessions = totals.sessions
  const days = totals.activeDays
  const tools = totals.toolCalls || 0
  const chars = totals.outputChars || 0
  const artifacts = data.completed.artifactCount
  const night = records.latestNight
  if (sessions < 3) return t('roast.low', { days: formatNumber(days, lang) })
  if (night && (night.hour >= 23 || night.hour < 5)) {
    return t('roast.night', { time: `${pad2(night.hour)}:00`, sessions: formatNumber(sessions, lang) })
  }
  if (tools >= 2000) return t('roast.tools', { tools: formatNumber(tools, lang) })
  if (chars >= 60000) return t('roast.chars', { chars: compactNumber(chars, lang) })
  if (artifacts >= 100) return t('roast.artifacts', { artifacts: formatNumber(artifacts, lang) })
  if (records.longestStreak && records.longestStreak.days >= 3) {
    return t('roast.streak', { days: formatNumber(records.longestStreak.days, lang) })
  }
  if (sessions >= 10) return t('roast.sessions', { sessions: formatNumber(sessions, lang) })
  return t('roast.default', { sessions: formatNumber(sessions, lang), days: formatNumber(days, lang) })
}

/**
 * The mascot's speech bubble: a quiet name tag plus a comment on the report.
 * It stays in normal flow so it can sit beside the illustration at any size.
 */
export function MascotSpeech({
  name,
  text,
  className,
  pop = true,
}: {
  name: string
  text: string
  className?: string
  pop?: boolean
}): React.ReactElement {
  return (
    <div className={`tl-speech${pop ? ' tl-speech-pop' : ''}${className ? ` ${className}` : ''}`}>
      <span className="tl-speech-name">{name}</span>
      <p className="tl-speech-text">{text}</p>
    </div>
  )
}
