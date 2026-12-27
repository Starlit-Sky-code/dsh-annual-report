import { CLIENT_HEADER } from '../shared/constants.ts'

/**
 * Route admission for the running DSH Web server: browser requests must carry an
 * admitted DSH session, decided by the `webserver/authorize` waterfall. The
 * same-origin and custom-header fences below guard the plugin's own routes against
 * cross-site and simple-form requests.
 */
export const ROUTE_AUTH = 'required' as const

export interface HeaderBag {
  headers: Record<string, string | string[] | undefined>
  method?: string
  url?: string
}

export function headerOf(headers: Record<string, unknown> | undefined, name: string): string | undefined {
  if (!headers) return undefined
  const wanted = name.toLowerCase()
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() === wanted) {
      const value = (headers as Record<string, unknown>)[key]
      if (Array.isArray(value)) return value.join(', ')
      return typeof value === 'string' ? value : undefined
    }
  }
  return undefined
}

export function isLoopbackHostname(hostname: string): boolean {
  const host = String(hostname || '').toLowerCase()
  if (host === 'localhost' || host === '::1' || host === '[::1]') return true
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host)
  if (!match) return false
  const parts = match.slice(1).map(Number)
  return parts.every((part) => part >= 0 && part <= 255) && parts[0] === 127
}

export function authorityOf(hostHeader: string | undefined): { host: string; hostname: string } | undefined {
  if (!hostHeader) return undefined
  try {
    const url = new URL(`http://${hostHeader}`)
    return { host: url.host.toLowerCase(), hostname: url.hostname.toLowerCase() }
  } catch {
    return undefined
  }
}

export function isWriteMethod(method: string | undefined): boolean {
  const m = (method || 'GET').toUpperCase()
  return m !== 'GET' && m !== 'HEAD' && m !== 'OPTIONS'
}

export interface FenceResult {
  ok: boolean
  status?: number
  code?: string
  message?: string
}

/**
 * Same-origin fence:
 * - Host must parse.
 * - A browser `Sec-Fetch-Site` may not be cross-site.
 * - An Origin, when present, must match the request Host.
 * - Writes must present the private `x-dsh-annual-report: 1` header and evidence of a
 *   browser origin (Origin header), which forces a CORS preflight for cross-origin callers.
 */
export function checkRequestFence(request: HeaderBag): FenceResult {
  const headers = request.headers || {}
  const hostHeader = headerOf(headers, 'host')
  const authority = authorityOf(hostHeader)
  if (!authority) {
    return { ok: false, status: 400, code: 'BAD_HOST', message: 'Missing or invalid Host header.' }
  }
  const site = headerOf(headers, 'sec-fetch-site')
  if (site && site !== 'same-origin' && site !== 'same-site' && site !== 'none') {
    return { ok: false, status: 403, code: 'CROSS_SITE', message: 'Cross-site requests are refused.' }
  }
  const origin = headerOf(headers, 'origin')
  if (origin) {
    let parsed: URL | undefined
    try {
      parsed = new URL(origin)
    } catch {
      parsed = undefined
    }
    if (!parsed || (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')) {
      return { ok: false, status: 403, code: 'BAD_ORIGIN', message: 'Invalid Origin header.' }
    }
    if (parsed.host.toLowerCase() !== authority.host) {
      return { ok: false, status: 403, code: 'CROSS_ORIGIN', message: 'Origin does not match the local host.' }
    }
  }
  if (isWriteMethod(request.method)) {
    if (headerOf(headers, CLIENT_HEADER) !== '1') {
      return { ok: false, status: 403, code: 'MISSING_CLIENT_HEADER', message: `Write requests require the ${CLIENT_HEADER}: 1 header.` }
    }
    if (!origin) {
      return { ok: false, status: 403, code: 'MISSING_ORIGIN', message: 'Write requests require a same-origin Origin header.' }
    }
  }
  return { ok: true }
}
