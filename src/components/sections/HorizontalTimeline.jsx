import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const EVENTS = [
  { year: '1958', title: 'NASA Founded', desc: 'National Aeronautics and Space Administration established by President Eisenhower.', icon: '🏛', color: '#6366f1', cat: 'Milestone' },
  { year: '1961', title: 'Alan Shepard', desc: 'First American in space aboard Freedom 7. The space race intensifies.', icon: '🧑‍🚀', color: '#0B3D91', cat: 'Human Flight' },
  { year: '1969', title: 'Apollo 11', desc: 'Neil Armstrong and Buzz Aldrin walk on the Moon. "One small step..."', icon: '🌕', color: '#f59e0b', cat: 'Moon Landing' },
  { year: '1977', title: 'Voyager 1 & 2', desc: 'Twin probes launched to explore the outer solar system and beyond.', icon: '🛸', color: '#8b5cf6', cat: 'Deep Space' },
  { year: '1990', title: 'Hubble Launch', desc: 'Hubble Space Telescope deployed, revolutionizing our view of the cosmos.', icon: '🔭', color: '#3b82f6', cat: 'Observatory' },
  { year: '1998', title: 'ISS Begins', desc: 'First module Zarya launched, beginning the International Space Station assembly.', icon: '🛰', color: '#22c55e', cat: 'Station' },
  { year: '2004', title: 'Mars Rovers', desc: 'Spirit and Opportunity land on Mars, transforming planetary science.', icon: '🔴', color: '#e74c3c', cat: 'Mars' },
  { year: '2012', title: 'Curiosity Lands', desc: 'Car-sized rover lands in Gale Crater using revolutionary sky-crane system.', icon: '⚙️', color: '#FC3D21', cat: 'Mars' },
  { year: '2018', title: 'Parker Probe', desc: 'First spacecraft designed to fly through the Sun\'s corona launched.', icon: '☀️', color: '#fbbf24', cat: 'Heliophysics' },
  { year: '2021', title: 'James Webb', desc: 'Most powerful telescope ever built, observing the dawn of the universe.', icon: '✨', color: '#06b6d4', cat: 'Observatory' },
  { year: '2024', title: 'Artemis IV', desc: 'Astronauts visit Gateway lunar station, humanity\'s return to the Moon.', icon: '🚀', color: '#a855f7', cat: 'Moon' },
  { year: '2028', title: 'Dragonfly', desc: 'Rotorcraft lands on Saturn\'s moon Titan. Flying on another world.', icon: '🪐', color: '#10b981', cat: 'Future' },
]

export default function HorizontalTimeline() {
  const wrapperRef = useRef()
  const trackRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = trackRef.current.scrollWidth - window.innerWidth

      /* GSAP horizontal scroll with pin */
      gsap.to(trackRef.current, {
        x: () => -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      /* Individual card reveal as they scroll into view */
      gsap.utils.toArray('.h-card').forEach((card, i) => {
        gsap.from(card, {
          y: 50, opacity: 0, duration: 0.6,
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: `top+=${i * 160} top`,
            toggleActions: 'play none none reverse',
            containerAnimation: gsap.getById('hScroll'),
          },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapperRef} id="timeline" className="relative overflow-hidden bg-[#030810]" style={{ height: '100vh' }}>
      {/* Header (always visible) */}
      <div className="absolute top-0 left-0 right-0 z-20 px-10 pt-12 pb-6 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #030810 60%, transparent)' }}
      >
        <p className="text-[9px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-2">
          Mission Archive
        </p>
        <h2 className="font-orbitron font-black text-white text-4xl md:text-5xl">
          HISTORY OF <span className="text-white/20">EXPLORATION</span>
        </h2>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-px w-12 bg-white/10" />
          <span className="text-[9px] font-mono text-white/25 tracking-widest">1958 — 2028 · SCROLL →</span>
        </div>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex items-center h-full gap-0 pl-[min(40vw,520px)] pr-32"
        style={{ width: 'max-content' }}
      >
        {EVENTS.map((e, i) => (
          <div
            key={e.year}
            className="h-card relative flex-shrink-0 w-72 mx-3"
          >
            {/* Timeline connector */}
            <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 pointer-events-none"
              style={{ background: `linear-gradient(to right, ${EVENTS[i-1] ? EVENTS[i-1].color + '30' : 'transparent'}, ${e.color}40, transparent)` }}
            />

            {/* Card */}
            <div
              className="relative border bg-white/[0.025] p-6 group hover:bg-white/[0.04] transition-all duration-300 cursor-default"
              style={{
                borderColor: `${e.color}25`,
                marginTop: i % 2 === 0 ? '-60px' : '60px',
              }}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: e.color }} />

              {/* Year badge */}
              <div
                className="inline-flex items-center gap-1.5 px-2 py-1 mb-4 text-[9px] font-orbitron tracking-widest"
                style={{ color: e.color, background: `${e.color}15`, border: `1px solid ${e.color}30` }}
              >
                {e.year}
              </div>

              {/* Category */}
              <p className="text-[8px] font-mono text-white/25 tracking-widest mb-2 uppercase">{e.cat}</p>

              {/* Icon */}
              <div className="text-2xl mb-3">{e.icon}</div>

              {/* Title */}
              <h3 className="font-orbitron font-bold text-white text-sm mb-2 leading-snug group-hover:text-white transition-colors">
                {e.title}
              </h3>

              {/* Desc */}
              <p className="text-white/35 text-[11px] leading-relaxed">
                {e.desc}
              </p>

              {/* Index number */}
              <div
                className="absolute bottom-3 right-3 text-[9px] font-orbitron opacity-20"
                style={{ color: e.color }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Corner brackets */}
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r opacity-20" style={{ borderColor: e.color }} />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l opacity-20" style={{ borderColor: e.color }} />
            </div>

            {/* Timeline dot */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-[#030810] z-10"
              style={{
                backgroundColor: e.color,
                top: i % 2 === 0 ? 'calc(50% + 60px - 6px)' : 'calc(50% - 60px - 6px)',
              }}
            />
          </div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-8 left-10 right-10 z-20">
        <div className="h-px bg-white/05">
          <div
            className="h-full bg-[#FC3D21] transition-none"
            style={{ width: '100%', transformOrigin: 'left', transform: 'scaleX(0)' }}
            id="timeline-progress"
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[8px] font-mono text-white/15">1958</span>
          <span className="text-[8px] font-mono text-white/15">2028</span>
        </div>
      </div>
    </div>
  )
}
