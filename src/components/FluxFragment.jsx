import { useEffect, useRef, useState } from 'react'

export function FluxFragment() {
  const [running, setRunning] = useState(false)
  const [score, setScore] = useState(0)
  const [tier, setTier] = useState(1)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const last = useRef(null)
  const latency = useRef([])

  useEffect(() => {
    if (!running) return undefined
    last.current = performance.now()
    const id = setInterval(() => {
      setPos({ x: 14 + Math.random() * 72, y: 18 + Math.random() * 64 })
    }, Math.max(480, 1140 - tier * 80))
    return () => clearInterval(id)
  }, [running, tier])

  const hit = () => {
    const now = performance.now()
    const dt = last.current == null ? 450 : now - last.current
    last.current = now
    latency.current = [...latency.current.slice(-6), dt]
    const avg = latency.current.reduce((a, b) => a + b, 0) / latency.current.length
    setScore((s) => s + Math.max(1, Math.round(14 - dt / 80)))
    setTier((t) => {
      if (avg < 520) return Math.min(8, t + 1)
      if (avg > 950) return Math.max(1, t - 1)
      return t
    })
    setPos({ x: 14 + Math.random() * 72, y: 18 + Math.random() * 64 })
  }

  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--vermilion)', fontWeight: 700 }}>
          INTERACTIVE DRILL — INSPIRED BY FLUX
        </span>
        <span className="mono" style={{ fontSize: '0.72rem' }}>
          Score {score} · Tier {tier}
        </span>
      </div>
      <div className="flux-board">
        {running ? (
          <button
            type="button"
            className="flux-target"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onClick={hit}
            aria-label="Hit target"
          />
        ) : null}
      </div>
      <button type="button" className="type-link ultramarine" onClick={() => setRunning((r) => !r)}>
        {running ? 'Pause Drill' : 'Run Reaction Drill →'}
      </button>
    </div>
  )
}
