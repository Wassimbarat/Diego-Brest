import { useEffect, useState } from 'react'

export function useInertialProgress(trackRef) {
  const [p, setP] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let target = 0
    let cur = 0
    let raf = 0
    let running = false

    const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)

    const tick = () => {
      const d = target - cur
      cur += d * (reduce ? 1 : 0.09)
      if (Math.abs(d) < 0.00025) {
        cur = target
        running = false
      } else {
        raf = requestAnimationFrame(tick)
      }
      setP(cur)
    }
    const kick = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }
    const measure = () => {
      const rect = track.getBoundingClientRect()
      const total = track.offsetHeight - window.innerHeight
      target = clamp01(-rect.top / (total || 1))
      kick()
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [trackRef])

  return p
}
