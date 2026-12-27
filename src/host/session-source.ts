import { INDEX_VERSION } from '../shared/constants.ts'
import type { DayBucket, SessionAggregate, SessionIndexData, TokenTotals } from '../shared/types.ts'
import { dayKeyOf, hourOf, yearOf } from '../shared/time.ts'

export interface RawSessionHeader {
  id: string
  createdAt?: number
  cwd?: string
  origin?: string
  parentSession?: string
  version?: number
  isSeeded?: boolean
}

export interface RawEvent {
  type: string
  seq?: number
  time?: number
  data?: any
  ignorable?: boolean
}

export interface RawSessionSnapshot {
  session: RawSessionHeader
  inheritedEventCount?: number
  events: RawEvent[]
}

export interface RawSessionRecord {
  header: RawSessionHeader
  live?: boolean
  persisted?: boolean
  formatStatus?: string
}

export interface RawPersistenceSnapshot {
  header: RawSessionHeader
  revision?: string
  eventCount?: number
  sizeBytes?: number
  formatStatus?: string
}

export interface SessionQueryLike {
  listSessions(signal?: AbortSignal): Promise<RawSessionRecord[]>
  readSession(sessionId: string): Promise<RawSessionSnapshot>
}

export interface SessionPersistenceLike {
  list(options?: { signal?: AbortSignal }): Promise<RawPersistenceSnapshot[]>
}

export function workspaceNameOf(cwd: string | undefined): string | undefined {
  if (!cwd) return undefined
  const parts = cwd.split(/[\\/]+/).filter(Boolean)
  return parts.length > 0 ? parts[parts.length - 1] : cwd
}

export function textOfContent(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  const parts: string[] = []
  for (const block of content) {
    if (block && typeof block === 'object' && (block as any).type === 'text' && typeof (block as any).text === 'string') {
      parts.push((block as any).text)
    }
  }
  return parts.join('\n')
}

const PATCH_PATH_RE = /^\*\*\* (?:Add File|Update File|Move to): (.+)$/gm
const WRITE_TOOL_RE = /(^|[_\-.])(write|edit|create|patch|str_replace|str_replace_editor)($|[_\-.])/i
const PATH_KEYS = ['file_path', 'filePath', 'path', 'filename', 'target', 'destination']

/** Extract the file paths a tool call claims to write, from common tool argument shapes. */
export function extractArtifactPaths(toolName: string, rawArguments: unknown): string[] {
  const paths: string[] = []
  let args: any = rawArguments
  if (typeof rawArguments === 'string') {
    try {
      args = JSON.parse(rawArguments)
    } catch {
      args = undefined
    }
  }
  const isPatchName = /patch/i.test(toolName)
  const isWriteName = WRITE_TOOL_RE.test(toolName)
  if (isPatchName) {
    const sources: string[] = []
    if (args && typeof args === 'object') {
      for (const key of ['input', 'patch', 'text', 'content']) {
        if (typeof args[key] === 'string') sources.push(args[key])
      }
    }
    if (typeof rawArguments === 'string') sources.push(rawArguments)
    for (const source of sources) {
      PATCH_PATH_RE.lastIndex = 0
      for (const match of source.matchAll(PATCH_PATH_RE)) {
        const candidate = match[1]?.trim()
        if (candidate) paths.push(candidate)
      }
    }
  }
  if (args && typeof args === 'object' && !Array.isArray(args)) {
    for (const key of PATH_KEYS) {
      if (typeof args[key] === 'string' && (isWriteName || isPatchName)) {
        const candidate = args[key].trim()
        if (candidate && !candidate.includes('\n')) paths.push(candidate)
      }
    }
  }
  return Array.from(new Set(paths.map((p) => p.replace(/^\.\//, '')))).slice(0, 50)
}

/** Completed todo contents from a `todo_write` call. */
export function extractCompletedTodos(rawArguments: unknown): string[] {
  let args: any = rawArguments
  if (typeof rawArguments === 'string') {
    try {
      args = JSON.parse(rawArguments)
    } catch {
      return []
    }
  }
  const todos = args?.todos
  if (!Array.isArray(todos)) return []
  const out: string[] = []
  for (const item of todos) {
    if (item && typeof item === 'object' && item.status === 'completed' && typeof item.content === 'string') {
      const text = item.content.trim().slice(0, 160)
      if (text) out.push(text)
    }
  }
  return out
}

function emptyDay(): DayBucket {
  return {
    messages: 0,
    userMessages: 0,
    assistantMessages: 0,
    toolCalls: 0,
  }
}

function dayBucket(days: Record<string, DayBucket>, key: string): DayBucket {
  let bucket = days[key]
  if (!bucket) {
    bucket = emptyDay()
    days[key] = bucket
  }
  return bucket
}

function bump(map: Record<string, number>, key: string, by = 1): void {
  map[key] = (map[key] || 0) + by
}

/**
 * Fold one session event log into a compact, rebuildable cache record.
 * User counts include only human-authored messages (source.kind === 'user');
 * host-injected runtime context and skill catalogs are not conversation turns.
 */
export function aggregateSession(snapshot: RawSessionSnapshot, revision?: string): SessionAggregate {
  const header = snapshot.session
  const inherited = Number.isFinite(snapshot.inheritedEventCount) ? Number(snapshot.inheritedEventCount) : 0
  const days: Record<string, DayBucket> = {}
  const modelsByYear: Record<string, Record<string, number>> = {}
  const artifacts: Array<{ path: string; time: number }> = []
  const completedTodos = new Set<string>()
  const pending = new Map<string, { artifacts: string[]; todos: string[]; goalDone: boolean; time: number }>()
  let title = ''
  let firstUserText = ''
  let updatedAt = header.createdAt || 0
  let hasTokens = false
  let hasToolCalls = false
  let hasModels = false
  let hasArtifacts = false

  const events = snapshot.events || []
  for (const event of events) {
    if (typeof event.seq === 'number' && event.seq < inherited) continue
    const time = typeof event.time === 'number' ? event.time : undefined
    if (time !== undefined && time > updatedAt) updatedAt = time
    const data = event.data || {}

    switch (event.type) {
      case 'session/title': {
        if (typeof data.title === 'string' && data.title.trim()) title = data.title.trim()
        break
      }
      case 'user/message': {
        const sourceKind = data.source?.kind
        if (sourceKind !== 'user' || time === undefined) break
        const day = dayKeyOf(time)
        const bucket = dayBucket(days, day)
        bucket.userMessages += 1
        bucket.messages += 1
        bucket.hours = bucket.hours || {}
        bump(bucket.hours, String(hourOf(time)))
        bucket.messageHours = bucket.messageHours || {}
        bump(bucket.messageHours, String(hourOf(time)))
        if (!firstUserText) {
          const text = textOfContent(data.content).replace(/\s+/g, ' ').trim()
          if (text) firstUserText = text.slice(0, 60)
        }
        break
      }
      case 'assistant/message': {
        if (time === undefined) break
        const day = dayKeyOf(time)
        const bucket = dayBucket(days, day)
        bucket.messages += 1
        bucket.assistantMessages += 1
        bucket.messageHours = bucket.messageHours || {}
        bump(bucket.messageHours, String(hourOf(time)))
        const usage = data.usage
        if (usage && typeof usage === 'object' && (typeof usage.inputTokens === 'number' || typeof usage.outputTokens === 'number')) {
          hasTokens = true
          const tokens: TokenTotals = bucket.tokens || { input: 0, output: 0, cache: 0 }
          tokens.input += Number(usage.inputTokens) || 0
          tokens.output += Number(usage.outputTokens) || 0
          tokens.cache += (Number(usage.cacheReadTokens) || 0) + (Number(usage.cacheWriteTokens) || 0)
          bucket.tokens = tokens
        }
        const text = textOfContent(data.message?.content)
        if (text) bucket.outputChars = (bucket.outputChars || 0) + text.length
        const model = data.message?.source?.model
        if (typeof model === 'string' && model) {
          hasModels = true
          const year = String(yearOf(time))
          modelsByYear[year] = modelsByYear[year] || {}
          bump(modelsByYear[year], model)
        }
        break
      }
      case 'tool/call': {
        hasToolCalls = true
        const name = typeof data.name === 'string' ? data.name : 'unknown'
        const callId = typeof data.callId === 'string' ? data.callId : `seq-${event.seq}`
        if (time !== undefined) {
          const bucket = dayBucket(days, dayKeyOf(time))
          bucket.toolCalls += 1
          bucket.tools = bucket.tools || {}
          bump(bucket.tools, name)
        }
        const paths = extractArtifactPaths(name, data.arguments)
        const todos = name === 'todo_write' || name === 'todos_write' ? extractCompletedTodos(data.arguments) : []
        let goalDone = false
        if (name === 'update_goal' || name === 'goal') {
          let args: any
          try {
            args = typeof data.arguments === 'string' ? JSON.parse(data.arguments) : data.arguments
          } catch {
            args = undefined
          }
          if (args && args.action === 'complete') goalDone = true
        }
        pending.set(callId, { artifacts: paths, todos, goalDone, time: time ?? updatedAt })
        break
      }
      case 'tool/result': {
        const callId = data.message?.toolCallId
        const entry = typeof callId === 'string' ? pending.get(callId) : undefined
        if (!entry) break
        pending.delete(callId as string)
        const failed = Boolean(data.error) || data.message?.isError === true
        if (failed) break
        const time = entry.time
        const day = dayKeyOf(time)
        const bucket = dayBucket(days, day)
        let newTasks = 0
        for (const todo of entry.todos) {
          if (!completedTodos.has(todo)) {
            completedTodos.add(todo)
            newTasks += 1
          }
        }
        if (entry.goalDone) newTasks += 1
        if (newTasks > 0) bucket.tasksCompleted = (bucket.tasksCompleted || 0) + newTasks
        for (const artifactPath of entry.artifacts) {
          hasArtifacts = true
          artifacts.push({ path: artifactPath, time })
        }
        break
      }
      default:
        break
    }
  }

  if (!title && firstUserText) title = firstUserText.endsWith('…') ? firstUserText : `${firstUserText}${firstUserText.length >= 60 ? '…' : ''}`
  if (!title) title = workspaceNameOf(header.cwd) || 'Untitled'

  const aggregate: SessionAggregate = {
    sessionId: header.id,
    title,
    workspace: header.cwd,
    workspaceName: workspaceNameOf(header.cwd),
    createdAt: header.createdAt || updatedAt,
    updatedAt,
    days,
    modelsByYear,
    artifacts,
    hasTokens,
    hasToolCalls,
    hasModels,
    hasArtifacts,
  }
  if (revision) aggregate.revision = revision
  if (header.origin) aggregate.origin = header.origin
  if (header.parentSession) aggregate.parentId = header.parentSession
  return aggregate
}

export interface BuildIndexProgress {
  scanned: number
  total: number
  reused: number
}

export interface BuildIndexOptions {
  query: SessionQueryLike
  persistence?: SessionPersistenceLike
  previous?: SessionIndexData
  onProgress?: (progress: BuildIndexProgress) => void
  concurrency?: number
  signal?: AbortSignal
}

export interface BuildIndexResult {
  index: SessionIndexData
  scanned: number
  reused: number
  skipped: number
  changed: boolean
}

export function emptyIndex(now: number = Date.now()): SessionIndexData {
  return {
    version: INDEX_VERSION,
    updatedAt: new Date(now).toISOString(),
    sessions: {},
    skipped: 0,
    scanned: 0,
    reused: 0,
  }
}

/**
 * Incrementally index every stored session. Unchanged sessions (same persistence
 * revision) reuse their cached aggregate; unreadable sessions are skipped and counted.
 */
export async function buildSessionIndex(options: BuildIndexOptions): Promise<BuildIndexResult> {
  const { query, persistence, onProgress, signal } = options
  const previous = options.previous && options.previous.version === INDEX_VERSION ? options.previous : emptyIndex()
  const concurrency = Math.max(1, Math.min(8, options.concurrency ?? 4))
  const sessions: Record<string, SessionAggregate> = { ...previous.sessions }
  let skipped = 0
  let scanned = 0
  let reused = 0
  let changed = false

  let targets: Array<{ header: RawSessionHeader; revision?: string }>
  try {
    if (persistence && typeof persistence.list === 'function') {
      const listed = await persistence.list({ signal })
      targets = listed.map((entry) => ({ header: entry.header, revision: entry.revision }))
    } else {
      const listed = await query.listSessions(signal)
      targets = listed.map((entry) => ({ header: entry.header }))
    }
  } catch (error) {
    throw Object.assign(new Error(`Unable to list sessions: ${(error as Error)?.message || error}`), { code: 'SCAN_LIST_FAILED' })
  }

  const total = targets.length
  const seen = new Set<string>()
  const queue = targets.slice()
  let finished = 0

  const worker = async (): Promise<void> => {
    while (queue.length > 0) {
      if (signal?.aborted) throw Object.assign(new Error('Scan canceled'), { code: 'SCAN_CANCELED' })
      const target = queue.shift()!
      const id = target.header?.id
      if (!id) {
        skipped += 1
        finished += 1
        onProgress?.({ scanned: scanned + reused, total, reused })
        continue
      }
      seen.add(id)
      const cached = previous.sessions[id]
      const cacheValid = Boolean(
        cached &&
          target.revision !== undefined &&
          cached.revision === target.revision &&
          (!target.header.createdAt || cached.createdAt === target.header.createdAt),
      )
      if (cacheValid) {
        reused += 1
      } else {
        try {
          const snapshot = await query.readSession(id)
          sessions[id] = aggregateSession(snapshot, target.revision)
          scanned += 1
          changed = true
        } catch {
          skipped += 1
        }
      }
      finished += 1
      onProgress?.({ scanned: scanned + reused, total, reused })
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, queue.length)) }, () => worker()))
  if (signal?.aborted) throw Object.assign(new Error('Scan canceled'), { code: 'SCAN_CANCELED' })

  // Drop records whose stored session no longer exists.
  let removed = 0
  for (const id of Object.keys(sessions)) {
    if (!seen.has(id)) {
      delete sessions[id]
      removed += 1
    }
  }
  if (removed > 0) changed = true

  const now = Date.now()
  const index: SessionIndexData = {
    version: INDEX_VERSION,
    updatedAt: changed || !options.previous ? new Date(now).toISOString() : previous.updatedAt,
    sessions,
    skipped,
    scanned,
    reused,
  }
  return { index, scanned, reused, skipped, changed: changed || skipped !== previous.skipped }
}

/** Build lightweight summaries for the session picker from the index. */
export function summariesFromIndex(index: SessionIndexData, now: number = Date.now()): import('../shared/types.ts').SessionSummary[] {
  const out = []
  for (const aggregate of Object.values(index.sessions)) {
    let messageCount = 0
    let userMessageCount = 0
    let tokens: { input: number; output: number } | undefined
    for (const day of Object.values(aggregate.days)) {
      messageCount += day.messages
      userMessageCount += day.userMessages
      if (day.tokens) {
        tokens = tokens || { input: 0, output: 0 }
        tokens.input += day.tokens.input
        tokens.output += day.tokens.output
      }
    }
    let model = ''
    for (const byModel of Object.values(aggregate.modelsByYear)) {
      for (const [name, count] of Object.entries(byModel)) {
        if (!model) model = name
        void count
      }
    }
    out.push({
      sessionId: aggregate.sessionId,
      title: aggregate.title,
      workspace: aggregate.workspace,
      workspaceName: aggregate.workspaceName,
      createdAt: new Date(aggregate.createdAt).toISOString(),
      updatedAt: new Date(Math.min(aggregate.updatedAt, now + 86400000)).toISOString(),
      messageCount,
      userMessageCount,
      model: model || undefined,
      tokens,
      origin: aggregate.origin,
    })
  }
  out.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
  return out
}
