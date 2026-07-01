import { useRef, useState, useMemo, Suspense, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Canvas texture generators ──────────────────────── */
function makeMercuryTex() {
  const [W, H] = [512, 256]; const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#8a8078'; ctx.fillRect(0, 0, W, H)
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * W, y = Math.random() * H, r = Math.random() * 12 + 2
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(60,55,50,0.7)'); g.addColorStop(0.4, 'rgba(80,75,68,0.3)'); g.addColorStop(1, 'transparent')
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }
  return new THREE.CanvasTexture(c)
}
function makeVenusTex() {
  const [W, H] = [512, 256]; const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const base = ctx.createLinearGradient(0, 0, 0, H)
  base.addColorStop(0, '#e8c050'); base.addColorStop(0.5, '#d4a830'); base.addColorStop(1, '#c09020')
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H)
  for (let i = 0; i < 40; i++) {
    const cx = Math.random() * W, cy = Math.random() * H
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.random() * 60 + 20)
    g.addColorStop(0, 'rgba(220,180,80,0.2)'); g.addColorStop(1, 'transparent')
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, Math.random() * 80 + 30, Math.random() * 18 + 5, 0, 0, Math.PI * 2); ctx.fill()
  }
  return new THREE.CanvasTexture(c)
}
function makeEarthTex() {
  const [W, H] = [1024, 512]; const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#1a4b8c'; ctx.fillRect(0, 0, W, H)
  const lands = [
    [190, 160, 170, 140, '#2d6e3a'], [255, 305, 130, 165, '#2d6e3a'], [472, 150, 95, 80, '#4a7a38'],
    [480, 250, 145, 205, '#9a7020'], [555, 130, 285, 195, '#4a7a38'], [740, 350, 130, 90, '#b07828'],
    [0, 460, W, 52, '#e0e8f0'], [0, 0, W, 18, '#d8e8f0'],
  ]
  lands.forEach(([x, y, w, h, col]) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x + w/2, y + h/2, w/2, h/2, 0, 0, Math.PI * 2); ctx.fill()
  })
  for (let i = 0; i < 18; i++) {
    const cx = Math.random() * W, cy = Math.random() * H
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.random() * 70 + 20)
    g.addColorStop(0, 'rgba(255,255,255,0.38)'); g.addColorStop(1, 'transparent')
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, Math.random() * 70 + 20, Math.random() * 20 + 6, 0, 0, Math.PI * 2); ctx.fill()
  }
  return new THREE.CanvasTexture(c)
}
function makeMarsTex() {
  const [W, H] = [512, 256]; const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#8a3010'); g.addColorStop(0.5, '#c04820'); g.addColorStop(1, '#902814')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(240,220,200,0.6)'; ctx.beginPath(); ctx.ellipse(256, 16, 200, 16, 0, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(256, H - 16, 200, 16, 0, 0, Math.PI * 2); ctx.fill()
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * W, y = Math.random() * H, r = Math.random() * 14 + 2
    const d = ctx.createRadialGradient(x, y, 0, x, y, r)
    d.addColorStop(0, 'rgba(50,20,10,0.5)'); d.addColorStop(1, 'transparent')
    ctx.fillStyle = d; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }
  return new THREE.CanvasTexture(c)
}
function makeJupiterTex() {
  const W = 1024, H = 512; const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')
  const bands = [[0,40,'#a08850'],[40,28,'#6e4a20'],[68,55,'#d8c090'],[123,38,'#a07038'],
    [161,40,'#f0d8a8'],[201,68,'#4e3010'],[269,80,'#f8e8c0'],[349,82,'#5a3818'],
    [431,50,'#d8aa70'],[481,42,'#8a6028'],[523,55,'#c89858'],[578,38,'#7a5830'],[616,120,'#c09050']]
  bands.forEach(([y,h,col]) => { ctx.fillStyle = col; ctx.fillRect(0,y,W,h) })
  const gx=700, gy=390
  const gr = ctx.createRadialGradient(gx,gy,4,gx,gy,75)
  gr.addColorStop(0,'rgba(210,55,20,0.95)'); gr.addColorStop(0.5,'rgba(170,35,10,0.8)'); gr.addColorStop(1,'transparent')
  ctx.save(); ctx.translate(gx,gy); ctx.scale(1.6,1); ctx.beginPath(); ctx.arc(0,0,75,0,Math.PI*2); ctx.fillStyle=gr; ctx.fill(); ctx.restore()
  return new THREE.CanvasTexture(canvas)
}
function makeSaturnTex() {
  const [W,H]=[1024,512]; const c=document.createElement('canvas'); c.width=W; c.height=H
  const ctx=c.getContext('2d')
  const bands=[[0,30,'#b89850'],[30,22,'#e0c880'],[52,35,'#a08040'],[87,50,'#d4b868'],[137,30,'#886830'],
    [167,55,'#e8d090'],[222,40,'#987840'],[262,50,'#d0b060'],[312,38,'#886030'],[350,H-350,'#c0a050']]
  bands.forEach(([y,h,col])=>{ctx.fillStyle=col;ctx.fillRect(0,y,W,h)})
  for(let i=0;i<200;i++){const bx=Math.random()*W,by=Math.random()*H;const g=ctx.createRadialGradient(bx,by,0,bx,by,40);g.addColorStop(0,'rgba(220,190,120,0.06)');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(bx,by,Math.random()*80+20,Math.random()*14+3,0,0,Math.PI*2);ctx.fill()}
  return new THREE.CanvasTexture(c)
}
function makeUranusTex() {
  const [W,H]=[512,256]; const c=document.createElement('canvas'); c.width=W; c.height=H
  const ctx=c.getContext('2d')
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5ac0d0'); g.addColorStop(0.5,'#7ed8e8'); g.addColorStop(1,'#4ab0c0')
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H)
  ctx.fillStyle='rgba(200,240,248,0.15)'; ctx.beginPath(); ctx.ellipse(256,128,240,20,0,0,Math.PI*2); ctx.fill()
  return new THREE.CanvasTexture(c)
}
function makeNeptuneTex() {
  const [W,H]=[512,256]; const c=document.createElement('canvas'); c.width=W; c.height=H
  const ctx=c.getContext('2d')
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#1830c8'); g.addColorStop(0.5,'#2848e0'); g.addColorStop(1,'#1020a0')
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H)
  const sg=ctx.createRadialGradient(300,180,0,300,180,60); sg.addColorStop(0,'rgba(20,40,200,0.6)'); sg.addColorStop(1,'transparent')
  ctx.fillStyle=sg; ctx.beginPath(); ctx.ellipse(300,180,60,38,0,0,Math.PI*2); ctx.fill()
  return new THREE.CanvasTexture(c)
}

const PLANETS = [
  { id:'mercury', name:'Mercury', color:'#9e9e9e', radius:0.5, tilt:0.03, speed:0.025,  ring:false,
    glow:'planet-glow-mercury',
    info:{ type:'Terrestrial', dia:'4,879 km', dist:'0.39 AU', period:'88 days', moons:'0', temp:'430°C / −180°C', desc:'The smallest and fastest planet — a scorched, heavily cratered world closest to the Sun.' }},
  { id:'venus',   name:'Venus',   color:'#e8c84a', radius:0.7, tilt:0.04, speed:0.018,  ring:false,
    glow:'planet-glow-venus',
    info:{ type:'Terrestrial', dia:'12,104 km', dist:'0.72 AU', period:'225 days', moons:'0', temp:'464°C', desc:'Shrouded in thick sulfuric acid clouds, Venus has a runaway greenhouse effect making it the hottest planet.' }},
  { id:'earth',   name:'Earth',   color:'#4285f4', radius:0.75, tilt:0.41, speed:0.014, ring:false,
    glow:'planet-glow-earth',
    info:{ type:'Terrestrial', dia:'12,742 km', dist:'1.00 AU', period:'365 days', moons:'1', temp:'15°C avg', desc:'Our pale blue dot — the only known world harboring life, teeming with oceans, forests, and breathable air.' }},
  { id:'mars',    name:'Mars',    color:'#e74c3c', radius:0.6, tilt:0.44, speed:0.011,  ring:false,
    glow:'planet-glow-mars',
    info:{ type:'Terrestrial', dia:'6,779 km', dist:'1.52 AU', period:'687 days', moons:'2', temp:'−60°C avg', desc:'The Red Planet hosts Olympus Mons (tallest volcano) and Valles Marineris (largest canyon) in the solar system.' }},
  { id:'jupiter', name:'Jupiter', color:'#c88b3a', radius:1.4, tilt:0.05, speed:0.006,  ring:true,  ringColor:'#c89050',
    glow:'planet-glow-jupiter',
    info:{ type:'Gas Giant', dia:'139,820 km', dist:'5.20 AU', period:'11.9 yrs', moons:'95', temp:'−108°C', desc:'The Great Red Spot, a storm larger than Earth, has raged for over 350 years. Jupiter protects the inner solar system from asteroid impacts.' }},
  { id:'saturn',  name:'Saturn',  color:'#f0c060', radius:1.15, tilt:0.47, speed:0.004, ring:true,  ringColor:'#d4b04a',
    glow:'planet-glow-saturn',
    info:{ type:'Gas Giant', dia:'116,460 km', dist:'9.58 AU', period:'29.5 yrs', moons:'146', temp:'−138°C', desc:'Saturn\'s iconic ring system spans 282,000 km but is only ~20m thick — made of ice chunks and rocky debris.' }},
  { id:'uranus',  name:'Uranus',  color:'#7ec8e3', radius:0.9, tilt:1.71, speed:0.002,  ring:true,  ringColor:'#5ab8d8',
    glow:'planet-glow-uranus',
    info:{ type:'Ice Giant', dia:'50,724 km', dist:'19.2 AU', period:'84 yrs', moons:'28', temp:'−195°C', desc:'Uranus rotates on its side (98° tilt), likely from a cataclysmic collision billions of years ago. Its rings are nearly vertical.' }},
  { id:'neptune', name:'Neptune', color:'#3060e8', radius:0.88, tilt:0.49, speed:0.001, ring:false,
    glow:'planet-glow-neptune',
    info:{ type:'Ice Giant', dia:'49,244 km', dist:'30.1 AU', period:'165 yrs', moons:'16', temp:'−201°C', desc:'The windiest planet — supersonic storms up to 2,100 km/h. Voyager 2 remains the only spacecraft to have visited Neptune.' }},
]

const TEXTURES = {
  mercury: makeMercuryTex, venus: makeVenusTex, earth: makeEarthTex, mars: makeMarsTex,
  jupiter: makeJupiterTex, saturn: makeSaturnTex, uranus: makeUranusTex, neptune: makeNeptuneTex,
}

/* ── Planet 3D Mesh ─────────────────────── */
function PlanetMesh({ planet }) {
  const meshRef = useRef()
  const ringRef = useRef()
  const texture = useMemo(() => TEXTURES[planet.id](), [planet.id])

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * planet.speed * 5
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.001
    }
  })

  return (
    <group>
      {/* Planet */}
      <mesh ref={meshRef} rotation={[0, 0, planet.tilt]}>
        <sphereGeometry args={[planet.radius, 64, 64]} />
        <meshStandardMaterial map={texture} roughness={0.75} metalness={0} />
      </mesh>

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[planet.radius + 0.06, 32, 32]} />
        <meshStandardMaterial color={planet.color} transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>

      {/* Ring (Saturn, Uranus, Jupiter) */}
      {planet.ring && (
        <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[planet.radius * 1.45, planet.radius * 2.35, 128]} />
          <meshBasicMaterial
            color={planet.ringColor}
            transparent opacity={planet.id === 'saturn' ? 0.55 : 0.22}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  )
}

/* ── Planet scene ───────────────────────── */
function PlanetScene({ planet }) {
  return (
    <>
      <ambientLight intensity={0.12} />
      <directionalLight position={[8, 4, 6]} intensity={1.5} />
      <pointLight position={[-5, 2, 4]} intensity={0.2} color={planet.color} />
      <Stars radius={80} count={4000} factor={3.5} saturation={0} fade speed={0.2} />
      <PlanetMesh planet={planet} />
    </>
  )
}

/* ── Main export ─────────────────────────── */
export default function PlanetExplorer() {
  const [activeId, setActiveId] = useState('jupiter')
  const active = PLANETS.find(p => p.id === activeId)

  return (
    <section id="planets" className="relative bg-[#030610] overflow-hidden" style={{ height: '100vh' }}>
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="px-8 pt-10 pb-4 flex-shrink-0">
          <p className="text-[9px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-2">
            Interactive 3D
          </p>
          <h2 className="font-orbitron font-black text-white text-4xl md:text-5xl">
            PLANET <span className="text-white/20">EXPLORER</span>
          </h2>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* 3D Canvas */}
          <div className="flex-1 relative min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Canvas
                  camera={{ position: [0, 0, active.radius * 3.5 + 1.5], fov: 55 }}
                  gl={{ antialias: true, alpha: false }}
                  dpr={[1, 1.5]}
                >
                  <Suspense fallback={null}>
                    <PlanetScene planet={active} />
                  </Suspense>
                </Canvas>
              </motion.div>
            </AnimatePresence>

            {/* Planet name overlay */}
            <div className="absolute bottom-4 left-6 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p
                    className="font-orbitron font-black text-6xl md:text-7xl opacity-10 select-none"
                    style={{ color: active.color }}
                  >
                    {active.name.toUpperCase()}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Info panel */}
          <div className="w-full lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-white/[0.06] flex flex-col justify-center px-7 py-6 flex-shrink-0 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.4 }}
              >
                {/* Planet header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: active.color }} />
                  <div>
                    <h3 className="font-orbitron font-black text-white text-2xl leading-none">{active.name}</h3>
                    <p className="text-[9px] font-mono tracking-widest mt-0.5" style={{ color: active.color }}>
                      {active.info.type}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/45 text-xs leading-relaxed mb-6">
                  {active.info.desc}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {[
                    ['Diameter', active.info.dia],
                    ['Distance', active.info.dist],
                    ['Orbital Period', active.info.period],
                    ['Known Moons', active.info.moons],
                    ['Surface Temp', active.info.temp],
                    ['Type', active.info.type],
                  ].map(([k, v]) => (
                    <div key={k} className="p-3 border border-white/[0.06] bg-white/[0.025]">
                      <p className="text-[8px] font-mono text-white/25 mb-1 uppercase tracking-wider">{k}</p>
                      <p className="text-[11px] font-semibold text-white/80">{v}</p>
                    </div>
                  ))}
                </div>

                {/* Highlight bar */}
                <div
                  className="h-px mb-2"
                  style={{ background: `linear-gradient(to right, ${active.color}60, transparent)` }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Planet selector carousel */}
        <div className="flex-shrink-0 border-t border-white/[0.06] bg-[#020510]/80 px-6 py-3">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-1">
            {PLANETS.map(p => (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className="flex flex-col items-center gap-2 flex-shrink-0 group"
              >
                {/* Mini planet */}
                <div
                  className={`relative rounded-full transition-all duration-300 ${p.glow}`}
                  style={{
                    width: activeId === p.id ? 38 : 28,
                    height: activeId === p.id ? 38 : 28,
                    background: `radial-gradient(circle at 35% 35%, ${p.color}cc, ${p.color}55)`,
                    border: activeId === p.id ? `2px solid ${p.color}` : '2px solid transparent',
                    boxShadow: activeId === p.id ? `0 0 16px ${p.color}60` : 'none',
                  }}
                >
                  {/* Saturn ring indicator */}
                  {p.ring && p.id === 'saturn' && (
                    <div className="absolute inset-[-3px] rounded-full border border-current opacity-40"
                      style={{ borderColor: p.color, transform: 'rotateX(70deg)' }}
                    />
                  )}
                </div>
                <span
                  className="text-[8px] font-orbitron transition-colors duration-200"
                  style={{ color: activeId === p.id ? p.color : 'rgba(255,255,255,0.25)' }}
                >
                  {p.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
