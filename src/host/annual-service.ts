import type { AnnualData, JobState, SessionIndexData, SessionSummary } from '../shared/types.ts'
import { currentYear } from '../shared/time.ts'
import { buildSessionIndex, emptyIndex, summariesFromIndex } from './session-source.ts'
import type { SessionPersistenceLike, SessionQueryLike } from './session-source.ts'
import { computeAnnualData } from './stats-engine.ts'
import type { JobContext, JobQueue } from './job-queue.ts'
import type { Store } from './store.ts'

export interface AnnualServiceDeps {
  store: Store
  jobs: JobQueue
  query: () => SessionQueryLike | undefined
  persistence: () => SessionPersistenceLike | undefined
  now?: () => number
}

export const ANNUAL_CACHE_VERSION = 3

export interface AnnualCacheRecord {
  version?: number
  sourceUpdatedAt: string
  data: AnnualData
}

export interface Overview {
  year: number
  currentYear: number
  generated: boolean
  generatedAt?: string
  totals?: AnnualData['totals']
  sessionsIndexed: number
  indexUpdatedAt?: string
  skipped: number
}

export class AnnualService {
  private index: SessionIndexData | undefined
  private readonly now: () => number

  constructor(private readonly deps: AnnualServiceDeps) {
    this.now = deps.now || Date.now
  }

  private async readIndex(): Promise<SessionIndexData> {
    if (this.index) return this.index
    const stored = await this.deps.store.readJson<SessionIndexData | undefined>(undefined, 'cache', 'session-index.json')
    if (stored && stored.version === 1 && stored.sessions) {
      this.index = stored
      return stored
    }
    this.index = emptyIndex(this.now())
    return this.index
  }

  async loadIndex(): Promise<SessionIndexData> {
    return this.readIndex()
  }

  private async refreshIndex(job?: JobContext): Promise<{ index: SessionIndexData; changed: boolean; skipped: number }> {
    const query = this.deps.query()
    if (!query) {
      throw Object.assign(new Error('Session data is not available in this DSH profile.'), { code: 'SESSION_SOURCE_UNAVAILABLE' })
    }
    const previous = await this.readIndex()
    const result = await buildSessionIndex({
      query,
      persistence: this.deps.persistence(),
      previous,
      signal: job?.signal,
      concurrency: 4,
      onProgress: (progress) => {
        const ratio = progress.total > 0 ? progress.scanned / progress.total : 0
        job?.update(Math.round(ratio * 85), {
          scanned: progress.scanned,
          total: progress.total,
          reused: progress.reused,
          stage: 'scan',
        })
      },
    })
    const next = result.index
    next.skipped = result.skipped
    next.scanned = result.scanned
    next.reused = result.reused
    this.index = next
    if (result.changed || next.updatedAt !== previous.updatedAt) {
      await this.deps.store.writeJson(next, 'cache', 'session-index.json')
    }
    return { index: next, changed: result.changed, skipped: result.skipped }
  }

  private annualPath(year: number): [string, string] {
    return ['cache', `annual-${year}.json`]
  }

  async getAnnual(year: number, options: { force?: boolean } = {}): Promise<{ data: AnnualData; cached: boolean }> {
    if (!Number.isInteger(year) || year < 2000 || year > 3000) {
      throw Object.assign(new Error('Invalid year.'), { code: 'INVALID_YEAR' })
    }
    const index = await this.readIndex()
    if (!options.force) {
      const cached = await this.deps.store.readJson<AnnualCacheRecord | undefined>(undefined, ...this.annualPath(year))
      if (cached && cached.version === ANNUAL_CACHE_VERSION && cached.sourceUpdatedAt === index.updatedAt && cached.data) {
        return { data: cached.data, cached: true }
      }
    }
    const data = computeAnnualData(index, { year, now: this.now(), skipped: index.skipped })
    await this.writeAnnual(year, index, data)
    return { data, cached: false }
  }

  private async writeAnnual(year: number, index: SessionIndexData, data: AnnualData): Promise<void> {
    const record: AnnualCacheRecord = { version: ANNUAL_CACHE_VERSION, sourceUpdatedAt: index.updatedAt, data }
    await this.deps.store.writeJson(record, ...this.annualPath(year))
  }

  async summary(year: number): Promise<AnnualData | undefined> {
    const cached = await this.readIndex().then((index) =>
      this.deps.store.readJson<AnnualCacheRecord | undefined>(undefined, ...this.annualPath(year)).then((record) =>
        record && record.sourceUpdatedAt === index.updatedAt ? record.data : undefined,
      ),
    )
    return cached
  }

  async overview(year: number): Promise<Overview> {
    const index = await this.readIndex()
    const data = await this.summary(year)
    const overview: Overview = {
      year,
      currentYear: currentYear(this.now()),
      generated: Boolean(data),
      sessionsIndexed: Object.keys(index.sessions).length,
      indexUpdatedAt: index.updatedAt,
      skipped: index.skipped,
    }
    if (data) {
      overview.generatedAt = data.generatedAt
      overview.totals = data.totals
    }
    return overview
  }

  async generate(year: number, options: { force?: boolean; type?: JobState['type'] } = {}): Promise<JobState> {
    if (!Number.isInteger(year) || year < 2000 || year > 3000) {
      throw Object.assign(new Error('Invalid year.'), { code: 'INVALID_YEAR' })
    }
    const job = await this.deps.jobs.submit(
      options.type || 'annual',
      async (ctx) => {
        const { index, skipped } = await this.refreshIndex(ctx)
        ctx.update(92, { stage: 'stats' })
        const data = computeAnnualData(index, { year, now: this.now(), skipped })
        await this.writeAnnual(year, index, data)
        ctx.update(100, { stage: 'done', scanned: Object.keys(index.sessions).length })
        return { year }
      },
      { meta: { year, stage: 'queued' } },
    )
    return job
  }

  async sessions(): Promise<SessionSummary[]> {
    const index = await this.readIndex()
    return summariesFromIndex(index, this.now())
  }
}
