import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

export default function TiltCard({ children, className = '', intensity = 12 }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const spring = { stiffness: 280, damping: 25 }
  const rotateX = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), spring)
  const rotateY = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), spring)
  const brightness = useSpring(useTransform(x, [0, 0.5, 1], [0.95, 1.08, 0.95]), spring)

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        rotateX,
        rotateY,
        filter: useTransform(brightness, v => `brightness(${v})`),
        transformStyle: 'preserve-3d',
        perspective: 1200,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  )
}
