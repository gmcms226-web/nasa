import { useRef, useState, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Jupiter canvas texture ─────────────────────────── */
function buildJupiterTexture() {
  const W = 1024, H = 512
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')

  const bands = [
    [0,   30, '#9e7840'],
    [30,  22, '#c8a060'],
    [52,  18, '#7a5420'],
    [70,  40, '#d4a96a'],
    [110, 20, '#a07030'],
    [130, 35, '#e8c87a'],
    [165, 28, '#6b4814'],
    [193, 55, '#f0d090'],
    [248, 42, '#c08030'],
    [290, 35, '#e0b868'],
    [325, 22, '#8a5c18'],
    [347, 40, '#d0a050'],
    [387, 28, '#b07838'],
    [415, 97, '#9a6830'],
  ]
  bands.forEach(([y, h, c]) => { ctx.fillStyle = c; ctx.fillRect(0, y, W, h) })

  // Subtle band turbulence
  for (let i = 0; i < 300; i++) {
    const bx = Math.random() * W
    const by = Math.random() * H
    const r = Math.random() * 80 + 20
    const grad = ctx.createRadialGradient(bx, by, 0, bx, by, r)
    grad.addColorStop(0, `rgba(255,220,160,${Math.random() * 0.06})`)
    grad.addColorStop(1, 'transparent')
    ctx.fillStyle = grad
    ctx.beginPath(); ctx.ellipse(bx, by, r * 3, r * 0.4, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  // Great Red Spot
  ctx.save()
  const gx = 680, gy = 285
  const grd = ctx.createRadialGradient(gx, gy, 4, gx, gy, 80)
  grd.addColorStop(0,   'rgba(200,50,20,0.95)')
  grd.addColorStop(0.4, 'rgba(170,35,10,0.85)')
  grd.addColorStop(0.8, 'rgba(140,25,5,0.5)')
  grd.addColorStop(1,   'transparent')
  ctx.translate(gx, gy); ctx.scale(1.7, 1)
  ctx.beginPath(); ctx.arc(0, 0, 80, 0, Math.PI * 2)
  ctx.fillStyle = grd; ctx.fill()
  ctx.restore()

  return new THREE.CanvasTexture(canvas)
}

/* ── Orbit ring ─────────────────────────────────────── */
function OrbitRing({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.025, radius + 0.025, 128]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.06} side={THREE.DoubleSide} />
    </mesh>
  )
}

/* ── Sun ────────────────────────────────────────────── */
function Sun() {
  const ref = useRef()
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.08 })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.6, 64, 64]} />
      <meshStandardMaterial color="#FDB813" emissive="#FDB813" emissiveIntensity={1.2} roughness={0.8} />
    </mesh>
  )
}

/* ── Generic planet ─────────────────────────────────── */
function Planet({ name, radius, dist, speed, color, hasRing, ringColor, onClick, selected }) {
  const group = useRef()
  const mesh  = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.position.x = Math.cos(t * speed) * dist
      group.current.position.z = Math.sin(t * speed) * dist
    }
    if (mesh.current) mesh.current.rotation.y += 0.004
  })

  return (
    <group ref={group}>
      <mesh
        ref={mesh}
        onClick={(e) => { e.stopPropagation(); onClick(name) }}
      >
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={selected ? color : '#000'}
          emissiveIntensity={selected ? 0.25 : 0}
          roughness={0.85}
        />
      </mesh>
      {hasRing && (
        <mesh rotation={[Math.PI / 2.6, 0, 0]}>
          <ringGeometry args={[radius * 1.45, radius * 2.3, 64]} />
          <meshBasicMaterial
            color={ringColor || color}
            transparent opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  )
}

/* ── Jupiter (with moons) ───────────────────────────── */
function Jupiter({ onClick, selected }) {
  const group  = useRef()
  const mesh   = useRef()
  const ioRef  = useRef()
  const euRef  = useRef()
  const gnRef  = useRef()
  const caRef  = useRef()
  const texture = useMemo(() => buildJupiterTexture(), [])

  const DIST = 8.5, SPEED = 0.004

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.position.x = Math.cos(t * SPEED) * DIST
      group.current.position.z = Math.sin(t * SPEED) * DIST
    }
    if (mesh.current) mesh.current.rotation.y += 0.0025

    const setMoon = (ref, speed, dist) => {
      if (ref.current) {
        ref.current.position.x = Math.cos(t * speed) * dist
        ref.current.position.z = Math.sin(t * speed) * dist
      }
    }
    setMoon(ioRef, 0.07, 1.35)
    setMoon(euRef, 0.042, 1.80)
    setMoon(gnRef, 0.026, 2.35)
    setMoon(caRef, 0.016, 2.90)
  })

  return (
    <group ref={group}>
      <mesh
        ref={mesh}
        onClick={(e) => { e.stopPropagation(); onClick('Jupiter') }}
      >
        <sphereGeometry args={[0.98, 64, 64]} />
        <meshStandardMaterial map={texture} roughness={0.75} />
      </mesh>

      {/* Faint ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.15, 1.38, 64]} />
        <meshBasicMaterial color="#c89050" transparent opacity={0.13} side={THREE.DoubleSide} />
      </mesh>

      {/* Galilean moons */}
      {[
        { ref: ioRef, r: 0.072, color: '#d4a020' },
        { ref: euRef, r: 0.062, color: '#b8c8d8' },
        { ref: gnRef, r: 0.092, color: '#909090' },
        { ref: caRef, r: 0.082, color: '#6a6060' },
      ].map(({ ref, r, color }, i) => (
        <mesh key={i} ref={ref}>
          <sphereGeometry args={[r, 16, 16]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      ))}

      {/* Glow when selected */}
      {selected && (
        <mesh>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshBasicMaterial color="#c88b3a" transparent opacity={0.08} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  )
}

/* ── Full scene ─────────────────────────────────────── */
function Scene({ onSelect, selected }) {
  const PLANETS = [
    { name: 'Mercury', radius: 0.11, dist: 2.4,  speed: 0.048, color: '#9e9e9e' },
    { name: 'Venus',   radius: 0.21, dist: 3.3,  speed: 0.022, color: '#e8c84a' },
    { name: 'Earth',   radius: 0.24, dist: 4.3,  speed: 0.012, color: '#4285f4' },
    { name: 'Mars',    radius: 0.17, dist: 5.5,  speed: 0.009, color: '#e74c3c' },
    { name: 'Saturn',  radius: 0.72, dist: 12.5, speed: 0.003, color: '#f0c060', hasRing: true, ringColor: '#d4b04a' },
    { name: 'Uranus',  radius: 0.44, dist: 15.5, speed: 0.002, color: '#7ec8e3', hasRing: true, ringColor: '#5ab8d8' },
    { name: 'Neptune', radius: 0.40, dist: 18.5, speed: 0.001, color: '#3060e8' },
  ]

  return (
    <>
      <ambientLight intensity={0.08} />
      <pointLight position={[0, 0, 0]} intensity={4} color="#FDB813" distance={80} decay={1.5} />

      <Stars radius={120} depth={80} count={6000} factor={4.5} saturation={0} fade speed={0.3} />

      <Sun />

      {PLANETS.map((p) => (
        <group key={p.name}>
          <OrbitRing radius={p.dist} />
          <Planet {...p} onClick={onSelect} selected={selected === p.name} />
        </group>
      ))}

      <OrbitRing radius={8.5} />
      <Jupiter onClick={onSelect} selected={selected === 'Jupiter'} />

      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={45}
        minPolarAngle={Math.PI / 10}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  )
}

/* ── Planet data for info panel ─────────────────────── */
const INFO = {
  Mercury: { type: 'Terrestrial Planet', diameter: '4,879 km',   dist: '0.39 AU',  period: '88 Earth days',   moons: '0',   temp: '430°C / -180°C' },
  Venus:   { type: 'Terrestrial Planet', diameter: '12,104 km',  dist: '0.72 AU',  period: '225 Earth days',  moons: '0',   temp: '464°C (avg)' },
  Earth:   { type: 'Terrestrial Planet', diameter: '12,742 km',  dist: '1.00 AU',  period: '365.25 days',     moons: '1',   temp: '15°C (avg)' },
  Mars:    { type: 'Terrestrial Planet', diameter: '6,779 km',   dist: '1.52 AU',  period: '687 Earth days',  moons: '2',   temp: '-60°C (avg)' },
  Jupiter: {
    type: 'Gas Giant', diameter: '139,820 km', dist: '5.20 AU', period: '11.86 Earth years', moons: '95',
    temp: '-108°C (cloud tops)',
    special: '🔴 Great Red Spot — a storm raging for over 350 years, larger than Earth itself.',
    galilean: ['Io', 'Europa', 'Ganymede', 'Callisto'],
  },
  Saturn:  { type: 'Gas Giant',  diameter: '116,460 km',  dist: '9.58 AU',  period: '29.46 Earth years', moons: '146',  temp: '-138°C', special: '💍 Ring system spans 282,000 km, made of ice & rock debris.' },
  Uranus:  { type: 'Ice Giant',  diameter: '50,724 km',   dist: '19.19 AU', period: '84 Earth years',    moons: '28',   temp: '-195°C' },
  Neptune: { type: 'Ice Giant',  diameter: '49,244 km',   dist: '30.07 AU', period: '164.8 Earth years', moons: '16',   temp: '-201°C' },
}

const PLANET_COLORS = {
  Mercury: '#9e9e9e', Venus: '#e8c84a', Earth: '#4285f4', Mars: '#e74c3c',
  Jupiter: '#c88b3a', Saturn: '#f0c060', Uranus: '#7ec8e3', Neptune: '#3060e8',
}

/* ── Main export ─────────────────────────────────────── */
export default function SolarSystem() {
  const [selected, setSelected] = useState('Jupiter')
  const info = INFO[selected]
  const accent = PLANET_COLORS[selected] || '#FC3D21'

  return (
    <section id="solar-system" className="relative bg-[#030610] py-20 overflow-hidden">
      {/* Title */}
      <div className="text-center mb-8 relative z-10 px-6">
        <p className="text-[10px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-4">
          Interactive 3D
        </p>
        <h2
          className="font-orbitron font-black text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          SOLAR SYSTEM
        </h2>
        <p className="text-white/30 text-xs mt-3 font-mono tracking-wider">
          Click planet · Drag to rotate · Scroll to zoom
        </p>
      </div>

      {/* Canvas */}
      <div className="h-[580px] w-full relative">
        <Canvas camera={{ position: [0, 14, 30], fov: 58 }}>
          <Suspense fallback={null}>
            <Scene onSelect={setSelected} selected={selected} />
          </Suspense>
        </Canvas>

        {/* Edge fades */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#030610] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030610] to-transparent" />
        </div>
      </div>

      {/* Info panel */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto px-6 mt-8"
          >
            <div
              className="border bg-white/[0.025] backdrop-blur-sm p-8"
              style={{ borderColor: `${accent}25` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-orbitron font-black text-white text-3xl mb-1">
                    {selected}
                  </h3>
                  <p className="text-xs font-orbitron tracking-widest" style={{ color: accent }}>
                    {info.type}
                  </p>
                </div>
                {selected === 'Jupiter' && (
                  <div
                    className="px-3 py-1.5 text-[10px] font-orbitron tracking-[0.3em] border"
                    style={{ color: accent, borderColor: `${accent}50`, background: `${accent}12` }}
                  >
                    FEATURED ◆ LARGEST PLANET
                  </div>
                )}
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
                {[
                  ['Diameter', info.diameter],
                  ['Distance', info.dist],
                  ['Orbital Period', info.period],
                  ['Known Moons', info.moons],
                  ['Temperature', info.temp],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="p-4 border border-white/[0.06] bg-white/[0.025]"
                  >
                    <p className="text-[9px] font-orbitron tracking-wider text-white/35 mb-2 uppercase">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>

              {/* Special info */}
              {info.special && (
                <div
                  className="p-4 border text-xs font-mono leading-relaxed"
                  style={{ color: accent, borderColor: `${accent}30`, background: `${accent}08` }}
                >
                  {info.special}
                </div>
              )}

              {/* Jupiter Galilean moons */}
              {info.galilean && (
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[10px] font-orbitron text-white/30 tracking-wider uppercase">
                    Galilean Moons:
                  </span>
                  {info.galilean.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-1 text-[10px] font-orbitron text-white/60 border border-white/10 bg-white/[0.03]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
