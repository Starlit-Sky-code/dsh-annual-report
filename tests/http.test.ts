import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { AnnualService } from '../src/host/annual-service.ts'
import { createThreadlineRouter } from '../src/host/http.ts'
import { JobQueue } from '../src/host/job-queue.ts'
import { Store } from '../src/host/store.ts'
import type { RawSessionRecord, SessionPersistenceLike, SessionQueryLike } from '../src/host/session-source.ts'

const START = Date.parse('2026-06-01T10:00:00+08:00')
const HOST = '127.0.0.1:3080'
const ORIGIN = 'http://127.0.0.1:3080'

function fakeQuery(): SessionQueryLike {
  return {
    async listSessions() {
      return [{ header: { id: 's1', createdAt: START, cwd: '/w/proj' }, live: false, persisted: true }] satisfies RawSessionRecord[]
    },
    async readSession(id: string) {
      if (id !== 's1') throw new Error('not found')
      return {
        session: { id, createdAt: START, cwd: '/w/proj' },
        inheritedEventCount: 0,
        events: [
          { type: 'session/title', time: START, data: { title: 'HTTP 测试会话' } },
          { type: 'user/message', time: START, data: { content: [{ type: 'text', text: '你好' }], source: { kind: 'user' } } },
          { type: 'assistant/message', time: START + 1000, data: { message: { content: [{ type: 'text', text: '你好，我在。' }], source: { kind: 'model', provider: 'p', model: 'm' } }, usage: { inputTokens: 10, outputTokens: 5 } } },
          { type: 'tool/call', time: START + 2000, data: { callId: 'c1', name: 'write', arguments: JSON.stringify({ file_path: '/w/proj/a.ts' }) } },
          { type: 'tool/result', time: START + 2100, data: { message: { toolCallId: 'c1' } } },
        ],
      }
    },
  }
}

const persistence: SessionPersistenceLike = {
  async list() {
    return [{ header: { id: 's1', createdAt: START, cwd: '/w/proj' }, revision: 'r1' }]
  },
}

interface FakeRequest {
  method: string
  url: string
  headers: Record<string, string>
  [Symbol.asyncIterator](): AsyncGenerator<Buffer>
}

function fakeRequest(method: string, url: string, options: { body?: unknown; headers?: Record<string, string> } = {}): FakeRequest {
  const text = options.body === undefined ? '' : typeof options.body === 'string' ? options.body : JSON.stringify(options.body)
  const headers: Record<string, string> = {
    host: HOST,
    ...(method === 'GET' ? {} : { origin: ORIGIN, 'x-dsh-annual-report': '1' }),
    ...(options.headers || {}),
  }
  return {
    method,
    url,
    headers,
    async *[Symbol.asyncIterator]() {
      if (text) yield Buffer.from(text)
    },
  }
}

interface FakeResponse {
  statusCode: number
  headers: Record<string, string>
  body: string
  headersSent: boolean
  setHeader(name: string, value: string): void
  end(chunk?: string | Buffer): void
}

function fakeResponse(): FakeResponse {
  return {
    statusCode: 200,
    headers: {},
    body: '',
    headersSent: false,
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value
    },
    end(chunk) {
      this.body = chunk ? String(chunk) : ''
      this.headersSent = true
    },
  }
}

describe('threadline HTTP router', () => {
  let root: string
  let router: ReturnType<typeof createThreadlineRouter>
  let jobQueue: JobQueue

  const call = async (method: string, url: string, options?: { body?: unknown; headers?: Record<string, string> }) => {
    const res = fakeResponse()
    await router.handler(fakeRequest(method, url, options) as any, res as any)
    return { status: res.statusCode, json: res.body ? JSON.parse(res.body) : undefined, headers: res.headers }
  }

  beforeAll(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'threadline-test-'))
    const store = new Store(root)
    jobQueue = new JobQueue(store)
    const annual = new AnnualService({ store, jobs: jobQueue, query: () => fakeQuery(), persistence: () => persistence })
    router = createThreadlineRouter({ store, annual, jobs: jobQueue, version: () => '0.1.0-test' })
  })

  afterAll(async () => {
    await rm(root, { recursive: true, force: true })
  })

  it('registers a session-authenticated prefix route', () => {
    expect(router.route).toMatchObject({ kind: 'prefix', path: '/api/annual-report', auth: 'required' })
  })

  it('reads and updates settings with write fences', async () => {
    const initial = await call('GET', '/api/annual-report/settings')
    expect(initial.status).toBe(200)
    expect(initial.json).toMatchObject({ version: 1, theme: 'spatial', lang: 'auto', aiEnabled: false, tokenBudget: 8000, retentionDays: 0 })

    const missingHeader = await call('PUT', '/api/annual-report/settings', { body: { theme: 'terminal' }, headers: { 'x-dsh-annual-report': '' } })
    expect(missingHeader.status).toBe(403)
    expect(missingHeader.json.error.code).toBe('MISSING_CLIENT_HEADER')

    const crossOrigin = await call('PUT', '/api/annual-report/settings', { body: { theme: 'terminal' }, headers: { origin: 'http://evil.example' } })
    expect(crossOrigin.status).toBe(403)
    expect(crossOrigin.json.error.code).toBe('CROSS_ORIGIN')

    const updated = await call('PUT', '/api/annual-report/settings', { body: { theme: 'terminal', reducedMotion: true, tokenBudget: 999999, retentionDays: -5 } })
    expect(updated.status).toBe(200)
    expect(updated.json).toMatchObject({ theme: 'terminal', reducedMotion: true, tokenBudget: 200000, retentionDays: 0 })
    const removedTheme = await call('PUT', '/api/annual-report/settings', { body: { theme: 'journal' } })
    expect(removedTheme.json.theme).toBe('terminal')
    const spatialTheme = await call('PUT', '/api/annual-report/settings', { body: { theme: 'spatial' } })
    expect(spatialTheme.json.theme).toBe('spatial')
    expect(updated.headers['cache-control']).toBe('no-store')
  })

  it('generates the annual report through a job and serves the cached data', async () => {
    const started = await call('POST', '/api/annual-report/annual/generate', { body: { year: 2026 } })
    expect(started.status).toBe(200)
    expect(started.json).toMatchObject({ type: 'annual', status: 'queued' })
    const jobId = started.json.id as string

    let state = started.json
    for (let i = 0; i < 150; i += 1) {
      if (state.status === 'succeeded' || state.status === 'failed') break
      await new Promise((resolve) => setTimeout(resolve, 20))
      const polled = await call('GET', `/api/annual-report/jobs/${jobId}`)
      expect(polled.status).toBe(200)
      state = polled.json
    }
    expect(state.status).toBe('succeeded')
    expect(state.progress).toBe(100)

    const annual = await call('GET', '/api/annual-report/annual/2026')
    expect(annual.status).toBe(200)
    expect(annual.json.cached).toBe(true)
    expect(annual.json.data.totals).toMatchObject({ sessions: 1, messages: 2, activeDays: 1, toolCalls: 1, artifacts: 1 })
    expect(annual.json.data.totals.tokens).toEqual({ input: 10, output: 5, cache: 0 })
    expect(annual.json.data.completed.artifacts[0].path).toBe('/w/proj/a.ts')

    const overview = await call('GET', '/api/annual-report/overview?year=2026')
    expect(overview.json).toMatchObject({ year: 2026, generated: true, sessionsIndexed: 1, skipped: 0 })

    const sessions = await call('GET', '/api/annual-report/sessions')
    expect(sessions.json.total).toBe(1)
    expect(sessions.json.items[0]).toMatchObject({ sessionId: 's1', title: 'HTTP 测试会话', messageCount: 2 })
  })

  it('validates bodies and reports unknown routes as JSON', async () => {
    const invalid = await call('POST', '/api/annual-report/annual/generate', { body: '{not-json' })
    expect(invalid.status).toBe(400)
    expect(invalid.json.error.code).toBe('INVALID_JSON')

    const tooLarge = await call('POST', '/api/annual-report/annual/generate', { body: 'x'.repeat(1024 * 1024 + 10) })
    expect(tooLarge.status).toBe(413)
    expect(tooLarge.json.error.code).toBe('BODY_TOO_LARGE')

    const missing = await call('GET', '/api/annual-report/does-not-exist')
    expect(missing.status).toBe(404)
    expect(missing.json.error.code).toBe('NOT_FOUND')

    const wrongMethod = await call('DELETE', '/api/annual-report/settings', { body: {} })
    expect(wrongMethod.status).toBe(405)
  })

  it('returns version and data directory', async () => {
    const version = await call('GET', '/api/annual-report/version')
    expect(version.json).toEqual({ name: 'dsh-annual-report', version: '0.1.0-test', dataDir: root })
  })
})
