import { motion } from 'framer-motion'

const items = [
  '◆ ARTEMIS PROGRAM',
  '◆ JAMES WEBB TELESCOPE',
  '◆ MARS PERSEVERANCE',
  '◆ PARKER SOLAR PROBE',
  '◆ JUNO AT JUPITER',
  '◆ LUNAR GATEWAY',
  '◆ DRAGONFLY MISSION',
  '◆ VOYAGER INTERSTELLAR',
  '◆ DART IMPACT MISSION',
  '◆ EARTH OBSERVATION',
]

export default function ScrollMarquee({ reverse = false }) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden py-3 border-y border-white/[0.06] bg-white/[0.02]">
      <motion.div
        className="flex gap-12 whitespace-nowrap w-max"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-[11px] font-orbitron tracking-[0.25em] text-white/40 uppercase"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
