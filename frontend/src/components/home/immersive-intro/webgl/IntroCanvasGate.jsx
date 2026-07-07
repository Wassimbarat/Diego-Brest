import { Component, lazy, memo, Suspense, useCallback, useEffect, useState } from 'react'
import { shouldUseWebGL } from './webglSupport.js'

const WebGLIntro = lazy(() => import('./WebGLIntro.jsx'))

class IntroErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    this.props.onFail?.()
    if (import.meta.env.DEV) console.warn('[intro-3d] fallback CSS :', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function IntroCanvasGate({ trackRef, progressRef, pointerRef, onActiveChange }) {
  const [gate] = useState(() => shouldUseWebGL())
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(true)

  const handleFail = useCallback(() => {
    setFailed(true)
    onActiveChange(false)
  }, [onActiveChange])

  const handleReady = useCallback(() => onActiveChange(true), [onActiveChange])

  useEffect(() => {
    const track = trackRef.current
    if (!gate.use || failed || !track || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '10%' },
    )
    io.observe(track)
    return () => io.disconnect()
  }, [gate.use, failed, trackRef])

  if (!gate.use || failed) {
    if (import.meta.env.DEV && !gate.use) console.info('[intro-3d] desactivee :', gate.reason)
    return null
  }

  return (
    <div className="di-canvas" aria-hidden="true">
      <div className="di-canvas__fade">
        <IntroErrorBoundary onFail={handleFail}>
          <Suspense fallback={null}>
            <WebGLIntro
              progressRef={progressRef}
              pointerRef={pointerRef}
              visible={visible}
              onReady={handleReady}
              onContextLost={handleFail}
            />
          </Suspense>
        </IntroErrorBoundary>
      </div>
    </div>
  )
}

export default memo(IntroCanvasGate)
