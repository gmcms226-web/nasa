import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function APOD() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const textInView = useInView(textRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])

  return (
    <section
      id="apod"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Parallax nebula background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
      >
        {/* Deep space gradient layers */}
        <div className="absolute inset-0 bg-[#020510]" />
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 20% 40%, rgba(11,61,145,0.35) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 75% 60%, rgba(100,20,120,0.3) 0%, transparent 55%),
              radial-gradient(ellipse 50% 60% at 50% 50%, rgba(5,8,22,0.8) 30%, transparent 80%)
            `,
          }}
        />
        {/* Nebula wisps */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 40% 30% at 15% 70%, rgba(252,61,33,0.08) 0%, transparent 60%),
              radial-gradient(ellipse 35% 25% at 85% 25%, rgba(147,51,234,0.12) 0%, transparent 55%),
              radial-gradient(ellipse 60% 20% at 50% 85%, rgba(11,61,145,0.18) 0%, transparent 60%)
            `,
          }}
        />
        {/* Star field dots via CSS */}
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${Math.random() * 2 + 0.5}px`,
              height: `${Math.random() * 2 + 0.5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.1,
            }}
          />
        ))}
      </motion.div>

      {/* Overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#020510]/80 via-transparent to-[#020510]/50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0f] to-transparent pointer-events-none" />

      {/* Content */}
      <motion.div
        ref={textRef}
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center"
      >
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={textInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-6">
              Astronomy Picture of the Day
            </p>
            <h2
              className="font-orbitron font-black text-white leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              PILLARS OF
              <br />
              <span className="text-white/30">CREATION</span>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3 max-w-md">
              These towering columns of gas and dust in the Eagle Nebula
              (M16), some 6,500 light-years away, are stellar nurseries
              where new stars are being born within their dense tips.
            </p>
            <p className="text-white/30 text-xs leading-relaxed mb-10 max-w-md">
              Image Credit: NASA, ESA, CSA, STScI — James Webb Space Telescope
              Near-Infrared Camera (NIRCam), captured November 2022.
            </p>

            {/* Date badge */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 max-w-16 bg-white/10" />
              <span className="text-[10px] font-mono text-white/30 tracking-widest">
                2022 — 11 — 01
              </span>
            </div>

            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white/5 border border-white/10 text-white text-xs font-orbitron tracking-widest uppercase hover:bg-white/10 transition-colors">
                View Full Image
              </button>
              <button className="px-6 py-3 text-[#FC3D21] text-xs font-orbitron tracking-widest uppercase border border-[#FC3D21]/30 hover:border-[#FC3D21] transition-colors">
                APOD Archive
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right: Visual card */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={textInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block"
        >
          <div className="relative border border-white/[0.07] bg-white/[0.02] p-1">
            {/* Simulated nebula image */}
            <div
              className="aspect-[4/3] relative overflow-hidden"
              style={{
                background: `
                  radial-gradient(ellipse 70% 60% at 30% 40%, rgba(11,61,145,0.6) 0%, transparent 55%),
                  radial-gradient(ellipse 50% 40% at 65% 60%, rgba(100,20,120,0.5) 0%, transparent 50%),
                  radial-gradient(ellipse 40% 80% at 50% 50%, rgba(5,8,22,0.9) 40%, transparent 80%),
                  radial-gradient(ellipse 30% 20% at 20% 75%, rgba(252,61,33,0.15) 0%, transparent 50%),
                  linear-gradient(135deg, #020510 0%, #0a0228 40%, #060218 70%, #020510 100%)
                `,
              }}
            >
              {/* Pillars of Creation simulation */}
              <div className="absolute inset-0 flex items-end justify-center pb-0">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="relative mx-1"
                    style={{
                      width: `${14 + i * 3}%`,
                      height: `${50 + Math.sin(i) * 20}%`,
                      background: `
                        linear-gradient(to top,
                          rgba(20,10,40,0.95) 0%,
                          rgba(50,20,80,0.7) 50%,
                          rgba(80,40,120,0.4) 80%,
                          transparent 100%
                        )
                      `,
                      borderRadius: '40% 40% 0 0',
                      transform: `scaleX(${0.7 + i * 0.1})`,
                    }}
                  >
                    {/* Star dots inside pillars */}
                    {Array.from({ length: 6 }).map((_, j) => (
                      <div
                        key={j}
                        className="absolute rounded-full bg-white"
                        style={{
                          width: '2px', height: '2px',
                          top: `${20 + Math.random() * 60}%`,
                          left: `${10 + Math.random() * 80}%`,
                          opacity: 0.4,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Nebula glow overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse 80% 40% at 50% 20%, rgba(147,51,234,0.15) 0%, transparent 60%),
                    radial-gradient(ellipse 60% 30% at 30% 60%, rgba(59,130,246,0.1) 0%, transparent 50%)
                  `,
                }}
              />

              {/* APOD overlay label */}
              <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 border border-white/10 backdrop-blur-sm">
                <span className="text-[8px] font-orbitron text-white/50 tracking-widest">WEBB · NIRCam</span>
              </div>
            </div>

            {/* Caption bar */}
            <div className="px-4 py-3 border-t border-white/[0.07] flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/30">Eagle Nebula — M16 — 6,500 LY</span>
              <span className="text-[10px] font-mono text-[#FC3D21]/60">HD ↗</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
