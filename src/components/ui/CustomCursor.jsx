import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const mX = useMotionValue(-100)
  const mY = useMotionValue(-100)
  const [hov, setHov] = useState(false)
  const [click, setClick] = useState(false)

  const rX = useSpring(mX, { stiffness: 85, damping: 18, mass: 0.9 })
  const rY = useSpring(mY, { stiffness: 85, damping: 18, mass: 0.9 })

  useEffect(() => {
    const move = (e) => {
      mX.set(e.clientX)
      mY.set(e.clientY)
      const el = document.elementFromPoint(e.clientX, e.clientY)
      setHov(!!(el?.closest('button, a, [data-hover], input, select')))
    }
    const down = () => setClick(true)
    const up = () => setClick(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  return (
    <>
      {/* Outer ring — spring lag */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border"
        style={{ x: rX, y: rY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width:  click ? 18 : hov ? 56 : 30,
          height: click ? 18 : hov ? 56 : 30,
          borderColor: hov ? 'rgba(252,61,33,0.9)' : 'rgba(252,61,33,0.45)',
          background:  hov ? 'rgba(252,61,33,0.07)' : 'transparent',
          scale: click ? 0.85 : 1,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      />

      {/* Inner dot — instant */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-[#FC3D21]"
        style={{
          x: mX, y: mY,
          translateX: '-50%', translateY: '-50%',
          width: 5, height: 5,
        }}
        animate={{ scale: click ? 0.4 : hov ? 0 : 1, opacity: hov ? 0 : 1 }}
        transition={{ duration: 0.1 }}
      />

      {/* Crosshair lines when hovering */}
      {hov && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9997]"
          style={{ x: rX, y: rY, translateX: '-50%', translateY: '-50%' }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute" style={{ width: 1, height: 10, background: 'rgba(252,61,33,0.6)', left: '50%', top: -14 }} />
          <div className="absolute" style={{ width: 1, height: 10, background: 'rgba(252,61,33,0.6)', left: '50%', bottom: -14 }} />
          <div className="absolute" style={{ height: 1, width: 10, background: 'rgba(252,61,33,0.6)', top: '50%', left: -14 }} />
          <div className="absolute" style={{ height: 1, width: 10, background: 'rgba(252,61,33,0.6)', top: '50%', right: -14 }} />
        </motion.div>
      )}
    </>
  )
}
