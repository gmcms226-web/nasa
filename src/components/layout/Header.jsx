import { useState, useEffect } from 'react'
import { motion, useScroll } from 'framer-motion'
import MagneticButton from '../ui/MagneticButton'

const NAV = [
  { label: 'Orbital', href: '#orbital' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Planets', href: '#planets' },
  { label: 'News', href: '#news' },
]

function LiveClock() {
  const [time, setTime] = useState('')
  const [day, setDay] = useState('')
  useEffect(() => {
    const update = () => {
      const n = new Date()
      setTime(
        `${n.getUTCHours().toString().padStart(2, '0')}:${n.getUTCMinutes().toString().padStart(2, '0')}:${n.getUTCSeconds().toString().padStart(2, '0')}`
      )
      setDay(`DOY ${Math.ceil((n - new Date(n.getUTCFullYear(), 0, 1)) / 86400000).toString().padStart(3, '0')}`)
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="hidden lg:flex flex-col items-end gap-0.5">
      <span className="text-[10px] font-mono tabular-nums text-white/50 tracking-wider">{time} UTC</span>
      <span className="text-[8px] font-mono text-white/25 tracking-widest">{day} · MCC HOUSTON</span>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    return scrollY.on('change', (v) => setScrolled(v > 60))
  }, [scrollY])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(5, 8, 22, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.a
          href="#hero"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 group"
        >
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border-2 border-[#FC3D21] group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-[3px] rounded-full bg-[#FC3D21]/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[9px] font-orbitron font-black text-[#FC3D21] tracking-tighter">N</span>
            </div>
          </div>
          <span className="font-orbitron font-black text-lg text-white tracking-[0.15em]">
            NASA
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              className="text-xs font-orbitron tracking-[0.2em] text-white/50 hover:text-white transition-colors duration-200 uppercase relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#FC3D21] group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        {/* Live clock */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="hidden lg:flex items-center gap-6"
        >
          <LiveClock />
          <div className="w-px h-6 bg-white/10" />
          <MagneticButton className="px-5 py-2 border border-[#FC3D21]/60 text-[#FC3D21] text-xs font-orbitron tracking-[0.2em] uppercase hover:bg-[#FC3D21] hover:text-white transition-colors duration-300">
            Launch Portal
          </MagneticButton>
        </motion.div>

        {/* Mobile CTA (no clock) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:block lg:hidden"
        >
          <MagneticButton className="px-5 py-2 border border-[#FC3D21]/60 text-[#FC3D21] text-xs font-orbitron tracking-[0.2em] uppercase hover:bg-[#FC3D21] hover:text-white transition-colors duration-300">
            Launch Portal
          </MagneticButton>
        </motion.div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
            className="w-6 h-px bg-white block origin-center transition-all"
          />
          <motion.span
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="w-6 h-px bg-white block"
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
            className="w-6 h-px bg-white block origin-center"
          />
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden bg-[#050816]/95 backdrop-blur-xl border-t border-white/10"
      >
        <div className="px-6 py-6 flex flex-col gap-6">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-orbitron tracking-widest text-white/60 hover:text-white uppercase"
            >
              {item.label}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.header>
  )
}
