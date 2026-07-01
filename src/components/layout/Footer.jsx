import { motion } from 'framer-motion'

const LINKS = {
  Explore: ['Missions', 'Solar System', 'Earth', 'Aeronautics', 'Technology'],
  Learn: ['APOD', 'Hubble Gallery', 'STEM Education', 'Citizen Science', 'History'],
  Connect: ['News', 'Events', 'Social Media', 'Newsletters', 'Contact NASA'],
  Agency: ['About NASA', 'Leadership', 'Centers', 'Budget', 'Careers'],
}

export default function Footer() {
  return (
    <footer className="relative bg-[#030610] border-t border-white/[0.05] overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(252,61,33,0.04) 0%, transparent 70%)' }}
      />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border-2 border-[#FC3D21] flex items-center justify-center bg-[#FC3D21]/10">
                <span className="font-orbitron font-black text-[#FC3D21] text-xs">N</span>
              </div>
              <span className="font-orbitron font-black text-white text-xl tracking-[0.1em]">NASA</span>
            </div>
            <p className="text-white/30 text-xs leading-relaxed mb-6">
              National Aeronautics and Space Administration.
              Exploring the universe for the benefit of all humanity since 1958.
            </p>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FC3D21] animate-pulse" />
              <span className="text-[9px] font-mono text-white/25 tracking-widest">MISSION CONTROL ONLINE</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-orbitron font-bold text-white text-[11px] tracking-[0.3em] uppercase mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/35 text-xs hover:text-white/70 transition-colors duration-200 font-light"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.05] mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-[10px] font-mono tracking-wider">
            © 2026 NASA — National Aeronautics and Space Administration
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Accessibility', 'FOIA', 'No FEAR Act', 'Inspector General'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/20 text-[9px] font-mono tracking-wider hover:text-white/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Large background text */}
        <div className="relative mt-12 overflow-hidden h-16 select-none pointer-events-none" aria-hidden>
          <p
            className="absolute bottom-0 left-1/2 -translate-x-1/2 font-orbitron font-black text-white/[0.025] whitespace-nowrap"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            AD ASTRA PER ASPERA
          </p>
        </div>
      </div>
    </footer>
  )
}
