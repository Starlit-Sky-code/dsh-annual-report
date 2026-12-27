import { useEffect, useState } from 'react'
import type { Settings } from '../shared/types.ts'
import type { Lang } from './strings.ts'

export interface HostLocale {
  getLocale?: () => { active?: string; readonly revision?: number }
  subscribe?: (listener: () => void) => () => void
}

export function isZhLocale(active: string | undefined): boolean {
  return /^zh/i.test(String(active || ''))
}

/** Resolve the plugin display language from its own setting and the host locale. */
export function resolveLang(setting: Settings['lang'] | undefined, hostActive: string | undefined): Lang {
  if (setting === 'zh-CN') return 'zh'
  if (setting === 'en-US') return 'en'
  return isZhLocale(hostActive) ? 'zh' : 'en'
}

export function useHostLocale(locale: HostLocale | undefined): string {
  const read = (): string => {
    try {
      return locale?.getLocale?.()?.active || ''
    } catch {
      return ''
    }
  }
  const [active, setActive] = useState<string>(read)
  useEffect(() => {
    if (!locale?.subscribe) return
    let unsubscribe: (() => void) | undefined
    try {
      unsubscribe = locale.subscribe(() => setActive(read()))
    } catch {
      /* locale service optional */
    }
    return () => {
      try {
        unsubscribe?.()
      } catch {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale])
  return active
}
