/**
 * Time helpers for the Asia/Shanghai reporting calendar.
 * The PRD fixes the statistics timezone to Asia/Shanghai (UTC+8, no DST).
 */

export const TZ_OFFSET_MS = 8 * 60 * 60 * 1000

export function yearOf(ms: number): number {
  return new Date(ms + TZ_OFFSET_MS).getUTCFullYear()
}

export function monthOf(ms: number): number {
  return new Date(ms + TZ_OFFSET_MS).getUTCMonth() + 1
}

export function dayKeyOf(ms: number): string {
  return new Date(ms + TZ_OFFSET_MS).toISOString().slice(0, 10)
}

export function hourOf(ms: number): number {
  return new Date(ms + TZ_OFFSET_MS).getUTCHours()
}

export function yearBounds(year: number): { fromMs: number; toMs: number } {
  return {
    fromMs: Date.UTC(year, 0, 1) - TZ_OFFSET_MS,
    toMs: Date.UTC(year + 1, 0, 1) - TZ_OFFSET_MS,
  }
}

/** Milliseconds for the first moment of a `YYYY-MM-DD` day in Asia/Shanghai. */
export function dayKeyToMs(dayKey: string): number {
  return Date.parse(`${dayKey}T00:00:00+08:00`)
}

/** Whole-day difference between two day keys, independent of timezone offset. */
export function dayDiff(a: string, b: string): number {
  return Math.round((dayKeyToMs(b) - dayKeyToMs(a)) / 86400000)
}

export function currentYear(now: number = Date.now()): number {
  return yearOf(now)
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}
