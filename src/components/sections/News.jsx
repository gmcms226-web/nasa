import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useScramble } from '../../hooks/useScramble'

const ARTICLES = [
  {
    id: 1,
    category: 'Deep Space',
    title: 'Webb Telescope Reveals Stunning New Details in the Crab Nebula',
    excerpt: 'New James Webb Space Telescope images expose the supernova remnant\'s filamentary structure in unprecedented detail, reshaping our understanding of stellar death.',
    date: 'Jun 28, 2026',
    readTime: '4 min read',
    tag: 'Webb',
    color: '#0B3D91',
  },
  {
    id: 2,
    category: 'Mars Exploration',
    title: 'Perseverance Rover Confirms Ancient Lake Existed in Jezero Crater',
    excerpt: 'Geochemical analysis of rock cores collected by Perseverance provides definitive evidence that Jezero Crater held a standing body of water for millions of years.',
    date: 'Jun 25, 2026',
    readTime: '6 min read',
    tag: 'Mars',
    color: '#e74c3c',
  },
  {
    id: 3,
    category: 'Artemis',
    title: 'Artemis IV Crew Announced — First Commercial Lunar Station Visit',
    excerpt: 'NASA names the four astronauts who will visit the Gateway lunar station in 2026, marking humanity\'s first sustained presence in lunar orbit in half a century.',
    date: 'Jun 22, 2026',
    readTime: '5 min read',
    tag: 'Moon',
    color: '#FC3D21',
  },
  {
    id: 4,
    category: 'Heliophysics',
    title: 'Parker Solar Probe Completes Closest-Ever Solar Flyby at 4.5 Million Miles',
    excerpt: 'Record-breaking perihelion passage at 690,000 km from the Sun\'s surface captured unprecedented data on coronal magnetic field structures and solar wind acceleration.',
    date: 'Jun 18, 2026',
    readTime: '3 min read',
    tag: 'Solar',
    color: '#f59e0b',
  },
  {
    id: 5,
    category: 'Jupiter System',
    title: 'Europa Clipper Detects Potential Water Plume Activity During Jupiter Orbital Insertion',
    excerpt: 'Early science data from Europa Clipper\'s mass spectrometer suggests active plume venting from Europa\'s subsurface ocean, making it a prime candidate for life.',
    date: 'Jun 14, 2026',
    readTime: '7 min read',
    tag: 'Europa',
    color: '#c88b3a',
  },
  {
    id: 6,
    category: 'Earth Science',
    title: 'PACE Satellite Maps Ocean Phytoplankton in Unprecedented Color Resolution',
    excerpt: 'NASA\'s PACE hyperspectral ocean color instrument reveals complex phytoplankton bloom dynamics that climate models previously couldn\'t resolve at any scale.',
    date: 'Jun 10, 2026',
    readTime: '4 min read',
    tag: 'Earth',
    color: '#22c55e',
  },
]

function NewsCard({ article, index }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.06,
      y: (e.clientY - rect.top - rect.height / 2) * 0.06,
    })
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      animate2={{ x: pos.x, y: pos.y }}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      className="group relative border border-white/[0.07] bg-white/[0.025] p-6 cursor-pointer hover:border-white/20 transition-all duration-300 overflow-hidden"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, background 0.3s' }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-40 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: article.color }}
      />

      {/* Category + date */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 text-[9px] font-orbitron tracking-wider"
            style={{ color: article.color, background: `${article.color}15`, border: `1px solid ${article.color}30` }}
          >
            {article.tag}
          </span>
          <span className="text-[10px] text-white/30 font-mono">{article.category}</span>
        </div>
        <span className="text-[9px] text-white/25 font-mono">{article.readTime}</span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-white/90 leading-snug mb-3 group-hover:text-white transition-colors duration-200">
        {article.title}
      </h3>

      {/* Excerpt */}
      <p className="text-white/40 text-xs leading-relaxed mb-5 line-clamp-3">
        {article.excerpt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-white/25">{article.date}</span>
        <span className="text-white/25 group-hover:text-white/70 group-hover:translate-x-1 transition-all duration-300 text-xs">
          →
        </span>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${article.color}0a, transparent 70%)` }}
      />
    </motion.article>
  )
}

export default function News() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })
  const scrambleNews = useScramble('NEWS &', { trigger: titleInView, delay: 200 })
  const scrambleDisc = useScramble('DISCOVERIES', { trigger: titleInView, delay: 600 })

  return (
    <section id="news" className="py-28 bg-[#0a0a0f] grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={titleInView ? { opacity: 1 } : {}}
              className="text-[10px] font-orbitron tracking-[0.5em] text-[#FC3D21] uppercase mb-4"
            >
              Latest Updates
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-orbitron font-black text-white"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              {scrambleNews}<br />
              <span className="text-white/20">{scrambleDisc}</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <button className="px-6 py-3 border border-white/10 text-white/50 text-xs font-orbitron tracking-widest uppercase hover:border-white/30 hover:text-white/80 transition-all duration-300">
              View All Articles →
            </button>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARTICLES.map((a, i) => (
            <NewsCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
