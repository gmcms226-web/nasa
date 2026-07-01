import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import TiltCard from '../ui/TiltCard'
import ScrollMarquee from '../ui/ScrollMarquee'

const MISSIONS = [
  {
    id: 'artemis',
    name: 'Artemis Program',
    tagline: 'Return to the Moon',
    status: 'ACTIVE',
    year: '2024–2026',
    desc: 'Humanity\'s return to the lunar surface. Artemis will land the first woman and first person of color on the Moon, paving the way for Mars.',
    color: '#FC3D21',
    accent: '#ff6b4a',
    icon: '🌕',
    number: '01',
  },
  {
    id: 'webb',
    name: 'James Webb Telescope',
    tagline: 'Eyes on the Early Universe',
    status: 'ACTIVE',
    year: '2021–∞',
    desc: 'The most powerful space telescope ever built, observing light from the first galaxies formed after the Big Bang, 13.5 billion years ago.',
    color: '#0B3D91',
    accent: '#4a7aff',
    icon: '🔭',
    number: '02',
  },
  {
    id: 'perseverance',
    name: 'Mars Perseverance',
    tagline: 'Searching for Ancient Life',
    status: 'ACTIVE',
    year: '2021–∞',
    desc: 'Rover exploring Jezero Crater on Mars, collecting rock and sediment samples to be returned to Earth. First powered flight on another planet.',
    color: '#8B1A1A',
    accent: '#dc2626',
    icon: '🔴',
    number: '03',
  },
  {
    id: 'parker',
    name: 'Parker Solar Probe',
    tagline: 'Touching the Sun',
    status: 'ACTIVE',
    year: '2018–2025',
    desc: 'The fastest human-made object, flying through the Sun\'s outer atmosphere to unlock the mysteries of our star\'s corona and solar wind.',
    color: '#92400e',
    accent: '#f59e0b',
    icon: '☀️',
    number: '04',
  },
  {
    id: 'dart',
    name: 'DART Mission',
    tagline: 'Planetary Defense',
    status: 'COMPLETED',
    year: '2021–2022',
    desc: 'First ever planetary defense test. Successfully changed the orbit of asteroid Dimorphos by crashing into it at 14,000 mph. Mission accomplished.',
    color: '#1e3a5f',
    accent: '#3b82f6',
    icon: '☄️',
    number: '05',
  },
  {
    id: 'dragonfly',
    name: 'Dragonfly',
    tagline: 'Flying on Titan',
    status: 'UPCOMING',
    year: '2028',
    desc: 'Rotorcraft lander exploring Saturn\'s moon Titan — a world with liquid methane lakes and complex organic chemistry, a billion miles from Earth.',
    color: '#4a1d96',
    accent: '#7c3aed',
    icon: '🪐',
    number: '06',
  },
]

const STATUS_COLORS = {
  ACTIVE: '#22c55e',
  COMPLETED: '#94a3b8',
  UPCOMING: '#f59e0b',
}

function MissionCard({ mission, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard
        intensity={8}
        className="relative w-72 flex-shrink-0 border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm overflow-hidden cursor-pointer group"
      >
        {/* Top accent bar */}
        <div className="h-px w-full" style={{ background: mission.color }} />

        <div className="p-6">
          {/* Number + status */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] font-orbitron text-white/20">{mission.number}</span>
            <div className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[mission.status] }}
              />
              <span
                className="text-[9px] font-orbitron tracking-[0.3em]"
                style={{ color: STATUS_COLORS[mission.status] }}
              >
                {mission.status}
              </span>
            </div>
          </div>

          {/* Icon */}
          <div
            className="w-12 h-12 flex items-center justify-center text-2xl mb-5 rounded-sm"
            style={{ background: `${mission.color}18` }}
          >
            {mission.icon}
          </div>

          {/* Info */}
          <h3 className="font-orbitron font-bold text-white text-sm mb-1 leading-snug">
            {mission.name}
          </h3>
          <p className="text-[10px] font-orbitron tracking-wider mb-4" style={{ color: mission.accent }}>
            {mission.tagline}
          </p>
          <p className="text-white/45 text-xs leading-relaxed mb-6">
            {mission.desc}
          </p>

          {/* Year + arrow */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-white/25">{mission.year}</span>
            <motion.span
              className="text-white/30 text-sm group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
            >
              →
            </motion.span>
          </div>
        </div>

        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${mission.color}14, transparent 60%)`,
          }}
        />
      </TiltCard>
    </motion.div>
  )
}

export default function Missions() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="missions" className="py-28 overflow-hidden bg-[#0a0a0f]">
      {/* Title */}
      <div ref={titleRef} className="max-w-7xl mx-auto px-6 mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[10px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-4"
        >
          Current Operations
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-orbitron font-black text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          ACTIVE
          <br />
          <span className="text-white/20">MISSIONS</span>
        </motion.h2>
      </div>

      {/* Horizontal scroll cards */}
      <div className="flex gap-5 px-6 overflow-x-auto pb-6 scrollbar-none"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          paddingLeft: 'max(1.5rem, calc((100vw - 80rem) / 2))',
          paddingRight: 'max(1.5rem, calc((100vw - 80rem) / 2))',
        }}
      >
        {MISSIONS.map((m, i) => (
          <MissionCard key={m.id} mission={m} index={i} />
        ))}
      </div>

      <div className="mt-16">
        <ScrollMarquee />
        <ScrollMarquee reverse />
      </div>
    </section>
  )
}
