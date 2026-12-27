import { randomBytes } from 'node:crypto'
import type { JobState } from '../shared/types.ts'
import type { Store } from './store.ts'

export interface JobContext {
  update(progress: number, meta?: Record<string, unknown>): void
  readonly signal: AbortSignal
}

export type JobRunner = (ctx: JobContext) => Promise<Record<string, unknown> | void>

export interface SubmitOptions {
  type?: JobState['type']
  timeoutMs?: number
  meta?: Record<string, unknown>
}

export function newJobId(now: number = Date.now()): string {
  return `job_${now}_${randomBytes(4).toString('hex')}`
}

/**
 * One-at-a-time local job queue. Job documents live in cache/jobs/ so a restart can
 * report interrupted work instead of silently losing it.
 */
export class JobQueue {
  private chain: Promise<void> = Promise.resolve()
  private jobs = new Map<string, JobState>()
  private aborters = new Map<string, AbortController>()
  private queuedCancelled = new Set<string>()
  private runners = new Map<string, JobRunner>()
  private loaded = false

  constructor(private readonly store: Store) {}

  async init(): Promise<void> {
    if (this.loaded) return
    this.loaded = true
    const names = await this.store.listDir('cache', 'jobs')
    for (const name of names) {
      if (!name.endsWith('.json')) continue
      const job = await this.store.readJson<JobState | undefined>(undefined, 'cache', 'jobs', name)
      if (!job || !job.id) continue
      if (job.status === 'running' || job.status === 'queued') {
        job.status = 'failed'
        job.error = { code: 'INTERRUPTED', message: 'DSH restarted while this job was running.' }
        job.updatedAt = new Date().toISOString()
        await this.store.writeJson(job, 'cache', 'jobs', `${job.id}.json`)
      }
      this.jobs.set(job.id, job)
    }
  }

  async submit(type: JobState['type'], runner: JobRunner, options: SubmitOptions = {}): Promise<JobState> {
    await this.init()
    const now = new Date().toISOString()
    const job: JobState = {
      id: newJobId(),
      type: options.type || type,
      status: 'queued',
      progress: 0,
      createdAt: now,
      updatedAt: now,
      error: null,
      meta: options.meta || {},
    }
    this.jobs.set(job.id, job)
    this.runners.set(job.id, runner)
    await this.persist(job)
    const timeoutMs = options.timeoutMs ?? 120_000
    this.chain = this.chain.then(() => this.run(job, runner, timeoutMs)).catch(() => {})
    return { ...job }
  }

  private async run(job: JobState, runner: JobRunner, timeoutMs: number): Promise<void> {
    if (this.queuedCancelled.has(job.id)) {
      job.status = 'canceled'
      job.updatedAt = new Date().toISOString()
      await this.persist(job)
      return
    }
    const aborter = new AbortController()
    this.aborters.set(job.id, aborter)
    const timer = setTimeout(() => {
      aborter.abort()
      job.error = job.error || { code: 'TIMEOUT', message: 'The job exceeded its time limit.' }
    }, timeoutMs)
    timer.unref?.()
    job.status = 'running'
    job.updatedAt = new Date().toISOString()
    await this.persist(job)
    const context: JobContext = {
      signal: aborter.signal,
      update: (progress, meta) => {
        const pct = Math.max(0, Math.min(100, Math.round(progress)))
        if (pct === job.progress && !meta) return
        job.progress = pct
        if (meta) job.meta = { ...(job.meta || {}), ...meta }
        job.updatedAt = new Date().toISOString()
        void this.persist(job)
      },
    }
    try {
      const result = await runner(context)
      if (aborter.signal.aborted) {
        job.status = 'canceled'
        job.error = job.error || { code: 'CANCELED', message: 'The job was canceled.' }
      } else {
        job.status = 'succeeded'
        job.progress = 100
        if (result) job.meta = { ...(job.meta || {}), result }
        job.error = null
      }
    } catch (error) {
      if (aborter.signal.aborted) {
        job.status = 'canceled'
        job.error = job.error || { code: 'CANCELED', message: 'The job was canceled.' }
      } else {
        job.status = 'failed'
        const err = error as { code?: string; message?: string }
        job.error = { code: err?.code || 'JOB_FAILED', message: err?.message || String(error) }
      }
    } finally {
      clearTimeout(timer)
      this.aborters.delete(job.id)
      this.runners.delete(job.id)
      job.updatedAt = new Date().toISOString()
      await this.persist(job)
    }
  }

  async get(id: string): Promise<JobState | undefined> {
    await this.init()
    const live = this.jobs.get(id)
    if (live) return { ...live }
    const stored = await this.store.readJson<JobState | undefined>(undefined, 'cache', 'jobs', `${id}.json`)
    return stored
  }

  async cancel(id: string): Promise<boolean> {
    await this.init()
    const job = this.jobs.get(id)
    if (!job) return false
    if (job.status === 'queued') {
      this.queuedCancelled.add(id)
      job.status = 'canceled'
      job.error = { code: 'CANCELED', message: 'The job was canceled.' }
      job.updatedAt = new Date().toISOString()
      await this.persist(job)
      return true
    }
    if (job.status === 'running') {
      const aborter = this.aborters.get(id)
      aborter?.abort(new Error('Canceled by user'))
      return true
    }
    return false
  }

  async list(limit = 20): Promise<JobState[]> {
    await this.init()
    return Array.from(this.jobs.values())
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
      .slice(0, limit)
      .map((job) => ({ ...job }))
  }

  private async persist(job: JobState): Promise<void> {
    try {
      await this.store.writeJson(job, 'cache', 'jobs', `${job.id}.json`)
    } catch {
      /* job state persistence is best-effort; the live answer still returns */
    }
  }
}
