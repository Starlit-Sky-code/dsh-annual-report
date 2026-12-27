import { describe, expect, it } from 'vitest'
import { checkRequestFence } from '../src/host/http-auth.ts'

const host = '127.0.0.1:3080'
const origin = 'http://127.0.0.1:3080'

describe('checkRequestFence', () => {
  it('accepts a same-origin read', () => {
    expect(checkRequestFence({ headers: { host, origin }, method: 'GET' }).ok).toBe(true)
    expect(checkRequestFence({ headers: { host } }).ok).toBe(true)
  })

  it('requires the custom header and Origin on writes', () => {
    expect(checkRequestFence({ headers: { host, origin }, method: 'POST' })).toMatchObject({ ok: false, code: 'MISSING_CLIENT_HEADER' })
    expect(checkRequestFence({ headers: { host, 'x-dsh-annual-report': '1' }, method: 'POST' })).toMatchObject({ ok: false, code: 'MISSING_ORIGIN' })
    expect(checkRequestFence({ headers: { host, origin, 'x-dsh-annual-report': '1' }, method: 'POST' }).ok).toBe(true)
    expect(checkRequestFence({ headers: { host, origin, 'X-DSH-Annual-Report': '1' }, method: 'PUT' }).ok).toBe(true)
  })

  it('refuses cross-origin and cross-site requests', () => {
    expect(checkRequestFence({ headers: { host, origin: 'http://evil.example' }, method: 'GET' })).toMatchObject({ ok: false, code: 'CROSS_ORIGIN' })
    expect(checkRequestFence({ headers: { host, 'sec-fetch-site': 'cross-site' }, method: 'GET' })).toMatchObject({ ok: false, code: 'CROSS_SITE' })
    expect(checkRequestFence({ headers: { host, origin: 'not a url' }, method: 'GET' })).toMatchObject({ ok: false, code: 'BAD_ORIGIN' })
  })

  it('rejects a missing or invalid Host', () => {
    expect(checkRequestFence({ headers: {}, method: 'GET' })).toMatchObject({ ok: false, status: 400, code: 'BAD_HOST' })
  })
})
