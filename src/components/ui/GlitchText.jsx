import { useState, useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*'

export default function GlitchText({ text, className = '', triggerInterval = 4000 }) {
  const [display, setDisplay] = useState(text)
  const [active, setActive] = useState(false)
  const iterRef = useRef(0)

  useEffect(() => {
    const outer = setInterval(() => {
      iterRef.current = 0
      setActive(true)

      const inner = setInterval(() => {
        setDisplay(
          text.split('').map((char, i) => {
            if (char === ' ') return ' '
            if (i < iterRef.current) return text[i]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          }).join('')
        )
        iterRef.current += 0.35
        if (iterRef.current >= text.length) {
          clearInterval(inner)
          setDisplay(text)
          setActive(false)
        }
      }, 28)
    }, triggerInterval)

    return () => clearInterval(outer)
  }, [text, triggerInterval])

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{display}</span>
      {active && (
        <>
          <span className="absolute inset-0 glitch-layer-1 pointer-events-none" aria-hidden>
            {display}
          </span>
          <span className="absolute inset-0 glitch-layer-2 pointer-events-none" aria-hidden>
            {display}
          </span>
        </>
      )}
    </span>
  )
}
