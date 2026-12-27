export type CardEnterDirection = 'left' | 'right' | 'up' | 'down' | 'zoom' | 'tilt'

/**
 * Deterministic directions per card slot. Adjacent cards always differ, and
 * each scene starts from a different part of the cycle, so a view never reads
 * as a single repeated fade-up.
 */
const PATTERNS: Record<string, CardEnterDirection[]> = {
  home: ['up', 'right', 'left', 'down', 'zoom', 'up', 'left', 'right', 'down'],
  numbers: ['up', 'right', 'zoom', 'left', 'down', 'right', 'up'],
  timeline: ['left', 'up', 'down', 'right', 'zoom'],
  achievements: ['left', 'up', 'zoom', 'right', 'down', 'tilt', 'left'],
  records: ['left', 'down', 'right', 'up', 'zoom'],
  tools: ['left', 'right', 'up', 'down', 'zoom', 'tilt'],
}

export function cardEnter(scene: keyof typeof PATTERNS, index: number): CardEnterDirection {
  const pattern = PATTERNS[scene] || PATTERNS.home
  return pattern[((index % pattern.length) + pattern.length) % pattern.length]
}
