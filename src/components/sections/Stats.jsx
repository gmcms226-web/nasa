import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useScramble } from '../../hooks/useScramble'

const STATS = [
  { value: 18,   suffix: '+',    label: 'Active Missions',    sub: 'Across the solar system',  color: '#FC3D21' },
  { value: 66,   suffix: ' YRS', label: 'Space Exploration',  sub: 'Since 1958',               color: '#0B3D91' },
  { value: 2600, suffix: '+',    label: 'Satellites Launched', sub: 'Orbiting Earth & beyond', color: '#c88b3a' },
  { value: 12,   suffix: '',     label: 'Humans on the Moon', sub: 'Apollo program legacy',    color: '#22c55e' },
]

/* Simple eased count-up hook — no external library */
function useCountUp(end, duration = 2.2, started = false) {
  const [count, setCount] = useState(0)
  const rafRef = useRef()

  useEffect(() => {
    if (!started) return
    let startTime = null

    function step(ts) {
      if (!startTime) startTime = ts
      const elapsed = (ts - startTime) / (duration * 1000)
      const progress = Math.min(elapsed, 1)
      const eased = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress
      setCount(Math.floor(eased * end))
      if (progress < 1) rafRef.current = requestAnimationFrame(step)
      else setCount(end)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [end, duration, started])

  return count
}

function StatItem({ stat, index, started }) {
  const count = useCountUp(stat.value, 2.2 + index * 0.15, started)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={started ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center p-8 border border-white/[0.06] bg-white/[0.02] group hover:border-white/20 transition-all duration-500 overflow-hidden"
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none" aria-hidden>
        <span className="font-orbitron font-black" style={{ fontSize: '9rem', color: stat.color }}>
          {stat.value}
        </span>
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px" style={{ background: stat.color }} />

      {/* Counter */}
      <div
        className="font-orbitron font-black mb-2 leading-none tabular-nums"
        style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: stat.color }}
      >
        {started ? count.toLocaleString() : '0'}
        <span className="text-[0.38em] ml-0.5">{stat.suffix}</span>
      </div>

      <h3 className="font-orbitron font-bold text-white text-sm tracking-wider mb-2">{stat.label}</h3>
      <p className="text-white/30 text-xs font-mono">{stat.sub}</p>

      {/* Corner brackets */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/10" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/10" />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${stat.color}0d, transparent 70%)` }}
      />
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [started, setStarted] = useState(false)
  const scrambleNasa    = useScramble('NASA BY THE', { trigger: inView, delay: 100 })
  const scrambleNumbers = useScramble('NUMBERS',    { trigger: inView, delay: 500 })

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setStarted(true), 200)
      return () => clearTimeout(t)
    }
  }, [inView])

  return (
    <section className="relative py-28 bg-[#050816] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(11,61,145,0.12) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-[10px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-4"
          >
            By the Numbers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-orbitron font-black text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            {scrambleNasa}<br />
            <span className="text-white/20">{scrambleNumbers}</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} started={started} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-white/20 text-xs font-orbitron tracking-[0.4em] uppercase">
            Exploring the cosmos for the benefit of all humanity
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-white/10" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#FC3D21]" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-white/10" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
