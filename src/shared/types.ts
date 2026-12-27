export type Lang = 'zh-CN' | 'en-US'
export type ReportMode = 'fast' | 'ai'
export type ReportStatus = 'draft' | 'generating' | 'ready' | 'failed' | 'canceled'
export type ThemeId = 'film' | 'terminal' | 'endfield' | 'brutalism' | 'spatial' | 'zero'

export interface Settings {
  version: 1
  lang: Lang | 'auto'
  theme: ThemeId
  reducedMotion: boolean
  aiEnabled: boolean
  tokenBudget: number
  retentionDays: number
  updatedAt: string
}

export interface EvidenceRef {
  sessionId: string
  messageId?: string
  quote?: string
}

export interface ReportItem {
  id: string
  title: string
  detail: string
  evidence: EvidenceRef[]
  inferred: boolean
}

export interface Threadline {
  id: string
  kind: 'stage'
  title: string
  goal?: string
  createdAt: string
  updatedAt: string
  status: ReportStatus
  mode: ReportMode
  scope: {
    sessionIds: string[]
    workspace?: string
    from?: string
    to?: string
  }
  sections: {
    summary: string
    goals: string[]
    milestones: ReportItem[]
    artifacts: ReportItem[]
    decisions: ReportItem[]
    blockers: ReportItem[]
    nextSteps: ReportItem[]
  }
  metrics: {
    sessions: number
    messages: number
    userMessages: number
    activeMs?: number
    tokens?: TokenTotals
    toolCalls?: number
    topTools?: Array<{ name: string; count: number }>
  }
  generationNote: string
}

export interface TokenTotals {
  input: number
  output: number
  cache: number
}

export interface AnnualData {
  year: number
  generatedAt: string
  totals: {
    sessions: number
    messages: number
    userMessages: number
    activeDays: number
    toolCalls?: number
    tokens?: TokenTotals
    outputChars?: number
    artifacts?: number
    tasksCompleted?: number
    toolKinds?: number
    workspaceKinds?: number
    modelKinds?: number
  }
  monthly: Array<{ month: number; activeDays: number; messages: number; userMessages?: number }>
  /** Human user messages per hour (0–23). */
  hourly: number[]
  /** All messages (human + assistant) per hour (0–23). */
  messageHourly?: number[]
  /** Messages per weekday, Monday = 0 … Sunday = 6. */
  weekday?: number[]
  /** Message counts by [weekday Monday=0][hour 0–23]. */
  weekdayHour?: number[][]
  /** Every day with at least one counted message. */
  daily?: Array<{ date: string; messages: number }>
  /** Delivered files grouped by extension. */
  artifactTypes?: Array<{ ext: string; count: number }>
  topTools: Array<{ name: string; count: number }>
  topWorkspaces: Array<{ name: string; sessions: number }>
  topModels: Array<{ name: string; sessions: number }>
  records: {
    longestDay?: { date: string; messages: number }
    latestNight?: { date: string; hour: number }
    longestStreak?: { days: number; from: string; to: string }
    longestSession?: { sessionId: string; messages: number; title?: string; durationMs?: number }
    longestConversation?: { sessionId: string; messages: number; title?: string; durationMs: number }
  }
  persona?: { key: string; title: string; comment?: string; source: 'rule' | 'ai' }
  missing: string[]
  completed: {
    artifacts: Array<{ path: string; edits: number; firstAt: number; lastAt: number }>
    artifactCount: number
    sessionsWithArtifacts: number
    tasksCompleted: number
    topDay?: { date: string; messages: number }
    topMonth?: { month: number; messages: number }
    firstDay?: { date: string; messages: number }
    lastDay?: { date: string; messages: number }
  }
  skipped?: number
  source?: { sessionsIndexed: number; sessionsInYear: number }
}

export interface ContextPlan {
  id: string
  name: string
  preset?: 'minimal' | 'standard' | 'full'
  items: Array<{ sourceId: string; enabled: boolean }>
  updatedAt: string
}

export interface SessionSummary {
  sessionId: string
  title: string
  workspace?: string
  workspaceName?: string
  createdAt: string
  updatedAt: string
  messageCount: number
  userMessageCount: number
  model?: string
  tokens?: { input: number; output: number }
  origin?: string
}

export interface DayBucket {
  messages: number
  userMessages: number
  assistantMessages: number
  toolCalls: number
  hours?: Record<string, number>
  messageHours?: Record<string, number>
  tools?: Record<string, number>
  tokens?: TokenTotals
  outputChars?: number
  tasksCompleted?: number
}

export interface SessionAggregate {
  sessionId: string
  title: string
  workspace?: string
  workspaceName?: string
  createdAt: number
  updatedAt: number
  days: Record<string, DayBucket>
  modelsByYear: Record<string, Record<string, number>>
  artifacts: Array<{ path: string; time: number }>
  hasTokens: boolean
  hasToolCalls: boolean
  hasModels: boolean
  hasArtifacts: boolean
  origin?: string
  parentId?: string
  revision?: string
}

export interface SessionIndexData {
  version: number
  updatedAt: string
  sessions: Record<string, SessionAggregate>
  skipped: number
  scanned: number
  reused: number
}

export interface JobState {
  id: string
  type: 'annual' | 'scan' | 'report'
  status: 'queued' | 'running' | 'succeeded' | 'failed' | 'canceled'
  progress: number
  createdAt: string
  updatedAt: string
  error: { code: string; message: string } | null
  meta?: Record<string, unknown>
}

export interface ContextSourceItem {
  sourceId: string
  name: string
  owner: 'official' | 'plugin'
  enabled: boolean
  tokens: number
  preview?: string
  detail?: string
}

export interface ContextSourcesResponse {
  sessionId: string
  planId: string
  planName: string
  budget: number
  totalTokens: number
  estimate: 'host' | 'fallback'
  official: ContextSourceItem[]
  plugin: ContextSourceItem[]
  presets: Array<{ preset: 'minimal' | 'standard' | 'full'; items: string[] }>
}

export interface PrefItem {
  id: string
  text: string
  createdAt: string
}

export interface PrefsData {
  version: 1
  prefs: PrefItem[]
  projectNotes: Record<string, string>
  updatedAt: string
}

export interface DistillPreview {
  sessionId: string
  lines: string[]
  candidates: Array<{ id: string; text: string }>
  usedAi: boolean
}

export interface DistillState {
  sessionId: string
  due: boolean
  reason: 'user-messages' | 'idle' | 'manual' | null
}
