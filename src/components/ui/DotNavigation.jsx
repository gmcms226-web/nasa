import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

const SECTIONS = [
  { id: 'hero',     label: 'Jupiter' },
  { id: 'orbital',  label: 'Orbital' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'planets',  label: 'Planets' },
  { id: 'news',     label: 'News' },
  { id: 'stats',    label: 'Data' },
]

export default function DotNavigation() {
  const [active, setActive] = useState('hero')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio >= 0.4) {
            setActive(e.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(el, { duration: 1.4, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 items-end"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
    >
      {SECTIONS.map(s => {
        const isActive = active === s.id
        return (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className="group flex items-center gap-2"
          >
            {/* Label */}
            <span
              className="text-[9px] font-orbitron tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: isActive ? '#FC3D21' : 'rgba(255,255,255,0.4)' }}
            >
              {s.label}
            </span>
            {/* Dot */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{
                  width: isActive ? 20 : 6,
                  height: isActive ? 3 : 6,
                  borderRadius: isActive ? 2 : 9999,
                }}
                transition={{ duration: 0.3 }}
                style={{ backgroundColor: isActive ? '#FC3D21' : 'rgba(255,255,255,0.2)' }}
              />
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ backgroundColor: '#FC3D21' }}
                />
              )}
            </div>
          </button>
        )
      })}
    </motion.nav>
  )
}
