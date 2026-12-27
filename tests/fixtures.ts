import type { AnnualData } from '../src/shared/types.ts'

export function sampleAnnual(year = 2026): AnnualData {
  return {
    year,
    generatedAt: `${year}-12-26T21:00:00.000+08:00`,
    totals: {
      sessions: 96,
      messages: 21480,
      userMessages: 1284,
      activeDays: 68,
      toolCalls: 18760,
      tokens: { input: 38420000, output: 13860000, cache: 2640000000 },
      outputChars: 742600,
      artifacts: 486,
      tasksCompleted: 212,
    },
    monthly: [
      [3, 650], [5, 1300], [6, 1600], [7, 2150], [6, 1780], [7, 2100],
      [8, 2540], [4, 1150], [6, 1700], [5, 1480], [6, 2060], [5, 2970],
    ].map(([activeDays, messages], index) => ({ month: index + 1, activeDays, messages })),
    hourly: Array.from({ length: 24 }, (_, hour) => (hour >= 9 && hour <= 18 ? 20 : 2)),
    topTools: [
      { name: 'bash', count: 9117 },
      { name: 'read_image', count: 1098 },
      { name: 'run_code', count: 1027 },
      { name: 'edit', count: 783 },
      { name: 'write', count: 335 },
    ],
    topWorkspaces: [
      { name: 'demo-orchard', sessions: 28 },
      { name: 'paper-lantern', sessions: 22 },
      { name: 'studio-north', sessions: 17 },
    ],
    topModels: [
      { name: 'deepseek-flash', sessions: 51 },
      { name: 'deepseek-r1:1.5b', sessions: 1 },
    ],
    records: {
      longestDay: { date: '2026-12-04', messages: 727 },
      latestNight: { date: '2026-11-07', hour: 2 },
      longestStreak: { days: 8, from: '2026-07-01', to: '2026-07-08' },
      longestSession: { sessionId: 'session-a', messages: 612, title: '把年度报告做成 8 幕小电影', durationMs: 15120000 },
      longestConversation: { sessionId: 'session-a', messages: 612, title: '把年度报告做成 8 幕小电影', durationMs: 15120000 },
    },
    persona: { key: 'day.engineer', title: '白昼工程师', comment: '稳稳当当，日拱一卒。', source: 'rule' },
    missing: [],
    completed: {
      artifacts: [
        { path: '/home/u/proj/site/styles.css', edits: 99, firstAt: 1795237192701, lastAt: 1795241621468 },
        { path: '/home/u/proj/app.js', edits: 61, firstAt: 1795153504429, lastAt: 1796533581270 },
        { path: '/home/u/proj/client.js', edits: 48, firstAt: 1794118013555, lastAt: 1795317838804 },
      ],
      artifactCount: 486,
      sessionsWithArtifacts: 61,
      tasksCompleted: 212,
      topDay: { date: '2026-12-04', messages: 727 },
      topMonth: { month: 12, messages: 2970 },
      firstDay: { date: '2026-01-05', messages: 12 },
      lastDay: { date: '2026-12-26', messages: 240 },
    },
    skipped: 0,
    source: { sessionsIndexed: 110, sessionsInYear: 96 },
  }
}

export function emptyAnnual(year = 2026): AnnualData {
  return {
    year,
    generatedAt: `${year}-12-26T21:00:00.000+08:00`,
    totals: { sessions: 0, messages: 0, userMessages: 0, activeDays: 0, toolCalls: 0, outputChars: 0, artifacts: 0, tasksCompleted: 0 },
    monthly: Array.from({ length: 12 }, (_, index) => ({ month: index + 1, activeDays: 0, messages: 0 })),
    hourly: Array.from({ length: 24 }, () => 0),
    topTools: [],
    topWorkspaces: [],
    topModels: [],
    records: {},
    missing: ['tokens', 'toolCalls', 'artifacts', 'models'],
    completed: { artifacts: [], artifactCount: 0, sessionsWithArtifacts: 0, tasksCompleted: 0 },
  }
}
