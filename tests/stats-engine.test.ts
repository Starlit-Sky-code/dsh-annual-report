import { describe, expect, it } from 'vitest'
import { aggregateSession, extractArtifactPaths, extractCompletedTodos } from '../src/host/session-source.ts'
import { choosePersona, computeAnnualData, personaCopy } from '../src/host/stats-engine.ts'
import { emptyIndex } from '../src/host/session-source.ts'
import type { RawEvent } from '../src/host/session-source.ts'

const at = (iso: string): number => Date.parse(iso)

function userMessage(id: string, text: string, kind = 'user'): RawEvent {
  return {
    type: 'user/message',
    time: at('2026-01-01T00:00:00+08:00'),
    data: { id, role: 'user', content: [{ type: 'text', text }], source: { kind } },
  }
}

function buildIndex() {
  const events: RawEvent[] = [
    { type: 'session/title', time: at('2026-01-01T00:00:00+08:00'), data: { title: '打磨年度报告' } },
    // 2025-12-31 23:59 +08 — belongs to 2025.
    { type: 'user/message', time: at('2025-12-31T23:59:00+08:00'), data: { id: 'u0', role: 'user', content: [{ type: 'text', text: '去年的最后一句' }], source: { kind: 'user' } } },
    // 2026-01-01 00:00 +08 — belongs to 2026.
    userMessage('u1', '帮我完成年度报告'),
    // Host-injected runtime context must not count as a human turn.
    {
      type: 'user/message',
      time: at('2026-01-01T00:00:10+08:00'),
      data: { id: 'u2', role: 'user', content: [{ type: 'text', text: 'Current working directory: /x' }], source: { kind: 'runtime-context', form: 'snapshot', sections: [] } },
    },
    {
      type: 'assistant/message',
      time: at('2026-01-01T00:00:30+08:00'),
      data: {
        message: { id: 'a1', role: 'assistant', source: { kind: 'model', provider: 'deepseek', model: 'deepseek-flash' }, content: [{ type: 'text', text: '好的，这就开始。' }] },
        stream: [],
        usage: { inputTokens: 100, outputTokens: 50, cacheReadTokens: 400, cacheWriteTokens: 10 },
      },
    },
    { type: 'tool/call', seq: 10, time: at('2026-01-01T00:01:00+08:00'), data: { callId: 'c1', name: 'write', arguments: JSON.stringify({ file_path: '/x/a.ts' }) } },
    { type: 'tool/result', time: at('2026-01-01T00:01:05+08:00'), data: { message: { toolCallId: 'c1' } } },
    { type: 'tool/call', time: at('2026-01-01T00:02:00+08:00'), data: { callId: 'c2', name: 'edit', arguments: JSON.stringify({ file_path: '/x/a.ts', old_string: 'a', new_string: 'b' }) } },
    { type: 'tool/result', time: at('2026-01-01T00:02:05+08:00'), data: { message: { toolCallId: 'c2' } } },
    { type: 'tool/call', time: at('2026-01-01T00:03:00+08:00'), data: { callId: 'c3', name: 'apply_patch', arguments: JSON.stringify({ input: '*** Begin Patch\n*** Add File: /x/c.ts\n+export {}\n*** Update File: /x/a.ts\n@@\n*** End Patch' }) } },
    { type: 'tool/result', time: at('2026-01-01T00:03:05+08:00'), data: { message: { toolCallId: 'c3' } } },
    // Failed write must not become a delivered artifact.
    { type: 'tool/call', time: at('2026-01-01T00:04:00+08:00'), data: { callId: 'c4', name: 'write', arguments: JSON.stringify({ file_path: '/x/b.ts' }) } },
    { type: 'tool/result', time: at('2026-01-01T00:04:05+08:00'), data: { message: { toolCallId: 'c4', isError: true }, error: { name: 'Error', code: 'E' } } },
    { type: 'tool/call', time: at('2026-01-01T00:05:00+08:00'), data: { callId: 'c5', name: 'todo_write', arguments: JSON.stringify({ todos: [{ content: '写测试', status: 'completed' }, { content: '写文档', status: 'completed' }, { content: '发布', status: 'pending' }] }) } },
    { type: 'tool/result', time: at('2026-01-01T00:05:05+08:00'), data: { message: { toolCallId: 'c5' } } },
    // Repeating the same list must not double-count completed tasks.
    { type: 'tool/call', time: at('2026-01-01T00:06:00+08:00'), data: { callId: 'c6', name: 'todo_write', arguments: JSON.stringify({ todos: [{ content: '写测试', status: 'completed' }, { content: '写文档', status: 'completed' }] }) } },
    { type: 'tool/result', time: at('2026-01-01T00:06:05+08:00'), data: { message: { toolCallId: 'c6' } } },
    { type: 'tool/call', time: at('2026-01-01T00:07:00+08:00'), data: { callId: 'c7', name: 'bash', arguments: '{"command":"ls"}' } },
    { type: 'tool/result', time: at('2026-01-01T00:07:05+08:00'), data: { message: { toolCallId: 'c7' } } },
  ]
  const first = aggregateSession(
    {
      session: { id: 's1', createdAt: at('2025-12-31T20:00:00+08:00'), cwd: '/home/u/projA' },
      inheritedEventCount: 0,
      events,
    },
    'rev-1',
  )
  // Second session: one active day later in 2026, no artifacts, no tokens.
  const second = aggregateSession({
    session: { id: 's2', createdAt: at('2026-03-14T10:00:00+08:00'), cwd: '/home/u/projB' },
    events: [
      { type: 'session/title', time: at('2026-03-14T10:00:00+08:00'), data: { title: '只聊了一句' } },
      { type: 'user/message', time: at('2026-03-14T10:00:00+08:00'), data: { id: 'u3', role: 'user', content: [{ type: 'text', text: '只是一句' }], source: { kind: 'user' } } },
    ],
  })
  const index = emptyIndex(at('2026-12-26T21:00:00+08:00'))
  index.sessions = { s1: first, s2: second }
  return { index, first, second }
}

describe('aggregateSession', () => {
  it('counts human turns, tokens, tools and artifacts while skipping synthetic input and failures', () => {
    const { first } = buildIndex()
    expect(first.title).toBe('打磨年度报告')
    expect(first.workspaceName).toBe('projA')
    const day2026 = first.days['2026-01-01']
    expect(day2026.userMessages).toBe(1)
    expect(day2026.messages).toBe(2)
    expect(day2026.assistantMessages).toBe(1)
    expect(day2026.toolCalls).toBe(7)
    expect(day2026.tools?.bash).toBe(1)
    expect(day2026.tokens).toEqual({ input: 100, output: 50, cache: 410 })
    expect(day2026.outputChars).toBe('好的，这就开始。'.length)
    expect(day2026.tasksCompleted).toBe(2)
    expect(first.hasTokens).toBe(true)
    expect(first.artifacts.map((a) => a.path).sort()).toEqual(['/x/a.ts', '/x/a.ts', '/x/a.ts', '/x/c.ts'])
    // The 2025 message is kept in its own day bucket.
    expect(first.days['2025-12-31'].userMessages).toBe(1)
    expect(first.modelsByYear['2026']).toEqual({ 'deepseek-flash': 1 })
    expect(first.revision).toBe('rev-1')
  })

  it('ignores events before the inherited prefix', () => {
    const snapshot = {
      session: { id: 'fork', createdAt: at('2026-05-01T00:00:00+08:00') },
      inheritedEventCount: 2,
      events: [
        { type: 'user/message', seq: 0, time: at('2026-05-01T00:00:00+08:00'), data: { content: [{ type: 'text', text: '继承' }], source: { kind: 'user' } } },
        { type: 'assistant/message', seq: 1, time: at('2026-05-01T00:00:01+08:00'), data: { message: { content: [] }, usage: { inputTokens: 9 } } },
        { type: 'user/message', seq: 2, time: at('2026-05-01T00:00:02+08:00'), data: { content: [{ type: 'text', text: '自己的' }], source: { kind: 'user' } } },
      ],
    }
    const aggregate = aggregateSession(snapshot)
    expect(aggregate.days['2026-05-01'].userMessages).toBe(1)
    expect(aggregate.days['2026-05-01'].messages).toBe(1)
    expect(aggregate.hasTokens).toBe(false)
  })

  it('falls back to the first user message for a missing title', () => {
    const aggregate = aggregateSession({
      session: { id: 's', createdAt: at('2026-01-01T00:00:00+08:00') },
      events: [{ type: 'user/message', time: at('2026-01-01T00:00:00+08:00'), data: { content: [{ type: 'text', text: '修复构建脚本的问题' }], source: { kind: 'user' } } }],
    })
    expect(aggregate.title).toBe('修复构建脚本的问题')
  })
})

describe('artifact and task extraction', () => {
  it('extracts write, edit and apply_patch paths', () => {
    expect(extractArtifactPaths('write', JSON.stringify({ file_path: '/x/a.ts' }))).toEqual(['/x/a.ts'])
    expect(extractArtifactPaths('edit', JSON.stringify({ path: './src/b.ts' }))).toEqual(['src/b.ts'])
    expect(extractArtifactPaths('apply_patch', JSON.stringify({ input: '*** Begin Patch\n*** Add File: /x/c.ts\n+1\n*** Update File: /x/a.ts\n@@\n*** End Patch' }))).toEqual(['/x/c.ts', '/x/a.ts'])
    expect(extractArtifactPaths('bash', JSON.stringify({ command: 'ls' }))).toEqual([])
    expect(extractArtifactPaths('write', 'not json')).toEqual([])
  })

  it('collects completed todos only', () => {
    const todos = extractCompletedTodos(JSON.stringify({ todos: [{ content: 'a', status: 'completed' }, { content: 'b', status: 'pending' }, { content: 'c', status: 'completed' }] }))
    expect(todos).toEqual(['a', 'c'])
  })
})

describe('computeAnnualData', () => {
  it('computes 2026 metrics with the Shanghai year boundary', () => {
    const { index } = buildIndex()
    const data = computeAnnualData(index, { year: 2026, now: at('2026-12-26T21:00:00+08:00') })
    expect(data.year).toBe(2026)
    expect(data.totals.sessions).toBe(2)
    expect(data.totals.userMessages).toBe(2)
    expect(data.totals.messages).toBe(3)
    expect(data.totals.activeDays).toBe(2)
    expect(data.totals.toolCalls).toBe(7)
    expect(data.totals.tokens).toEqual({ input: 100, output: 50, cache: 410 })
    expect(data.totals.outputChars).toBe('好的，这就开始。'.length)
    expect(data.totals.artifacts).toBe(2)
    expect(data.totals.tasksCompleted).toBe(2)
    expect(data.missing).toEqual([])
    expect(data.monthly[0]).toEqual({ month: 1, activeDays: 1, messages: 2, userMessages: 1 })
    expect(data.monthly[2]).toEqual({ month: 3, activeDays: 1, messages: 1, userMessages: 1 })
    expect(data.records.longestDay).toEqual({ date: '2026-01-01', messages: 2 })
    expect(data.records.longestStreak).toMatchObject({ days: 1 })
    expect(data.records.latestNight?.date).toBe('2026-01-01')
    expect(data.records.longestSession).toMatchObject({ sessionId: 's1', messages: 2 })
    expect(data.records.longestConversation).toMatchObject({ sessionId: 's1', messages: 2 })
    expect(data.records.longestConversation?.durationMs).toBeGreaterThan(0)
    expect(data.completed.artifactCount).toBe(2)
    expect(data.daily).toEqual([
      { date: '2026-01-01', messages: 2 },
      { date: '2026-03-14', messages: 1 },
    ])
    expect(data.messageHourly?.[0]).toBe(2)
    expect(data.messageHourly?.[10]).toBe(1)
    expect(data.weekday?.[3]).toBe(2)
    expect(data.weekday?.[5]).toBe(1)
    expect(data.weekdayHour?.[3][0]).toBe(2)
    expect(data.weekdayHour?.[5][10]).toBe(1)
    expect(data.artifactTypes).toEqual([{ ext: 'ts', count: 2 }])
    expect(data.completed.artifacts.map((a) => a.path)).toEqual(['/x/a.ts', '/x/c.ts'])
    expect(data.completed.artifacts[0].edits).toBe(3)
    expect(data.completed.sessionsWithArtifacts).toBe(1)
    expect(data.completed.tasksCompleted).toBe(2)
    expect(data.completed.topMonth).toEqual({ month: 1, messages: 2 })
    expect(data.topTools[0]).toEqual({ name: 'todo_write', count: 2 })
    expect(data.topTools[1]).toEqual({ name: 'write', count: 2 })
    expect(data.topTools).toContainEqual({ name: 'bash', count: 1 })
    expect(data.topWorkspaces.map((w) => w.name).sort()).toEqual(['projA', 'projB'])
    expect(data.topModels).toEqual([{ name: 'deepseek-flash', sessions: 1 }])
    expect(data.persona?.source).toBe('rule')
    expect(data.persona?.key).toBeTruthy()
  })

  it('keeps the 2025 boundary strict', () => {
    const { index } = buildIndex()
    const data2025 = computeAnnualData(index, { year: 2025, now: at('2026-01-01T00:00:00+08:00') })
    expect(data2025.totals.sessions).toBe(1)
    expect(data2025.totals.messages).toBe(1)
    expect(data2025.totals.activeDays).toBe(1)
    expect(data2025.totals.tokens).toBeUndefined()
    expect(data2025.missing).toContain('tokens')
    expect(data2025.missing).toContain('toolCalls')
    expect(data2025.records.longestDay).toEqual({ date: '2025-12-31', messages: 1 })
  })

  it('reports an empty year without inventing data', () => {
    const { index } = buildIndex()
    const data = computeAnnualData(index, { year: 2024 })
    expect(data.totals).toMatchObject({ sessions: 0, messages: 0, userMessages: 0, activeDays: 0 })
    expect(data.topTools).toEqual([])
    expect(data.persona).toBeUndefined()
    expect(data.records).toEqual({})
    expect(data.missing).toEqual(expect.arrayContaining(['tokens', 'toolCalls', 'artifacts', 'models']))
  })
})

describe('persona rules', () => {
  const hourlyAt = (hour: number): number[] => {
    const hours = Array.from({ length: 24 }, () => 0)
    hours[hour] = 10
    return hours
  }

  it('maps night hours + bash-heavy tool use to a night engineer', () => {
    const persona = choosePersona({ hourly: hourlyAt(23), topTools: [{ name: 'bash', count: 80 }], toolCalls: 100, activeDays: 20 })
    expect(persona?.key).toBe('night.engineer')
    expect(persona?.title).toBe('夜猫子工程师')
  })

  it('maps more than 200 active days to the resident prefix', () => {
    const persona = choosePersona({ hourly: hourlyAt(23), topTools: [{ name: 'read', count: 10 }], toolCalls: 20, activeDays: 220 })
    expect(persona?.key).toBe('resident.researcher')
    expect(persona?.title).toBe('常驻研究员')
  })

  it('maps writing tools to maker and keeps stable Chinese copy', () => {
    const persona = choosePersona({ hourly: hourlyAt(6), topTools: [{ name: 'write', count: 10 }], toolCalls: 20, activeDays: 10 })
    expect(persona?.key).toBe('dawn.maker')
    expect(personaCopy('dawn.maker')).toEqual({ title: '晨光建筑师', comment: '趁天刚亮，把想法落地。' })
  })

  it('returns no persona for a year with no activity', () => {
    expect(choosePersona({ hourly: Array.from({ length: 24 }, () => 0), topTools: [], toolCalls: 0, activeDays: 0 })).toBeUndefined()
  })
})
