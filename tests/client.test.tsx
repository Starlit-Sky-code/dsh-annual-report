// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AnnualReview } from '../src/client/components/annual/AnnualReview.tsx'
import { buildMarkdown, shareTextFor } from '../src/client/export.ts'
import { makeT } from '../src/client/strings.ts'
import { mascotRoast } from '../src/client/components/MascotSpeech.tsx'
import { emptyAnnual, sampleAnnual } from './fixtures.ts'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

interface Registration {
  owner: string
  options: any
  component: any
}

function loadRealClientBundle(): { id: string; plugin: { apply: (ctx: any) => void; inject?: string[] } } {
  const code = readFileSync(path.join(root, 'client.js'), 'utf8')
  let captured: any
  ;(window as any).__ModuleLoader__ = {
    load(definition: any) {
      captured = definition
    },
  }
  new Function('window', code)(window)
  expect(captured?.id).toBe('dsh-annual-report')
  const plugin = captured.factory((name: string) => require(name))
  return { id: captured.id, plugin }
}

function fakeContext() {
  const registrations: Registration[] = []
  let owner = ''
  const slots = {
    inject(name: string, callback: () => any) {
      owner = name
      callback()
      return () => {}
    },
    register(options: any, component: any) {
      registrations.push({ owner, options, component })
      return () => {}
    },
  }
  const locale = {
    getLocale: () => ({ active: 'zh', revision: 1 }),
    subscribe: () => () => {},
  }
  const ctx = {
    slots,
    get(name: string) {
      return name === 'locale' ? locale : undefined
    },
  }
  return { ctx, registrations }
}

function jsonResponse(payload: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => JSON.stringify(payload),
  }
}

const settings = {
  version: 1,
  lang: 'auto',
  theme: 'spatial',
  reducedMotion: true,
  aiEnabled: false,
  tokenBudget: 8000,
  retentionDays: 0,
  updatedAt: '2026-12-26T21:00:00.000+08:00',
}

function installFetch() {
  const annual = sampleAnnual()
  const fetchMock = vi.fn(async (input: string, init?: any) => {
    const url = String(input)
    if (url.startsWith('/api/annual-report/settings')) {
      if ((init?.method || 'GET') === 'PUT') return jsonResponse({ ...settings, ...JSON.parse(init.body) })
      return jsonResponse(settings)
    }
    if (url.startsWith('/api/annual-report/overview')) {
      return jsonResponse({
        year: annual.year,
        currentYear: annual.year,
        generated: true,
        generatedAt: annual.generatedAt,
        totals: annual.totals,
        sessionsIndexed: 66,
        skipped: 0,
      })
    }
    if (url.startsWith('/api/annual-report/sessions')) {
      return jsonResponse({
        total: 1,
        items: [
          {
            sessionId: 's1',
            title: '年度报告视觉稿打磨',
            workspaceName: 'demo-orchard',
            createdAt: '2026-12-26T20:00:00.000+08:00',
            updatedAt: '2026-12-26T21:30:00.000+08:00',
            messageCount: 6,
            userMessageCount: 3,
          },
        ],
        limit: 8,
        offset: 0,
      })
    }
    if (url.startsWith('/api/annual-report/annual/')) return jsonResponse({ data: annual, cached: true })
    if (url.startsWith('/api/annual-report/update')) return jsonResponse({ current: '0.1.0', latest: '0.1.0', updateAvailable: false, url: 'https://www.npmjs.com/package/dsh-annual-report', checkedAt: '2026-12-26T21:00:00.000+08:00' })
    if (url.startsWith('/api/annual-report/version')) return jsonResponse({ name: 'dsh-annual-report', version: '0.1.0', dataDir: '/tmp/x' })
    return jsonResponse({ error: { code: 'NOT_FOUND', message: 'not found' } }, 404)
  })
  ;(globalThis as any).fetch = fetchMock
  return fetchMock
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('client bundle', () => {
  it('registers the sidebar page, main page and settings section', () => {
    const { plugin } = loadRealClientBundle()
    expect(typeof plugin.apply).toBe('function')
    expect(plugin.inject).toEqual(['slots'])
    const { ctx, registrations } = fakeContext()
    plugin.apply(ctx)
    const byName = (name: string) => registrations.filter((entry) => entry.options.name === name)
    expect(byName('sidebar.panellist')).toHaveLength(1)
    expect(byName('sidebar.panellist')[0]).toMatchObject({ owner: 'sidebar.panellist', options: { id: 'annual-report', order: 40 } })
    expect(byName('sidebar.panellist')[0].options.label()).toBe('DSH 年度报告')
    expect(byName('main')[0]).toMatchObject({ options: { key: 'annual-report' } })
    expect(byName('conversation.input.left')).toHaveLength(0)
    expect(byName('settings.section')[0]).toMatchObject({ options: { id: 'annual-report', order: 120 } })
    expect(byName('settings.section.icon')[0]).toMatchObject({ options: { id: 'annual-report' } })
  })

  it('renders the home page from the host API and opens the annual report', async () => {
    const fetchMock = installFetch()
    const { plugin } = loadRealClientBundle()
    const { ctx, registrations } = fakeContext()
    plugin.apply(ctx)
    const Main = registrations.find((entry) => entry.options.name === 'main')!.component
    const view = render(React.createElement(Main))

    expect(await screen.findByText('你有一份年度报告待查收。')).toBeTruthy()
    expect(screen.getByText('DeepSeek 大肥鱼')).toBeTruthy()
    expect(await screen.findByText('2026 年度报告')).toBeTruthy()
    expect(screen.getByText('查看年度报告')).toBeTruthy()
    expect(fetchMock.mock.calls.some(([url]) => String(url).startsWith('/api/annual-report/overview'))).toBe(true)
    expect(screen.getByText('Token 构成')).toBeTruthy()
    expect(document.querySelector('.tl-token-ring')).toBeTruthy()
    expect(document.querySelector('.tl-session-card')).toBeTruthy()

    // Style is chosen on the desk before the report opens.
    // Spatial UI is the default style; switch to Film on the desk before opening.
    expect(screen.getByRole('button', { name: '空间界面' }).getAttribute('aria-pressed')).toBe('true')
    const styleOrder = Array.from(document.querySelectorAll('.tl-home-style-btn')).map((el) => el.textContent?.trim() ?? '')
    expect(styleOrder[0]).toContain('空间界面')
    expect(styleOrder[1]).toContain('胶片年鉴')
    const filmChoice = screen.getByRole('button', { name: '胶片年鉴' })
    fireEvent.click(filmChoice)
    await waitFor(() => expect(filmChoice.getAttribute('aria-pressed')).toBe('true'))
    expect(fetchMock.mock.calls.some(([url, init]) => String(url).startsWith('/api/annual-report/settings') && init?.method === 'PUT')).toBe(true)
    for (const name of ['粗野主义', '空间界面', '零界面', '终末地']) {
      expect(screen.getByRole('button', { name })).toBeTruthy()
    }
    expect(screen.queryByRole('button', { name: '3D 超写实' })).toBeNull()
    expect(screen.queryByRole('button', { name: '手账时光' })).toBeNull()
    expect(screen.queryByRole('button', { name: '极简画廊' })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /查看年度报告/ }))
    await waitFor(() => expect(document.querySelector('.tl-stage')).toBeTruthy())
    const stage = () => within(document.querySelector('.tl-stage') as HTMLElement)
    expect(await stage().findByLabelText('2026 年，你在 DSH 里留下了 96 段对话。')).toBeTruthy()
    const overlay = document.querySelector('.tl-root') as HTMLElement
    expect(overlay.getAttribute('data-theme')).toBe('film')
    expect(overlay.querySelector('.tl-themes')).toBeNull()
    expect(overlay.getAttribute('data-skip')).toBe('1')
    expect(overlay.getAttribute('aria-modal')).toBe('true')
    expect(document.querySelectorAll('[inert]').length).toBeGreaterThan(0)

    // Scene navigation is keyboard-only: the report paints no surrounding chrome.
    fireEvent.keyDown(overlay, { key: 'ArrowRight' })
    expect(await stage().findByText('这一年的数字')).toBeTruthy()

    // Walk to the closing scene.
    for (let i = 0; i < 12; i += 1) {
      fireEvent.keyDown(document, { key: 'ArrowRight' })
      await new Promise((resolve) => setTimeout(resolve, 20))
    }
    expect(await stage().findByText('2027，再续一条线。')).toBeTruthy()
    expect(stage().getByText('DeepSeek 大肥鱼')).toBeTruthy()
    expect(screen.getByRole('button', { name: /导出长图 PNG/ })).toBeTruthy()

    // Esc must still work after a download moves focus to <body>.
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    fireEvent.keyDown(document.body, { key: 'Escape' })
    await waitFor(() => expect(document.querySelector('.tl-root')).toBeNull())
    await waitFor(() => expect(document.querySelectorAll('[inert]').length).toBe(0))
    await waitFor(() => expect(document.activeElement?.textContent).toContain('查看年度报告'))
    view.unmount()
  })

  it('shows the empty state when there is nothing to review', async () => {
    const t = makeT('zh')
    render(<AnnualReview data={emptyAnnual()} lang="zh" t={t} initialTheme="endfield" reduceMotion version="0.1.0" onClose={() => {}} />)
    expect(await screen.findByText('还没有可回顾的记录')).toBeTruthy()
    expect(screen.getByRole('button', { name: '回到年度报告' })).toBeTruthy()
    expect(screen.queryByText('这一年的数字')).toBeNull()
  })

  it('varies the entry direction per scene and overlaps the outgoing and incoming layers', async () => {
    const t = makeT('zh')
    render(<AnnualReview data={sampleAnnual()} lang="zh" t={t} initialTheme="film" reduceMotion={false} version="0.1.2" onClose={() => {}} />)
    expect(document.querySelector('.tl-stage-entering')?.getAttribute('data-enter')).toBe('zoom')

    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(document.querySelectorAll('.tl-stage').length).toBe(2)
    expect(document.querySelector('.tl-stage-entering')?.getAttribute('data-enter')).toBe('right')
    expect(document.querySelector('.tl-stage-leaving')?.getAttribute('data-enter')).toBe('right')
    expect(document.querySelector('.tl-cine-sweep')?.getAttribute('data-enter')).toBe('right')
    const cardEnters = new Set(
      Array.from(document.querySelectorAll('.tl-stage [data-card-enter]')).map((el) => el.getAttribute('data-card-enter')),
    )
    expect(cardEnters.size).toBeGreaterThan(2)
    await waitFor(() => expect(document.querySelector('.tl-stage-leaving')).toBeNull(), { timeout: 2500 })

    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(document.querySelector('.tl-stage-entering')?.getAttribute('data-enter')).toBe('bottom')
    await waitFor(() => expect(document.querySelector('.tl-stage-leaving')).toBeNull(), { timeout: 2500 })

    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(document.querySelector('.tl-stage-entering')?.getAttribute('data-enter')).toBe('top')
    await waitFor(() => expect(document.querySelector('.tl-stage-leaving')).toBeNull(), { timeout: 2500 })

    // Backward navigation mirrors the axis of the scene being entered.
    fireEvent.keyDown(document, { key: 'ArrowLeft' })
    expect(document.querySelector('.tl-stage-entering')?.getAttribute('data-enter')).toBe('top')
  })

  it('expands the report from the card rectangle with a clip-path animation', () => {
    const animate = vi.fn(() => ({ cancel: vi.fn() }))
    const proto = Element.prototype as any
    const original = proto.animate
    proto.animate = animate
    try {
      const t = makeT('zh')
      render(
        <AnnualReview
          data={sampleAnnual()}
          lang="zh"
          t={t}
          initialTheme="film"
          reduceMotion={false}
          version="0.1.2"
          expandFrom={{ top: 100, left: 200, right: 900, bottom: 600, radius: 20 }}
          onClose={() => {}}
        />,
      )
      expect(animate).toHaveBeenCalledTimes(1)
      const [frames, options] = animate.mock.calls[0] as unknown as [Array<{ clipPath?: string }>, { duration?: number; easing?: string }]
      expect(frames[0].clipPath).toMatch(/^inset\(100px \d+px \d+px 200px round 20px\)$/)
      expect(frames[1].clipPath).toBe('inset(0px 0px 0px 0px round 0px)')
      expect(options.duration).toBe(1120)
      expect(options.easing).toBe('cubic-bezier(.16, 1, .3, 1)')
    } finally {
      if (original === undefined) delete proto.animate
      else proto.animate = original
    }
  })

  it('paints no surrounding chrome once the report is open', () => {
    const t = makeT('zh')
    render(<AnnualReview data={sampleAnnual()} lang="zh" t={t} initialTheme="film" reduceMotion={false} version="0.1.2" onClose={() => {}} />)
    const overlay = document.querySelector('.tl-root') as HTMLElement
    for (const selector of ['.tl-topbar', '.tl-bottombar', '.tl-nav', '.tl-progress', '.tl-themes', '.tl-motion-btn']) {
      expect(overlay.querySelector(selector)).toBeNull()
    }
    expect(overlay.getAttribute('data-chrome')).toBeNull()
    expect(overlay.getAttribute('data-immersive')).toBeNull()
    // The start button is part of the scene, not chrome.
    expect(screen.getByRole('button', { name: '开始翻阅' })).toBeTruthy()
  })

  it('writes a roast in the DeepSeek Big Fish voice from the report', () => {
    const t = makeT('zh')
    expect(mascotRoast(sampleAnnual(), t, 'zh')).toContain('夜里 02:00 还在线')
    const low = { ...sampleAnnual(), totals: { ...sampleAnnual().totals, sessions: 1, activeDays: 1 } }
    expect(mascotRoast(low, t, 'zh')).toContain('只冒了 1 个泡')
    expect(mascotRoast(sampleAnnual(), makeT('en'), 'en')).toContain('Still online at 02:00')
  })

  it('shows the year glance and project/support information in settings', async () => {
    installFetch()
    const { plugin } = loadRealClientBundle()
    const { ctx, registrations } = fakeContext()
    plugin.apply(ctx)
    const Settings = registrations.find((entry) => entry.options.name === 'settings.section')!.component
    render(React.createElement(Settings, { ctx }))
    expect(await screen.findByText('年度速览')).toBeTruthy()
    expect(await screen.findByText('最晚还在工作')).toBeTruthy()
    expect(await screen.findByText('最长连续对话')).toBeTruthy()
    expect(await screen.findByText('4 小时 12 分')).toBeTruthy()
    expect(screen.getByText('关于项目')).toBeTruthy()
    expect(screen.getByText('QQ 交流群：1134419871')).toBeTruthy()
    expect(screen.getByRole('link', { name: /GitHub 主页/ })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '检查更新' }))
    expect(await screen.findByText('已是最新版本。')).toBeTruthy()
  })
})

describe('report exports', () => {
  it('builds a local Markdown report with localized headings', () => {
    const data = sampleAnnual()
    const markdown = buildMarkdown(data, 'zh', makeT('zh'), '0.1.0')
    expect(markdown).toContain('# 2026 年度报告')
    expect(markdown).toContain('对话数: 96')
    expect(markdown).toContain('交付的文件')
    expect(markdown).toContain('2026 年 11 月 7 日，02:00 还在')
    expect(markdown).toContain('白昼工程师')
    expect(markdown).toContain('数据只在本机计算并保存在本机 · DSH 年度报告 0.1.0')

    const english = buildMarkdown(data, 'en', makeT('en'), '0.1.0')
    expect(english).toContain('# 2026 in review')
    expect(english).toContain('Conversations: 96')
    expect(english).toContain('Daylight engineer')
  })

  it('builds a three-line share text', () => {
    const text = shareTextFor(sampleAnnual(), 'zh', makeT('zh'))
    expect(text.split('\n')).toHaveLength(3)
    expect(text).toContain('我的 2026 DSH 年度报告')
    expect(text).toContain('年度人格：白昼工程师')
    expect(text).toContain('你有一份年度报告待查收')
  })
})
