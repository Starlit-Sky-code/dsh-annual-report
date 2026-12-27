import { promises as fs } from 'node:fs'
import { cpSync, existsSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { randomBytes } from 'node:crypto'
import { DATA_DIR_NAME, LEGACY_DATA_DIR_NAMES, SETTINGS_VERSION, DEFAULT_THEME, isThemeId } from '../shared/constants.ts'
import type { Settings } from '../shared/types.ts'

export function resolveDshHome(env: NodeJS.ProcessEnv = process.env): string {
  return env.DSH_HOME || path.join(os.homedir(), '.dsh')
}

export function resolveDataDir(env: NodeJS.ProcessEnv = process.env, override?: string): string {
  return override || path.join(resolveDshHome(env), 'plugin-data', DATA_DIR_NAME)
}

/**
 * Copy the pre-rename data directory to the new one once. The old directory is
 * left untouched as a backup; an explicit dataDir override opts out.
 */
export function migrateLegacyDataDir(env: NodeJS.ProcessEnv = process.env, override?: string): void {
  if (override) return
  try {
    const target = resolveDataDir(env)
    if (existsSync(target)) return
    const base = path.dirname(target)
    for (const legacyName of LEGACY_DATA_DIR_NAMES) {
      const legacy = path.join(base, legacyName)
      if (legacy === target || !existsSync(legacy)) continue
      cpSync(legacy, target, { recursive: true })
      return
    }
  } catch {
    /* a failed migration falls back to a fresh data directory */
  }
}

/** Settings defaults exactly as the PRD defines them. */
export function defaultSettings(now: number = Date.now()): Settings {
  return {
    version: SETTINGS_VERSION,
    lang: 'auto',
    theme: DEFAULT_THEME,
    reducedMotion: false,
    aiEnabled: false,
    tokenBudget: 8000,
    retentionDays: 0,
    updatedAt: new Date(now).toISOString(),
  }
}

export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue }

/**
 * Local JSON storage rooted at `$DSH_HOME/plugin-data/dsh-annual-report/`.
 * Every write goes through a temp file + rename so a crash never leaves half a file.
 */
export class Store {
  readonly root: string

  constructor(root: string) {
    this.root = root
  }

  pathOf(...parts: string[]): string {
    const target = path.resolve(this.root, ...parts)
    const relative = path.relative(this.root, target)
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      throw new Error(`Refusing to access path outside the plugin data directory: ${target}`)
    }
    return target
  }

  async ensureDir(...parts: string[]): Promise<string> {
    const dir = this.pathOf(...parts)
    await fs.mkdir(dir, { recursive: true })
    return dir
  }

  async exists(...parts: string[]): Promise<boolean> {
    try {
      await fs.access(this.pathOf(...parts))
      return true
    } catch {
      return false
    }
  }

  async readText(...parts: string[]): Promise<string | undefined> {
    try {
      return await fs.readFile(this.pathOf(...parts), 'utf8')
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined
      throw error
    }
  }

  async readJson<T>(fallback: T, ...parts: string[]): Promise<T> {
    const text = await this.readText(...parts)
    if (text === undefined || text.trim() === '') return fallback
    try {
      return JSON.parse(text) as T
    } catch {
      return fallback
    }
  }

  async writeText(text: string, ...parts: string[]): Promise<void> {
    const target = this.pathOf(...parts)
    await fs.mkdir(path.dirname(target), { recursive: true })
    const tmp = `${target}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`
    await fs.writeFile(tmp, text, 'utf8')
    try {
      await fs.rename(tmp, target)
    } catch (error) {
      await fs.rm(tmp, { force: true }).catch(() => {})
      throw error
    }
  }

  async writeJson(value: unknown, ...parts: string[]): Promise<void> {
    await this.writeText(`${JSON.stringify(value, null, 2)}\n`, ...parts)
  }

  async remove(...parts: string[]): Promise<void> {
    await fs.rm(this.pathOf(...parts), { recursive: true, force: true })
  }

  async listDir(...parts: string[]): Promise<string[]> {
    try {
      return await fs.readdir(this.pathOf(...parts))
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
      throw error
    }
  }

  async stat(...parts: string[]): Promise<{ size: number; mtimeMs: number } | undefined> {
    try {
      const info = await fs.stat(this.pathOf(...parts))
      return { size: info.size, mtimeMs: info.mtimeMs }
    } catch {
      return undefined
    }
  }

  /** Directory size in bytes (recursive), for data management UI. */
  async sizeOf(...parts: string[]): Promise<number> {
    const target = this.pathOf(...parts)
    let total = 0
    const walk = async (dir: string): Promise<void> => {
      let entries
      try {
        entries = await fs.readdir(dir, { withFileTypes: true })
      } catch {
        return
      }
      for (const entry of entries) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) await walk(full)
        else if (entry.isFile()) {
          try {
            total += (await fs.stat(full)).size
          } catch {
            /* ignore */
          }
        }
      }
    }
    await walk(target)
    return total
  }
}

export interface SettingsPatch {
  lang?: Settings['lang']
  theme?: Settings['theme']
  reducedMotion?: boolean
  aiEnabled?: boolean
  tokenBudget?: number
  retentionDays?: number
}

export function sanitizeSettingsPatch(patch: unknown): SettingsPatch {
  const out: SettingsPatch = {}
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) return out
  const value = patch as Record<string, unknown>
  if (value.lang === 'auto' || value.lang === 'zh-CN' || value.lang === 'en-US') out.lang = value.lang
  if (isThemeId(value.theme)) out.theme = value.theme
  if (typeof value.reducedMotion === 'boolean') out.reducedMotion = value.reducedMotion
  if (typeof value.aiEnabled === 'boolean') out.aiEnabled = value.aiEnabled
  if (typeof value.tokenBudget === 'number' && Number.isFinite(value.tokenBudget)) {
    out.tokenBudget = Math.min(200_000, Math.max(200, Math.round(value.tokenBudget)))
  }
  if (typeof value.retentionDays === 'number' && Number.isFinite(value.retentionDays)) {
    const days = Math.round(value.retentionDays)
    out.retentionDays = days <= 0 ? 0 : Math.min(3650, days)
  }
  return out
}

export async function readSettings(store: Store): Promise<Settings> {
  const raw = await store.readJson<Partial<Settings> | undefined>(undefined, 'settings.json')
  const base = defaultSettings()
  if (!raw || typeof raw !== 'object') return base
  const theme = isThemeId(raw.theme) ? raw.theme : base.theme
  return {
    ...base,
    ...raw,
    theme,
    version: 1,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
  }
}

export async function writeSettings(store: Store, settings: Settings): Promise<Settings> {
  const next: Settings = { ...settings, version: 1, updatedAt: new Date().toISOString() }
  await store.writeJson(next, 'settings.json')
  return next
}
