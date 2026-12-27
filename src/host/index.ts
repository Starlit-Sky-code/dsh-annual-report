import { migrateLegacyDataDir, resolveDataDir, Store } from './store.ts'
import { JobQueue } from './job-queue.ts'
import { AnnualService } from './annual-service.ts'
import { createThreadlineRouter, installedVersion } from './http.ts'

/** Minimal structural view of the Cordis context this Host plugin needs. */
export interface HostContext {
  get(name: string): any
  inject(deps: string[], callback: (ctx: any) => void): void
  effect(fn: () => (() => void) | void, label?: string): void
  on?(event: string, listener: (...args: any[]) => any): () => void
}

export interface ThreadlineHostConfig {
  dataDir?: string
}

/**
 * Host entry of dsh-annual-report: registers the local HTTP routes the Web client calls.
 * All statistics are computed locally; no network request is made by this half.
 */
export function apply(ctx: HostContext, config?: ThreadlineHostConfig): void {
  migrateLegacyDataDir(process.env, config?.dataDir)
  const store = new Store(resolveDataDir(process.env, config?.dataDir))
  const jobs = new JobQueue(store)
  const annual = new AnnualService({
    store,
    jobs,
    query: () => ctx.get('sessionQuery'),
    persistence: () => ctx.get('sessionPersistence'),
  })

  ctx.inject(['webServer'], (webCtx: any) => {
    const router = createThreadlineRouter({
      store,
      annual,
      jobs,
      version: installedVersion,
    })
    webCtx.effect(() => webCtx.webServer.register(router.route), 'dsh-annual-report: routes')
  })
}
