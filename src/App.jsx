import { useState, useEffect, useRef, Component } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import LoadingScreen      from './components/sections/LoadingScreen'
import JupiterHero        from './components/sections/JupiterHero'
import OrbitalTimeline    from './components/sections/OrbitalTimeline'
import HorizontalTimeline from './components/sections/HorizontalTimeline'
import PlanetExplorer     from './components/sections/PlanetExplorer'
import News               from './components/sections/News'
import Stats              from './components/sections/Stats'
import Header             from './components/layout/Header'
import Footer             from './components/layout/Footer'
import DotNavigation      from './components/ui/DotNavigation'
import GrainOverlay       from './components/ui/GrainOverlay'
import TelemetryTicker    from './components/ui/TelemetryTicker'

gsap.registerPlugin(ScrollTrigger)

/* ── Error boundary per section ── */
class SectionBoundary extends Component {
  constructor(props) { super(props); this.state = { err: false } }
  static getDerivedStateFromError() { return { err: true } }
  render() {
    if (this.state.err) {
      return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#030610' }}>
          <p style={{ color: 'rgba(255,255,255,0.18)', fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.25em' }}>
            SECTION UNAVAILABLE
          </p>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const [loadDone, setLoadDone] = useState(false)
  const lenisRef = useRef()

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    if (!loadDone) return

    const lenis = new Lenis({
      duration: 1.35,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    window.__lenis = lenis
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(tick)
      window.__lenis = null
    }
  }, [loadDone])

  /* ── Body overflow control ── */
  useEffect(() => {
    const els = [document.body, document.documentElement]
    if (loadDone) {
      els.forEach(el => { el.style.overflow = 'auto'; el.style.height = 'auto' })
    } else {
      els.forEach(el => { el.style.overflow = 'hidden' })
    }
  }, [loadDone])

  return (
    <div style={{ background: '#030610' }}>
      {/* ── Always-on global layers ── */}
      <GrainOverlay />

      {/* ── Loading screen ── */}
      <AnimatePresence mode="wait">
        {!loadDone && (
          <LoadingScreen onComplete={() => setLoadDone(true)} />
        )}
      </AnimatePresence>

      {/* ── Main site ── */}
      <motion.div
        initial={false}
        animate={{ opacity: loadDone ? 1 : 0 }}
        transition={{ duration: 0.9 }}
        style={{ visibility: loadDone ? 'visible' : 'hidden' }}
      >
        <Header />
        <DotNavigation />

        <SectionBoundary>
          <JupiterHero />
        </SectionBoundary>

        {/* Live telemetry strip between hero and orbital */}
        <TelemetryTicker />

        <SectionBoundary>
          <OrbitalTimeline />
        </SectionBoundary>

        <SectionBoundary>
          <HorizontalTimeline />
        </SectionBoundary>

        <SectionBoundary>
          <PlanetExplorer />
        </SectionBoundary>

        {/* Ticker strip before news */}
        <TelemetryTicker />

        <section id="news" style={{ minHeight: '100vh' }}>
          <SectionBoundary>
            <News />
          </SectionBoundary>
        </section>

        <section id="stats" style={{ minHeight: '100vh' }}>
          <SectionBoundary>
            <Stats />
          </SectionBoundary>
          <Footer />
        </section>
      </motion.div>
    </div>
  )
}
