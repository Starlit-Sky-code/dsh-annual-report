/** Package identity and storage constants. */
export const PLUGIN_ID = 'dsh-annual-report'
export const PLUGIN_NAME = 'dsh-annual-report'
export const PROJECT_AUTHOR = 'StarlitSky'
export const PROJECT_LINKS = {
  github: 'https://github.com/Starlit-Sky-code',
  repo: 'https://github.com/Starlit-Sky-code/dsh-annual-report',
  releases: 'https://github.com/Starlit-Sky-code/dsh-annual-report/releases',
  issues: 'https://github.com/Starlit-Sky-code/dsh-annual-report/issues',
  email: 'the_starlit_sky@qq.com',
  qqGroup: '1134419871',
  markets: [
    { label: 'awesome-dsh-plugin', url: 'https://awesome-dsh-plugin.com/index.json' },
    { label: 'DSHMarket', url: 'https://dshmarket.com/index.json' },
    { label: 'dsh-plugin-catalog', url: 'https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json' },
  ],
} as const
export const API_PREFIX = '/api/annual-report'
export const CLIENT_HEADER = 'x-dsh-annual-report'
export const DATA_DIR_NAME = 'dsh-annual-report'
/** Data directories used before the package rename, migrated on first start. */
export const LEGACY_DATA_DIR_NAMES = ['dsh-threadline'] as const

export const THEMES = ['spatial', 'film', 'terminal', 'endfield', 'brutalism', 'zero'] as const
export type Theme = (typeof THEMES)[number]
export function isThemeId(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value)
}
export const DEFAULT_THEME = 'spatial'
export const DEFAULT_TOKEN_BUDGET = 8000
export const MAX_PLANS = 20
export const REPORT_RETENTION_DEFAULT = 0
export const ANNUAL_EXPORT_WIDTH = 1080
export const BODY_LIMIT_BYTES = 1024 * 1024

export const CONTEXT_PLUGIN_SOURCES = [
  'plugin:thread-summary',
  'plugin:prefs',
  'plugin:project-notes',
] as const

export const CONTEXT_PRESETS = {
  minimal: ['plugin:thread-summary'],
  standard: ['plugin:thread-summary', 'plugin:prefs'],
  full: ['plugin:thread-summary', 'plugin:prefs', 'plugin:project-notes'],
} as const

export const REPORT_MODES = ['fast', 'ai'] as const
export const BASE_PRESET_IDS = ['preset:minimal', 'preset:standard', 'preset:full'] as const

export const INDEX_VERSION = 1
export const SETTINGS_VERSION = 1
