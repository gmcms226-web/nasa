import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({
  children,
  className = '',
  onClick,
  strength = 0.35,
  tag = 'button',
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    setPos({
      x: (e.clientX - (left + width / 2)) * strength,
      y: (e.clientY - (top + height / 2)) * strength,
    })
  }

  const handleLeave = () => setPos({ x: 0, y: 0 })

  const Tag = motion[tag] || motion.button

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 12, mass: 0.1 }}
    >
      {children}
    </Tag>
  )
}
