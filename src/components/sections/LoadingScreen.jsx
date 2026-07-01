import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  'INITIALIZING NAVIGATION SYSTEMS',
  'CALIBRATING ATTITUDE CONTROL',
  'LOADING STELLAR CARTOGRAPHY',
  'DEEP SPACE NETWORK HANDSHAKE',
  'CALCULATING ORBITAL MECHANICS',
  'LIFE SUPPORT SYSTEMS NOMINAL',
  'ALL SYSTEMS GO — LAUNCH READY',
]

/* ── Spacecraft SVG ─────────────────────── */
function Spacecraft({ className, style }) {
  return (
    <svg width="220" height="88" viewBox="0 0 220 88" className={className} style={style}>
      {/* Engine plume */}
      <ellipse cx="16" cy="44" rx="16" ry="8" fill="#FC3D21" opacity="0.9" style={{ animation: 'engine-pulse 0.3s ease-in-out infinite' }} />
      <ellipse cx="6" cy="44" rx="24" ry="12" fill="#FF6B00" opacity="0.5" />
      <ellipse cx="-8" cy="44" rx="34" ry="16" fill="#FFB800" opacity="0.2" />
      {/* Engine bell */}
      <path d="M32 32 L18 24 L14 44 L18 64 L32 56" fill="#4b5563" />
      <ellipse cx="18" cy="44" rx="5" ry="3" fill="#FC3D21" />
      {/* Lower delta wing */}
      <path d="M72 52 L52 76 L24 80 L44 54" fill="#374151" />
      {/* Upper delta wing */}
      <path d="M72 36 L52 12 L24 8 L44 34" fill="#374151" />
      {/* Main fuselage */}
      <path d="M44 28 L158 44 L44 60 Q34 58 32 56 L32 32 Q34 30 44 28Z" fill="#9ca3af" />
      {/* Fuselage stripe */}
      <path d="M58 44 L148 44" stroke="#d1d5db" strokeWidth="1" opacity="0.5" />
      <path d="M68 38 L138 38" stroke="#d1d5db" strokeWidth="0.5" opacity="0.3" />
      <path d="M68 50 L138 50" stroke="#d1d5db" strokeWidth="0.5" opacity="0.3" />
      {/* Nose section */}
      <path d="M158 44 Q190 34 202 44 Q190 54 158 44" fill="#e5e7eb" />
      {/* Solar panel top */}
      <rect x="78" y="11" width="58" height="13" rx="1.5" fill="#1d4ed8" opacity="0.9" />
      <line x1="89" y1="11" x2="89" y2="24" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="100" y1="11" x2="100" y2="24" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="111" y1="11" x2="111" y2="24" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="122" y1="11" x2="122" y2="24" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      {/* Solar panel bottom */}
      <rect x="78" y="64" width="58" height="13" rx="1.5" fill="#1d4ed8" opacity="0.9" />
      <line x1="89" y1="64" x2="89" y2="77" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="100" y1="64" x2="100" y2="77" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="111" y1="64" x2="111" y2="77" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      <line x1="122" y1="64" x2="122" y2="77" stroke="#60a5fa" strokeWidth="0.6" opacity="0.6" />
      {/* Cockpit dome */}
      <ellipse cx="183" cy="42" rx="14" ry="9" fill="#93c5fd" opacity="0.75" />
      <ellipse cx="183" cy="42" rx="9" ry="5.5" fill="#bfdbfe" opacity="0.55" />
      <ellipse cx="180" cy="39" rx="3.5" ry="2" fill="white" opacity="0.45" />
      {/* Antenna */}
      <line x1="158" y1="33" x2="162" y2="18" stroke="#9ca3af" strokeWidth="1" />
      <circle cx="162" cy="17" r="2" fill="#FC3D21" />
    </svg>
  )
}

/* ── Earth globe ─────────────────────────── */
function EarthGlobe({ size = 60, glow = false }) {
  return (
    <div
      className="relative rounded-full overflow-hidden flex-shrink-0"
      style={{
        width: size, height: size,
        background: 'radial-gradient(circle at 38% 35%, #2a6ebf 0%, #1a5aa0 45%, #0d3f7a 100%)',
        boxShadow: glow
          ? '0 0 24px rgba(42,110,191,0.7), 0 0 48px rgba(42,110,191,0.3), inset 0 0 20px rgba(0,30,80,0.5)'
          : '0 0 12px rgba(42,110,191,0.5)',
      }}
    >
      {/* Continents */}
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(ellipse 28% 22% at 30% 45%, rgba(34,139,34,0.55) 0%, transparent 100%),
          radial-gradient(ellipse 18% 32% at 40% 68%, rgba(34,139,34,0.45) 0%, transparent 100%),
          radial-gradient(ellipse 35% 25% at 70% 38%, rgba(60,130,60,0.5) 0%, transparent 100%),
          radial-gradient(ellipse 22% 30% at 68% 62%, rgba(180,120,30,0.4) 0%, transparent 100%)
        `,
      }} />
      {/* Cloud layer */}
      <div className="absolute inset-0 rounded-full" style={{
        background: `
          radial-gradient(ellipse 60% 20% at 55% 25%, rgba(255,255,255,0.35) 0%, transparent 100%),
          radial-gradient(ellipse 40% 15% at 25% 65%, rgba(255,255,255,0.25) 0%, transparent 100%)
        `,
      }} />
      {/* Atmosphere rim */}
      <div className="absolute inset-0 rounded-full" style={{
        boxShadow: 'inset -8px -8px 16px rgba(0,30,80,0.6)',
      }} />
      {/* Specular */}
      <div className="absolute top-2 left-3 w-3 h-2 rounded-full bg-white opacity-30" />
    </div>
  )
}

/* ── Star background with mouse parallax ─── */
function Stars({ mx = 0, my = 0 }) {
  const stars = useMemo(() => Array.from({ length: 130 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.3,
    opacity: Math.random() * 0.65 + 0.1,
    delay: Math.random() * 3,
    depth: Math.random() * 0.5 + 0.08,
  })), [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            transform: `translate(${mx * s.depth * 28}px, ${my * s.depth * 28}px)`,
            transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
            animation: `blink ${2.5 + s.delay * 0.8}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* ── Main component ──────────────────────── */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)
  const [phase, setPhase] = useState('loading') // loading | launching
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const rafRef = useRef()
  const startRef = useRef(null)

  /* Mouse parallax */
  useEffect(() => {
    const onMove = (e) => setMouse({
      x: (e.clientX / window.innerWidth  - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const DURATION = 3000

    function tick(ts) {
      if (!startRef.current) startRef.current = ts
      const elapsed = ts - startRef.current
      const p = Math.min(elapsed / DURATION, 1)
      setProgress(p)
      setMsgIdx(Math.min(Math.floor(p * (MESSAGES.length - 1)), MESSAGES.length - 1))

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        // Done loading → launch phase
        setTimeout(() => setPhase('launching'), 300)
        setTimeout(() => {
          onComplete?.()
        }, 1500)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [onComplete])

  const isLaunching = phase === 'launching'
  const pct = Math.round(progress * 100)

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-[#020714] flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
    >
      <Stars mx={mouse.x} my={mouse.y} />

      {/* Scanline */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none z-10"
        style={{
          background: 'rgba(252,61,33,0.07)',
          animation: 'scanline 6s linear infinite',
        }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* ── CENTER PANEL ── */}
      <div className="relative z-10 flex flex-col items-center">
        {/* NASA Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'backOut' }}
          className="mb-8"
        >
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Outer ring */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 96 96">
              <circle cx="48" cy="48" r="44" stroke="#FC3D21" strokeWidth="1" fill="none" opacity="0.3" />
              <circle cx="48" cy="48" r="44" stroke="#FC3D21" strokeWidth="1.5" fill="none"
                strokeDasharray={`${progress * 276.5} 276.5`}
                strokeDashoffset="0"
                style={{ transition: 'stroke-dasharray 0.1s linear', transform: 'rotate(-90deg)', transformOrigin: 'center' }}
              />
            </svg>
            {/* Inner circle */}
            <div className="w-16 h-16 rounded-full border border-[#FC3D21]/30 bg-[#FC3D21]/05 flex items-center justify-center">
              <span className="font-orbitron font-black text-[#FC3D21] text-xl tracking-widest">N</span>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="font-orbitron font-black text-white text-3xl tracking-[0.5em] mb-1">NASA</p>
          <p className="font-orbitron text-white/30 text-[9px] tracking-[0.5em] uppercase">
            Mission Control Center
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="w-80 mb-4"
        >
          <div className="h-px bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#FC3D21]"
              style={{ width: `${pct}%`, transition: 'width 0.1s linear' }}
            />
            {/* Shimmer */}
            <div
              className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              style={{ left: `${pct - 6}%`, transition: 'left 0.1s linear' }}
            />
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-[9px] font-mono text-white/30 tracking-widest">
              MISSION LOAD
            </span>
            <span className="text-[10px] font-orbitron text-[#FC3D21] tabular-nums">
              {pct.toString().padStart(3, '0')}%
            </span>
          </div>
        </motion.div>

        {/* Status message */}
        <div className="h-5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-[10px] font-mono tracking-[0.3em] text-white/40"
            >
              {isLaunching ? '► LAUNCH SEQUENCE INITIATED' : `▸ ${MESSAGES[msgIdx]}`}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* ── EARTH (destination) ── */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: progress > 0.7 ? 1 : 0,
          scale: progress > 0.7 ? 1 : 0.5,
        }}
        style={{ left: '12%', bottom: '18%' }}
      >
        <div className="relative flex flex-col items-center gap-2">
          <EarthGlobe size={52} glow={isLaunching} />
          <span className="text-[8px] font-mono text-white/30 tracking-widest">EARTH</span>
          {isLaunching && (
            <motion.div
              className="absolute -inset-4 rounded-full border border-blue-400/30"
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
        </div>
      </motion.div>

      {/* ── SPACECRAFT ── */}
      <motion.div
        className="absolute z-20"
        initial={{ x: '110vw', y: '-50%', top: '50%' }}
        animate={
          isLaunching
            ? {
                x: '-72vw',
                y: '12vh',
                top: '50%',
                scale: 0.15,
                opacity: [1, 1, 0],
                transition: { duration: 1.2, ease: [0.8, 0, 0.2, 1] },
              }
            : {
                x: '0vw',
                y: '-50%',
                top: '50%',
                transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.4 },
              }
        }
        style={{ top: '50%' }}
      >
        <div style={{ animation: isLaunching ? 'none' : 'ship-float 3s ease-in-out infinite' }}>
          <Spacecraft style={{ transform: 'rotate(-3deg)' }} />
        </div>
      </motion.div>

      {/* Corner decorations */}
      {[
        'top-4 left-4',
        'top-4 right-4 rotate-90',
        'bottom-4 left-4 -rotate-90',
        'bottom-4 right-4 rotate-180',
      ].map((cls, i) => (
        <div key={i} className={`absolute ${cls} w-6 h-6`}>
          <div className="w-full h-px bg-[#FC3D21]/40" />
          <div className="w-px h-full bg-[#FC3D21]/40" />
        </div>
      ))}

      {/* Version info */}
      <div className="absolute bottom-4 right-6 text-[8px] font-mono text-white/15 tracking-widest">
        v2026.07 — HOUSTON, TX
      </div>
    </motion.div>
  )
}
