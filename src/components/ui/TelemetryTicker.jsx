import { useState, useEffect } from 'react'

const ITEMS = [
  { label: 'JWST',          status: 'L2 ORBIT',          value: 'NOMINAL',      color: '#3b82f6' },
  { label: 'PERSEVERANCE',  status: 'JEZERO CRATER',      value: 'SOL 1,804',    color: '#e74c3c' },
  { label: 'PARKER SOLAR',  status: 'HELIOCENTRIC',       value: 'PERIHELION',   color: '#f59e0b' },
  { label: 'GATEWAY',       status: 'LUNAR ORBIT',        value: 'DOCKED',       color: '#FC3D21' },
  { label: 'EUROPA CLIPPER',status: 'CRUISE PHASE',       value: 'EN ROUTE',     color: '#8b5cf6' },
  { label: 'ISS',           status: '408 KM ALT',         value: 'CREW: 7',      color: '#22c55e' },
  { label: 'VOYAGER 1',     status: 'INTERSTELLAR SPACE', value: '24.4B KM',     color: '#06b6d4' },
  { label: 'DSN',           status: 'GOLDSTONE / MADRID', value: '3 ACTIVE',     color: 'rgba(255,255,255,0.55)' },
]

/* Duplicate for seamless loop */
const TICKER = [...ITEMS, ...ITEMS]

export default function TelemetryTicker() {
  const [utc, setUtc] = useState('')

  useEffect(() => {
    const tick = () => {
      const n = new Date()
      setUtc(
        `${n.getUTCHours().toString().padStart(2, '0')}:${n.getUTCMinutes().toString().padStart(2, '0')}:${n.getUTCSeconds().toString().padStart(2, '0')} UTC`
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.05]"
      style={{ height: 36, background: 'rgba(2,8,18,0.95)' }}
    >
      {/* LIVE label */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 flex items-center gap-2.5 px-4 shrink-0"
        style={{ background: '#FC3D21', minWidth: 120 }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-white"
          style={{ animation: 'blink 1.2s ease-in-out infinite' }}
        />
        <span className="text-[9px] font-orbitron font-bold text-white tracking-[0.18em]">
          LIVE FEED
        </span>
      </div>

      {/* Scrolling strip */}
      <div className="absolute inset-0 flex items-center overflow-hidden" style={{ paddingLeft: 130, paddingRight: 100 }}>
        <div style={{ animation: 'ticker 48s linear infinite', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 0 }}>
          {TICKER.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 mr-10">
              <span
                className="text-[9px] font-orbitron tracking-[0.14em] font-semibold"
                style={{ color: item.color }}
              >
                {item.label}
              </span>
              <span className="text-[9px] font-mono text-white/25">/ {item.status}</span>
              <span
                className="text-[8px] font-orbitron px-1.5 py-0.5"
                style={{
                  color: item.color,
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}35`,
                }}
              >
                {item.value}
              </span>
              <span className="text-white/10 text-[10px]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* UTC clock */}
      <div
        className="absolute right-0 top-0 bottom-0 flex items-center px-4 z-10 border-l border-white/[0.06]"
        style={{ background: 'rgba(2,8,18,0.98)', minWidth: 95 }}
      >
        <span className="text-[9px] font-mono text-white/35 tabular-nums tracking-wider">{utc}</span>
      </div>
    </div>
  )
}
