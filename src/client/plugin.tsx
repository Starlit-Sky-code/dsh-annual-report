import React from 'react'
import { ThreadlinePage } from './pages/ThreadlinePage.tsx'
import { SettingsSection } from './components/SettingsSection.tsx'
import { ThreadlineGlyph } from './components/icons.tsx'
import { isZhLocale } from './locale.ts'

export const inject = ['slots']

interface ClientSlotContext {
  slots: any
  get(name: string): any
  effect?(fn: () => (() => void) | void, label?: string): void
}

function NavIcon(props: { size?: number; active?: boolean }): React.ReactElement {
  return <ThreadlineGlyph size={props?.size || 18} active={Boolean(props?.active)} />
}

/**
 * Web client entry: one sidebar page that hosts the annual report experience,
 * plus a settings section. Both halves live in the host's own frame; the annual
 * report itself is a full-screen overlay portalled to the document body.
 */
export function apply(ctx: ClientSlotContext): void {
  const slots = ctx.slots
  const label = (): string => (isZhLocale(ctx.get('locale')?.getLocale?.()?.active) ? 'DSH 年度报告' : 'DSH Annual Report')

  slots.inject('sidebar.panellist', () =>
    slots.register(
      {
        name: 'sidebar.panellist',
        id: 'annual-report',
        order: 40,
        label,
      },
      NavIcon,
    ),
  )

  slots.inject('main', () =>
    slots.register(
      {
        name: 'main',
        key: 'annual-report',
      },
      () => <ThreadlinePage ctx={ctx} />,
    ),
  )

  slots.inject('settings.section', () =>
    slots.register(
      {
        name: 'settings.section',
        id: 'annual-report',
        order: 120,
        label,
      },
      () => <SettingsSection ctx={ctx} />,
    ),
  )

  slots.inject('settings.section.icon', () =>
    slots.register(
      {
        name: 'settings.section.icon',
        id: 'annual-report',
      },
      NavIcon,
    ),
  )
}
