import { readFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { fileURLToPath } from 'node:url'
import { API_PREFIX, BODY_LIMIT_BYTES, PLUGIN_NAME } from '../shared/constants.ts'
import { currentYear } from '../shared/time.ts'
import type { Settings } from '../shared/types.ts'
import type { AnnualService } from './annual-service.ts'
import type { JobQueue } from './job-queue.ts'
import { checkRequestFence, ROUTE_AUTH } from './http-auth.ts'
import { checkForUpdate } from './update-check.ts'
import { readSettings, sanitizeSettingsPatch, writeSettings } from './store.ts'
import type { Store } from './store.ts'

export interface RouterDeps {
  store: Store
  annual: AnnualService
  jobs: JobQueue
  version?: () => string
  extraRoutes?: Array<{
    method: string
    pattern: RegExp
    handler: (context: RouteContext) => Promise<unknown | undefined>
  }>
}

export interface RouteContext {
  req: IncomingMessage
  res: ServerResponse
  url: URL
  params: Record<string, string>
  body: unknown
  store: Store
  annual: AnnualService
  jobs: JobQueue
}

class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  if (res.headersSent) return
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('x-content-type-options', 'nosniff')
  res.setHeader('vary', 'Origin')
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const declared = Number(req.headers['content-length'] || 0)
  if (declared > BODY_LIMIT_BYTES) {
    throw new HttpError(413, 'BODY_TOO_LARGE', 'Request body exceeds 1 MB.')
  }
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buffer.length
    if (size > BODY_LIMIT_BYTES) throw new HttpError(413, 'BODY_TOO_LARGE', 'Request body exceeds 1 MB.')
    chunks.push(buffer)
  }
  if (size === 0) return {}
  const text = Buffer.concat(chunks).toString('utf8')
  try {
    return JSON.parse(text)
  } catch {
    throw new HttpError(400, 'INVALID_JSON', 'Request body is not valid JSON.')
  }
}

function intParam(url: URL, name: string, fallback: number): number {
  const raw = url.searchParams.get(name)
  if (raw === null || raw === '') return fallback
  const value = Number(raw)
  return Number.isFinite(value) ? Math.round(value) : fallback
}

function optionalString(body: unknown, key: string): string | undefined {
  if (body && typeof body === 'object' && typeof (body as Record<string, unknown>)[key] === 'string') {
    const value = ((body as Record<string, unknown>)[key] as string).trim()
    return value || undefined
  }
  return undefined
}

let cachedVersion: string | undefined

export function installedVersion(): string {
  if (cachedVersion !== undefined) return cachedVersion
  const candidates = ['../package.json', '../../package.json']
  for (const candidate of candidates) {
    try {
      const file = fileURLToPath(new URL(candidate, import.meta.url))
      const parsed = JSON.parse(readFileSync(file, 'utf8'))
      if (parsed && typeof parsed.version === 'string' && parsed.name === PLUGIN_NAME) {
        cachedVersion = parsed.version
        return parsed.version
      }
    } catch {
      /* try next */
    }
  }
  cachedVersion = '0.0.0'
  return cachedVersion
}

export function createThreadlineRouter(deps: RouterDeps): {
  handler: (req: IncomingMessage, res: ServerResponse) => Promise<void>
  route: { kind: 'prefix'; path: string; handler: (req: IncomingMessage, res: ServerResponse) => Promise<void>; auth: typeof ROUTE_AUTH }
} {
  const { store, annual, jobs } = deps
  const version = deps.version || installedVersion

  const handler = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    try {
      const fence = checkRequestFence({ headers: req.headers as Record<string, string | string[] | undefined>, method: req.method, url: req.url })
      if (!fence.ok) {
        sendJson(res, fence.status || 403, { error: { code: fence.code || 'FORBIDDEN', message: fence.message || 'Forbidden.' } })
        return
      }
      const url = new URL(req.url || '/', 'http://localhost')
      const path = url.pathname
      if (!path.startsWith(`${API_PREFIX}/`) && path !== API_PREFIX) {
        sendJson(res, 404, { error: { code: 'NOT_FOUND', message: 'Unknown annual-report route.' } })
        return
      }
      const inner = path.slice(API_PREFIX.length).replace(/^\/+/, '')
      const segments = inner.split('/').filter(Boolean).map((segment) => decodeURIComponent(segment))
      const method = (req.method || 'GET').toUpperCase()
      const body = method === 'GET' || method === 'HEAD' ? {} : await readJsonBody(req)

      const ctx: RouteContext = { req, res, url, params: {}, body, store, annual, jobs }

      if (deps.extraRoutes) {
        for (const route of deps.extraRoutes) {
          if (route.method !== method) continue
          const match = route.pattern.exec(inner)
          if (!match) continue
          ctx.params = {}
          match.groups && Object.assign(ctx.params, match.groups)
          const result = await route.handler(ctx)
          if (result !== undefined) sendJson(res, 200, result)
          return
        }
      }

      const send = (payload: unknown, status = 200): void => sendJson(res, status, payload)
      const methodNotAllowed = (): void => {
        throw new HttpError(405, 'METHOD_NOT_ALLOWED', `Method ${method} is not allowed for this route.`)
      }

      if (segments.length === 1 && segments[0] === 'settings') {
        if (method === 'GET') {
          send(await readSettings(store))
          return
        }
        if (method === 'PUT') {
          const current = await readSettings(store)
          const patch = sanitizeSettingsPatch(body)
          const next: Settings = { ...current, ...patch }
          send(await writeSettings(store, next))
          return
        }
        return methodNotAllowed()
      }

      if (segments.length === 1 && segments[0] === 'version') {
        if (method !== 'GET') return methodNotAllowed()
        send({ name: PLUGIN_NAME, version: version(), dataDir: store.root })
        return
      }

      if (segments.length === 1 && segments[0] === 'update') {
        if (method !== 'GET') return methodNotAllowed()
        send(await checkForUpdate(version()))
        return
      }

      if (segments.length === 1 && segments[0] === 'overview') {
        if (method !== 'GET') return methodNotAllowed()
        const year = intParam(url, 'year', currentYear())
        send(await annual.overview(year))
        return
      }

      if (segments.length === 2 && segments[0] === 'annual' && segments[1] === 'generate') {
        if (method !== 'POST') return methodNotAllowed()
        const year = intParam(url, 'year', currentYear())
        const bodyYear = body && typeof body === 'object' && Number.isFinite((body as any).year) ? Number((body as any).year) : year
        const force = Boolean(body && typeof body === 'object' && (body as any).force)
        send(await annual.generate(bodyYear, { force }))
        return
      }

      if (segments.length === 2 && segments[0] === 'annual') {
        if (method !== 'GET') return methodNotAllowed()
        const year = Number(segments[1])
        const result = await annual.getAnnual(year)
        send(result)
        return
      }

      if (segments.length === 2 && segments[0] === 'jobs') {
        if (method !== 'GET') return methodNotAllowed()
        const job = await jobs.get(segments[1])
        if (!job) throw new HttpError(404, 'JOB_NOT_FOUND', 'No such job.')
        send(job)
        return
      }

      if (segments.length === 3 && segments[0] === 'jobs' && segments[1] === 'cancel') {
        if (method !== 'POST') return methodNotAllowed()
        const canceled = await jobs.cancel(segments[2])
        send({ canceled })
        return
      }

      if (segments.length === 1 && segments[0] === 'sessions') {
        if (method !== 'GET') return methodNotAllowed()
        const all = await annual.sessions()
        const workspace = url.searchParams.get('workspace')
        const from = url.searchParams.get('from')
        const to = url.searchParams.get('to')
        const query = (url.searchParams.get('q') || '').toLowerCase()
        let filtered = all
        if (workspace) filtered = filtered.filter((session) => session.workspace === workspace || session.workspaceName === workspace)
        if (from) filtered = filtered.filter((session) => session.updatedAt >= from)
        if (to) filtered = filtered.filter((session) => session.updatedAt <= to)
        if (query) filtered = filtered.filter((session) => session.title.toLowerCase().includes(query))
        const limit = Math.max(1, Math.min(500, intParam(url, 'limit', 100)))
        const offset = Math.max(0, intParam(url, 'offset', 0))
        send({ total: filtered.length, items: filtered.slice(offset, offset + limit), limit, offset })
        return
      }

      throw new HttpError(404, 'NOT_FOUND', 'Unknown annual-report route.')
    } catch (error) {
      const err = error as Partial<HttpError> & { code?: string; message?: string }
      const knownCodes: Record<string, number> = {
        INVALID_YEAR: 400,
        INVALID_SETTINGS: 400,
        NOT_FOUND: 404,
        JOB_NOT_FOUND: 404,
        SESSION_SOURCE_UNAVAILABLE: 503,
        METHOD_NOT_ALLOWED: 405,
        BODY_TOO_LARGE: 413,
        INVALID_JSON: 400,
      }
      const status = typeof err.status === 'number' ? err.status : knownCodes[err.code || ''] || 500
      sendJson(res, status, {
        error: { code: err.code || 'INTERNAL', message: err.message || 'Unexpected error.' },
      })
    }
  }

  return {
    handler,
    route: {
      kind: 'prefix',
      path: API_PREFIX,
      handler,
      auth: ROUTE_AUTH,
    },
  }
}
