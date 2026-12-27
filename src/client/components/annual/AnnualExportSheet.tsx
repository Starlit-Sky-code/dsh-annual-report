import React from 'react'
import type { AnnualData } from '../../../shared/types.ts'
import type { Lang, T } from '../../strings.ts'
import type { ThemeId } from '../../../shared/types.ts'
import { sceneIdsFor } from './scene-list.ts'
import type { SceneId } from './scene-list.ts'
import {
  AchievementsScene,
  ClosingScene,
  CoverScene,
  NumbersScene,
  PersonaScene,
  RecordsScene,
  TimelineScene,
  ToolsScene,
} from './Scenes.tsx'

export interface AnnualExportSheetProps {
  data: AnnualData
  lang: Lang
  t: T
  theme: ThemeId
  uid: string
  version: string
}

export const AnnualExportSheet = React.forwardRef<HTMLDivElement, AnnualExportSheetProps>(function AnnualExportSheet(
  { data, lang, t, theme, uid, version },
  ref,
) {
  const props = { data, lang, t, skip: true, uid }
  const renderScene = (id: SceneId): React.ReactNode => {
    switch (id) {
      case 'cover':
        return <CoverScene {...props} />
      case 'numbers':
        return <NumbersScene {...props} />
      case 'months':
        return <TimelineScene {...props} />
      case 'achievements':
        return <AchievementsScene {...props} />
      case 'records':
        return <RecordsScene {...props} />
      case 'tools':
        return <ToolsScene {...props} />
      case 'persona':
        return <PersonaScene {...props} />
      case 'closing':
        return <ClosingScene {...props} />
      default:
        return <span />
    }
  }
  return (
    <div ref={ref} className="tl-export-root" data-theme={theme} data-skip="1">
      <div className="tl-export-bg" aria-hidden="true" />
      {sceneIdsFor(data).map((id) => (
        <section key={id} className="tl-export-scene" data-scene={id}>
          {renderScene(id)}
        </section>
      ))}
      <div className="tl-export-foot">
        <span>
          {t('app.name')} · {data.year}
        </span>
        <span>{t('closing.privacy', { version })}</span>
      </div>
    </div>
  )
})
