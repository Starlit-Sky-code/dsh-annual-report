import { useEffect, useRef, useState } from 'react'

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (): void => setReduced(query.matches)
    query.addEventListener?.('change', listener)
    return () => query.removeEventListener?.('change', listener)
  }, [])
  return reduced
}

/** Ease-out cubic count-up; returns the final value immediately when animations are skipped. */
export function useCountUp(target: number, duration = 800, skip = false, delay = 0): number {
  const [value, setValue] = useState(skip ? target : 0)
  const frameRef = useRef<number | undefined>(undefined)
  useEffect(() => {
    if (skip || typeof requestAnimationFrame !== 'function') {
      setValue(target)
      return
    }
    let cancelled = false
    let raf = 0
    const timer = setTimeout(() => {
      const start = performance.now()
      const ease = (t: number): number => 1 - Math.pow(1 - t, 3)
      const tick = (now: number): void => {
        if (cancelled) return
        const progress = Math.min(1, (now - start) / Math.max(1, duration))
        setValue(Number.isFinite(target) ? target * ease(progress) : 0)
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      cancelled = true
      clearTimeout(timer)
      if (raf) cancelAnimationFrame(raf)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [target, duration, skip, delay])
  return skip ? target : value
}

/** Pointer-driven 3D tilt for cards; disabled for touch and reduced-motion users. */
export function useTilt(maxDegrees = 6): {
  ref: React.RefObject<HTMLDivElement>
  handlers: {
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => void
    onPointerLeave: () => void
  }
} {
  const ref = useRef<HTMLDivElement>(null)
  const handlers = {
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>): void => {
      const node = ref.current
      if (!node) return
      if (event.pointerType === 'touch') return
      const rect = node.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      node.style.setProperty('--tl-tilt-x', `${(-py * maxDegrees * 2).toFixed(2)}deg`)
      node.style.setProperty('--tl-tilt-y', `${(px * maxDegrees * 2).toFixed(2)}deg`)
      node.style.setProperty('--tl-mx', `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`)
      node.style.setProperty('--tl-my', `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`)
    },
    onPointerLeave: (): void => {
      const node = ref.current
      if (!node) return
      node.style.setProperty('--tl-tilt-x', '0deg')
      node.style.setProperty('--tl-tilt-y', '0deg')
      node.style.setProperty('--tl-mx', '50%')
      node.style.setProperty('--tl-my', '50%')
    },
  }
  return { ref, handlers }
}

export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(timer)
  }, [intervalMs])
  return now
}
