import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useArchive } from '../context/ArchiveContext'
import { usePrefersReducedMotion } from '../hooks/useMedia'
import { useSound } from '../hooks/useSound'
import { KineticText } from './KineticText'

export function BootScreen() {
  const { setBooted, soundOn, setSoundOn } = useArchive()
  const reduced = usePrefersReducedMotion()
  const play = useSound(soundOn)
  const [progress, setProgress] = useState(reduced ? 100 : 12)
  const [leaving, setLeaving] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return undefined
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id)
          return 100
        }
        return Math.min(100, p + 18)
      })
    }, 180)
    return () => clearInterval(id)
  }, [reduced])

  const enter = () => {
    play('boot')
    setLeaving(true)
    setTimeout(() => setBooted(true), reduced ? 0 : 420)
  }

  const onMove = (e) => {
    if (reduced) return
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    setPointer({ x, y })
  }

  const onWheel = (e) => {
    if (e.deltaY > 40 && progress >= 60) {
      enter()
    }
  }

  const onTouchMove = (e) => {
    if (reduced) return
    const t = e.touches?.[0]
    if (!t) return
    const x = (t.clientX / window.innerWidth - 0.5) * 2
    const y = (t.clientY / window.innerHeight - 0.5) * 2
    setPointer({ x, y })
  }

  return (
    <div
      className={`boot-canvas ${leaving ? 'leaving' : ''}`}
      role="dialog"
      aria-label="MANTHAN.EXE Exhibition Introduction"
      onPointerMove={onMove}
      onTouchMove={onTouchMove}
      onWheel={onWheel}
    >
      {/* Full-viewport sculptural pop-art forms responding to cursor depth */}
      <div
        className="boot-shape boot-arch"
        style={{ transform: `translate(${pointer.x * -22}px, ${pointer.y * -14}px)` }}
        aria-hidden="true"
      />
      <div
        className="boot-shape boot-disc"
        style={{ transform: `translate(${pointer.x * 28}px, ${pointer.y * 22}px)` }}
        aria-hidden="true"
      />
      <div
        className="boot-shape boot-slab"
        style={{ transform: `rotate(-14deg) translate(${pointer.x * -10}px, ${pointer.y * 8}px)` }}
        aria-hidden="true"
      />
      <div
        className="boot-shape boot-orb"
        style={{ transform: `translate(${pointer.x * 34}px, ${pointer.y * -24}px)` }}
        aria-hidden="true"
      />
      <div
        className="boot-shape boot-ring"
        style={{ transform: `translate(${pointer.x * -12}px, ${pointer.y * 16}px)` }}
        aria-hidden="true"
      />

      {/* Top exhibition metadata — no boxes */}
      <div className="boot-top-meta">
        <span>EXH. 01 — {profile.concept}</span>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <button
            type="button"
            className="exh-utility-btn"
            onClick={() => setSoundOn(!soundOn)}
          >
            Audio: {soundOn ? 'On' : 'Off'}
          </button>
          <button type="button" className="exh-utility-btn" onClick={enter}>
            Skip
          </button>
        </div>
      </div>

      {/* Oversized editorial typography across the viewport */}
      <div className="boot-center-stage">
        <p className="scene-eyebrow" style={{ color: '#F05A3C' }}>
          Digital Art Exhibition &amp; Archive — 7 Rooms
        </p>
        <h1 className="boot-massive-title">
          <KineticText text="MANTHAN" />
          <br />
          <KineticText text=".EXE" className="accent-word" accentLast={{ from: 0, color: '#3155E7' }} />
        </h1>
        <p className="boot-manifesto">{profile.tagline}</p>
      </div>

      {/* Bottom floor hairline + integrated progress counter + Enter trigger */}
      <div className="boot-bottom-row">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <span className="display" style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', color: '#202126' }}>
            {String(progress).padStart(2, '0')}%
          </span>
          <span className="mono" style={{ fontSize: '0.68rem', color: 'rgba(32,33,38,0.65)', textTransform: 'uppercase' }}>
            {progress >= 100 ? 'Exhibition ready — click or scroll to enter' : 'Preparing rooms'}
          </span>
        </div>

        <button type="button" className="boot-enter-trigger" onClick={enter}>
          <span>Enter Exhibition</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="boot-progress-line" style={{ width: `${progress}%` }} aria-hidden="true" />
    </div>
  )
}
