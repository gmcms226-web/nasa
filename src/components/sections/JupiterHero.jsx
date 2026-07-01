import { useRef, useMemo, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'

gsap.registerPlugin(ScrollTrigger)

/* ── Enhanced Jupiter texture ───────────────────────── */
function buildJupiterTexture() {
  const W = 2048, H = 1024
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')

  /* Polar regions */
  const poleGrad = (y, flip) => {
    const g = ctx.createLinearGradient(0, flip ? H - y : 0, 0, flip ? H : y)
    g.addColorStop(0, '#7a7090'); g.addColorStop(1, 'transparent')
    return g
  }
  ctx.fillStyle = poleGrad(H * 0.09, false); ctx.fillRect(0, 0, W, H * 0.09)
  ctx.fillStyle = poleGrad(H * 0.09, true);  ctx.fillRect(0, H * 0.91, W, H * 0.09)

  /* Band data: [yFrac, hFrac, color] */
  const bands = [
    [0.09, 0.035, '#a08850'], [0.125, 0.028, '#c4a870'],
    [0.153, 0.042, '#6e4a20'], [0.195, 0.060, '#d8c090'],
    [0.255, 0.040, '#9a7038'], [0.295, 0.038, '#f0d8a8'],
    /* North Equatorial Belt - very dark */
    [0.333, 0.072, '#4e3010'],
    /* Equatorial Zone - bright cream */
    [0.405, 0.080, '#f8e8c0'],
    /* South Equatorial Belt - dark, GRS lives here */
    [0.485, 0.082, '#5a3818'],
    [0.567, 0.048, '#d8aa70'], [0.615, 0.042, '#8a6028'],
    [0.657, 0.055, '#c89858'], [0.712, 0.038, '#7a5830'],
    [0.750, 0.062, '#d4a868'], [0.812, 0.035, '#8a6030'],
    [0.847, 0.063, '#c09050'],
  ]
  bands.forEach(([y, h, col]) => {
    ctx.fillStyle = col; ctx.fillRect(0, y * H, W, h * H)
  })

  /* Turbulent wisps & eddies */
  for (let i = 0; i < 700; i++) {
    const bx = Math.random() * W, by = Math.random() * H
    const ry = Math.random() * 18 + 4, rx = ry * (3 + Math.random() * 4)
    const a = Math.random() * 0.07
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, rx)
    g.addColorStop(0, `rgba(230,190,100,${a * 1.8})`)
    g.addColorStop(0.5, `rgba(180,140,60,${a})`)
    g.addColorStop(1, 'transparent')
    ctx.fillStyle = g
    ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, Math.random() * 0.3 - 0.15, 0, Math.PI * 2); ctx.fill()
  }

  /* Great Red Spot — South Equatorial Belt */
  const gx = 820, gy = Math.round(0.54 * H)  // inside SEB

  /* GRS outer swirl rings */
  for (let r = 140; r > 30; r -= 12) {
    const t = (140 - r) / 110
    ctx.strokeStyle = `rgba(${Math.round(160 + t * 60)},${Math.round(50 - t * 30)},${Math.round(15)},${t * 0.22})`
    ctx.lineWidth = 7
    ctx.beginPath(); ctx.ellipse(gx, gy, r * 1.7, r, 0, 0, Math.PI * 2); ctx.stroke()
  }
  /* GRS core gradient */
  const grsG = ctx.createRadialGradient(gx, gy, 6, gx, gy, 95)
  grsG.addColorStop(0,   'rgba(210,55,20,0.97)')
  grsG.addColorStop(0.3, 'rgba(185,40,12,0.93)')
  grsG.addColorStop(0.65,'rgba(155,28,8,0.75)')
  grsG.addColorStop(1,   'transparent')
  ctx.save(); ctx.translate(gx, gy); ctx.scale(1.7, 1)
  ctx.beginPath(); ctx.arc(0, 0, 95, 0, Math.PI * 2)
  ctx.fillStyle = grsG; ctx.fill(); ctx.restore()

  /* Smaller storm ovals scattered */
  const ovals = [[250, 0.35], [1400, 0.65], [1700, 0.42], [500, 0.72]]
  ovals.forEach(function(item) {
    const sx = item[0], sy = item[1]
    const sg = ctx.createRadialGradient(sx, sy * H, 2, sx, sy * H, 28)
    sg.addColorStop(0, 'rgba(240,220,160,0.5)'); sg.addColorStop(1, 'transparent')
    ctx.save(); ctx.translate(sx, sy * H); ctx.scale(1.8, 1)
    ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2)
    ctx.fillStyle = sg; ctx.fill(); ctx.restore()
  })

  return new THREE.CanvasTexture(c)
}

/* ── GRS Storm ring (pulsing overlay) ──────────────── */
function GRSStorm({ jupiterRadius }) {
  const ref = useRef()
  const mat = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // Slightly faster rotation than parent Jupiter (storm effect)
    if (ref.current) ref.current.rotation.y += 0.0008
    // Pulsing opacity
    if (mat.current) mat.current.opacity = 0.18 + Math.sin(t * 1.4) * 0.07
  })
  // Position: latitude ≈ -23°, longitude offset ~300°
  const lat = -23 * (Math.PI / 180)
  const lon = 300 * (Math.PI / 180)
  const R = jupiterRadius + 0.04
  const pos = new THREE.Vector3(
    R * Math.cos(lat) * Math.cos(lon),
    R * Math.sin(lat),
    R * Math.cos(lat) * Math.sin(lon)
  )
  const normal = pos.clone().normalize()
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal)

  return (
    <mesh ref={ref} position={pos} quaternion={quat}>
      <torusGeometry args={[0.72, 0.22, 6, 48]} />
      <meshBasicMaterial
        ref={mat}
        color="#c0392b"
        transparent
        opacity={0.18}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ── Jupiter + camera scene ─────────────────────────── */
function JupiterScene({ progress }) {
  const { camera } = useThree()
  const meshRef = useRef()
  const atmoRef = useRef()
  const texture = useMemo(() => buildJupiterTexture(), [])
  const R = 5.5

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const p = progress.current

    /* Jupiter self-rotation */
    if (meshRef.current) meshRef.current.rotation.y += 0.0015

    /* Camera path: top-down → angled → enter */
    // Phase 1 (0→0.4): descend from pole, reveal GRS side
    // Phase 2 (0.4→0.75): rotate to equatorial view
    // Phase 3 (0.75→1): zoom into surface (enter atmosphere)
    let camY, camZ, camFov

    if (p < 0.45) {
      const t1 = p / 0.45
      const ease = t1 < 0.5 ? 2 * t1 * t1 : -1 + (4 - 2 * t1) * t1
      camY = THREE.MathUtils.lerp(22, 6, ease)
      camZ = THREE.MathUtils.lerp(1.5, 8, ease)
      camFov = THREE.MathUtils.lerp(42, 52, ease)
    } else if (p < 0.78) {
      const t2 = (p - 0.45) / 0.33
      const ease = t2 < 0.5 ? 2 * t2 * t2 : -1 + (4 - 2 * t2) * t2
      camY = THREE.MathUtils.lerp(6, 0.5, ease)
      camZ = THREE.MathUtils.lerp(8, 9.5, ease)
      camFov = THREE.MathUtils.lerp(52, 60, ease)
    } else {
      const t3 = (p - 0.78) / 0.22
      const ease = t3 * t3 * (3 - 2 * t3)
      camY = THREE.MathUtils.lerp(0.5, 0, ease)
      camZ = THREE.MathUtils.lerp(9.5, 5.2, ease)
      camFov = THREE.MathUtils.lerp(60, 100, ease)
    }

    camera.position.set(0, camY, camZ)
    camera.lookAt(0, 0, 0)
    camera.fov = camFov
    camera.updateProjectionMatrix()

    /* Atmosphere opacity when entering */
    if (atmoRef.current) {
      const enterPhase = Math.max(0, (p - 0.8) / 0.2)
      atmoRef.current.material.opacity = enterPhase * 0.45
    }
  })

  return (
    <>
      <ambientLight intensity={0.08} />
      <directionalLight position={[12, 6, 8]} intensity={1.4} color="#fff8f0" />
      <pointLight position={[-8, 2, 6]} intensity={0.3} color="#4060a0" />
      {/* GRS area red tint */}
      <pointLight position={[3, -2.2, 4.8]} intensity={0.6} color="#c0392b" distance={6} />

      <Stars radius={120} depth={80} count={7000} factor={4} saturation={0} fade speed={0.2} />

      {/* Jupiter */}
      <group>
        <mesh ref={meshRef}>
          <sphereGeometry args={[R, 128, 128]} />
          <meshStandardMaterial map={texture} roughness={0.72} metalness={0.0} />
        </mesh>

        {/* GRS storm ring */}
        <GRSStorm jupiterRadius={R} />

        {/* Atmospheric haze rim */}
        <mesh>
          <sphereGeometry args={[R + 0.12, 64, 64]} />
          <meshStandardMaterial
            color="#e8a060"
            transparent opacity={0.04}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Enter-atmosphere overlay sphere (seen from inside) */}
      <mesh ref={atmoRef}>
        <sphereGeometry args={[R - 0.15, 32, 32]} />
        <meshStandardMaterial
          color="#c88040"
          transparent opacity={0}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </>
  )
}

/* ── Main export ─────────────────────────────────────── */
export default function JupiterHero() {
  const sectionRef = useRef()
  const scrollProgress = useRef(0)
  const textRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Pin the section, create 3× scroll space */
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => { scrollProgress.current = self.progress },
      })

      /* Text fade-out as camera descends */
      gsap.to(textRef.current, {
        opacity: 0,
        y: -40,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=60%',
          scrub: true,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Three.js canvas */}
      <div className="absolute inset-0 bg-[#030610]">
        <Canvas
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <JupiterScene progress={scrollProgress} />
          </Suspense>
        </Canvas>
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(3,6,16,0.7) 100%)',
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#030610] to-transparent pointer-events-none" />

      {/* Text content */}
      <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="text-[9px] font-orbitron tracking-[0.6em] text-[#FC3D21] uppercase mb-6">
            Solar System — 5th Planet — Gas Giant
          </p>
          <h1
            className="font-orbitron font-black text-white leading-none mb-4"
            style={{ fontSize: 'clamp(4rem, 12vw, 10rem)' }}
          >
            <GlitchText text="JUPITER" />
          </h1>
          <p
            className="font-orbitron text-white/20 tracking-[0.5em] uppercase mb-8"
            style={{ fontSize: 'clamp(0.75rem, 2vw, 1.1rem)' }}
          >
            Scroll to enter the atmosphere
          </p>

          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FC3D21] animate-pulse" />
              <span className="text-[9px] font-mono text-white/30 tracking-widest">
                139,820 KM DIAMETER · 95 MOONS · 5.2 AU
              </span>
            </div>
            <div className="h-px w-16 bg-white/10" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[8px] font-orbitron tracking-[0.5em] text-white/20 uppercase">
          Dive In
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" className="text-white/20">
          <path d="M8 0 L8 18 M2 12 L8 20 L14 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </motion.div>

      {/* Side info labels */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-10">
        {[
          ['Mass', '1.898 × 10²⁷ kg'],
          ['Gravity', '24.79 m/s²'],
          ['Temp', '−108°C'],
        ].map(([k, v]) => (
          <div key={k} className="text-left">
            <p className="text-[8px] font-mono text-white/20 tracking-widest mb-0.5">{k}</p>
            <p className="text-[10px] font-orbitron text-white/40">{v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
