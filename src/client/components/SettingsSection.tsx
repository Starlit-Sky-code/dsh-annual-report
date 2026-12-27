import React from 'react'
import type { AnnualData, Settings } from '../../shared/types.ts'
import { PROJECT_AUTHOR, PROJECT_LINKS } from '../../shared/constants.ts'
import { api } from '../api.ts'
import { STYLES } from '../styles.ts'
import { formatDuration, formatNumber, formatShortDate, pad2 } from '../format.ts'
import { makeT } from '../strings.ts'
import { resolveLang, useHostLocale } from '../locale.ts'

export interface SettingsSectionProps {
  ctx: { get(name: string): any }
}

const THEMES: Array<{ id: Settings['theme']; key: 'theme.film' | 'theme.terminal' | 'theme.endfield' | 'theme.brutalism' | 'theme.spatial' | 'theme.zero' }> = [
  { id: 'spatial', key: 'theme.spatial' },
  { id: 'film', key: 'theme.film' },
  { id: 'terminal', key: 'theme.terminal' },
  { id: 'endfield', key: 'theme.endfield' },
  { id: 'brutalism', key: 'theme.brutalism' },
  { id: 'zero', key: 'theme.zero' },
]

interface OverviewInfo {
  year: number
  currentYear?: number
  generated: boolean
  generatedAt?: string
  sessionsIndexed?: number
  skipped?: number
}

interface UpdateInfo {
  current: string
  latest: string | null
  updateAvailable: boolean
  url: string
  checkedAt?: string
  error?: string
}

export function SettingsSection({ ctx }: SettingsSectionProps): React.ReactElement {
  const hostActive = useHostLocale(ctx.get('locale'))
  const [settings, setSettings] = React.useState<Settings | null>(null)
  const [version, setVersion] = React.useState('0.1.2')
  const [dataDir, setDataDir] = React.useState('')
  const [annual, setAnnual] = React.useState<AnnualData | null>(null)
  const [saving, setSaving] = React.useState(false)
  const [status, setStatus] = React.useState<'idle' | 'saved' | 'error'>('idle')
  const [error, setError] = React.useState('')
  const [budget, setBudget] = React.useState('8000')
  const [retention, setRetention] = React.useState('0')
  const [updateInfo, setUpdateInfo] = React.useState<UpdateInfo | null>(null)
  const [updateBusy, setUpdateBusy] = React.useState(false)
  const lang = resolveLang(settings?.lang, hostActive)
  const t = React.useMemo(() => makeT(lang), [lang])

  React.useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const year = new Date().getFullYear()
        const [loaded, versionInfo, overview] = await Promise.all([
          api.get<Settings>('/settings'),
          api.get<{ version?: string; dataDir?: string }>('/version').catch(() => null),
          api.get<OverviewInfo>(`/overview?year=${year}`).catch(() => null),
        ])
        if (cancelled) return
        setSettings(loaded)
        setBudget(String(loaded.tokenBudget))
        setRetention(String(loaded.retentionDays))
        if (versionInfo?.version) setVersion(versionInfo.version)
        if (versionInfo?.dataDir) setDataDir(versionInfo.dataDir)
        if (overview?.generated) {
          const response = await api.get<{ data: AnnualData }>(`/annual/${overview.year || year}`).catch(() => null)
          if (!cancelled && response?.data) setAnnual(response.data)
        }
      } catch (err) {
        if (!cancelled) setError((err as Error).message)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const update = (patch: Partial<Settings>): void => {
    setSettings((current) => (current ? { ...current, ...patch } : current))
    setStatus('idle')
  }

  const save = async (extra?: Partial<Settings>): Promise<void> => {
    if (!settings || saving) return
    const tokenBudget = Math.max(200, Math.min(200_000, Math.round(Number(budget) || settings.tokenBudget)))
    const retentionDays = Math.max(0, Math.round(Number(retention) || 0))
    const next = { ...settings, ...extra, tokenBudget, retentionDays }
    setSaving(true)
    try {
      const saved = await api.put<Settings>('/settings', {
        lang: next.lang,
        theme: next.theme,
        reducedMotion: next.reducedMotion,
        aiEnabled: next.aiEnabled,
        tokenBudget: next.tokenBudget,
        retentionDays: next.retentionDays,
      })
      setSettings(saved)
      setBudget(String(saved.tokenBudget))
      setRetention(String(saved.retentionDays))
      setStatus('saved')
      setError('')
    } catch (err) {
      setStatus('error')
      setError((err as Error).message || String(err))
    } finally {
      setSaving(false)
    }
  }

  const checkUpdate = async (): Promise<void> => {
    if (updateBusy) return
    setUpdateBusy(true)
    try {
      setUpdateInfo(await api.get<UpdateInfo>('/update'))
    } catch (err) {
      setUpdateInfo({
        current: version,
        latest: null,
        updateAvailable: false,
        url: 'https://www.npmjs.com/package/dsh-annual-report',
        error: (err as Error).message || String(err),
      })
    } finally {
      setUpdateBusy(false)
    }
  }

  const latestNight = annual?.records.latestNight
  const conversation = annual?.records.longestConversation || annual?.records.longestSession
  const conversationDuration = annual?.records.longestConversation?.durationMs ?? annual?.records.longestSession?.durationMs
  const streak = annual?.records.longestStreak
  const longestDay = annual?.records.longestDay
  const quickCards = [
    {
      label: t('settings.quick.latest'),
      value: latestNight ? `${pad2(latestNight.hour)}:00` : t('settings.quick.none'),
      detail: latestNight ? t('records.night.detail', { date: formatShortDate(latestNight.date, lang), time: `${pad2(latestNight.hour)}:00` }) : '',
    },
    {
      label: t('settings.quick.longest'),
      value: conversation && conversationDuration ? formatDuration(conversationDuration, lang) : t('settings.quick.none'),
      detail: conversation ? conversation.title || conversation.sessionId : '',
    },
    {
      label: t('settings.quick.streak'),
      value: streak ? t('records.days', { n: formatNumber(streak.days, lang) }) : t('settings.quick.none'),
      detail: streak ? t('records.streak.detail', { from: formatShortDate(streak.from, lang), to: formatShortDate(streak.to, lang) }) : '',
    },
    {
      label: t('settings.quick.day'),
      value: longestDay ? `${formatNumber(longestDay.messages, lang)} ${t('records.messagesUnit')}` : t('settings.quick.none'),
      detail: longestDay ? t('records.day.detail', { date: formatShortDate(longestDay.date, lang), n: formatNumber(longestDay.messages, lang) }) : '',
    },
  ]

  const projectLinks: Array<[string, string]> = [
    [t('settings.about.github'), PROJECT_LINKS.github],
    [t('settings.about.repo'), PROJECT_LINKS.repo],
    [t('settings.about.releases'), PROJECT_LINKS.releases],
    [t('settings.about.issues'), PROJECT_LINKS.issues],
    [t('settings.about.email'), `mailto:${PROJECT_LINKS.email}`],
  ]

  return (
    <div className="tl-settings">
      <style>{STYLES}</style>
      <h2>{t('settings.title')}</h2>
      <p className="tl-settings-desc">{t('settings.desc')}</p>
      {!settings ? (
        <p className="tl-settings-status">{t('common.loading')}</p>
      ) : (
        <>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.language')}</p>
            </div>
            <div className="tl-field-control">
              <select className="tl-select" value={settings.lang} onChange={(event) => update({ lang: event.target.value as Settings['lang'] })}>
                <option value="auto">{t('settings.lang.auto')}</option>
                <option value="zh-CN">{t('settings.lang.zh')}</option>
                <option value="en-US">{t('settings.lang.en')}</option>
              </select>
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.theme')}</p>
            </div>
            <div className="tl-field-control">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className="tl-chip-btn"
                  aria-pressed={settings.theme === theme.id}
                  onClick={() => update({ theme: theme.id })}
                >
                  {t(theme.key)}
                </button>
              ))}
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.reducedMotion')}</p>
              <p className="tl-field-help">{t('settings.reducedMotion.desc')}</p>
            </div>
            <div className="tl-field-control">
              <button
                type="button"
                className="tl-switch-btn"
                aria-pressed={settings.reducedMotion}
                onClick={() => update({ reducedMotion: !settings.reducedMotion })}
              >
                {settings.reducedMotion ? 'on' : 'off'}
              </button>
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.aiEnabled')}</p>
              <p className="tl-field-help">{t('settings.aiNote')}</p>
            </div>
            <div className="tl-field-control">
              <button
                type="button"
                className="tl-switch-btn"
                aria-pressed={settings.aiEnabled}
                onClick={() => update({ aiEnabled: !settings.aiEnabled })}
              >
                {settings.aiEnabled ? 'on' : 'off'}
              </button>
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.budget')}</p>
            </div>
            <div className="tl-field-control">
              <input className="tl-input" type="number" min={200} max={200000} step={100} value={budget} onChange={(event) => setBudget(event.target.value)} aria-label={t('settings.budget')} />
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.retention')}</p>
            </div>
            <div className="tl-field-control">
              <input className="tl-input" type="number" min={0} max={3650} step={1} value={retention} onChange={(event) => setRetention(event.target.value)} aria-label={t('settings.retention')} />
            </div>
          </div>
          <div className="tl-field">
            <div>
              <p className="tl-field-label">{t('settings.version')}</p>
              <p className="tl-field-help">{dataDir || '—'}</p>
            </div>
            <div className="tl-field-control">
              <span className="tl-annual-meta">v{version}</span>
              <button type="button" className="tl-btn primary" onClick={() => void save()} disabled={saving}>
                {t('settings.save')}
              </button>
            </div>
          </div>
          {status === 'saved' ? <p className="tl-settings-status">{t('settings.saved')}</p> : null}
          {status === 'error' ? <p className="tl-settings-status error">{t('settings.saveFailed', { message: error })}</p> : null}
          <p className="tl-settings-foot">{t('settings.privacy')}</p>
          {settings ? <p className="tl-settings-foot">{formatNumber(settings.tokenBudget, lang)} tokens · {t('settings.budget')}</p> : null}

          <section className="tl-settings-section" aria-labelledby="tl-quick-title">
            <h3 id="tl-quick-title">{t('settings.quick.title')}</h3>
            <p className="tl-settings-desc">{t('settings.quick.sub')}</p>
            {annual ? (
              <div className="tl-quick-grid">
                {quickCards.map((card) => (
                  <div className="tl-quick-card" key={card.label}>
                    <span className="tl-quick-label">{card.label}</span>
                    <strong className="tl-quick-value">{card.value}</strong>
                    {card.detail ? <span className="tl-quick-detail" title={card.detail}>{card.detail}</span> : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="tl-settings-status">{t('settings.quick.empty')}</p>
            )}
          </section>

          <section className="tl-settings-section" aria-labelledby="tl-about-title">
            <h3 id="tl-about-title">{t('settings.about.title')}</h3>
            <p className="tl-settings-desc">{t('settings.about.sub')}</p>
            <div className="tl-about-grid">
              <div className="tl-about-card">
                <h4>{t('settings.about.main')}</h4>
                <p>{t('settings.about.author', { name: PROJECT_AUTHOR })}</p>
                <p>{t('settings.about.version', { version })}</p>
                <p>{t('settings.about.license')}</p>
                <p>{t('settings.about.emailLine', { email: PROJECT_LINKS.email })}</p>
                <p className="tl-about-credit">{t('settings.about.creditStatement')}</p>
              </div>
              <div className="tl-about-card">
                <h4>{t('settings.about.links')}</h4>
                <ul className="tl-about-links">
                  {projectLinks.map(([label, href]) => (
                    <li key={label}><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="tl-about-grid">
              <div className="tl-about-card">
                <h4>{t('settings.about.updateSection')}</h4>
                <div className="tl-update-row"><span>{t('settings.about.current')}</span><code>{version}</code></div>
                <div className="tl-update-row"><span>{t('settings.about.latest')}</span><code>{updateInfo ? updateInfo.latest || t('settings.quick.none') : t('settings.about.notChecked')}</code></div>
                {updateInfo?.error ? <p className="tl-update-error">{updateInfo.error === 'NOT_PUBLISHED' ? t('settings.about.notPublished') : t('settings.about.updateFailed', { message: updateInfo.error })}</p> : null}
                {updateInfo?.updateAvailable && updateInfo.latest ? (
                  <p className="tl-update-ok">{t('settings.about.updateAvailable', { version: updateInfo.latest })} <a href={updateInfo.url} target="_blank" rel="noreferrer">{t('settings.about.updateLink')} ↗</a></p>
                ) : updateInfo?.latest ? <p className="tl-update-ok">{t('settings.about.upToDate')}</p> : null}
                <button type="button" className="tl-btn primary" onClick={() => void checkUpdate()} disabled={updateBusy}>
                  {updateBusy ? t('settings.about.updating') : t('settings.about.update')}
                </button>
              </div>
              <div className="tl-about-card">
                <h4>{t('settings.about.community')}</h4>
                <p>{t('settings.about.qq', { group: PROJECT_LINKS.qqGroup })}</p>
                <p className="tl-about-subtitle">{t('settings.about.markets')}</p>
                <ul className="tl-about-links">
                  {PROJECT_LINKS.markets.map((market) => (
                    <li key={market.label}><a href={market.url} target="_blank" rel="noreferrer" title={market.url}>{market.label} ↗</a><code className="tl-about-url">{market.url}</code></li>
                  ))}
                </ul>
                <p className="tl-about-hint">{t('settings.about.marketHint')}</p>
              </div>
            </div>
            <p className="tl-settings-foot tl-about-copyright">{t('settings.about.copyright')}</p>
          </section>
        </>
      )}
    </div>
  )
}
