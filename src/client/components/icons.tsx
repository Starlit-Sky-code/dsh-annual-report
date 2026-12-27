import React from 'react'

export type IconName =
  | 'thread'
  | 'spark'
  | 'file'
  | 'check'
  | 'pen'
  | 'chat'
  | 'folder'
  | 'wrench'
  | 'moon'
  | 'calendar'
  | 'flame'
  | 'clock'
  | 'arrowRight'
  | 'arrowLeft'
  | 'close'
  | 'wind'
  | 'copy'
  | 'download'
  | 'image'
  | 'shield'
  | 'refresh'
  | 'code'
  | 'sparkles'
  | 'message'
  | 'text'
  | 'tokens'
  | 'chart'
  | 'activity'
  | 'hourglass'
  | 'target'
  | 'trophy'
  | 'sun'
  | 'fish'
  | 'trend'
  | 'layers'
  | 'grid'
  | 'arrowUpRight'

const PATHS: Record<IconName, React.ReactNode> = {
  thread: (
    <>
      <path d="M4 8c4-4 8-4 12 0s4 4 8 0" />
      <path d="M4 16c4-4 8-4 12 0s4 4 8 0" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />,
  sparkles: (
    <>
      <path d="M11 4l1.7 4.3L17 10l-4.3 1.7L11 16l-1.7-4.3L5 10l4.3-1.7L11 4z" />
      <path d="M18.5 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </>
  ),
  check: (
    <>
      <path d="M20 6L9 17l-5-5" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </>
  ),
  chat: <path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.8-.8-2.4z" />,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  flame: <path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  wind: <path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </>
  ),
  download: <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />,
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-5-5L5 20" />
    </>
  ),
  shield: <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />,
  refresh: <path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6" />,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  message: (
    <>
      <path d="M4 5h12a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9l-5 3v-3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" />
      <path d="M8 9h8M8 12h4" />
    </>
  ),
  text: (
    <>
      <path d="M5 5V3h14v2M12 3v18M9 21h6" />
      <path d="M7 11h10M7 15h6" />
    </>
  ),
  tokens: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  chart: (
    <>
      <path d="M5 20V11M12 20V4M19 20v-6" />
      <path d="M3 20h18" />
    </>
  ),
  activity: <path d="M3 12h4l2-7 4 14 2-7h6" />,
  hourglass: <path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v4a4 4 0 0 1-8 0z" />
      <path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 12v5M8 21h8M9 17h6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  fish: (
    <>
      <path d="M3 12c3-5 8-6 12-3 1.5 1 2.5 2.1 4 3-1.5 .9-2.5 2-4 3-4 3-9 2-12-3z" />
      <path d="M19 9l2-2v10l-2-2" />
      <circle cx="8" cy="12" r=".8" fill="currentColor" stroke="none" />
    </>
  ),
  trend: (
    <>
      <path d="M4 17l6-6 4 4 6-8" />
      <path d="M15 7h5v5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17l9 5 9-5" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  arrowUpRight: <path d="M7 17L17 7M9 7h8v8" />,
}

export function Icon({ name, size = 18, strokeWidth = 1.6, className }: { name: IconName; size?: number; strokeWidth?: number; className?: string }): React.ReactElement {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}

/** Sidebar navigation glyph. */
export function ThreadlineGlyph({ size = 18, active = false }: { size?: number; active?: boolean }): React.ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 8c3-3 5.5-3 8 0s5 3 8 0"
        stroke="currentColor"
        strokeWidth={active ? 1.9 : 1.6}
        strokeLinecap="round"
      />
      <path d="M4 12c3-3 5.5-3 8 0s5 3 8 0" stroke="currentColor" strokeWidth={active ? 1.9 : 1.6} strokeLinecap="round" opacity="0.7" />
      <path d="M4 16c3-3 5.5-3 8 0s5 3 8 0" stroke="currentColor" strokeWidth={active ? 1.9 : 1.6} strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}
