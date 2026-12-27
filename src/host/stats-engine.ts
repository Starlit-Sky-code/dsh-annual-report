import { yearBounds } from '../shared/time.ts'
import type { AnnualData, SessionAggregate, SessionIndexData, TokenTotals } from '../shared/types.ts'

interface PersonaCopy {
  title: string
  comment: string
}

const TIME_WORDS: Record<string, string> = {
  night: '夜猫子',
  dawn: '晨光',
  day: '白昼',
  resident: '常驻',
}

const ROLE_WORDS: Record<string, string> = {
  engineer: '工程师',
  researcher: '研究员',
  maker: '建筑师',
  explorer: '探索者',
}

const TIME_COMMENTS: Record<string, string> = {
  night: '深夜开工，白天交付。',
  dawn: '趁天刚亮，把想法落地。',
  day: '稳稳当当，日拱一卒。',
  resident: '这一年，你几乎住在这里。',
}

/** Stable rule persona key -> Chinese copy (the client localizes known keys). */
export function personaCopy(key: string): PersonaCopy {
  const [time = 'day', role = 'explorer'] = key.split('.')
  const title = `${TIME_WORDS[time] || TIME_WORDS.day}${ROLE_WORDS[role] || ROLE_WORDS.explorer}`
  return { title, comment: TIME_COMMENTS[time] || TIME_COMMENTS.day }
}

const NIGHT_HOURS = new Set([22, 23, 0, 1, 2, 3])
const DAWN_HOURS = new Set([5, 6, 7, 8])

export function choosePersona(input: {
  hourly: number[]
  topTools: Array<{ name: string; count: number }>
  toolCalls: number
  activeDays: number
}): { key: string; title: string; comment: string; source: 'rule' } | undefined {
  const { hourly, topTools, toolCalls, activeDays } = input
  const hasHourly = hourly.some((n) => n > 0)
  if (!hasHourly && topTools.length === 0 && activeDays === 0) return undefined

  let timeTrait = 'day'
  if (hasHourly) {
    let topHour = 0
    let topCount = -1
    hourly.forEach((count, hour) => {
      if (count > topCount) {
        topCount = count
        topHour = hour
      }
    })
    if (NIGHT_HOURS.has(topHour)) timeTrait = 'night'
    else if (DAWN_HOURS.has(topHour)) timeTrait = 'dawn'
  }
  if (activeDays >= 200) timeTrait = 'resident'

  let roleTrait = 'explorer'
  const top = topTools[0]
  if (top) {
    const name = top.name.toLowerCase()
    if (name === 'bash' && toolCalls > 0 && top.count > toolCalls * 0.4) roleTrait = 'engineer'
    else if (/^(read|grep|glob|read_image|web_fetch|web_search|skill|kb_|search)/.test(name)) roleTrait = 'researcher'
    else if (/(write|edit|apply_patch|present|render|generate|image)/.test(name)) roleTrait = 'maker'
    else if (name === 'bash') roleTrait = 'engineer'
  }
  if (roleTrait === 'explorer' && topTools.length > 0) {
    const second = topTools[1]?.name || ''
    if (/(write|edit|apply_patch)/.test(second)) roleTrait = 'maker'
    else if (/^(read|grep|glob)/.test(second)) roleTrait = 'researcher'
    else if (second === 'bash') roleTrait = 'engineer'
  }

  const key = `${timeTrait}.${roleTrait}`
  const copy = personaCopy(key)
  return { key, ...copy, source: 'rule' }
}

function emptyMonthly(year: number): AnnualData['monthly'] {
  return Array.from({ length: 12 }, (_, index) => ({ month: index + 1, activeDays: 0, messages: 0, userMessages: 0 }))
}

export function emptyAnnualData(year: number, now: number = Date.now()): AnnualData {
  return {
    year,
    generatedAt: new Date(now).toISOString(),
    totals: {
      sessions: 0,
      messages: 0,
      userMessages: 0,
      activeDays: 0,
      toolCalls: 0,
      outputChars: 0,
      artifacts: 0,
      tasksCompleted: 0,
    },
    monthly: emptyMonthly(year),
    hourly: Array.from({ length: 24 }, () => 0),
    messageHourly: Array.from({ length: 24 }, () => 0),
    weekday: Array.from({ length: 7 }, () => 0),
    weekdayHour: Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => 0)),
    daily: [],
    artifactTypes: [],
    topTools: [],
    topWorkspaces: [],
    topModels: [],
    records: {},
    missing: ['tokens', 'toolCalls', 'artifacts'],
    completed: {
      artifacts: [],
      artifactCount: 0,
      sessionsWithArtifacts: 0,
      tasksCompleted: 0,
    },
  }
}

export interface ComputeAnnualOptions {
  year: number
  now?: number
  skipped?: number
}

/**
 * Deterministic annual statistics, computed only from locally folded session records.
 * Counts human-authored user messages (source.kind === 'user') and assistant messages;
 * injected runtime context is not a conversation turn.
 */
export function computeAnnualData(index: SessionIndexData, options: ComputeAnnualOptions): AnnualData {
  const { year, now = Date.now(), skipped = index.skipped || 0 } = options
  const { fromMs, toMs } = yearBounds(year)
  const yearPrefix = `${year}-`
  const data = emptyAnnualData(year, now)
  data.missing = []
  data.skipped = skipped

  const activeDays = new Set<string>()
  const monthActive = Array.from({ length: 12 }, () => new Set<string>())
  const dailyMessages: Record<string, number> = {}
  const monthUserMessages = Array.from({ length: 12 }, () => 0)
  const tools: Record<string, number> = {}
  const workspaces: Record<string, number> = {}
  const models: Record<string, number> = {}
  const artifactGroups: Record<string, { path: string; edits: number; firstAt: number; lastAt: number; sessionId: string }> = {}
  const artifactsBySession = new Set<string>()
  let tokens: TokenTotals = { input: 0, output: 0, cache: 0 }
  let hasTokens = false
  let hasTools = false
  let hasArtifacts = false
  let hasModels = false
  let sessionsInYear = 0
  let longestSession: { sessionId: string; messages: number; title?: string; durationMs?: number } | undefined
  let longestConversation: { sessionId: string; messages: number; title?: string; durationMs: number } | undefined
  let latestNight: { pos: number; date: string; hour: number } | undefined

  for (const session of Object.values(index.sessions)) {
    let sessionMessages = 0
    let sessionUserMessages = 0
    let sessionHasDay = false
    let sessionHasArtifacts = false
    const yearModelCounts: Record<string, number> = {}

    for (const [dayKey, bucket] of Object.entries(session.days || {})) {
      if (!dayKey.startsWith(yearPrefix)) continue
      if (bucket.toolCalls > 0) hasTools = true
      if (bucket.tokens) hasTokens = true
      if (bucket.messages > 0) {
        activeDays.add(dayKey)
        monthActive[Number(dayKey.slice(5, 7)) - 1]?.add(dayKey)
        dailyMessages[dayKey] = (dailyMessages[dayKey] || 0) + bucket.messages
        sessionHasDay = true
      }
      sessionMessages += bucket.messages
      sessionUserMessages += bucket.userMessages
      const monthIndex = Number(dayKey.slice(5, 7)) - 1
      if (monthIndex >= 0 && monthIndex < 12) monthUserMessages[monthIndex] += bucket.userMessages
      data.totals.messages += bucket.messages
      data.totals.userMessages += bucket.userMessages
      data.totals.toolCalls = (data.totals.toolCalls || 0) + bucket.toolCalls
      data.totals.outputChars = (data.totals.outputChars || 0) + (bucket.outputChars || 0)
      data.totals.tasksCompleted = (data.totals.tasksCompleted || 0) + (bucket.tasksCompleted || 0)
      if (bucket.tokens) {
        tokens.input += bucket.tokens.input
        tokens.output += bucket.tokens.output
        tokens.cache += bucket.tokens.cache
      }
      if (bucket.hours) {
        for (const [hour, count] of Object.entries(bucket.hours)) {
          const idx = Number(hour)
          if (idx >= 0 && idx < 24) data.hourly[idx] += count
        }
      }
      if (bucket.tools) {
        for (const [name, count] of Object.entries(bucket.tools)) tools[name] = (tools[name] || 0) + count
      }
      if (bucket.messageHours) {
        const dayWeekday = (new Date(`${dayKey}T00:00:00Z`).getUTCDay() + 6) % 7
        for (const [hour, count] of Object.entries(bucket.messageHours)) {
          if (count <= 0) continue
          const h = Number(hour)
          if (h >= 0 && h < 24) {
            data.messageHourly![h] += count
            data.weekdayHour![dayWeekday][h] += count
          }
          const pos = h >= 18 ? h : h <= 5 ? h + 24 : -1
          if (pos >= 0 && (!latestNight || pos > latestNight.pos)) latestNight = { pos, date: dayKey, hour: h }
        }
      }
    }

    if (sessionHasDay) sessionsInYear += 1
    if (sessionUserMessages > 0) {
      data.totals.sessions += 1
      const workspace = session.workspaceName || session.workspace || '未命名工作区'
      workspaces[workspace] = (workspaces[workspace] || 0) + 1
    }
    const sessionDuration = Math.max(0, session.updatedAt - session.createdAt)
    if (sessionMessages > 0 && (!longestSession || sessionMessages > longestSession.messages)) {
      longestSession = { sessionId: session.sessionId, messages: sessionMessages, title: session.title, durationMs: sessionDuration }
    }
    if (sessionMessages > 0 && sessionDuration > 0 && (!longestConversation || sessionDuration > longestConversation.durationMs)) {
      longestConversation = { sessionId: session.sessionId, messages: sessionMessages, title: session.title, durationMs: sessionDuration }
    }
    const byModel = session.modelsByYear?.[String(year)]
    if (byModel) {
      for (const [name, count] of Object.entries(byModel)) yearModelCounts[name] = (yearModelCounts[name] || 0) + count
    }
    const yearEntries = Object.entries(yearModelCounts).sort((a, b) => b[1] - a[1])
    if (yearEntries.length > 0) {
      hasModels = true
      models[yearEntries[0][0]] = (models[yearEntries[0][0]] || 0) + 1
    }

    for (const artifact of session.artifacts || []) {
      if (artifact.time < fromMs || artifact.time >= toMs) continue
      sessionHasArtifacts = true
      hasArtifacts = true
      const group = artifactGroups[artifact.path] || {
        path: artifact.path,
        edits: 0,
        firstAt: artifact.time,
        lastAt: artifact.time,
        sessionId: session.sessionId,
      }
      group.edits += 1
      group.firstAt = Math.min(group.firstAt, artifact.time)
      group.lastAt = Math.max(group.lastAt, artifact.time)
      artifactGroups[artifact.path] = group
    }
    if (sessionHasArtifacts) {
      artifactsBySession.add(session.sessionId)
      data.completed.sessionsWithArtifacts += 1
    }
  }

  data.totals.activeDays = activeDays.size
  data.source = { sessionsIndexed: Object.keys(index.sessions).length, sessionsInYear }
  if (hasTokens) data.totals.tokens = tokens
  else {
    delete data.totals.tokens
    data.missing.push('tokens')
  }
  if (!hasTools) data.missing.push('toolCalls')
  if (!hasArtifacts) data.missing.push('artifacts')
  if (!hasModels) data.missing.push('models')

  data.monthly = data.monthly.map((row) => ({
    month: row.month,
    activeDays: monthActive[row.month - 1]?.size || 0,
    messages: 0,
    userMessages: monthUserMessages[row.month - 1] || 0,
  }))
  for (const [dayKey, count] of Object.entries(dailyMessages)) {
    const month = Number(dayKey.slice(5, 7))
    if (month >= 1 && month <= 12) data.monthly[month - 1].messages += count
  }
  const dailySorted = Object.keys(dailyMessages).sort()
  data.daily = dailySorted.map((date) => ({ date, messages: dailyMessages[date] }))
  data.weekday = Array.from({ length: 7 }, () => 0)
  for (const date of dailySorted) {
    const day = new Date(`${date}T00:00:00Z`).getUTCDay()
    const mondayFirst = (day + 6) % 7
    data.weekday[mondayFirst] += dailyMessages[date]
  }

  data.topTools = Object.entries(tools)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 5)
  data.topWorkspaces = Object.entries(workspaces)
    .map(([name, sessionsCount]) => ({ name, sessions: sessionsCount }))
    .sort((a, b) => b.sessions - a.sessions || a.name.localeCompare(b.name))
    .slice(0, 5)
  data.topModels = Object.entries(models)
    .map(([name, sessionsCount]) => ({ name, sessions: sessionsCount }))
    .sort((a, b) => b.sessions - a.sessions || a.name.localeCompare(b.name))
    .slice(0, 5)
  data.totals.toolKinds = Object.keys(tools).length
  data.totals.workspaceKinds = Object.keys(workspaces).length
  data.totals.modelKinds = Object.keys(models).length

  const artifacts = Object.values(artifactGroups).sort((a, b) => b.edits - a.edits || b.lastAt - a.lastAt)
  data.completed.artifacts = artifacts.map(({ path, edits, firstAt, lastAt }) => ({ path, edits, firstAt, lastAt }))
  data.completed.artifactCount = artifacts.length
  data.totals.artifacts = artifacts.length
  const typeCounts: Record<string, number> = {}
  for (const artifact of artifacts) {
    const name = artifact.path.split(/[\\/]+/).filter(Boolean).pop() || artifact.path
    const dot = name.lastIndexOf('.')
    const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().slice(0, 10) : 'other'
    typeCounts[ext] = (typeCounts[ext] || 0) + 1
  }
  data.artifactTypes = Object.entries(typeCounts)
    .map(([ext, count]) => ({ ext, count }))
    .sort((a, b) => b.count - a.count || a.ext.localeCompare(b.ext))

  const dayKeys = Object.keys(dailyMessages).sort()
  if (dayKeys.length > 0) {
    let topDayKey = dayKeys[0]
    for (const key of dayKeys) if (dailyMessages[key] > dailyMessages[topDayKey]) topDayKey = key
    data.records.longestDay = { date: topDayKey, messages: dailyMessages[topDayKey] }
    data.completed.topDay = { date: topDayKey, messages: dailyMessages[topDayKey] }
    data.completed.firstDay = { date: dayKeys[0], messages: dailyMessages[dayKeys[0]] }
    data.completed.lastDay = { date: dayKeys[dayKeys.length - 1], messages: dailyMessages[dayKeys[dayKeys.length - 1]] }
  }
  const busiestMonth = data.monthly.reduce((best, row) => (row.messages > best.messages ? row : best), data.monthly[0])
  if (busiestMonth && busiestMonth.messages > 0) data.completed.topMonth = { month: busiestMonth.month, messages: busiestMonth.messages }

  if (latestNight) data.records.latestNight = { date: latestNight.date, hour: latestNight.hour }
  if (longestSession) {
    data.records.longestSession = {
      sessionId: longestSession.sessionId,
      messages: longestSession.messages,
      title: longestSession.title,
      durationMs: longestSession.durationMs,
    }
  }
  if (longestConversation) data.records.longestConversation = { ...longestConversation }

  // Longest consecutive active-day streak.
  if (dayKeys.length > 0) {
    const msPerDay = 86400000
    let best = { days: 1, from: dayKeys[0], to: dayKeys[0] }
    let runStart = dayKeys[0]
    let runLength = 1
    for (let i = 1; i < dayKeys.length; i += 1) {
      const prev = Date.parse(`${dayKeys[i - 1]}T00:00:00Z`)
      const cur = Date.parse(`${dayKeys[i]}T00:00:00Z`)
      if (Math.round((cur - prev) / msPerDay) === 1) {
        runLength += 1
      } else {
        runStart = dayKeys[i]
        runLength = 1
      }
      if (runLength > best.days) best = { days: runLength, from: runStart, to: dayKeys[i] }
    }
    data.records.longestStreak = best
  }

  data.persona = choosePersona({
    hourly: data.hourly,
    topTools: data.topTools,
    toolCalls: data.totals.toolCalls || 0,
    activeDays: data.totals.activeDays,
  })

  data.completed.tasksCompleted = data.totals.tasksCompleted || 0
  data.skipped = skipped
  return data
}

export function primaryModelOf(session: SessionAggregate): string | undefined {
  let best: { name: string; count: number } | undefined
  for (const byYear of Object.values(session.modelsByYear || {})) {
    for (const [name, count] of Object.entries(byYear)) {
      if (!best || count > best.count) best = { name, count }
    }
  }
  return best?.name
}
