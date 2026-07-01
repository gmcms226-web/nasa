import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScramble } from '../../hooks/useScramble'

gsap.registerPlugin(ScrollTrigger)

/* Real-time elapsed days calculator */
function missionDays(launchDate) {
  const launch = new Date(launchDate)
  const now = new Date()
  return Math.floor((now - launch) / (1000 * 60 * 60 * 24))
}

const MISSIONS = [
  {
    id: 'webb',
    name: 'James Webb',
    short: 'JWST',
    launched: '2021-12-25',
    orbitRadius: 68,
    speed: 35,       // seconds per full orbit
    angle: 30,
    color: '#3b82f6',
    distance: '1.5M km (L2)',
    type: 'Space Telescope',
    status: 'NOMINAL',
  },
  {
    id: 'perseverance',
    name: 'Perseverance',
    short: 'MARS-2020',
    launched: '2020-07-30',
    orbitRadius: 112,
    speed: 58,
    angle: 145,
    color: '#e74c3c',
    distance: 'Jezero Crater, Mars',
    type: 'Mars Rover',
    status: 'ACTIVE',
  },
  {
    id: 'parker',
    name: 'Parker Solar',
    short: 'PSP',
    launched: '2018-08-12',
    orbitRadius: 150,
    speed: 22,
    angle: 260,
    color: '#f59e0b',
    distance: '4.5M km from Sun',
    type: 'Heliophysics',
    status: 'ACTIVE',
  },
  {
    id: 'artemis',
    name: 'Artemis Station',
    short: 'GATEWAY',
    launched: '2024-11-15',
    orbitRadius: 192,
    speed: 90,
    angle: 80,
    color: '#FC3D21',
    distance: 'Lunar Orbit',
    type: 'Space Station',
    status: 'ACTIVE',
  },
  {
    id: 'europa',
    name: 'Europa Clipper',
    short: 'CLIPPER',
    launched: '2024-10-14',
    orbitRadius: 236,
    speed: 120,
    angle: 200,
    color: '#8b5cf6',
    distance: 'En route to Jupiter',
    type: 'Planetary Science',
    status: 'CRUISE',
  },
]

/* ── Animated orbit dot ──────────────────── */
function OrbitDot({ mission, cx, cy, isSelected, onSelect }) {
  const dotRef = useRef()
  const angleRef = useRef(mission.angle)
  const rafRef = useRef()

  useEffect(() => {
    const speed = 360 / mission.speed  // degrees per second

    function animate() {
      angleRef.current = (angleRef.current + speed / 60) % 360
      if (dotRef.current) {
        const rad = angleRef.current * (Math.PI / 180)
        const rx = mission.orbitRadius * 1.0
        const ry = mission.orbitRadius * 0.38
        const x = cx + Math.cos(rad) * rx
        const y = cy + Math.sin(rad) * ry
        dotRef.current.setAttribute('cx', x)
        dotRef.current.setAttribute('cy', y)
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [mission, cx, cy])

  return (
    <g onClick={() => onSelect(mission.id)} style={{ cursor: 'pointer' }}>
      {/* Glow */}
      <circle ref={dotRef} r={isSelected ? 9 : 6} fill={mission.color} opacity={0.2} />
      {/* Core dot */}
      <circle ref={dotRef} r={isSelected ? 5 : 3.5} fill={mission.color} />
      {/* Pulse ring when selected */}
      {isSelected && (
        <circle ref={dotRef} r={12} fill="none" stroke={mission.color} strokeWidth="1" opacity={0.5} />
      )}
    </g>
  )
}

/* ── Clock component ─────────────────────── */
function MissionClock({ launched }) {
  const [days, setDays] = useState(missionDays(launched))
  useEffect(() => {
    const id = setInterval(() => setDays(missionDays(launched)), 60000)
    return () => clearInterval(id)
  }, [launched])
  return (
    <span className="font-mono tabular-nums">
      {days.toLocaleString()} SOLS
    </span>
  )
}

export default function OrbitalTimeline() {
  const sectionRef = useRef()
  const svgRef = useRef()
  const inView = useInView(sectionRef, { once: true })
  const [selected, setSelected] = useState('webb')
  const selectedMission = MISSIONS.find(m => m.id === selected)

  const CX = 400, CY = 280  // SVG center
  const scrambleActive   = useScramble('ACTIVE',   { trigger: inView, delay: 300 })
  const scrambleMissions = useScramble('MISSIONS', { trigger: inView, delay: 700 })

  useEffect(() => {
    if (!inView) return
    const ctx = gsap.context(() => {
      /* Stagger in the orbit rings */
      gsap.from('.orbit-ring', {
        scale: 0, opacity: 0,
        transformOrigin: `${CX}px ${CY}px`,
        duration: 1.2, stagger: 0.15, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
      gsap.from('.mission-label', {
        opacity: 0, x: -20, duration: 0.8, stagger: 0.12, delay: 0.6,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
    })
    return () => ctx.revert()
  }, [inView])

  return (
    <section
      ref={sectionRef}
      id="orbital"
      className="relative bg-[#020812] overflow-hidden"
      style={{ height: '100vh' }}
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Radial glow from center */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '50%', top: '52%', transform: 'translate(-50%,-50%)',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(11,61,145,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="h-full flex flex-col lg:flex-row items-stretch">
        {/* ── Left: SVG Orbital Map ── */}
        <div className="flex-1 relative flex items-center justify-center">
          <svg
            ref={svgRef}
            viewBox="0 0 800 560"
            className="w-full h-full max-h-full"
            style={{ maxWidth: 700 }}
          >
            {/* Pulse rings on Earth — SVG animateTransform */}
            <circle cx={CX} cy={CY} r={14} fill="none" stroke="#4285f4" strokeWidth={1} opacity={0}>
              <animate attributeName="r" from="14" to="55" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.5" to="0" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx={CX} cy={CY} r={14} fill="none" stroke="#4285f4" strokeWidth={1} opacity={0}>
              <animate attributeName="r" from="14" to="55" dur="3s" begin="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.5" to="0" dur="3s" begin="1.5s" repeatCount="indefinite" />
            </circle>
            {/* Earth */}
            <circle cx={CX} cy={CY} r={14} fill="#4285f4" opacity={0.9} />
            <circle cx={CX} cy={CY} r={22} fill="#4285f4" opacity={0.15} />
            <circle cx={CX} cy={CY} r={30} fill="#4285f4" opacity={0.06} />
            <text x={CX} y={CY + 42} textAnchor="middle" fill="#4285f4" fontSize="9" fontFamily="monospace" opacity={0.6}>EARTH</text>

            {/* Orbit ellipses */}
            {MISSIONS.map((m) => (
              <ellipse
                key={m.id}
                className="orbit-ring"
                cx={CX} cy={CY}
                rx={m.orbitRadius}
                ry={m.orbitRadius * 0.38}
                fill="none"
                stroke={selected === m.id ? m.color : 'rgba(255,255,255,0.08)'}
                strokeWidth={selected === m.id ? 1 : 0.8}
                strokeDasharray="4 8"
                style={{ transition: 'stroke 0.4s, stroke-width 0.4s' }}
              />
            ))}

            {/* Animated dots */}
            {MISSIONS.map(m => (
              <OrbitDot
                key={m.id}
                mission={m}
                cx={CX} cy={CY}
                isSelected={selected === m.id}
                onSelect={setSelected}
              />
            ))}

            {/* Mission labels (static, near orbit) */}
            {MISSIONS.map((m) => {
              const labelX = CX + m.orbitRadius + 8
              return (
                <g key={`lbl-${m.id}`} className="mission-label" style={{ cursor: 'pointer' }} onClick={() => setSelected(m.id)}>
                  <text
                    x={labelX} y={CY + 4}
                    fill={selected === m.id ? m.color : 'rgba(255,255,255,0.3)'}
                    fontSize="9.5"
                    fontFamily="'Orbitron', monospace"
                    letterSpacing="1.5"
                    style={{ transition: 'fill 0.3s' }}
                  >
                    {m.short}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* ── Right: Mission info ── */}
        <div className="w-full lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-white/[0.06] flex flex-col justify-center px-8 py-8">
          <p className="text-[9px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-6">
            Live Tracking
          </p>
          <h2
            className="font-orbitron font-black text-white mb-1 leading-none"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
          >
            {scrambleActive}
          </h2>
          <h2
            className="font-orbitron font-black text-white/20 mb-8 leading-none"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
          >
            {scrambleMissions}
          </h2>

          {/* Selected mission card */}
          <motion.div
            key={selected}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <div
              className="border p-5 mb-4"
              style={{ borderColor: `${selectedMission.color}30`, background: `${selectedMission.color}08` }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: selectedMission.color }} />
                <span className="text-[9px] font-mono tracking-widest" style={{ color: selectedMission.color }}>
                  {selectedMission.status}
                </span>
              </div>
              <h3 className="font-orbitron font-bold text-white text-lg mb-1">
                {selectedMission.name}
              </h3>
              <p className="text-white/40 text-[10px] mb-4 font-mono">{selectedMission.type}</p>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[9px] text-white/30 font-mono tracking-wider">LOCATION</span>
                  <span className="text-[9px] text-white/60 font-mono">{selectedMission.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[9px] text-white/30 font-mono tracking-wider">MISSION TIME</span>
                  <span className="text-[9px] font-mono" style={{ color: selectedMission.color }}>
                    <MissionClock launched={selectedMission.launched} />
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[9px] text-white/30 font-mono tracking-wider">LAUNCHED</span>
                  <span className="text-[9px] text-white/50 font-mono">{selectedMission.launched}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mission selector list */}
          <div className="space-y-1.5">
            {MISSIONS.map(m => (
              <button
                key={m.id}
                onClick={() => setSelected(m.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left transition-all duration-200"
                style={{
                  background: selected === m.id ? `${m.color}12` : 'transparent',
                  border: `1px solid ${selected === m.id ? `${m.color}40` : 'transparent'}`,
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: m.color }} />
                <span
                  className="text-[10px] font-orbitron tracking-wider"
                  style={{ color: selected === m.id ? m.color : 'rgba(255,255,255,0.35)' }}
                >
                  {m.short}
                </span>
                <span className="text-[9px] font-mono text-white/20 ml-auto">{m.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
