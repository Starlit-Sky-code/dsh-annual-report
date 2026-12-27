import type { AnnualData } from '../../../shared/types.ts'
import type { StringKey } from '../../strings.ts'

export type SceneId = 'cover' | 'numbers' | 'months' | 'achievements' | 'records' | 'tools' | 'persona' | 'closing'

export const SCENE_LABEL_KEYS: Record<SceneId, StringKey> = {
  cover: 'scene.cover',
  numbers: 'scene.numbers',
  months: 'scene.months',
  achievements: 'scene.achievements',
  records: 'scene.records',
  tools: 'scene.tools',
  persona: 'scene.persona',
  closing: 'scene.closing',
}

export function sceneIdsFor(data: AnnualData): SceneId[] {
  const hasRecords = Boolean(
    data.records.longestDay ||
      data.records.latestNight ||
      data.records.longestStreak ||
      data.records.longestSession ||
      (data.topModels.length > 0 && data.records.longestDay === undefined),
  )
  const hasTools = data.topTools.length > 0 || data.topWorkspaces.length > 0 || data.topModels.length > 0
  const list: SceneId[] = ['cover', 'numbers']
  if (data.totals.messages > 0) list.push('months')
  list.push('achievements')
  if (hasRecords) list.push('records')
  if (hasTools) list.push('tools')
  if (data.persona) list.push('persona')
  list.push('closing')
  return list
}
