import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'
import MagneticButton from '../ui/MagneticButton'

function RotatingStars() {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.012
      ref.current.rotation.y -= delta * 0.008
    }
  })
  return (
    <group ref={ref}>
      <Stars radius={80} depth={60} count={8000} factor={5} saturation={0} fade speed={0} />
    </group>
  )
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-[#050816]">
      {/* Three.js star field */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
          <Suspense fallback={null}>
            <RotatingStars />
          </Suspense>
        </Canvas>
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(11,61,145,0.15) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(252,61,33,0.07) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'backOut' }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FC3D21] animate-pulse" />
            <span className="text-[10px] font-orbitron tracking-[0.4em] text-white/50 uppercase">
              National Aeronautics and Space Administration
            </span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="mb-8">
          <motion.p
            variants={fadeUp}
            className="text-[11px] font-orbitron tracking-[0.6em] text-white/35 uppercase mb-4"
          >
            Est. 1958 — Washington, D.C.
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-orbitron font-black leading-[0.9] text-white"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            <GlitchText text="EXPLORE" />
          </motion.h1>

          <motion.h1
            variants={fadeUp}
            className="font-orbitron font-black leading-[0.9]"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            <span className="text-[#FC3D21]">THE</span>{' '}
            <span className="text-white">UNIVERSE</span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-white/40 text-base md:text-lg max-w-xl leading-relaxed mb-12 font-light"
        >
          Pioneering the future in space exploration, scientific discovery,
          and aeronautics research for the benefit of humanity.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <MagneticButton
            onClick={() => document.getElementById('missions')?.scrollIntoView({ behavior: 'smooth' })}
            className="relative px-8 py-4 bg-[#FC3D21] text-white text-xs font-orbitron tracking-[0.25em] uppercase overflow-hidden group"
          >
            <span className="relative z-10 group-hover:text-[#FC3D21] transition-colors duration-300">
              Explore Missions
            </span>
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
          </MagneticButton>

          <MagneticButton
            onClick={() => document.getElementById('solar-system')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-white/20 text-white/70 text-xs font-orbitron tracking-[0.25em] uppercase hover:border-white/50 hover:text-white transition-all duration-300"
          >
            Solar System ↓
          </MagneticButton>
        </motion.div>
      </div>

      {/* Side labels */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <span
          className="text-[9px] font-orbitron tracking-[0.4em] text-white/20 uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Ad Astra Per Aspera
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[9px] font-orbitron tracking-[0.4em] text-white/25 uppercase">Scroll</span>
        <div className="w-px h-14 bg-gradient-to-b from-white/25 to-transparent" />
      </motion.div>
    </section>
  )
}
