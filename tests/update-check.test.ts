import { describe, expect, it } from 'vitest'
import { checkForUpdate, isNewerVersion } from '../src/host/update-check.ts'

function response(version: string, status = 200) {
  return { ok: status === 200, status, json: async () => ({ version }) }
}

describe('update check', () => {
  it('compares semantic versions', () => {
    expect(isNewerVersion('0.1.3', '0.1.2')).toBe(true)
    expect(isNewerVersion('0.1.2', '0.1.2')).toBe(false)
    expect(isNewerVersion('0.2.0', '0.1.9')).toBe(true)
  })

  it('reports an available update', async () => {
    const result = await checkForUpdate('0.1.2', (async () => response('0.1.3')) as any)
    expect(result).toMatchObject({ current: '0.1.2', latest: '0.1.3', updateAvailable: true })
  })

  it('handles network and registry failures without throwing', async () => {
    const failed = await checkForUpdate('0.1.2', (async () => { throw new Error('offline') }) as any)
    expect(failed.error).toContain('offline')
    expect(failed.updateAvailable).toBe(false)
    const missing = await checkForUpdate('0.1.2', (async () => response('', 404)) as any)
    expect(missing.error).toBe('NOT_PUBLISHED')
  })
})
