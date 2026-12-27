import { toPng } from 'html-to-image'
import type { AnnualData } from '../shared/types.ts'
import type { Lang, T } from './strings.ts'
import { compactNumber, formatDate, formatDuration, formatNumber, pad2 } from './format.ts'
import { personaView } from './components/annual/Scenes.tsx'

export function triggerDownload(url: string, filename: string): void {
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall back below */
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', 'true')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}

export async function exportAnnualPng(node: HTMLElement, options: { year: number; background: string }): Promise<void> {
  const { year, background } = options
  const work = (async () => {
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      try {
        await (document as any).fonts.ready
      } catch {
        /* fonts are system fonts; ignore */
      }
    }
    const dataUrl = await toPng(node, {
      pixelRatio: 1,
      cacheBust: true,
      skipFonts: true,
      backgroundColor: background,
      style: { transform: 'none', margin: '0' },
    })
    triggerDownload(dataUrl, `dsh-annual-report-${year}.png`)
  })()
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('PNG export timed out')), 15000)
  })
  try {
    await Promise.race([work, timeout])
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export function buildMarkdown(data: AnnualData, lang: Lang, t: T, version: string): string {
  const year = data.year
  const lines: string[] = []
  const num = (value: number): string => formatNumber(value, lang)
  lines.push(`# ${t('closing.mdTitle', { year })}`)
  lines.push('')
  lines.push(`> ${t('cover.line1', { year, sessions: num(data.totals.sessions) })}`)
  if (data.totals.activeDays > 0) lines.push(`> ${t('cover.line2', { days: num(data.totals.activeDays) })}`)
  lines.push('')
  lines.push(`## ${t('numbers.title')}`)
  lines.push('')
  lines.push(`- ${t('md.sessions')}: ${num(data.totals.sessions)}`)
  lines.push(`- ${t('md.messages')}: ${num(data.totals.messages)}`)
  lines.push(`- ${t('md.days')}: ${num(data.totals.activeDays)}`)
  if (!data.missing.includes('toolCalls')) lines.push(`- ${t('md.tools')}: ${num(data.totals.toolCalls || 0)}`)
  if (data.totals.tokens) {
    lines.push(`- ${t('md.tokens')}: ${compactNumber(data.totals.tokens.input + data.totals.tokens.output, lang)} (in ${num(data.totals.tokens.input)} / out ${num(data.totals.tokens.output)})`)
  }
  if ((data.totals.outputChars || 0) > 0) lines.push(`- ${t('md.output')}: ${num(data.totals.outputChars || 0)}`)
  if (data.completed.artifactCount > 0) lines.push(`- ${t('md.artifacts')}: ${num(data.completed.artifactCount)}`)
  lines.push('')
  lines.push(`## ${t('achievements.title')}`)
  lines.push('')
  if (data.completed.artifactCount > 0) {
    const totalEdits = data.completed.artifacts.reduce((sum, item) => sum + item.edits, 0)
    lines.push(`- **${t('ach.artifacts.title')}**: ${t('ach.artifacts.detail', { count: num(data.completed.artifactCount), edits: num(totalEdits) })}`)
    for (const artifact of data.completed.artifacts.slice(0, 8)) {
      lines.push(`  - \`${artifact.path}\` · ${t('ach.artifacts.edits', { count: artifact.edits })}`)
    }
  }
  if (data.completed.tasksCompleted > 0) {
    lines.push(`- **${t('ach.tasks.title')}**: ${t('ach.tasks.detail', { count: num(data.completed.tasksCompleted) })}`)
  }
  lines.push(`- **${t('ach.sessions.title')}**: ${t('ach.sessions.detail', { sessions: num(data.totals.sessions), withArtifacts: num(data.completed.sessionsWithArtifacts) })}`)
  if (data.topWorkspaces[0]) lines.push(`- **${t('ach.workspace.title')}**: ${data.topWorkspaces[0].name} · ${t('ach.workspace.detail', { sessions: num(data.topWorkspaces[0].sessions) })}`)
  if (data.topTools[0]) lines.push(`- **${t('ach.tool.title')}**: ${data.topTools[0].name} · ${t('ach.tool.detail', { count: num(data.topTools[0].count) })}`)
  lines.push('')
  lines.push(`## ${t('timeline.title')}`)
  lines.push('')
  lines.push(`| ${t('scene.months')} | ${t('numbers.days')} | ${t('numbers.messages')} |`)
  lines.push('| --- | ---: | ---: |')
  for (const row of data.monthly) {
    lines.push(`| ${row.month}${t('timeline.monthUnit')} | ${row.activeDays} | ${row.messages} |`)
  }
  lines.push('')
  const recordLines: string[] = []
  if (data.records.latestNight) {
    recordLines.push(`- **${t('records.night.title')}**: ${t('records.night.detail', { date: formatDate(data.records.latestNight.date, lang), time: `${pad2(data.records.latestNight.hour)}:00` })}`)
  }
  if (data.records.longestDay) {
    recordLines.push(`- **${t('records.day.title')}**: ${t('records.day.detail', { date: formatDate(data.records.longestDay.date, lang), n: num(data.records.longestDay.messages) })}`)
  }
  if (data.records.longestStreak) {
    recordLines.push(`- **${t('records.streak.title')}**: ${t('records.days', { n: data.records.longestStreak.days })} · ${data.records.longestStreak.from} → ${data.records.longestStreak.to}`)
  }
  if (data.records.longestConversation) {
    const title = data.records.longestConversation.title || data.records.longestConversation.sessionId
    recordLines.push(`- **${t('records.session.title')}**: ${formatDuration(data.records.longestConversation.durationMs, lang)} · ${t('records.session.detail', { n: num(data.records.longestConversation.messages) })} · ${title}`)
  } else if (data.records.longestSession) {
    recordLines.push(`- **${t('records.session.title')}**: ${data.records.longestSession.title || data.records.longestSession.sessionId} · ${t('records.session.detail', { n: num(data.records.longestSession.messages) })}`)
  }
  if (recordLines.length > 0) {
    lines.push(`## ${t('records.title')}`)
    lines.push('')
    lines.push(...recordLines)
    lines.push('')
  }
  if (data.topTools.length > 0 || data.topWorkspaces.length > 0 || data.topModels.length > 0) {
    lines.push(`## ${t('tools.title')}`)
    lines.push('')
    if (data.topTools.length > 0) {
      lines.push(`### ${t('tools.tools')}`)
      lines.push('')
      for (const tool of data.topTools) lines.push(`- \`${tool.name}\` · ${t('tools.calls', { count: num(tool.count) })}`)
      lines.push('')
    }
    if (data.topWorkspaces.length > 0) {
      lines.push(`### ${t('tools.workspaces')}`)
      lines.push('')
      for (const workspace of data.topWorkspaces) lines.push(`- ${workspace.name} · ${t('tools.sessions', { count: num(workspace.sessions) })}`)
      lines.push('')
    }
    if (data.topModels.length > 0) {
      lines.push(`### ${t('tools.models')}`)
      lines.push('')
      for (const model of data.topModels) lines.push(`- ${model.name} · ${num(model.sessions)}`)
      lines.push('')
    }
  }
  const persona = personaView(data, lang, t)
  if (persona) {
    lines.push(`## ${t('persona.title')}`)
    lines.push('')
    lines.push(`**${persona.title}** — ${persona.comment}`)
    lines.push('')
    lines.push(`_${t('persona.rule')}_`)
    lines.push('')
  }
  lines.push('---')
  lines.push('')
  lines.push(t('closing.privacy', { version }))
  lines.push('')
  return lines.join('\n')
}

export function downloadMarkdown(data: AnnualData, lang: Lang, t: T, version: string): void {
  const text = buildMarkdown(data, lang, t, version)
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  try {
    triggerDownload(url, `dsh-annual-report-${data.year}.md`)
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }
}

export function shareTextFor(data: AnnualData, lang: Lang, t: T): string {
  const persona = personaView(data, lang, t)
  const line1 = [
    `${formatNumber(data.totals.sessions, lang)} ${t('home.stats.sessions')}`,
    `${formatNumber(data.totals.activeDays, lang)} ${t('home.stats.days')}`,
    `${formatNumber(data.totals.messages, lang)} ${t('numbers.messages')}`,
  ].join(' · ')
  const separator = lang === 'zh' ? '：' : ': '
  const lines = [`${t('share.title', { year: data.year })}${separator}${line1}`]
  if (persona) lines.push(t('share.line2', { persona: persona.title }))
  else lines.push(t('cover.line1', { year: data.year, sessions: formatNumber(data.totals.sessions, lang) }))
  lines.push(t('share.line3'))
  return lines.join('\n')
}

export function exportYearLabel(data: AnnualData, t: T): string {
  return `dsh-annual-report-${data.year}-${pad2(new Date().getMonth() + 1)}`
}
