import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  TubeGeometry,
  Vector3,
} from 'three'
import { clamp01, smooth } from '../../scenes.js'

const CYAN = '#38bdf8'
const TEAL = '#2dd4bf'
const AMBER = '#f9a825'
const CORAL = '#ff7a45'
const GOLD = '#f4d58d'

function makeRng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const BRIDGE_POINTS = [
  new Vector3(-7.4, 0.25, -7),
  new Vector3(-4.6, 2.5, -10.5),
  new Vector3(-1.1, 1.35, -14),
  new Vector3(2.7, 3.05, -17.4),
  new Vector3(6.4, 0.65, -21.5),
]

function makeBridgeGeometry(radius) {
  const curve = new CatmullRomCurve3(BRIDGE_POINTS, false, 'centripetal', 0.45)
  return new TubeGeometry(curve, 180, radius, 10, false)
}

function makeDotTexture() {
  const size = 64
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 255, 255, 1)')
  g.addColorStop(0.36, 'rgba(244, 213, 141, 0.75)')
  g.addColorStop(1, 'rgba(244, 213, 141, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new CanvasTexture(c)
}

function BridgeArc({ progressRef }) {
  const group = useRef(null)
  const core = useRef(null)
  const glow = useRef(null)
  const coreGeo = useMemo(() => makeBridgeGeometry(0.026), [])
  const glowGeo = useMemo(() => makeBridgeGeometry(0.09), [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uCyan: { value: new Color(CYAN) },
      uTeal: { value: new Color(TEAL) },
      uAmber: { value: new Color(AMBER) },
      uCoral: { value: new Color(CORAL) },
    }),
    [],
  )

  useFrame(({ clock }) => {
    const p = clamp01(progressRef.current || 0)
    const visible = (0.64 + smooth(0, 0.13, p) * 0.36) * (1 - smooth(0.82, 0.96, p))
    const t = clock.elapsedTime

    uniforms.uTime.value = t
    uniforms.uOpacity.value = visible
    if (core.current) core.current.opacity = 0.58 * visible
    if (glow.current) glow.current.opacity = 0.24 * visible

    if (group.current) {
      group.current.visible = visible > 0.01
      group.current.rotation.y = Math.sin(t * 0.22) * 0.055 + (p - 0.5) * 0.1
      group.current.rotation.z = Math.sin(t * 0.33) * 0.018
      group.current.position.y = Math.sin(t * 0.5) * 0.08
      group.current.scale.setScalar(0.94 + smooth(0.18, 0.72, p) * 0.1)
    }
  })

  return (
    <group ref={group}>
      <mesh geometry={glowGeo}>
        <meshBasicMaterial
          ref={glow}
          color={TEAL}
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
      <mesh geometry={coreGeo}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          uniforms={uniforms}
          vertexShader={ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={ `
            uniform float uTime;
            uniform float uOpacity;
            uniform vec3 uCyan;
            uniform vec3 uTeal;
            uniform vec3 uAmber;
            uniform vec3 uCoral;
            varying vec2 vUv;
            void main() {
              float travel = fract(vUv.x * 2.7 - uTime * 0.18);
              float pulse = smoothstep(0.0, 0.18, travel) * (1.0 - smoothstep(0.42, 1.0, travel));
              float endFade = smoothstep(0.0, 0.1, vUv.x) * (1.0 - smoothstep(0.9, 1.0, vUv.x));
              vec3 cool = mix(uCyan, uTeal, smoothstep(0.0, 0.45, vUv.x));
              vec3 warm = mix(uAmber, uCoral, smoothstep(0.62, 1.0, vUv.x));
              vec3 color = mix(cool, warm, smoothstep(0.48, 1.0, vUv.x));
              float alpha = uOpacity * endFade * (0.42 + pulse * 0.58);
              gl_FragColor = vec4(color, alpha);
            }
          `}
        />
      </mesh>
      <mesh geometry={coreGeo}>
        <meshBasicMaterial
          ref={core}
          color={GOLD}
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

const NODE_POSITIONS = [
  [-7.4, 0.25, -7],
  [-4.6, 2.5, -10.5],
  [-1.1, 1.35, -14],
  [2.7, 3.05, -17.4],
  [6.4, 0.65, -21.5],
]

function BridgeNodes({ progressRef }) {
  const group = useRef(null)
  const mats = useRef([])

  useFrame(({ clock }) => {
    const p = clamp01(progressRef.current || 0)
    const visible = (0.42 + smooth(0.04, 0.2, p) * 0.58) * (1 - smooth(0.82, 0.96, p))
    const t = clock.elapsedTime

    if (group.current) group.current.visible = visible > 0.01
    mats.current.forEach((mat, i) => {
      if (!mat) return
      mat.opacity = visible * (0.34 + Math.sin(t * 1.6 + i * 1.7) * 0.08)
    })
  })

  return (
    <group ref={group}>
      {NODE_POSITIONS.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh scale={0.72 + i * 0.035}>
            <sphereGeometry args={[0.15, 16, 10]} />
            <meshBasicMaterial
              ref={(mat) => {
                mats.current[i] = mat
              }}
              color={i < 2 ? CYAN : i === 2 ? TEAL : AMBER}
              transparent
              opacity={0}
              depthWrite={false}
              blending={AdditiveBlending}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.34, 0.36, 48]} />
            <meshBasicMaterial
              color={i < 2 ? CYAN : AMBER}
              transparent
              opacity={0.2}
              depthWrite={false}
              blending={AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function DepthParticles({ progressRef }) {
  const material = useRef(null)
  const geometry = useMemo(() => {
    const rng = makeRng(42)
    const positions = new Float32Array(190 * 3)
    for (let i = 0; i < 190; i++) {
      positions[i * 3] = (rng() - 0.5) * 18
      positions[i * 3 + 1] = -0.6 + rng() * 7.2
      positions[i * 3 + 2] = -5 - rng() * 24
    }
    const geo = new BufferGeometry()
    const attr = new Float32BufferAttribute(positions, 3)
    attr.setUsage(DynamicDrawUsage)
    geo.setAttribute('position', attr)
    return geo
  }, [])
  const texture = useMemo(makeDotTexture, [])
  const speeds = useMemo(() => {
    const rng = makeRng(99)
    return Float32Array.from({ length: 190 }, () => 0.18 + rng() * 0.52)
  }, [])

  useFrame(({ clock }, delta) => {
    const p = clamp01(progressRef.current || 0)
    const visible = (1 - smooth(0.84, 0.98, p)) * (0.72 + smooth(0, 0.18, p) * 0.28)
    const attr = geometry.attributes.position
    const t = clock.elapsedTime

    for (let i = 0; i < speeds.length; i++) {
      let y = attr.getY(i) + speeds[i] * delta
      if (y > 7.2) y = -0.6
      attr.setY(i, y)
      attr.setX(i, attr.getX(i) + Math.sin(t * 0.22 + i) * 0.0012)
    }
    attr.needsUpdate = true
    if (material.current) material.current.opacity = 0.42 * visible
  })

  return (
    <points geometry={geometry}>
      <pointsMaterial
        ref={material}
        map={texture}
        color={GOLD}
        size={0.22}
        transparent
        opacity={0}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

function SoftRings({ progressRef, pointerRef }) {
  const group = useRef(null)
  const mats = useRef([])

  useFrame(({ clock }) => {
    const p = clamp01(progressRef.current || 0)
    const visible = (0.26 + smooth(0.08, 0.24, p) * 0.74) * (1 - smooth(0.7, 0.92, p))
    const px = pointerRef.current?.x ?? 0
    const py = pointerRef.current?.y ?? 0
    const t = clock.elapsedTime

    if (group.current) {
      group.current.visible = visible > 0.01
      group.current.rotation.x = -0.45 + py * 0.04
      group.current.rotation.y = t * 0.055 + px * 0.08
      group.current.position.y = 1.9 + Math.sin(t * 0.35) * 0.18
    }
    mats.current.forEach((mat, i) => {
      if (mat) mat.opacity = visible * (0.12 - i * 0.025)
    })
  })

  return (
    <group ref={group} position={[0.25, 1.9, -15.5]}>
      {[2.1, 3.05, 4.05].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, i * 0.52]}>
          <ringGeometry args={[radius, radius + 0.018, 96]} />
          <meshBasicMaterial
            ref={(mat) => {
              mats.current[i] = mat
            }}
            color={i === 0 ? CYAN : i === 1 ? TEAL : AMBER}
            transparent
            opacity={0}
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function BrandBridge({ progressRef, pointerRef }) {
  const root = useRef(null)

  useFrame(({ clock }) => {
    const p = clamp01(progressRef.current || 0)
    const t = clock.elapsedTime
    const px = pointerRef.current?.x ?? 0
    const py = pointerRef.current?.y ?? 0

    if (root.current) {
      root.current.rotation.y = px * 0.035 + Math.sin(t * 0.16) * 0.035
      root.current.rotation.x = py * -0.02
      root.current.position.y = -0.15 + smooth(0.25, 0.76, p) * 0.35
    }
  })

  return (
    <group ref={root}>
      <ambientLight intensity={0.45} />
      <BridgeArc progressRef={progressRef} />
      <BridgeNodes progressRef={progressRef} />
      <SoftRings progressRef={progressRef} pointerRef={pointerRef} />
      <DepthParticles progressRef={progressRef} />
    </group>
  )
}
