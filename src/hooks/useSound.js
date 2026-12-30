import { useCallback, useEffect, useRef } from 'react'

function createEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  const ctx = new AudioCtx()

  const tone = (freq, duration, type = 'square', gain = 0.035, slideTo = null, delay = 0) => {
    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.linearRampToValueAtTime(gain, start + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(g)
    g.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.03)
  }

  return {
    ctx,
    tick: () => tone(520, 0.045, 'square', 0.025, 680),
    hover: () => tone(840, 0.035, 'triangle', 0.018, 1080),
    click: () => {
      tone(280, 0.07, 'square', 0.028, 420)
      tone(560, 0.06, 'triangle', 0.022, 840, 0.03)
    },
    boot: () => {
      tone(196, 0.14, 'sawtooth', 0.03, 293.66, 0)
      tone(293.66, 0.14, 'sawtooth', 0.03, 392, 0.09)
      tone(587.33, 0.28, 'triangle', 0.04, 783.99, 0.18)
    },
    hit: () => {
      tone(440, 0.06, 'square', 0.035, 880)
      tone(880, 0.08, 'triangle', 0.025, 1320, 0.04)
    },
    combo: () => {
      tone(523.25, 0.08, 'square', 0.03, null, 0)
      tone(659.25, 0.08, 'square', 0.03, null, 0.06)
      tone(783.99, 0.1, 'square', 0.032, null, 0.12)
      tone(1046.5, 0.22, 'triangle', 0.035, null, 0.18)
    },
    powerup: () => {
      tone(330, 0.08, 'sawtooth', 0.03, 660, 0)
      tone(495, 0.08, 'sawtooth', 0.03, 990, 0.07)
      tone(660, 0.24, 'triangle', 0.04, 1320, 0.14)
    },
    glitch: () => {
      tone(110, 0.06, 'sawtooth', 0.03, 60)
      tone(780, 0.05, 'square', 0.018, 220, 0.02)
    },
  }
}

export function useSound(enabled) {
  const engine = useRef(null)

  useEffect(() => {
    return () => {
      engine.current?.ctx.close()
      engine.current = null
    }
  }, [])

  const play = useCallback(
    (name) => {
      if (!enabled) return
      try {
        if (!engine.current) engine.current = createEngine()
        const e = engine.current
        if (e.ctx.state === 'suspended') e.ctx.resume()
        e[name]?.()
      } catch {
        // Ignore audio errors on restricted devices
      }
    },
    [enabled],
  )

  return play
}
