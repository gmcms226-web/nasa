import { useEffect, useRef } from 'react'

export default function GrainOverlay() {
  const ref = useRef()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const W = 300, H = 300
    canvas.width = W
    canvas.height = H
    let raf
    let tick = 0

    function draw() {
      tick++
      if (tick % 3 === 0) {
        const img = ctx.createImageData(W, H)
        const d = img.data
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255 | 0
          d[i] = d[i + 1] = d[i + 2] = v
          d[i + 3] = 20
        }
        ctx.putImageData(img, 0, 0)
      }
      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: 9988,
        width: '100%',
        height: '100%',
        opacity: 0.055,
        mixBlendMode: 'overlay',
      }}
    />
  )
}
