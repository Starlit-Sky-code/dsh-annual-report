import { PLUGIN_NAME } from '../shared/constants.ts'

export interface UpdateInfo {
  current: string
  latest: string | null
  updateAvailable: boolean
  url: string
  checkedAt: string
  error?: string
}

interface RegistryPackument {
  version?: unknown
}

type Fetcher = (input: string, init?: { headers?: Record<string, string>; signal?: AbortSignal }) => Promise<{
  ok: boolean
  status: number
  json(): Promise<unknown>
}>

function parseVersion(value: string): [number, number, number] | null {
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(value.trim())
  if (!match) return null
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

export function isNewerVersion(latest: string, current: string): boolean {
  const next = parseVersion(latest)
  const old = parseVersion(current)
  if (!next || !old) return latest !== current
  for (let index = 0; index < 3; index += 1) {
    if (next[index] !== old[index]) return next[index] > old[index]
  }
  return false
}

/** Explicit, user-triggered update check. Nothing calls this during normal operation. */
export async function checkForUpdate(current: string, fetcher?: Fetcher): Promise<UpdateInfo> {
  const url = `https://registry.npmjs.org/${PLUGIN_NAME}/latest`
  const npmUrl = `https://www.npmjs.com/package/${PLUGIN_NAME}`
  const checkedAt = new Date().toISOString()
  const doFetch = fetcher || ((input, init) => fetch(input, init))
  try {
    const response = await doFetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) {
      const error = response.status === 404 ? 'NOT_PUBLISHED' : `npm returned ${response.status}`
      return { current, latest: null, updateAvailable: false, url: npmUrl, checkedAt, error }
    }
    const parsed = (await response.json()) as RegistryPackument
    const latest = typeof parsed?.version === 'string' ? parsed.version : null
    if (!latest) {
      return { current, latest: null, updateAvailable: false, url: npmUrl, checkedAt, error: 'npm returned no version' }
    }
    return {
      current,
      latest,
      updateAvailable: isNewerVersion(latest, current),
      url: npmUrl,
      checkedAt,
    }
  } catch (error) {
    return {
      current,
      latest: null,
      updateAvailable: false,
      url: npmUrl,
      checkedAt,
      error: (error as Error).message || 'network error',
    }
  }
}
