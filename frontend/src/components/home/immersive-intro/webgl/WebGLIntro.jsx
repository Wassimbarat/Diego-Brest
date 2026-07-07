import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ACESFilmicToneMapping } from 'three'
import OverlayCameraRig from './scene/OverlayCameraRig.jsx'
import BrandBridge from './scene/BrandBridge.jsx'

function FirstFrameNotifier({ onReady }) {
  const fired = useRef(false)
  useFrame(() => {
    if (!fired.current) {
      fired.current = true
      onReady()
    }
  })
  return null
}

function ContextLossGuard({ onContextLost }) {
  const gl = useThree((s) => s.gl)
  useEffect(() => {
    const canvas = gl.domElement
    const handle = () => onContextLost()
    canvas.addEventListener('webglcontextlost', handle)
    return () => canvas.removeEventListener('webglcontextlost', handle)
  }, [gl, onContextLost])
  return null
}

export default function WebGLIntro({ progressRef, pointerRef, visible, onReady, onContextLost }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={visible ? 'always' : 'never'}
      camera={{ fov: 55, near: 0.1, far: 400, position: [0, 2.2, 16] }}
      gl={{
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        stencil: false,
        powerPreference: 'high-performance',
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <FirstFrameNotifier onReady={onReady} />
      <ContextLossGuard onContextLost={onContextLost} />
      <OverlayCameraRig progressRef={progressRef} pointerRef={pointerRef} />
      <BrandBridge progressRef={progressRef} pointerRef={pointerRef} />
    </Canvas>
  )
}
