import { useState, useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&'

export function useScramble(text, { trigger = true, speed = 28, delay = 0 } = {}) {
  const [out, setOut] = useState(trigger ? '' : text)
  const timerRef = useRef(null)
  const delayRef = useRef(null)

  useEffect(() => {
    if (!trigger) {
      setOut(text)
      return
    }

    let iter = 0
    clearTimeout(timerRef.current)
    clearTimeout(delayRef.current)

    function step() {
      setOut(
        text.split('').map((c, i) => {
          if (c === ' ' || c === '\n' || c === '&') return c
          if (i < iter) return text[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join('')
      )
      if (iter < text.length) {
        iter += 0.55
        timerRef.current = setTimeout(step, speed)
      } else {
        setOut(text)
      }
    }

    delayRef.current = setTimeout(step, delay)
    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(delayRef.current)
    }
  }, [text, trigger, speed, delay])

  return out
}
