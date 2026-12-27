import { describe, expect, it } from 'vitest'
import { buildSessionIndex, emptyIndex, summariesFromIndex } from '../src/host/session-source.ts'
import type { RawSessionRecord, SessionPersistenceLike, SessionQueryLike } from '../src/host/session-source.ts'

function snapshot(id: string, humanMessages: number, cwd: string, startIso = '2026-06-01T10:00:00+08:00') {
  const start = Date.parse(startIso)
  const events: any[] = [{ type: 'session/title', time: start, data: { title: `会话 ${id}` } }]
  for (let i = 0; i < humanMessages; i += 1) {
    events.push({ type: 'user/message', time: start + i * 60000, data: { content: [{ type: 'text', text: `消息 ${i}` }], source: { kind: 'user' } } })
  }
  return { session: { id, createdAt: start, cwd }, inheritedEventCount: 0, events }
}

function fakeQuery(ids: string[], failIds: string[] = []): SessionQueryLike & { reads: string[] } {
  const reads: string[] = []
  return {
    reads,
    async listSessions() {
      return ids.map<RawSessionRecord>((id) => ({ header: { id, createdAt: 1, cwd: '/w' }, live: false, persisted: true }))
    },
    async readSession(id: string) {
      reads.push(id)
      if (failIds.includes(id)) throw new Error('corrupt')
      return snapshot(id, 2, '/w/proj')
    },
  }
}

function fakePersistence(revisions: Record<string, string>): SessionPersistenceLike {
  return {
    async list() {
      return Object.entries(revisions).map(([id, revision]) => ({
        header: { id, createdAt: Date.parse('2026-06-01T10:00:00+08:00'), cwd: '/w/proj' },
        revision,
      }))
    },
  }
}

describe('buildSessionIndex', () => {
  it('indexes sessions, skips unreadable ones and reuses unchanged revisions', async () => {
    const query = fakeQuery(['a', 'b', 'c'], ['c'])
    const persistence = fakePersistence({ a: 'r1', b: 'r1', c: 'r1' })
    const first = await buildSessionIndex({ query, persistence })
    expect(first.scanned).toBe(2)
    expect(first.reused).toBe(0)
    expect(first.skipped).toBe(1)
    expect(Object.keys(first.index.sessions).sort()).toEqual(['a', 'b'])
    expect(first.index.sessions.a.title).toBe('会话 a')
    expect(first.changed).toBe(true)

    const readsBefore = query.reads.length
    const second = await buildSessionIndex({ query, persistence, previous: first.index })
    expect(second.scanned).toBe(0)
    expect(second.reused).toBe(2)
    // The previously unreadable session is retried; healthy sessions are not re-read.
    expect(query.reads.slice(readsBefore)).toEqual(['c'])
    expect(second.changed).toBe(false)
    expect(second.index.updatedAt).toBe(first.index.updatedAt)

    const readsBeforeChange = query.reads.length
    const changed = await buildSessionIndex({
      query,
      persistence: fakePersistence({ a: 'r2', b: 'r1', c: 'r1' }),
      previous: first.index,
    })
    expect(changed.scanned).toBe(1)
    expect(changed.reused).toBe(1)
    expect(query.reads.slice(readsBeforeChange).sort()).toEqual(['a', 'c'])
  })

  it('drops sessions that disappeared from storage', async () => {
    const previous = emptyIndex()
    previous.sessions.a = {
      sessionId: 'a',
      title: 'old',
      createdAt: 1,
      updatedAt: 1,
      days: {},
      modelsByYear: {},
      artifacts: [],
      hasTokens: false,
      hasToolCalls: false,
      hasModels: false,
      hasArtifacts: false,
      revision: 'r1',
    }
    const result = await buildSessionIndex({ query: fakeQuery(['b']), persistence: fakePersistence({ b: 'r1' }), previous })
    expect(Object.keys(result.index.sessions)).toEqual(['b'])
    expect(result.changed).toBe(true)
  })

  it('builds newest-first summaries from the index', () => {
    const index = emptyIndex()
    index.sessions.a = {
      sessionId: 'a',
      title: '甲',
      workspace: '/w/a',
      workspaceName: 'a',
      createdAt: 1000,
      updatedAt: 2000,
      days: { '2026-06-01': { messages: 2, userMessages: 1, assistantMessages: 1, toolCalls: 0 } },
      modelsByYear: { '2026': { 'model-x': 2 } },
      artifacts: [],
      hasTokens: false,
      hasToolCalls: false,
      hasModels: true,
      hasArtifacts: false,
    }
    index.sessions.b = {
      sessionId: 'b',
      title: '乙',
      createdAt: 1000,
      updatedAt: 3000,
      days: { '2026-06-01': { messages: 4, userMessages: 2, assistantMessages: 2, toolCalls: 1 } },
      modelsByYear: {},
      artifacts: [],
      hasTokens: false,
      hasToolCalls: true,
      hasModels: false,
      hasArtifacts: false,
    }
    const summaries = summariesFromIndex(index, 4000)
    expect(summaries.map((s) => s.sessionId)).toEqual(['b', 'a'])
    expect(summaries[1]).toMatchObject({ messageCount: 2, userMessageCount: 1, model: 'model-x', workspaceName: 'a' })
  })
})
