import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { clamp01, smooth } from '../../scenes.js'

export default function OverlayCameraRig({ progressRef, pointerRef }) {
  const desired = useRef(new Vector3(0, 2.2, 13))
  const target = useRef(new Vector3(0, 1.1, -14))
  const mouse = useRef({ x: 0, y: 0 })

  useFrame(({ camera }) => {
    const p = clamp01(progressRef.current || 0)
    const drift = smooth(0, 1, p)
    const m = mouse.current
    const px = pointerRef.current?.x ?? 0
    const py = pointerRef.current?.y ?? 0

    m.x += (px - m.x) * 0.06
    m.y += (py - m.y) * 0.06

    desired.current.set(
      -2.4 + drift * 4.8 + m.x * 0.45,
      2.15 + Math.sin(drift * Math.PI) * 1.3 + drift * 2.2 - m.y * 0.28,
      13.5 - drift * 6.8,
    )
    target.current.set(
      m.x * 0.55,
      1.1 + smooth(0.18, 0.7, p) * 0.95 - m.y * 0.18,
      -13.5 - drift * 4.2,
    )

    camera.position.lerp(desired.current, 0.08)
    camera.lookAt(target.current)
  })

  return null
}
