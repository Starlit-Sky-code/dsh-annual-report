import type { Lang } from './strings.ts'

const localeOf = (lang: Lang): string => (lang === 'zh' ? 'zh-CN' : 'en-US')

export function formatNumber(value: number, lang: Lang): string {
  if (!Number.isFinite(value)) return '0'
  return new Intl.NumberFormat(localeOf(lang)).format(Math.round(value))
}

export function compactNumber(value: number, lang: Lang): string {
  if (!Number.isFinite(value)) return '0'
  if (lang === 'zh') {
    if (value >= 100_000_000) return `${(value / 100_000_000).toFixed(1)} 亿`
    if (value >= 10_000) return value >= 1_000_000 ? `${Math.round(value / 10_000)} 万` : `${(value / 10_000).toFixed(1)} 万`
    return formatNumber(value, lang)
  }
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`
  return formatNumber(value, lang)
}

export function formatDate(dayKey: string, lang: Lang): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return dayKey
  const [year, month, day] = dayKey.split('-').map(Number)
  if (lang === 'zh') return `${year} 年 ${month} 月 ${day} 日`
  const date = new Date(Date.UTC(year, month - 1, day))
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date)
}

export function formatShortDate(dayKey: string, lang: Lang): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return dayKey
  const [, month, day] = dayKey.split('-').map(Number)
  if (lang === 'zh') return `${month} 月 ${day} 日`
  const date = new Date(Date.UTC(2000, month - 1, day))
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date)
}

export function formatDateTime(iso: string, lang: Lang): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat(localeOf(lang), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function basename(filePath: string): string {
  const parts = filePath.split(/[\\/]+/).filter(Boolean)
  return parts.length > 0 ? parts[parts.length - 1] : filePath
}

export function formatDuration(ms: number, lang: Lang): string {
  if (!Number.isFinite(ms) || ms <= 0) return lang === 'zh' ? '不到 1 分钟' : '<1 min'
  const minutes = Math.max(1, Math.round(ms / 60000))
  if (minutes < 60) return lang === 'zh' ? `${minutes} 分钟` : `${minutes} min`
  if (minutes >= 1440) {
    const days = Math.floor(minutes / 1440)
    const hours = Math.floor((minutes % 1440) / 60)
    if (lang === 'zh') return hours === 0 ? `${days} 天` : `${days} 天 ${hours} 小时`
    return hours === 0 ? `${days}d` : `${days}d ${hours}h`
  }
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (lang === 'zh') return rest === 0 ? `${hours} 小时` : `${hours} 小时 ${rest} 分`
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/** Deterministic pseudo-random 0..1 for decorative particle placement. */
export function seeded(index: number, salt = 1): number {
  const x = Math.sin((index + 1) * 12.9898 * salt + 78.233) * 43758.5453
  return x - Math.floor(x)
}
