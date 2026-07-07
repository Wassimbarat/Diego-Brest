
function probeWebGL2() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export function shouldUseWebGL() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return { use: false, reason: 'no-window' }
  }

  const override = new URLSearchParams(window.location.search).get('intro')
  if (override === 'css') {
    return { use: false, reason: 'override-css' }
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { use: false, reason: 'reduced-motion' }
  }
  if (!probeWebGL2()) return { use: false, reason: 'no-webgl2' }

  return { use: true, reason: override === '3d' ? 'override-3d' : 'default-3d' }
}
