import { useState } from 'react'
import { featuredProjects, secondaryProjects } from '../data/projects'
import { ProjectVisual } from '../components/ProjectVisual'
import { FluxFragment } from '../components/FluxFragment'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'

export function CorruptedLab() {
  const { activeProject, setActiveProject, soundOn } = useArchive()
  const play = useSound(soundOn)
  const [showOther, setShowOther] = useState(false)

  const current = featuredProjects.find((p) => p.id === activeProject) || null

  return (
    <>
      <div className="lab-header interactive">
        <p className="scene-eyebrow">04 // Corrupted Lab</p>
        <h2 className="scene-mega">Artifacts</h2>
        <p style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', margin: '10px 0 0', lineHeight: 1.5 }}>
          Six digital experiments presented as gallery installations. Click any object in space or
          choose from the index below.
        </p>
      </div>

      <div className="lab-index-strip interactive">
        {featuredProjects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={`lab-index-btn ${activeProject === p.id ? 'active' : ''}`}
            onClick={() => {
              play('click')
              setShowOther(false)
              setActiveProject(p.id)
            }}
          >
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <span>{p.name}</span>
          </button>
        ))}
        <button
          type="button"
          className={`lab-index-btn ${showOther ? 'active' : ''}`}
          onClick={() => {
            play('click')
            setActiveProject(null)
            setShowOther(true)
          }}
        >
          <span className="num">+</span>
          <span>Other Builds</span>
        </button>
      </div>

      {/* Monograph drawer — full-height Gallery White sheet */}
      {showOther && !current ? (
        <div className="monograph-backdrop interactive" onClick={() => setShowOther(false)}>
          <div className="monograph-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--vermilion)' }}>
                SECONDARY EXPERIMENTS
              </span>
              <button type="button" className="type-link" onClick={() => setShowOther(false)}>
                Close ×
              </button>
            </div>
            <h2 className="display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '14px 0 24px' }}>
              Other Builds
            </h2>
            <ul className="folio-list">
              {secondaryProjects.map((sp) => (
                <li key={sp.id} style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 12 }}>
                    <strong style={{ fontSize: '1.05rem' }}>{sp.name}</strong>
                    <a href={sp.github} target="_blank" rel="noreferrer" className="type-link ultramarine">
                      GitHub ↗
                    </a>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                    {sp.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {current ? (
        <div
          className="monograph-backdrop interactive"
          role="dialog"
          aria-modal="true"
          aria-label={current.name}
          onClick={() => setActiveProject(null)}
        >
          <div className="monograph-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ultramarine)' }}>
                {current.filename} — {current.artifact}
              </span>
              <button type="button" className="type-link" onClick={() => setActiveProject(null)}>
                Close ×
              </button>
            </div>

            <h2 className="display" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.3rem)', margin: '14px 0 6px' }}>
              {current.name}
            </h2>
            <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)', margin: 0 }}>
              {current.category}
            </p>

            <ProjectVisual type={current.visual} />

            <p style={{ fontSize: '1rem', lineHeight: 1.65, margin: '0 0 12px' }}>
              {current.description}
            </p>

            {current.team ? (
              <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--ultramarine)', margin: '0 0 10px' }}>
                Collaborative work — {current.team}
              </p>
            ) : null}
            {current.note ? (
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--ink-soft)',
                  paddingLeft: 12,
                  borderLeft: '2px solid var(--vermilion)',
                  margin: '12px 0 18px',
                }}
              >
                {current.note}
              </p>
            ) : null}

            <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 14, marginTop: 14 }}>
              <p className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-mute)', margin: '0 0 8px' }}>
                FEATURES
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7, fontSize: '0.9rem' }}>
                {current.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 14, marginTop: 16 }}>
              <p className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-mute)', margin: '0 0 6px' }}>
                TECHNOLOGIES
              </p>
              <div className="tech-inline">{current.tech.join(' · ')}</div>
            </div>

            {current.playable ? <FluxFragment /> : null}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, marginTop: 26, paddingTop: 16, borderTop: '1.5px solid var(--ink)' }}>
              <a href={current.github} target="_blank" rel="noreferrer" className="type-link ultramarine">
                GitHub Repository ↗
              </a>
              {current.live ? (
                <a href={current.live} target="_blank" rel="noreferrer" className="type-link vermilion">
                  Live Demo ↗
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
